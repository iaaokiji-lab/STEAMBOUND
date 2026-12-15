"""Reprodução visual em Chromium a partir da raiz. Use 'antes' para a referência."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright
import shutil
import sys

out = Path("browser-out") / (sys.argv[1] if len(sys.argv)>1 else "depois")
out.mkdir(parents=True,exist_ok=True)

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

with ThreadingHTTPServer(("127.0.0.1",0),Quiet) as server, sync_playwright() as pw:
    Thread(target=server.serve_forever,daemon=True).start()
    browser=pw.chromium.launch(executable_path=shutil.which("google-chrome") or shutil.which("chromium"))
    for w,h in [(533,320),(800,360),(1280,720)]:
        p=browser.new_page(viewport={"width":w,"height":h},has_touch=True)
        errors=[]
        p.on("pageerror",lambda e:errors.append(str(e)))
        p.add_init_script("let seed=974;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)")
        p.goto("http://127.0.0.1:%d/"%server.server_port)
        p.wait_for_function('window.SB?.App?.game && document.getElementById("station-art").naturalWidth')
        p.evaluate("""()=>{
          const a=SB.App; seed=974; a.levelId=SB.Forge.training.id; a.startLevel(); a.paused=true;
          const g=a.game;
          ['beacon','ice','automata','tesla'].forEach((id,i)=>{if(!g.build(i,id).ok)throw Error(id)});
          g.startWave();g.fx.clear?.();g.time=3.24;
          const ids=['crawler','sprinter','boss','riveter','armored','courier','signalman','lantern','wasp'];
          ids.forEach((id,i)=>{
            const e=new SB.Enemy(g,100+i,id,0);
            e.d=e.path.length*[.09,.17,.3,.43,.54,.64,.8,.34,.66][i];
            Object.assign(e,{walk:2.8,abilityTime:3.24,anim:2.1,signalT:1.1,stompT:4.8});
            if(id==='courier')e.hp*=.4;
            e.place();g.enemies.push(e);
          });
          SB.UI.update(g,true); SB.UI.setPlan(false);a.renderer.drawGame(g,SB.UI);
        }""")
        p.wait_for_timeout(750)
        p.screenshot(path=out/("fase-%s.png"%w))
        if w==800:
            print("Desenho em ms (mediana e p95)",p.evaluate("""()=>{
              const a=SB.App,g=a.game,s=[];
              for(let i=0;i<90;i++){
                const b=performance.now();a.renderer.drawGame(g,SB.UI);if(i>=10)s.push(performance.now()-b);
              }
              s.sort((a,b)=>a-b);return [g.towers.length,g.enemies.length,s[39],s[75]];
            }"""))
        if w==1280:
            bounds=p.evaluate("""()=>{
              const cv=document.createElement('canvas');cv.width=1280;cv.height=720;
              cv.style='position:fixed;inset:0;z-index:99999';document.body.append(cv);
              const c=cv.getContext('2d'),errors=[];
              c.fillStyle='#081f28';c.fillRect(0,0,1280,720);
              c.fillStyle='#efc379';c.font='bold 26px Georgia';
              c.fillText('STEAMBOUND    /    Devoradores da linha',32,42);
              const ids=['crawler','sprinter','armored','riveter','wasp','courier','lantern','boss','signalman'];
              ids.forEach((type,i)=>{
                const x=25+i%3*412,y=64+Math.floor(i/3)*216,d=SB.ENEMIES[type];
                c.fillStyle='#12333e';c.fillRect(x,y,402,207);
                c.fillStyle='#dfffff0b';
                for(let j=0;j<20;j++){
                  c.fillRect(x+j*20,y,1,207);if(j<11)c.fillRect(x,y+j*20,402,1);
                }
                c.fillStyle='#ffe3ae';c.font='bold 20px Georgia';c.fillText(d.name,x+18,y+28);
                const z=d.boss?1.35:3.38;
                const e=new SB.Enemy(SB.App.game,1,type,0);
                Object.assign(e,{x:x+150,y:y+(d.boss?130:118),ang:Math.PI,walk:2.8,abilityTime:2.8,anim:2.1,signalT:1.1,stompT:4.8});
                SB.Sprites.drawEnemy(c,e,1,z);
                const icon=document.createElement('canvas');icon.width=icon.height=96;
                const ic=icon.getContext('2d',{willReadFrequently:true});SB.Sprites.enemyIcon(ic,type,96);
                c.fillStyle='#091d24';c.fillRect(x+278,y+59,96,96);c.drawImage(icon,x+278,y+59);
                for(const size of [96,48]){
                  icon.width=icon.height=size;SB.Sprites.enemyIcon(ic,type,size);
                  const a=ic.getImageData(0,0,size,size).data;
                  if(!a.some((v,j)=>j%4===3&&v))throw Error(type+' vazio');
                  for(let j=0;j<size;j++)for(const n of [j,size*(size-1)+j,j*size,(j+1)*size-1])
                    if(a[4*n+3]>12)errors.push(type);
                }
              });return [...new Set(errors)];
            }""")
            print("Ícones com conteúdo na borda",bounds)
            assert not bounds,bounds
            p.screenshot(path=out/"modelos.png")
        assert not errors,errors
        p.close()
    browser.close()
