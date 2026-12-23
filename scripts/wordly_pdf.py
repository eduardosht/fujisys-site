"""Rebuild the Wordly site PDFs and optionally sync the same bytes into Flutter.
Requires Python 3 + reportlab. Run with scripts/wordly_pdf.py [path/to/assets/legal].
"""
import json
import shutil
import sys
from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.utils import simpleSplit
from reportlab.pdfgen.canvas import Canvas

root = Path(__file__).resolve().parents[1]
docs = json.loads((root / 'src/products/wordly/legal-v1.json').read_text())
out = root / 'public/wordly/legal'
out.mkdir(exist_ok=True)
ink = '#242720'
muted = '#53564D'
bold, normal = "Helvetica-Bold", "Helvetica"
width, height = 480, 804


def label(x, y, text, size, font=normal, color=ink):
    c.setFillColor(HexColor(color))
    c.setFont(font, size)
    c.drawString(x, height - y, text)


for key in ['terms', 'privacy']:
    document = docs[key]
    file = out / document['file']
    c = Canvas(str(file), pagesize=(width, height), invariant=True)
    c.setTitle(document['title'] + ' | Wordly')
    c.setAuthor('Fuji Sys')
    accent = '#FFD447' if key == 'terms' else '#C7B6FF'
    for i, page in enumerate(document['pages']):
        c.setFillColor(HexColor('#FBFAF5'))
        c.rect(0, 0, width, height, fill=1, stroke=0)
        c.setFillColor(HexColor(accent))
        c.roundRect(30, height-57, 84, 32, 16, stroke=0, fill=1)
        label(43, 47, 'Wordly', 17, bold)
        label(130, 45, document['title'].upper(), 10, bold)
        label(402, 45, f'0{i+1} / 03', 11, bold)
        label(31, 103, page['title'], 27, bold)
        label(32, 126, docs['edition'], 11, normal, muted)
        c.setStrokeColor(HexColor('#D8D6CF'))
        c.line(32, height-143, width-32, height-143)
        for size in [13, 12.5, 12, 11.5, 11, 10.5, 10]:
            rows = []
            y = 174
            for j, (title, *paragraphs) in enumerate(page['sections']):
                rows.append((32, y, f'{i*4+j+1:02}   {title}', 15, bold))
                y += 21
                for text in paragraphs:
                    for line in simpleSplit(text, normal, size, width-66):
                        rows.append((32, y, line, size, normal))
                        y += size*1.33
                    y += 6
                y += 14
            if y-24 < height-66:
                break
        else:
            raise ValueError(page['title'])
        for row in rows:
            label(*row)
        print(file.name, i+1, size, round(y-24))
        c.line(32, 56, width-32, 56)
        label(32, height-30, 'Fuji Sys   /   Wordly', 10, bold)
        label(318, height-30, 'contato@fujisys.com.br', 11, normal, muted)
        c.linkURL('mailto:contato@fujisys.com.br', (315, 25, 450, 45), relative=0)
        c.showPage()
    c.save()
    if len(sys.argv) == 2:
        destination = Path(sys.argv[1])
        destination.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(file, destination / file.name)
