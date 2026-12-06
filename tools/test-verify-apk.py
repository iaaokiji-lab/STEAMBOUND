#!/usr/bin/env python3
import pathlib, subprocess, sys, tempfile, zipfile

script = pathlib.Path(__file__).with_name('verify-apk.py')
with tempfile.TemporaryDirectory() as tmp:
    root = pathlib.Path(tmp) / 'www'
    root.mkdir()
    (root / 'index.html').write_bytes(b'<html>test</html>')
    (root / '.gitkeep').write_bytes(b'')
    apk = pathlib.Path(tmp) / 'test.apk'
    for data, expected in [(b'<html>test</html>', True), (b'wrong', False), (None, False)]:
        with zipfile.ZipFile(apk, 'w') as z:
            if data is not None:
                z.writestr('assets/public/index.html', data)
        r = subprocess.run([sys.executable, str(script), str(apk), str(root)], capture_output=True)
        if (r.returncode == 0) != expected:
            raise SystemExit('Regressão na verificação de APK')
print('Testes: .gitkeep ignorado; conteúdo divergente e arquivo real ausente detectados.')
