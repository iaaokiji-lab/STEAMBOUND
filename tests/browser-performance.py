"""Marco 01.E: Chromium real, mouse/teclado, toque, FPS e heap.
Execute na raiz do repositório: python tests/browser-performance.py
Opcional: --root para um diretório web equivalente extraído do APK de QA.
Os números são medições do ambiente, não certificação de um aparelho Android.
"""
import argparse
import functools
import json
import math
import platform
import shutil
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from playwright.sync_api import expect, sync_playwright


class StaticFiles(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def percentile(values, p):
    return sorted(values)[max(0, math.ceil(len(values) * p) - 1)]


def metrics(session):
    m = {x["name"]: x["value"] for x in session.send("Performance.getMetrics")["metrics"]}
    return {k: m.get(k) for k in ("JSHeapUsedSize", "JSHeapTotalSize", "Nodes", "Documents")}


def summary(sample):
    intervals = sample.pop("intervals")
    assert len(intervals) >= 5 and sample["elapsed_ms"] >= 7500, "Amostra de FPS insuficiente"
    return {
        **sample,
        "frames": len(intervals),
        "fps": round(1000 * len(intervals) / sum(intervals), 2),
        "p50_ms": round(percentile(intervals, .50), 2),
        "p95_ms": round(percentile(intervals, .95), 2),
        "p99_ms": round(percentile(intervals, .99), 2),
        "over_50ms": sum(x > 50 for x in intervals),
    }


def sample_frames(page):
    return summary(page.evaluate("""() => new Promise((resolve, reject) => {
      const intervals = [];
      let begin, last, peak = 0, longTasks = [];
      const obs = new PerformanceObserver(list => longTasks.push(...list.getEntries().map(e=>e.duration)));
      obs.observe({entryTypes:['longtask']});
      const watchdog = setTimeout(() => { obs.disconnect(); reject(Error('Sem amostra rAF suficiente')); }, 22000);
      function tick(t) {
        if (begin === undefined) begin = last = t;
        else { intervals.push(t-last); last=t; }
        peak = Math.max(peak, SB.App.game.enemies.length);
        if (t-begin < 8000) requestAnimationFrame(tick);
        else {
          clearTimeout(watchdog);
          longTasks.push(...obs.takeRecords().map(e=>e.duration)); obs.disconnect();
          resolve({intervals, elapsed_ms:t-begin, long_tasks:longTasks.length,
                   peak_enemies:peak, paused:SB.App.paused,
                   quality:SB.Save.data.settings.quality, dpr:SB.App.renderer.dpr});
        }
      }
      requestAnimationFrame(tick);
    })"""))


def run_case(browser, url, out, name, width, height, touch, dpr, cpu):
    context = browser.new_context(viewport={"width":width,"height":height},
                                  has_touch=touch, is_mobile=touch, device_scale_factor=dpr)
    page = context.new_page()
    page.set_default_timeout(15000)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    session = context.new_cdp_session(page)
    session.send("Performance.enable")
    press = lambda selector: page.locator(selector).tap() if touch else page.locator(selector).click()
    def shot(label):
        page.screenshot(path=out / f"{name}-{label}.png", timeout=20000)
    try:
        page.goto(url)
        expect(page.locator("#btn-play")).to_be_visible()
        page.wait_for_function("SB.App.game && SB.UI")
        # active pode estar em "activating"; ready sozinho também não prova controle.
        # Navegação nova (não reload do documento inicialmente não controlado).
        print(f"{name}: aguardando SW ativado", flush=True)
        page.wait_for_function(
            "navigator.serviceWorker.getRegistration().then(r=>r?.active?.state==='activated')",
            timeout=60000)
        page.goto(url + "index.html")
        if not page.evaluate("!!navigator.serviceWorker.controller"):
            page.goto(url + "index.html?qa=controlled")
        page.wait_for_function("navigator.serviceWorker.controller?.state==='activated'", timeout=15000)
        print(f"{name}: SW real controla a página", flush=True)
        shot("menu")
        # Fixture explicitamente controlada: setor final, três torres reais, onda 7 (checkpoint de QA).
        # Não modifica o save real de usuário: contextos novos e independentes.
        page.evaluate("""() => {
          SB.Save.markIntroSeen();
          for (const m of SB.WORLD_ONE.slice(0,3)) SB.Save.data.levels[m.id]={done:true,stars:2};
          SB.Save.commit();
          SB.App.levelId=SB.WORLD_ONE[3].id; SB.App.startLevel();
          SB.App.game.econ.scrap=900;
        }""")
        page.wait_for_function("SB.App.renderer.useHall && !SB.App.renderer.dirty")
        press("#tower-bar button:first-child")
        point = page.evaluate("""() => {
          const s=SB.App.game.map.slots[0]; return SB.App.renderer.toScreen(s.x,s.y-15);
        }""")
        if touch:
            page.touchscreen.tap(point["x"], point["y"])
        else:
            page.mouse.click(point["x"], point["y"])
        page.wait_for_function("SB.App.game.towers.length===1")
        page.evaluate("""() => {
          const g=SB.App.game;
          for (const [slot,type] of [[1,'cannon'],[2,'tesla']])
            if(!g.build(slot,type).ok) throw Error('Fixture de torre inválida');
          SB.UI.armed=null; g.deselect();
        }""")
        page.wait_for_function("SB.Save.data.run?.towers.length===3")
        print(f"{name}: três torres e checkpoint criados",flush=True)
        page.evaluate("SB.App.startRun({...SB.Save.data.run,nextWave:6,signalSide:0})")
        page.wait_for_function("SB.Save.data.run?.nextWave===6 && SB.App.game.towers.length===3")
        checkpoint = page.evaluate("JSON.parse(JSON.stringify(SB.Save.data.run))")
        shot("pre-onda")
        start_quality = page.evaluate("({quality:SB.Save.data.settings.quality,dpr:SB.App.renderer.dpr})")
        before = metrics(session)
        if cpu != 1:
            session.send("Emulation.setCPUThrottlingRate", {"rate":cpu})
        if touch: press("#btn-wave")
        else: page.keyboard.press("n")
        page.wait_for_function("SB.App.game.enemies.length>0")
        print(f"{name}: onda iniciada; amostrando rAF",flush=True)
        result = sample_frames(page)
        after = metrics(session)
        session.send("Emulation.setCPUThrottlingRate", {"rate":1})
        assert result["peak_enemies"] > 0 and not result["paused"], result
        shot("combate")
        if touch: press("#btn-pause")
        else: page.keyboard.press("p")
        page.wait_for_function("SB.App.paused")
        shot("pausa")
        if touch: press("#pause-resume")
        else: page.keyboard.press("Escape")
        page.wait_for_function("!SB.App.paused")
        # Simulação explícita de perda de foco; Home/Voltar reais são do smoke Android.
        page.evaluate("window.dispatchEvent(new Event('blur'))")
        page.wait_for_function("SB.App.paused")
        # O save é o checkpoint entre ondas, não o estado volátil durante uma onda.
        print(f"{name}: verificando retomada offline",flush=True)
        context.set_offline(True)
        page.reload()
        expect(page.locator("#btn-continue")).to_be_visible()
        press("#btn-continue")
        page.wait_for_function("SB.App.state==='playing' && SB.App.game.towers.length===3")
        resumed = page.evaluate("SB.App.game.serialize()")
        for k in ("mapId","nextWave","towers","scrap","integrity"):
            assert resumed[k] == checkpoint[k], (k,resumed[k],checkpoint[k])
        shot("retomada-offline")
        assert not errors, errors
        report = {"case":name,"viewport":[width,height],"touch":touch,"device_scale_factor":dpr,
                  "cpu_throttle":cpu, "map":checkpoint["mapId"], "checkpoint_next_wave":checkpoint["nextWave"],
                  "start_quality":start_quality, **result,
                  "memory_before":before,"memory_after":after,
                  "checkpoint_offline":"PASS","input":"PASS","blur_simulated":"PASS"}
        print("PERF "+json.dumps(report,ensure_ascii=False),flush=True)
        return report
    except Exception:
        try: shot("falha")
        except Exception: pass
        raise
    finally:
        context.close()


def main():
    parser=argparse.ArgumentParser()
    parser.add_argument("--root",type=Path,default=Path("."))
    parser.add_argument("--out",type=Path,default=Path("browser-out/performance"))
    args=parser.parse_args()
    args.out.mkdir(parents=True,exist_ok=True)
    chrome=shutil.which("google-chrome") or shutil.which("chromium")
    with ThreadingHTTPServer(("127.0.0.1",0),functools.partial(StaticFiles,directory=str(args.root))) as server:
        threading.Thread(target=server.serve_forever,daemon=True).start()
        url=f"http://127.0.0.1:{server.server_port}/"
        with sync_playwright() as pw:
            browser=pw.chromium.launch(executable_path=chrome,headless=True)
            report={"browser":browser.version,"platform":platform.platform(),"cases":[]}
            try:
                for case in [
                    ("desktop",1366,768,False,1,1),
                    ("mobile",800,360,True,2,1),
                    ("mobile-cpu4x",800,360,True,2,4),
                ]:
                    report["cases"].append(run_case(browser,url,args.out,*case))
            finally:
                (args.out/"performance.json").write_text(json.dumps(report,indent=2),encoding="utf-8")
                browser.close()
        server.shutdown()


if __name__=="__main__":
    main()
