"""Cena de treino com efeitos simultâneos em Chromium. Execute na raiz."""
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
          ['gatling','cannon','ice','tesla'].forEach((id,i)=>{if(!g.build(i,id).ok)throw Error(id)});
          g.startWave();g.fx.clear?.();g.time=3.24;
          const ids=['crawler','sprinter','boss','riveter','armored','courier','signalman','lantern','wasp'];
          ids.forEach((id,i)=>{
            const e=new SB.Enemy(g,100+i,id,0);
            e.d=e.path.length*[.09,.17,.3,.43,.54,.64,.8,.34,.66][i];
            Object.assign(e,{walk:2.8,abilityTime:3.24,anim:2.1,signalT:1.1,stompT:4.8});
            if(id==='courier')e.hp*=.4;
            e.place();g.enemies.push(e);
          });
          const [gun,cannon,ice,tesla]=g.towers;
          const fx=g.fx, enemies=g.enemies;
          g.projectiles.fireShell(cannon,enemies[2],cannon.x,cannon.y-38);
          g.projectiles.update(.17);
          g.projectiles.fireBullet(gun,enemies[1],gun.x,gun.y-35);
          fx.arc([{x:tesla.x,y:tesla.y-58},enemies[6],enemies[8],enemies[5]]);
          fx.explosion(enemies[2].x,enemies[2].y,46);
          fx.ultimate({type:'ice',spec:'floor',x:ice.x,y:ice.y});
          const kinds=['bullet','pierce','block','alchemy','repair','ice','sky','scope','aether','automata'];
          enemies.forEach((e,i)=>fx.impact(e.x,e.y,kinds[i],0));
          fx.impact(ice.x,ice.y,'automata');fx.update(.07);
          const frozen=JSON.stringify([fx.impacts,fx.rings,fx.arcs]);
          for(const low of [true,false]){
            a.renderer.low=low;fx.density=low ? .4 : 1;
            a.renderer.drawGame(g,SB.UI);
            if(JSON.stringify([fx.impacts,fx.rings,fx.arcs])!==frozen)throw Error('render alterou os efeitos');
          }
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
        assert not errors,errors
        print(w,"OK")
        p.close()
    browser.close()
