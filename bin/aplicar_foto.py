#!/usr/bin/env python3
"""Coloca uma foto (qualquer formato/proporção) como fundo da capa de um post.
Uso: python3 bin/aplicar_foto.py <pasta-do-post> <arquivo-da-imagem>
Recorta para 1080x1920 (centro), salva em assets/fotos/<pasta>.jpg e grava "foto" no slide 1.
Depois rode: node bin/gerar.js <pasta>"""
import json, sys, os
from PIL import Image
raiz = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
pasta, img = sys.argv[1], sys.argv[2]
im = Image.open(img).convert('RGB')
w, h = im.size; alvo = 1080/1920
if w/h > alvo:
    nw = int(h*alvo); x = (w-nw)//2; im = im.crop((x, 0, x+nw, h))
else:
    nh = int(w/alvo); y = (h-nh)//2; im = im.crop((0, y, w, y+nh))
im = im.resize((1080, 1920), Image.LANCZOS)
os.makedirs(os.path.join(raiz, 'assets/fotos'), exist_ok=True)
rel = 'assets/fotos/%s.jpg' % pasta
im.save(os.path.join(raiz, rel), quality=88)
pj = os.path.join(raiz, 'posts', pasta, 'post.json')
d = json.load(open(pj))
d['slides'][0]['foto'] = rel
json.dump(d, open(pj, 'w'), ensure_ascii=False, indent=2)
print('foto aplicada:', rel)
