"""Gera um HTML de teste a partir de www/ após npm run www, sem tocar no save do jogo."""
import base64
import json
import mimetypes
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "www"
VERSION = json.loads((ROOT / "package.json").read_text())["version"]
TARGET = ROOT / "dist" / f"STEAMBOUND-{VERSION}-Web.html"


def data(path):
    mime = mimetypes.guess_type(str(path))[0]
    if not mime:
        raise ValueError(path)
    return "data:" + mime + ";base64," + base64.b64encode((SRC / path).read_bytes()).decode()


def collection(pattern):
    return json.dumps({p.stem: data(p.relative_to(SRC)) for p in sorted(SRC.glob(pattern))})


def style(match):
    css = (SRC / match[1]).read_text()
    css = re.sub(r"url\('\.\./(assets/[^']+)'\)", lambda q: "url('" + data(q[1]) + "')", css)
    return "<style>" + css + "</style>"


def script(match):
    js = (SRC / match[1]).read_text()
    if match[1] == "js/audio.js":
        js = js.replace("fetch('assets/audio/sfx/' + group + '_0' + i + '.ogg')",
                        "fetch(samples[group + '_0' + i])")
        js = "const samples=" + collection("assets/audio/sfx/*.ogg") + ";\n" + js
    elif match[1] == "js/music.js":
        music = {p.name: data(p.relative_to(SRC)) for p in sorted(SRC.glob("assets/audio/music/*.mp3"))}
        js = js.replace("'assets/audio/music/' + file", "recordings[file]")
        js = "const recordings=" + json.dumps(music) + ";\n" + js
    elif match[1] == "js/diary.js":
        js = js.replace("ASSET+model.art+'.webp'", "illustrations[model.art]")
        js = "const illustrations=" + collection("assets/images/diary/*.webp") + ";\n" + js
    elif match[1] == "js/ui.js":
        js = js.replace("assets/images/cinematic-intro.mp4", data("assets/images/cinematic-intro.mp4"))
    elif match[1] == "js/main.js":
        js = js.replace("this.registerSW();", "")
    elif match[1] in ("js/save.js", "js/cloud-ui.js"):
        js = js.replace("'steambound.", "'steambound.portable.")
    if "</script" in js.lower():
        raise ValueError(match[1])
    return "<script>" + js + "</script>"


def build():
    html = (SRC / "index.html").read_text().replace('<link rel="manifest" href="manifest.json">', "")
    html = re.sub(r'(?:href|src)="(assets/[^"]+)"', lambda m: m[0].replace(m[1], data(m[1])), html)
    html = re.sub(r'<link rel="stylesheet" href="(css/[^"]+)">', style, html)
    html = re.sub(r'<script src="(js/[^"]+)"></script>', script, html)
    if re.search(r'(?:src|href)="(?:assets|css|js)/', html):
        raise ValueError("Referência externa no HTML")
    TARGET.parent.mkdir(exist_ok=True)
    TARGET.write_text(html)
    print(TARGET)


if __name__ == "__main__":
    build()
