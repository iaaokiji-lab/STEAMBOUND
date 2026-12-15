"""Comparação de arte, executada da raiz do projeto com Chromium e Playwright."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright
from threading import Thread
import shutil
import sys

out = Path('browser-out') / (sys.argv[1] if len(sys.argv)>1 else "torres")
out.mkdir(parents=True,exist_ok=True)

lot2 = "--lot2" in sys.argv

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

with ThreadingHTTPServer(('127.0.0.1',0), Quiet) as server, sync_playwright() as pw:
    Thread(target=server.serve_forever, daemon=True).start()
    browser=pw.chromium.launch(executable_path=shutil.which('google-chrome') or shutil.which('chromium'))
    for w,h in [(533,320),(800,360),(1280,720)]:
        page=browser.new_page(viewport={'width':w,'height':h},has_touch=True)
        errors=[]
        page.on('pageerror',lambda e: errors.append(str(e)))
        page.add_init_script('let seed=974;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)')
        page.goto('http://127.0.0.1:%d/'%server.server_port)
        page.wait_for_function('window.SB?.App?.game && document.getElementById("station-art").naturalWidth')
        page.evaluate("""second=>{
          seed=974; const a=SB.App; a.levelId=SB.Forge.training.id;a.startLevel();
          const g=a.game; a.paused=true;
          (second?['alchemy','automata','ice','scope']:SB.TOWER_ORDER).slice(0,g.map.slots.length).forEach((id,i)=>{
             if(!g.build(i,id).ok)throw Error(id);
             for(let j=1;j<4;j++)g.upgrade(i,Object.keys(SB.Forge.book[id].paths)[i%3]);
          });
          g.startWave();
          for(let i=0;i<580;i++)g.update(1/60);
          a.renderer.drawGame(g,SB.UI); SB.UI.update(g,true);SB.UI.setPlan(false);
        }""",lot2)
        page.wait_for_timeout(1600)
        assert page.locator('#tower-bar .tower-badge').count()>=5
        if out.name!='antes':
            assert page.locator('#tower-bar canvas.tower-badge').count()>=5
        page.screenshot(path=out/('fase-%d.png'%w))
        if w==800:
            print('Tempo para desenhar a cena, em ms', page.evaluate("""()=>{
             const a=SB.App,g=a.game, samples=[];
             for(let i=0;i<90;i++){
               const b=performance.now(); a.renderer.drawGame(g,SB.UI);
               if(i>=10)samples.push(performance.now()-b);
             }
             samples.sort((a,b)=>a-b);return [g.towers.length,g.enemies.length,samples[39],samples[75]]
            }"""))
        if w==1280:
            page.evaluate("""second=>{
              let c=document.createElement('canvas'); c.width=1280;c.height=720;
              c.style='position:fixed;inset:0;z-index:10000;background:#0e212b';document.body.append(c);
              let x=c.getContext('2d');const F=SB.Forge;
              x.fillStyle='#efc379';x.font='bold 27px Georgia';x.fillText('STEAMBOUND    /    Oficina de Vhaldria',30,42);
              for(let k=0;k<=64;k++){
                x.fillStyle='#ccefff0a';x.fillRect(20*k,60,1,650);x.fillRect(0,60+20*k,1280,1)
              }
              const ids=second?F.ids.slice(5):SB.TOWER_ORDER;
              const width=1240/ids.length;
              ids.forEach((id,i)=>{
                const a=i*width+20;
                x.fillStyle='#17313ca3';x.fillRect(a+4,68,width-8,632);
                x.textAlign='center';x.font='bold 19px Georgia';x.fillStyle='#ffe3ae';x.fillText(F.book[id].name,a+width/2,100,width-14);
                [1,2,5,5,5].forEach((lv,j)=>{
                  const spec=j<2?null:Object.keys(F.book[id].paths)[j-2];
                  if(j===1)return;
                  const y=[254,0,395,524,653][j];
                  const t=new SB.Tower(SB.App.game,{x:0,y:0,id:1},id,lv,spec);
                  Object.assign(t,{aim:-.32,charge:.53,spinAngle:1,ringAngle:1.4});
                  x.save();x.translate(a+width/2,y);x.scale(j?1.33:2.13,j?1.33:2.13);
                  SB.Sprites.drawTower(x,t,1.8);x.restore();
                  x.fillStyle=j?'#c2e7ed':'#ffcb78';x.font='15px sans-serif';
                  x.fillText(j?'V   ·   '+F.book[id].paths[spec][second?"ult":"name"]:'I   ·   Modelo inicial',a+width/2,y+33,width-12);
                })
              })
            }""",lot2)
            page.screenshot(path=out/'modelos.png')
        assert not errors,errors
        page.close()
    browser.close()
