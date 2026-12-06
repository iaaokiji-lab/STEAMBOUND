"""Retorna o centro da linha visível correspondente a um botão na captura Android."""
import csv
import re
import sys
import unicodedata
from collections import defaultdict


def normalize(text):
    text = unicodedata.normalize("NFKD", text.casefold())
    return " ".join(re.findall(r"[a-z0-9]+", "".join(
        char for char in text if not unicodedata.combining(char)
    )))


with open(sys.argv[1], encoding="utf-8", newline="") as source:
    lines = defaultdict(list)
    for row in csv.DictReader(source, delimiter="\t"):
        if row["level"] == "5" and row["text"].strip():
            key = tuple(row[field] for field in ("page_num", "block_num", "par_num", "line_num"))
            lines[key].append(row)

expected = normalize(sys.argv[2])
matches = []
length = len(expected.split())
for words in lines.values():
    for start in range(len(words) - length + 1):
        window = words[start:start + length]
        if normalize(" ".join(word["text"] for word in window)) == expected:
            matches.append(window)
if len(matches) != 1:
    sys.exit(1)

bounds = [tuple(int(word[key]) for key in ("left", "top", "width", "height")) for word in matches[0]]
left = min(x for x, y, w, h in bounds)
top = min(y for x, y, w, h in bounds)
right = max(x + w for x, y, w, h in bounds)
bottom = max(y + h for x, y, w, h in bounds)
print((left + right) // 2, (top + bottom) // 2)
