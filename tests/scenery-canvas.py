"""Cenários e custo de desenho em Chromium. Execute na raiz."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright
import shutil
import sys

out = Path("browser-out") / (sys.argv[1] if len(sys.argv)>1 else "cenarios")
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
        for i in range(16):
            p.evaluate("""i=>{
              const a=SB.App,m=[...SB.WORLD_ONE,...SB.Forge.extras][i];
              a.levelId=m.id;a.startLevel();a.paused=true;
              const g=a.game,r=a.renderer;
              if(g.map.id!==m.id) throw Error(m.id);
              g.time=3;SB.UI.update(g,true);SB.UI.setPlan(false);
              if(m.routes){
                const {yard,corridor}=m.routes;
                if(corridor.pts[0][1]+13-SB.Scene.archSize(m,corridor)<yard.pts[0][1]+30)
                  throw Error("arco invade plataforma");
              }
              for(const low of [true,false]){
                r.low=low;r.drawGame(g,SB.UI);
                if(!r.pump || !(r.useYard||r.useHall))throw Error("cenário ausente");
                const state=[g.time,g.integrity,g.enemies.length,g.gate].join();
                const before=r.canvas.toDataURL();
                r.drawGame(g,SB.UI);
                if(before!==r.canvas.toDataURL() || state!==[g.time,g.integrity,g.enemies.length,g.gate].join())
                  throw Error("pausa instável "+m.name);
              }
            }""",i)
            if i<4:
                p.screenshot(path=out/("%s-%s.png"%(w,i)))
        if w==800:
            print("Mediana e p95 em ms",p.evaluate("""()=>{
              const a=SB.App,r=a.renderer,g=a.game,fn=r.industry,s=[[],[]];
              for(let i=0;i<180;i++){
                g.time=i/30;r.industry=i%2?fn:()=>{};
                const b=performance.now();r.drawGame(g,SB.UI);
                if(i>=20)s[i%2].push(performance.now()-b);
              }
              r.industry=fn;
              return s.map(v=>{v.sort((a,b)=>a-b);return [v[39],v[75]]});
            }"""))
        assert not errors,errors
        print(w,"OK")
        p.close()
    browser.close()
