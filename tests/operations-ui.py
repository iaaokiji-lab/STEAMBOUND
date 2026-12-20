"""Instrumentos do HUD em Chromium. Execute na raiz."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright
import shutil
import sys

out = Path("browser-out") / (sys.argv[1] if len(sys.argv)>1 else "operacoes")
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
          const a=SB.App;a.levelId=SB.Forge.training.id;a.startLevel();
          a.paused=false;a.game.econ.scrap=500;SB.UI.update(a.game,true);
        }""")
        p.locator('#wave-intel').tap()
        assert p.locator('#wave-manifest').is_visible()
        assert p.locator('#manifest-groups li').count()>0
        assert p.locator('#manifest-title').inner_text().lower().startswith('próxima onda')
        p.screenshot(path=out/("%s-onda.png"%w))
        p.locator('#manifest-close').tap()
        assert not p.locator('#wave-manifest').is_visible()
        if p.locator('#tower-scroll').is_visible():
            p.locator('#tower-scroll').tap()
            assert p.locator('#tower-bar').evaluate('e=>e.scrollLeft')>0
            p.locator('#tower-bar').evaluate('e=>e.scrollLeft=0')
        p.locator('#tower-bar button').first.tap()
        p.locator('#build-status').wait_for(state='visible')
        assert p.locator('#tower-bar button').first.get_attribute('aria-pressed')=='true'
        p.screenshot(path=out/("%s-montagem.png"%w))
        p.evaluate('SB.App.game.econ.scrap=0;SB.UI.update(SB.App.game,true)')
        assert 'Faltam' in p.locator('#build-detail').inner_text()
        p.locator('#build-cancel').tap()
        assert not p.locator('#build-status').is_visible()
        p.evaluate("""()=>{
          const a=SB.App,g=a.game;g.econ.scrap=10000;
          const t=g.build(0,'gatling').tower;
          t.work=2;g.selectSlot(0);SB.UI.update(g,true);
          const state=document.querySelector('.tp-state');
          if(!state.textContent.includes('Montagem')) throw Error('montagem oculta');
          t.work=0;t.fault=3;SB.UI.update(g,true);
          if(!state.textContent.includes('Falha')) throw Error('falha oculta');
          t.fault=0;g.deselect();SB.UI.update(g,true);
        }""")
        p.locator('#wave-intel').tap()
        p.locator('#btn-pause').tap()
        assert not p.locator('#wave-manifest').is_visible()
        p.locator('#pause-resume').tap()
        p.locator('#btn-wave').tap()
        p.locator('#wave-intel').tap()
        assert '2/' in p.locator('#manifest-title').inner_text()
        p.locator('#manifest-close').tap()
        for won in [True,False]:
            p.evaluate("""won=>{
              const a=SB.App,g=a.game; a.paused=true;
              // Use a campaign sector with the real report fields and narrative.
              a.levelId=SB.WORLD_ONE[1].id;a.startLevel();a.paused=true;
              const m=a.game;
              SB.UI.showResult({won,stars:2,wave:won?m.waves.total:3,integrity:14,maxIntegrity:20,scrap:412,ether:5,kills:32,postSaved:true,postReward:true},5);
            }""",won)
            assert p.locator('#result-report').is_visible()
            assert p.locator('#result-report-title').inner_text().lower()==('relatório de vitória' if won else 'relatório da defesa')
            assert p.locator('#result-card').evaluate('e=>e.scrollHeight<=e.clientHeight+1 && e.scrollWidth<=e.clientWidth+1')
            assert p.locator('#result-again').is_visible()
            p.wait_for_timeout(450)
            p.screenshot(path=out/("%s-%s.png"%(w,'vitoria' if won else 'derrota')))
        assert not errors,errors
        print(w,"OK")
        p.close()
    browser.close()
