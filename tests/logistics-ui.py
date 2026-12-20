"""Oficina e Armazém em Chromium. Execute na raiz."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright
import shutil
import sys

out = Path("browser-out") / (sys.argv[1] if len(sys.argv)>1 else "logistica")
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
        p.evaluate("SB.UI.go('workshop')")
        p.locator('#ws-tabs [data-ws=cargo]').tap()
        p.locator('#ws-cargo').wait_for(state='visible')
        assert p.locator('.log-head strong').inner_text()=='5 / 24'
        p.screenshot(path=out/("%s-armazem.png"%w))
        p.locator('#ws-tabs [data-ws=production]').tap()
        p.locator('#ws-production [data-key=mechanical]').tap()
        assert p.evaluate("SB.Save.data.logistics.stock.mechanical")==1
        assert p.locator('#ws-production [data-key=electrical]').is_disabled()
        p.evaluate("""()=>{
          SB.Save.recordResult(SB.WORLD_ONE[0].id,{won:true,wave:5,stars:3,integrity:20,postSaved:true});
          SB.UI.renderWorkshop();
        }""")
        p.locator('#ws-production [data-key=electrical]').tap()
        assert p.evaluate("SB.Save.data.logistics.queue.length")==1
        p.locator('#ws-production [data-logistics=cancel]').scroll_into_view_if_needed()
        p.screenshot(path=out/("%s-fila.png"%w))
        p.locator('#ws-production [data-logistics=cancel]').tap()
        assert p.evaluate("SB.Save.data.logistics.stock.mechanical")==1
        p.locator('#ws-tabs [data-ws=cargo]').tap()
        p.locator('#ws-cargo [data-logistics=expand]').tap()
        assert p.locator('.log-head strong').inner_text().endswith('/ 40')
        p.reload()
        p.wait_for_function('window.SB?.App?.game')
        p.evaluate("SB.UI.go('workshop')")
        p.locator('#ws-tabs [data-ws=cargo]').tap()
        assert p.locator('.log-head strong').inner_text().endswith('/ 40')
        assert p.locator('#ws-cargo').evaluate('e=>e.scrollWidth<=e.clientWidth+1')
        p.screenshot(path=out/("%s-ampliado.png"%w))
        assert not errors,errors
        print(w,"OK")
        p.close()
    browser.close()
