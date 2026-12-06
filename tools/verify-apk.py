#!/usr/bin/env python3
"""Verifica o ZIP e os bytes dos arquivos reais do jogo, não marcadores Git."""
import hashlib
import pathlib
import sys
import zipfile

apk = pathlib.Path(sys.argv[1])
root = pathlib.Path(sys.argv[2] if len(sys.argv) > 2 else 'www')
metadata = {'.gitkeep', '.DS_Store', 'Thumbs.db'}
if not (root / 'index.html').is_file():
    raise SystemExit('www não preparado: index.html ausente')
with zipfile.ZipFile(apk) as z:
    bad = z.testzip()
    if bad:
        raise SystemExit('APK corrompido: ' + bad)
    names = set(z.namelist())
    count = 0
    for f in sorted(root.rglob('*')):
        if not f.is_file() or f.name in metadata:
            continue
        entry = 'assets/public/' + f.relative_to(root).as_posix()
        if entry not in names:
            raise SystemExit('Arquivo obrigatório ausente no APK: ' + entry)
        if z.read(entry) != f.read_bytes():
            raise SystemExit('Arquivo divergente no APK: ' + entry)
        count += 1
    print(f'APK validado: {count} arquivos do jogo idênticos.')
print('SHA256:', hashlib.sha256(apk.read_bytes()).hexdigest())
