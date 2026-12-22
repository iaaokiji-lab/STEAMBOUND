"""Regressão por toque no Chrome. Executar na raiz após npm run www."""
import functools
import shutil
import threading
import subprocess
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from playwright.sync_api import expect, sync_playwright


class StaticFiles(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


OUT = Path("browser-out")
OUT.mkdir(exist_ok=True)


def drag(page, session, x, y, dx, dy):
    def send(kind, points):
        session.send("Input.dispatchTouchEvent", {"type": kind, "touchPoints": points})
    send("touchStart", [{"x": x, "y": y}])
    for step in range(1, 11):
        send("touchMove", [{"x": x + dx * step / 10, "y": y + dy * step / 10}])
        page.wait_for_timeout(24)
    send("touchEnd", [])


def assert_atlas_layout(page):
    # to_be_visible() sozinho permite controles parcialmente cortados ou fora da tela.
    page.evaluate("""() => {
      const layout = document.querySelector('.atlas-layout');
      const card = document.querySelector('.atlas-layout .brief-card');
      const scroll = document.querySelector('#brief-scroll');
      if (layout.scrollHeight > layout.clientHeight + 1 || card.scrollHeight > card.clientHeight + 1)
        throw Error('Atlas/briefing externo com overflow');
      if (scroll.clientHeight < 30) throw Error('Descrição sem área de leitura');
      const chart = document.querySelector('#atlas-chart').getBoundingClientRect();
      for (const n of document.querySelectorAll('#atlas-nodes button')) {
        const r = n.getBoundingClientRect();
        if (r.left < chart.left - 1 || r.right > chart.right + 1 ||
            r.top < chart.top - 1 || r.bottom > chart.bottom + 1)
          throw Error('Marcador cortado: ' + n.textContent);
      }
      for (const n of document.querySelectorAll('#brief-start, .brief-actions [data-go="menu"], #atlas-toggle')) {
        const r = n.getBoundingClientRect();
        if (r.top < 0 || r.bottom > innerHeight || r.left < 0 || r.right > innerWidth || r.height < 44)
          throw Error('Controle fora da tela ou alvo pequeno: ' + n.textContent);
        if (!n.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))
          throw Error('Controle encoberto: ' + n.textContent);
      }
    }""")

def diary_gestures(page, session):
    find = page.locator
    tap = lambda selector: find(selector).tap()
    idle = lambda: page.wait_for_function("!document.querySelector('.diary-turn')")
    counter = find('#diary-count')
    # Todos os capítulos da capa devem caber ao abrir, inclusive no modo compacto.
    assert find('.diary-foreword').evaluate('n=>n.scrollHeight<=n.clientHeight+1')
    tap('.diary-row:nth-child(2)')
    expect(find('#diary-catalog')).to_be_visible()
    assert find('#catalog-entries .unseen').count()==9
    assert 'Triturador' not in find('#diary-catalog').inner_text()
    page.keyboard.press('ArrowRight')
    assert page.evaluate('SB.Native.handleBack()')=='diary-index'
    expect(counter).to_have_text('01 / 32')
    tap('#diary-search')
    tap('#catalog-tabs button:nth-child(2)')
    assert find('.catalog-item').count()==13
    tap('.catalog-item:nth-child(8)')
    idle()
    expect(counter).to_have_text('09 / 32')
    expect(find('#diary-page h3')).to_have_text('Câmara Glacial')
    paper=find('#diary-page .diary-paper')
    scroll=paper.evaluate('n=>{n.scrollTop=68;return n.scrollTop}')
    box=find('#diary-page').bounding_box()
    x=box['x']+box['width']*.89
    y=box['y']+box['height']*.78
    drag(page,session,x,y,-box['width']*.09,1)
    idle()
    expect(counter).to_have_text('09 / 32')
    assert paper.evaluate('n=>n.scrollTop')==scroll
    drag(page,session,x,y,-box['width']*.46,3)
    idle()
    expect(counter).to_have_text('10 / 32')
    drag(page,session,box['x']+box['width']*.12,box['y']+40,box['width']*.4,1)
    idle()
    expect(counter).to_have_text('09 / 32')
    expect(find('#plate')).not_to_be_visible()
    tap('#diary-search')
    expect(find('.catalog-item[aria-current]')).to_contain_text('Câmara Glacial')
    tap('#catalog-tabs button:last-child')
    assert find('#catalog-entries .unseen').count()==4
    tap('.catalog-item:last-child')
    idle()
    expect(counter).to_have_text('32 / 32')
    expect(find('#diary-next')).to_be_disabled()
    expect(find('#diary-page h3')).to_have_text('Folha por preencher')
    page.emulate_media(reduced_motion='reduce')
    try:
        tap('#diary-cover')
        assert find('.diary-turn').count()==0
        expect(counter).to_have_text('01 / 32')
        expect(find('#diary-prev')).to_be_disabled()
        drag(page,session,x,y,-box['width']*.45,0)
        expect(counter).to_have_text('02 / 32')
        tap('#diary-cover')
    finally:
        page.emulate_media(reduced_motion='no-preference')


def exercise(page, width, height):
    session = page.context.new_cdp_session(page)
    find = page.locator
    tap = lambda css: find(css).tap()
    shot = lambda name: page.screenshot(path=OUT / f"{width}x{height}-{name}.png")
    page.set_default_timeout(6500)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(URL)
    expect(find("#btn-play")).to_be_visible()
    shot("menu")
    tap("#btn-command")
    expect(find("#cab-progress")).to_contain_text("0/4")
    page.wait_for_function("document.querySelector('.cab-view img').naturalWidth > 0")
    shot("comando")
    tap("#edit-engineer")
    find("#engineer-name").fill("Luz")
    find("#engineer-gender").select_option("feminine")
    tap("#engineer-form [type=submit]")
    expect(find("#cab-name")).to_contain_text("Luz")
    tap("#cab-shop")
    tap('#screen-workshop [data-go="menu"]')
    expect(find("#screen-command")).to_be_visible()
    tap("#cab-diary")
    page.evaluate("SB.Native.handleBack()")
    expect(find("#screen-command")).to_be_visible()
    tap("#leave-command")

    tap('[data-go="workshop"]')
    assert find("#ws-towers .entry").count() == 12
    catalog = page.evaluate("Object.values(SB.Forge.book).map(t => [t.name, Object.values(t.paths).map(p => p.name).join(' / ')])")
    for row, (name, choices) in zip(find("#ws-towers .entry").all_text_contents(), catalog):
        assert name in row and row.endswith("Nível III · " + choices), row
    tap('#screen-workshop [data-go="menu"]')
    tap('[data-go="credits"]')
    tap('#screen-credits [data-go="menu"]')
    tap('[data-go="codex"]')
    if width in (533,800):
        diary_gestures(page,session)
    tap("#diary-towers")
    page.wait_for_function("!document.querySelector('.diary-turn')")
    paper = find("#diary-page .diary-paper")
    if paper.evaluate("n => n.scrollHeight > n.clientHeight + 20"):
        box = paper.bounding_box()
        drag(page, session, box["x"] + box["width"] / 2, box["y"] + box["height"] * .83,
             0, -box["height"] * .6)
        page.wait_for_function("document.querySelector('#diary-page .diary-paper').scrollTop > 0")
    for _ in range(3):
        tap("#diary-next")
        page.wait_for_function("!document.querySelector('.diary-turn')")
    expect(find("#diary-page img")).to_be_visible()
    page.wait_for_function("document.querySelector('#diary-page img')?.naturalWidth > 0")
    assert "condenser.webp" in find("#diary-page img").get_attribute("src")
    shot("diario")
    tap("#diary-page .diary-art")
    expect(find("#plate")).to_be_visible()
    tap("#plate button")
    assert page.evaluate("""() => {
      document.querySelector('#diary-next').click();
      return document.querySelectorAll('.diary-turn .diary-sheet').length === 1 &&
             document.querySelectorAll('.diary-turn .diary-face').length === 2 &&
             document.querySelector('#diary-next').disabled;
    }""")
    page.wait_for_function("!document.querySelector('.diary-turn')")
    assert "beacon.webp" in find("#diary-page img").get_attribute("src")
    tap("#diary-prev")
    page.wait_for_function("!document.querySelector('.diary-turn')")
    assert "condenser.webp" in find("#diary-page img").get_attribute("src")
    for idx in range(5, 12):
        for _ in range(2 if idx == 5 else 1):
            tap("#diary-next")
            page.wait_for_function("!document.querySelector('.diary-turn')")
        page.wait_for_function("document.querySelector('#diary-page img')?.naturalWidth === 1200")
        identifier = page.evaluate("i=>SB.Forge.ids[i]", idx)
        assert find("#diary-page img").get_attribute("src").endswith("/"+identifier+".webp")
        expect(find("#diary-page .diary-technical")).to_be_visible()
        expect(find("#diary-page h3")).to_have_text(catalog[idx][0])
        if idx in (5, 11):
            tap("#diary-page .diary-art")
            page.wait_for_function("document.querySelector('#plate img').naturalWidth === 1200")
            assert find("#plate img").get_attribute("src").endswith("/"+identifier+".webp")
            shot("prancha-"+str(idx+1))
            tap("#plate button")
            tap("#diary-page .diary-technical")
            page.wait_for_function("document.querySelector('#plate img').naturalHeight === 840")
            assert find("#plate img").get_attribute("src").startswith("data:image/png;base64,")
            tap("#plate button")
    if width == 533:
        tap("#codex-story")
        page.wait_for_function("SB.UI.storyVideo?.currentTime > 0")
        page.evaluate("SB.UI.storyVideo.playbackRate = 8")
        expect(find("#screen-codex")).to_be_visible(timeout=30000)
        assert page.evaluate("SB.UI.storyVideo == null")
        # Restaurar o estado de primeira partida para testar o botão Jogar abaixo.
        page.evaluate("SB.Save.data.seen.intro = false")
        page.route("**/cinematic-intro.mp4", lambda route: route.abort())
        try:
            tap("#codex-story")
            expect(find("#story-next")).to_have_text("Continuar")
            assert page.evaluate("SB.UI.storyVideo == null")
            tap("#story-skip")
            expect(find("#screen-codex")).to_be_visible()
        finally:
            page.unroute("**/cinematic-intro.mp4")
        page.evaluate("SB.Save.data.seen.intro = false")
    tap('#screen-codex [data-go="menu"]')

    tap('#screen-menu [data-go="settings"]')
    tap('[data-go="profiles"]')
    page.evaluate("localStorage.setItem('steambound.cloud.guest', '{'); SB.CloudUI.render()")
    expect(find("#cloud-status")).to_contain_text("ilegível")
    assert find("#cloud-create").is_hidden()
    tap("#profile-export")
    assert find("#profile-backup").evaluate("e => e.readOnly && e.selectionEnd === e.value.length")
    find("#cloud-secret").focus()
    page.set_viewport_size({"width": width, "height": 180})
    page.wait_for_function("document.querySelector('#screen-profiles').classList.contains('compact')")
    page.wait_for_function("""() => {
      const r = document.querySelector('#cloud-secret').getBoundingClientRect();
      return r.top >= 0 && r.bottom <= innerHeight;
    }""")
    assert page.evaluate("Array.from(document.querySelectorAll('.profile-fields')).every(e=>e.scrollWidth<=e.clientWidth+1)")
    page.set_viewport_size({"width": width, "height": height})
    tap("#cloud-unlink")
    tap("#modal-ok")
    page.context.set_offline(True)
    try:
        tap("#cloud-create")
        expect(find("#cloud-status")).to_contain_text("Sem conexão")
        page.evaluate("SB.CloudUI.render()")
        expect(find("#cloud-status")).to_contain_text("Criação sem confirmação")
    finally:
        page.context.set_offline(False)
    tap("#cloud-unlink")
    tap("#modal-ok")
    # Adia só a resposta da rede e sai enquanto a restauração está pendente.
    page.evaluate("""() => { SB.Cloud.read = () => new Promise(resolve => {
      window.finishRead = () => resolve({backup: SB.Save.exportProgress(), revision: 1});
    }); }""")
    find("#profile-name").fill("Campanha recuperada")
    find("#cloud-secret").fill("SB1-" + "a" * 64)
    tap("#cloud-restore")
    tap('#screen-profiles [data-go="settings"]')
    tap('#screen-settings [data-go="menu"]')
    tap("#btn-play")
    expect(find("#screen-story")).to_be_visible()
    page.wait_for_function("SB.UI.storyVideo?.currentTime > 0")
    tap("#story-next")
    expect(find("#story-next")).to_have_text("Retomar")
    assert page.evaluate("SB.UI.storyVideo.paused")
    tap("#story-next")
    page.wait_for_function("!SB.UI.storyVideo.paused")
    tap("#story-skip")
    assert page.evaluate("SB.UI.storyVideo == null")
    assert page.evaluate("SB.Save.data.seen.intro")
    expect(find("#screen-brief")).to_be_visible()
    assert_atlas_layout(page)
    expect(find("#atlas-nodes button")).to_have_count(4)
    expect(find("#sector-switch")).to_have_count(0)
    expect(find(".atlas-regional-scene")).to_be_visible()
    assert find(".atlas-regional-scene").get_attribute("preserveAspectRatio") == "xMidYMid meet"
    assert find(".atlas-regional-scene").get_attribute("viewBox") == "0 0 1894 800"
    expect(find("[data-region-pin]")).to_have_count(4)
    expect(find("[data-world-pin]")).to_have_count(4)
    expect(find("[data-world-pin][data-state=locked]")).to_have_count(4)
    expect(find("[data-region-pin][data-state=locked]")).to_have_count(3)
    initial = page.evaluate("SB.App.levelId")
    find("[data-region-pin]").nth(1).dispatch_event("click")
    assert page.evaluate("SB.App.levelId") == initial
    expect(find("[data-region-pin].selected")).to_have_count(1)
    expect(find(".regional-fx")).to_have_count(2)
    assert find(".atlas-regional-scene image").first.get_attribute("href").endswith("regional-bg.webp")
    assert find(".regional-decor").get_attribute("clip-path") == "url(#atlas-region-art-clip)"
    assert find(".regional-train image").count() == 4
    assert find('[data-atlas-frame="smoke"]').count() == 12
    assert find('[data-atlas-frame="water"]').count() == 4
    page.evaluate("""async () => { await Promise.all([...document.querySelectorAll('.atlas-regional-scene image')].map(async n => { const img = new Image(); img.src = n.getAttribute('href'); await img.decode(); if (!img.naturalWidth) throw Error('Asset regional inválido'); })); }""")
    page.wait_for_function("Number(document.querySelector('.regional-train').dataset.distance) > 65")
    assert page.evaluate("""() => {
      const t = document.querySelector('.regional-train');
      const p = document.querySelector('#regional-rail-route').getPointAtLength(Number(t.dataset.distance));
      const m = t.transform.baseVal.consolidate().matrix;
      return Math.hypot(m.e-p.x,m.f-p.y) < 0.01;
    }""")
    page.emulate_media(reduced_motion="reduce")
    page.wait_for_timeout(100)
    stopped = find(".regional-train").get_attribute("transform")
    page.wait_for_timeout(150)
    assert find(".regional-train").get_attribute("transform") == stopped
    page.emulate_media(reduced_motion="no-preference")
    regional_width = find(".atlas-regional-scene").bounding_box()["width"]
    shot("atlas-regional-v4")
    expect(find("[data-post]")).to_have_count(0)
    tap("#orders summary")
    expect(find("#order-lines")).to_contain_text("60 a 80")
    shot("ordens")
    tap("#orders summary")
    tap("#atlas-zoom")
    box = find(".atlas-regional-scene").bounding_box()
    assert box["width"] > regional_width * 1.9
    drag(page,session,box["x"]+box["width"]/2,box["y"]+box["height"]/2,45,0)
    assert find(".atlas-regional-scene").bounding_box()["x"] > box["x"]
    tap("#atlas-zoom")
    expect(find("#atlas-nodes button").nth(0)).to_be_enabled()
    for i in range(1, 4):
        expect(find("#atlas-nodes button").nth(i)).to_be_disabled()
    tap("#atlas-toggle")
    expect(find("#atlas-title")).to_have_text("Vhaldria")
    expect(find("#brief-name")).to_have_text("Vhaldria")
    expect(find(".atlas-scene")).to_be_visible()
    expect(find(".atlas-regional-scene")).to_be_hidden()
    assert find(".atlas-scene").bounding_box()["width"] > regional_width
    assert find(".atlas-scene image").count() == 8
    expect(find(".world-pin[data-state=locked]")).to_have_count(3)
    find(".world-pin").nth(1).dispatch_event("click")
    expect(find("#atlas-title")).to_have_text("Vhaldria")
    assert find(".atlas-scene image").count() == 8
    page.evaluate("""async () => { await Promise.all([...document.querySelectorAll(".atlas-scene image")].map(async n => { const img = new Image(); img.src = n.getAttribute("href"); await img.decode(); if (!img.naturalWidth) throw Error("Imagem do atlas inválida"); })); }""")
    assert find(".atlas-scene").get_attribute("preserveAspectRatio") == "xMidYMid meet"
    page.emulate_media(reduced_motion="reduce")
    assert find(".atlas-balloon").evaluate("n => getComputedStyle(n).animationName") == "none"
    assert find(".atlas-train").count() == 0
    page.emulate_media(reduced_motion="no-preference")
    assert find(".atlas-balloon").evaluate("n => getComputedStyle(n).animationName") != "none"
    shot("atlas-mundos-v2")
    expect(find("#brief-start")).to_have_text("Abrir mundo")
    assert_atlas_layout(page)
    expect(find("#atlas-nodes button").nth(1)).to_be_disabled()
    tap("[data-world-pin='0'] .pin-hit")
    expect(find("#atlas-title")).to_have_text("Mundo 1 · Linha de Ferrugem")
    expect(find(".atlas-scene")).to_be_hidden()
    expect(find(".atlas-regional-scene")).to_be_visible()
    tap("#atlas-toggle")
    tap("#brief-start")
    expect(find("#atlas-title")).to_have_text("Mundo 1 · Linha de Ferrugem")
    expect(find("#brief-start")).to_have_text("Iniciar Defesa")
    assert_atlas_layout(page)
    shot("atlas")
    tap("#brief-start")
    page.wait_for_function("SB.App.renderer.useYard && !SB.App.renderer.dirty")
    assert page.evaluate("""() => {
      const r = SB.App.renderer;
      return r.toScreen(-43,413).x >= 0 && r.toScreen(820,430).y < document.querySelector('#hud-bottom').getBoundingClientRect().top &&
             r.toScreen(890,85).y > document.querySelector('#hud-top').getBoundingClientRect().bottom;
    }""")
    # Compare the actual bright lip against the dark vertical face, on the
    # cached painting without units. The 0.9.15 lip was ~12 px lower at 1280.
    edges = page.evaluate("""() => {
      const r=SB.App.renderer, c=r.far.getContext('2d');
      const px=x=>Math.round(r.toScreen(x,0).x*r.dpr);
      const py=y=>Math.round(r.toScreen(0,y).y*r.dpr);
      return [[-8,27],[75,132],[185,260],[650,750]].map(([a,b])=>{
        const w=px(b)-px(a), top=py(402), h=py(426)-top;
        const data=c.getImageData(px(a),top,w,h).data;
        const lum=Array.from({length:h},(_,i)=>{
          let sum=0;
          for(let x=0;x<w;x++) sum+=data[(i*w+x)*4+1];
          return sum/w;
        });
        const drops=lum.slice(1).map((v,i)=>lum[i]-v);
        return top+1+drops.indexOf(Math.max(...drops));
      });
    }""")
    print("Borda do piso",width,edges,flush=True)
    assert max(edges)-min(edges) <= 1, edges
    shot("ferrugem")
    page.evaluate("window.finishRead()")
    page.wait_for_function("!document.querySelector('#cloud-fields').disabled")
    assert page.evaluate("SB.Save.profiles.entries.length") == 0
    tap("#tower-bar button:first-child")
    slot = page.evaluate("""() => { const s = SB.App.game.map.slots[0];
      return SB.App.renderer.toScreen(s.x, s.y - 15); }""")
    page.touchscreen.tap(slot["x"], slot["y"])
    page.wait_for_function("SB.App.game.towers.length === 1")
    page.touchscreen.tap(slot["x"], slot["y"])
    expect(find("#tower-panel")).to_be_visible()
    expect(find("#tower-panel .tp-stats em").first).to_be_visible()
    shot("torre")
    tap('[data-act="close"]')
    tap("#btn-wave")
    page.wait_for_function("SB.App.game.enemies.length > 0")
    page.wait_for_function("SB.App.game.enemies.some(e => e.d >= 18)")
    shot("primeira-onda")
    page.wait_for_function("SB.App.game.enemies.some(e => e.d >= 76)")
    shot("apos-mina")
    tap("#btn-speed")
    tap("#btn-pause")
    tap("#pause-menu")
    page.keyboard.press("p")
    assert page.evaluate("SB.App.paused")
    page.keyboard.press("Escape")
    assert find("#modal").is_hidden() and page.evaluate("SB.App.paused")
    tap("#pause-menu")
    tap("#modal-ok")
    previous = page.evaluate("JSON.stringify(SB.Save.data.run)")
    tap("#btn-command")
    tap("#command-atlas")
    expect(find("#screen-brief")).to_be_visible()
    expect(find("#modal")).to_be_hidden()
    tap("#brief-start")
    expect(find("#modal-title")).to_have_text("Substituir partida?")
    tap("#modal-cancel")
    assert page.evaluate("JSON.stringify(SB.Save.data.run)") == previous
    tap('.brief-actions [data-go="menu"]')
    tap("#leave-command")
    tap("#btn-continue")
    assert page.evaluate("SB.App.game.towers.length === 1 && SB.App.game.wave === 0")
    tap("#btn-pause")
    tap("#pause-menu")

    # Perfil de teste já avançado para percorrer a interface dos setores tardios.
    page.evaluate("""() => {
      for (const m of SB.WORLD_ONE.slice(0,3)) SB.Save.data.levels[m.id] = {done:true,stars:2};
      SB.Save.clearRun(); SB.UI.showMenu();
    }""")
    tap("#btn-play")
    expect(find("#brief-sector")).to_have_text("Setor 4 de 4")
    expect(find("#atlas-nodes button.done")).to_have_count(3)
    expect(find("[data-post]")).to_have_count(3)
    shot("recuperacao")
    expect(find("#atlas-progress")).to_have_text("3/4 setores · 6/12 estrelas")
    for i in range(3):
        expect(find("#atlas-nodes button").nth(i).locator("small")).to_have_text("2/3 ★")
    expect(find("[data-region-pin][data-state=done]")).to_have_count(3)
    expect(find("[data-region-pin][data-state=open]")).to_have_count(1)
    tap("[data-region-pin=\"0\"] .pin-hit")
    expect(find("#brief-sector")).to_have_text("Setor 1 de 4")
    expect(find("[data-region-pin=\"0\"]")).to_have_class("region-pin selected")
    # Congela o relógio, alterna setores e vistas, e exige continuidade exata.
    page.wait_for_function("Number(document.querySelector('.regional-train').dataset.distance) > 70")
    page.emulate_media(reduced_motion="reduce")
    page.wait_for_timeout(100)
    rail_position = find(".regional-train").get_attribute("transform")
    for i in range(4):
        find("#atlas-nodes button").nth(i).tap()
        assert_atlas_layout(page)
        assert find(".regional-train").get_attribute("transform") == rail_position
    tap("#atlas-toggle")
    assert page.evaluate("SB.UI.railFrame == null")
    tap("#atlas-toggle")
    assert find(".regional-train").get_attribute("transform") == rail_position
    # Exercita o retorno sem teletransporte nas extremidades.
    assert page.evaluate("""() => {
      const span = document.querySelector('#regional-rail-route').getTotalLength()-130;
      SB.UI.stopRegionalRail();
      SB.UI.railTravel = span-1; SB.UI.syncRegionalRail();
      const before = Number(document.querySelector('.regional-train').dataset.distance);
      SB.UI.stopRegionalRail();
      SB.UI.railTravel = span+1; SB.UI.syncRegionalRail();
      const train = document.querySelector('.regional-train');
      return Math.abs(before-Number(train.dataset.distance)) < .01 &&
             train.getAttribute('transform').endsWith('scale(-1 1)');
    }""")
    page.emulate_media(reduced_motion="no-preference")
    # Força texto longo e confirma que a rolagem não move o mapa nem os botões.
    before = find("#brief-start").bounding_box()
    chart_before = find("#atlas-chart").bounding_box()
    stars_before = find("#brief-stars").bounding_box()
    assert stars_before["height"] > 0
    assert stars_before["y"] + stars_before["height"] <= before["y"]
    page.evaluate("""() => { const p=document.querySelector("#brief-text"); p.textContent=p.textContent.repeat(12); }""")
    assert_atlas_layout(page)
    page.evaluate("""() => { const s=document.querySelector("#brief-scroll"); s.scrollTop=s.scrollHeight; }""")
    assert find("#brief-scroll").evaluate("n => n.scrollTop") > 0
    assert before == find("#brief-start").bounding_box()
    assert chart_before == find("#atlas-chart").bounding_box()
    assert stars_before == find("#brief-stars").bounding_box()
    shot("atlas-scroll")
    tap("#atlas-nodes button:first-child")
    assert find("#brief-scroll").evaluate("n => n.scrollTop") == 0
    expect(find("#brief-sector")).to_have_text("Setor 1 de 4")
    tap("#atlas-nodes button:last-child")
    expect(find("#brief-sector")).to_have_text("Setor 4 de 4")
    tap("#brief-start")
    expect(find("#station-controls")).to_be_visible()
    assert find("#toast").inner_text() == ""
    assert find("#tower-bar button:last-child").get_attribute("aria-label")
    assert find("#tower-bar button").count() == 5
    bar = find("#tower-bar")
    overflow = bar.evaluate("n => n.scrollWidth - n.clientWidth")
    if width == 533:
        assert overflow > 2, "O cenário estreito deve exercitar a rolagem por toque"
    if overflow > 2:
        box = bar.bounding_box()
        drag(page, session, box["x"] + box["width"] * .85, box["y"] + box["height"] / 2,
             -box["width"] * .7, 0)
        page.wait_for_function("document.querySelector('#tower-bar').scrollLeft > 0")
    tap("#tower-bar button:last-child")
    assert page.evaluate("SB.UI.armed") == "beacon"
    expect(find("#btn-pause")).to_be_in_viewport()
    assert page.evaluate("SB.App.renderer.toScreen(0,400).y + 15 < document.getElementById('hud-bottom').getBoundingClientRect().top")
    shot("combate")
    page.set_viewport_size({"width": height, "height": width})
    expect(find("#orient")).to_be_visible()
    page.keyboard.press("n")
    assert page.evaluate("SB.App.game.wave") == 0
    page.set_viewport_size({"width": width, "height": height})
    expect(find("#orient")).to_be_hidden()
    tap("#btn-wave")
    for label in ("lost", "won"):
        # Exercita os controles após ambos os resultados sem esperar 31 ondas nesta suíte.
        page.evaluate(f"SB.App.game.finish({str(label == 'won').lower()})")
        expect(find("#screen-result")).to_be_visible()
        find("#result-view").evaluate("e => e.decode()")
        assert find("#result-view").evaluate("e => e.currentSrc === document.getElementById('junction-art').src")
        assert find("#result-card").evaluate("e => e.scrollWidth <= e.clientWidth + 1 && e.scrollHeight <= e.clientHeight + 1")
        assert find("#result-view").evaluate("e => e.naturalWidth > 0")
        shot("derrota" if label == "lost" else "vitoria")
        if label == "lost":
            tap("#result-again")
        else:
            expect(find("#result-title")).to_contain_text("Mundo 1 concluído")
            tap("#result-menu")
    tap("#btn-command")
    expect(find("#cab-progress")).to_contain_text("Reconquistada")
    tap("#command-atlas")
    expect(find("[data-post]")).to_have_count(4)
    shot("reconquistada")
    tap("#atlas-echo")
    expect(find("#atlas-title")).to_have_text("Ramal do Eco")
    expect(find("#atlas-nodes button")).to_have_count(2)
    expect(find("[data-sector=torre-sinal]")).to_be_disabled()
    expect(find("#brief-name")).to_have_text("Pátio da Lua")
    expect(find(".atlas-regional-scene")).to_be_hidden()
    shot("ramal")
    tap("#atlas-echo")
    tap("#atlas-toggle")
    expect(find("#brief-sub")).to_have_text("Reconquistada")
    expect(find("#atlas-nodes button:disabled")).to_have_count(2)
    tap("#atlas-nodes button:nth-child(2)")
    expect(find("#desk")).to_be_visible()
    expect(find("#desk .sheets article")).to_have_count(4)
    tap('[data-op="exit"]')
    tap("#atlas-toggle")
    tap("#atlas-back")
    expect(find("#screen-command")).to_be_visible()
    tap("#leave-command")
    page.evaluate("() => { SB.App.levelId = SB.STATION.id; SB.App.startLevel(); }")
    page.wait_for_function("SB.App.renderer.useHall && !SB.App.renderer.dirty")
    shot("estacao")
    tap("#btn-wave")
    page.wait_for_function("SB.App.game.enemies.some(e => e.d >= 18)")
    shot("patio")
    page.evaluate("""() => {
      SB.App.levelId=SB.WORLD_ONE[2].id;
      SB.App.startLevel();
      const g=SB.App.game;
      g.econ.scrap=900;
      ['condenser','tesla','beacon'].forEach((type,i)=>g.build(i,type));
      g.startWave();
    }""")
    page.wait_for_function("SB.App.renderer.useHall && document.getElementById('junction-art').naturalWidth && SB.App.game.enemies.some(e=>e.d>=70)")
    shot("ponte")
    page.evaluate("""() => {
      SB.App.levelId=SB.WORLD_ONE[3].id;
      SB.App.startLevel();
      const g=SB.App.game;
      g.econ.scrap=900;
      ['gatling','cannon','tesla'].forEach((type,i)=>g.build(i,type));
      g.startWave();
    }""")
    page.wait_for_function("SB.App.renderer.useHall && SB.App.renderer.map===SB.WORLD_ONE[3] && SB.App.game.enemies.some(e=>e.d>=70)")
    shot("entroncamento")
    # Exercise the live boss strip and its timer while the simulation is frozen.
    page.evaluate("""() => {
      SB.App.startRun(SB.Save.validate({run:{mapId:SB.MAP.id,integrity:20,nextWave:9,towers:[]}}).run);
      const g=SB.App.game;
      g.startWave();
      g.spawnEnemy('boss',9);
      const boss=g.enemies[0];
      boss.hp=boss.maxHp/2;
      boss.d=418; boss.place(); boss.stompT=1.5;
      SB.App.paused=true;
    }""")
    expect(find("#boss-percent")).to_have_text("50%")
    expect(find("#boss-impact")).to_have_text("Pisada em 2 s")
    expect(find("#boss-strip.danger")).to_be_visible()
    shot("triturador")
    page.evaluate("SB.App.startLevel()")
    expect(find("#boss-strip")).to_be_hidden()
    # Check the exact stats preview against the purchase for each tower.
    page.evaluate("""() => {
      SB.App.levelId=SB.WORLD_ONE[3].id;
      SB.App.levelId=SB.Forge.training.id;
      for (const type of SB.Forge.ids) {
        for (const key of Object.keys(SB.Forge.book[type].paths)) {
          const spec={id:key};
          SB.App.startLevel();
          const g=SB.App.game;
          g.econ.scrap=1200; g.econ.ether=60;
          g.build(0,type); g.selectSlot(0);
          for (let level=1;level<=5;level++) {
            SB.UI.update(g);
            const panel=document.getElementById('tower-panel');
            if (panel.scrollWidth > panel.clientWidth+1) throw Error('Painel cortado '+type+level);
            panel.scrollTop=panel.scrollHeight;
            if (panel.querySelector('[data-act="sell"]').getBoundingClientRect().bottom>panel.getBoundingClientRect().bottom+1)
              throw Error('Controle de venda inacessível '+type+level);
            panel.scrollTop=0;
            if (level===5) break;
            const button=panel.querySelector('[data-act="'+(level===2?'spec:'+spec.id:'up')+'"]');
            if(level===2 && !button.querySelector('small').offsetHeight) throw Error('Descrição oculta');
            const preview=panel.querySelector('.tp-stats>div:first-child em')?.textContent.split('→ ')[1];
            button.click();
            if(g.towerAt(0).level!==level+1) throw Error('Compra '+type+level);
            if (preview && preview!==SB.UI.statValues(g.towerAt(0),g.towerAt(0).stats)[0][1])
              throw Error('Dano previsto '+type+level);
          }
        }
      }
    }""")
    for killed in [False, True]:
        page.evaluate("""killed => {
          SB.App.startRun(SB.Save.validate({run:{mapId:SB.MAP.id,integrity:20,nextWave:9,towers:[]}}).run);
          const g=SB.App.game;
          g.spawnEnemy('boss',9);
          if(killed) g.enemyKilled(g.enemies[0]);
          else g.enemyLeaked(g.enemies[0]);
          g.finish(true);
        }""", killed)
        expect(find("#result-sub")).to_contain_text("caiu" if killed else "resistiu")
    page.evaluate("""() => {
      SB.App.levelId=SB.ECHO[0].id;
      SB.App.startLevel();
      SB.App.game.finish(true);
    }""")
    tap("#result-next")
    expect(find("#brief-name")).to_have_text("Torre do Sinal")
    expect(find("#atlas-progress")).to_contain_text("1/2 setores")
    tap("#brief-start")
    page.wait_for_function("SB.App.renderer.useHall && SB.App.renderer.map === SB.ECHO[1]")
    page.evaluate("""() => {
      const g=SB.App.game;
      g.waves.next=7;
      g.spawnEnemy('signalman',6);
      const boss=g.enemies[0];
      boss.d=290; boss.place(); boss.signalT=1.5;
      SB.App.paused=true;
    }""")
    expect(find("#boss-impact")).to_have_text("Sino em 2 s")
    expect(find("#boss-name")).to_have_text("O Sinaleiro")
    shot("sinaleiro")
    page.evaluate("SB.App.game.finish(true)")
    expect(find("#result-title")).to_have_text("Ramal concluído")
    expect(find("#result-next")).to_be_hidden()
    # Fixture de checkpoint real entre ondas, criada ONLINE antes de desconectar.
    page.evaluate("""() => {
      SB.App.levelId=SB.MAP.id; SB.App.startLevel();
      const g=SB.App.game; g.econ.scrap=900;
      if(!g.build(0,'gatling').ok) throw Error('Fixture offline inválida');
      SB.App.toMenu();
    }""")
    page.wait_for_function("SB.Save.data.run?.towers.length===1")
    offline_checkpoint = page.evaluate("JSON.parse(JSON.stringify(SB.Save.data.run))")
    page.evaluate("async () => { await navigator.serviceWorker.ready; }")
    page.reload()
    page.wait_for_function("!!navigator.serviceWorker.controller")
    page.context.set_offline(True)
    try:
        page.reload()
        tap("#btn-command")
        page.wait_for_function("document.querySelector('.cab-view img').naturalWidth > 0")
        tap("#leave-command")
        assert page.evaluate("""async () => { const r = await fetch("assets/images/atlas/structures.webp"); return r.ok && (await r.arrayBuffer()).byteLength > 1000; }""")
        tap('[data-go="codex"]')
        tap("#diary-towers")
        expect(find("#diary-page img")).to_be_visible()
        page.wait_for_function("document.querySelector('#diary-page img')?.naturalWidth > 0")
        tap('#screen-codex [data-go="menu"]')
        expect(find("#btn-continue")).to_be_visible()
        tap("#btn-continue")
        page.wait_for_function("SB.App.state==='playing' && SB.App.game.towers.length===1")
        resumed = page.evaluate("SB.App.game.serialize()")
        for key in ("mapId","nextWave","towers","scrap","integrity"):
            assert resumed[key] == offline_checkpoint[key], (key,resumed[key],offline_checkpoint[key])
        shot("retomada-offline")
        print(f"{width}x{height} checkpoint offline real OK",flush=True)
    finally:
        page.context.set_offline(False)
    assert not errors, errors
    print(f"{width}x{height} OK", flush=True)


def recruitment(page):
    """Retoma a segunda onda sem desbloquear setores ou repetir o prêmio."""
    page.set_default_timeout(8000)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(URL)
    page.wait_for_function("SB.App.game && SB.UI")
    page.evaluate("SB.Save.markIntroSeen(); SB.UI.showBrief(SB.MAP.id)")
    page.locator("#prologue").tap()
    expect(page.locator("#call-art")).to_be_visible()
    page.locator("#modal-ok").tap()
    page.wait_for_function("SB.App.game.map.prologue")
    expect(page.locator("#field-plan")).to_have_attribute("aria-pressed","true")
    page.locator("#field-zoom").tap()
    for card, slot in [(1, 0), (0, 2)]:
        page.locator("#tower-bar .tcard").nth(card).tap()
        xy = page.evaluate("""id=>{
            const s=SB.App.game.map.slots[id];
            return SB.App.renderer.toScreen(s.x, s.y-10);
        }""", slot)
        page.touchscreen.tap(xy["x"],xy["y"])
        assert page.evaluate("id=>!!SB.App.game.towerAt(id)",slot)
    page.locator("#field-zoom").tap()
    page.locator("#btn-wave").tap()
    advance = """()=>{
        const g=SB.App.game;
        for(let i=0;i<10000 && !g.ended && g.enemiesLeft;i++)g.update(1/60);
    }"""
    page.evaluate(advance)
    page.wait_for_function("SB.Save.data.run?.nextWave===1")
    page.reload()
    page.locator("#btn-continue").tap()
    page.wait_for_function("SB.App.game.map.prologue && SB.App.game.wave===1")
    assert page.evaluate("SB.App.game.towers.length===2 && SB.App.game.postHP===3")
    page.locator("#btn-wave").tap()
    page.evaluate(advance)
    expect(page.locator("#result-sub")).to_contain_text("+5 engrenagens")
    page.locator("#result-next").tap()
    assert page.evaluate("SB.App.levelId===SB.MAP.id && SB.availableSectors().length===1")
    assert not errors, errors
    print("Prólogo com zoom, duas construções por toque, retomada e vitória OK",flush=True)
    # Restauração de uma cópia em novo perfil, sem substituir o visitante (RPC simulado).
    page.evaluate("""() => {
      SB.Save.data.gears=17; SB.Save.commit();
      const data=JSON.parse(SB.Save.exportProgress()); data.progress.gears=123;
      SB.Cloud.read=async()=>({revision:2,backup:JSON.stringify(data)});
      SB.UI.showScreen('profiles');
    }""")
    page.locator("#profile-name").fill("Recuperado QA")
    page.locator("#cloud-secret").fill("SB1-"+"a"*64)
    page.locator("#cloud-restore").tap()
    expect(page.locator("#cloud-status")).to_contain_text("Campanha recuperada")
    assert page.evaluate("SB.Save.data.gears===123 && SB.Save.profiles.entries.length===1")
    assert page.evaluate("""() => JSON.parse(localStorage.getItem('steambound.cloud.'+SB.Save.profiles.active)).revision===2""")
    page.evaluate("SB.Save.selectProfile(''); SB.UI.renderProfiles()")
    assert page.evaluate("SB.Save.data.gears===17")
    assert not errors, errors
    print("Recuperação em novo perfil, vínculo e preservação do visitante OK",flush=True)


with ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(StaticFiles, directory=".")) as server:
    threading.Thread(target=server.serve_forever, daemon=True).start()
    URL = f"http://127.0.0.1:{server.server_port}/"
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which("google-chrome"), headless=True)
        trial = browser.new_context(viewport={"width":533,"height":320},has_touch=True,is_mobile=True)
        recruitment(trial.new_page())
        trial.close()
        for w, h in [(533, 320), (640, 320), (800, 360), (1280, 720)]:
            context = browser.new_context(viewport={"width": w, "height": h}, has_touch=True,
                                          is_mobile=True, device_scale_factor=1)
            page = context.new_page()
            try:
                exercise(page, w, h)
            except Exception:
                page.screenshot(path=OUT / f"{w}x{h}-falha.png")
                raise
            finally:
                context.close()
        # O pacote de teste precisa funcionar até sem servidor, com um perfil independente.
        portable = subprocess.check_output([sys.executable, "tools/portable-web.py"], text=True).strip()
        context = browser.new_context(viewport={"width": 800, "height": 360}, has_touch=True, offline=True)
        page = context.new_page()
        page.set_default_timeout(8500)
        errors = []
        page.on("pageerror", lambda err: errors.append(str(err)))
        page.goto(Path(portable).as_uri())
        page.locator("#btn-command").tap()
        page.wait_for_function("document.querySelector('.cab-view img').naturalWidth > 0")
        page.locator("#command-atlas").tap()
        page.wait_for_function("SB.Music.playing && SB.Music.current === 'menu'")
        page.locator("#brief-start").tap()
        page.wait_for_function("SB.UI.storyVideo?.currentTime > 0")
        page.locator("#story-skip").tap()
        page.wait_for_function("SB.Music.playing && SB.Music.current === 'battle'")
        expect(page.locator("#btn-wave")).to_be_visible()
        page.locator("#btn-wave").tap()
        page.wait_for_function("SB.App.game.wave === 1")
        assert not errors, errors
        print("HTML portátil offline até a primeira onda OK", flush=True)
        context.close()
        browser.close()
    server.shutdown()
