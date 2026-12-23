"""Foliage cards composed from Poly Haven leaf scans (CC0): broadleaf bough, fir bough, frond, grass."""
import json, os, random, urllib.request
import numpy as np
from PIL import Image, ImageEnhance, ImageFilter
C = '.cache-assets/l/'; os.makedirs(C, exist_ok=True)
def get(m, k, what):
    f = f'{C}{m}_{k}_{what}.jpg'
    if not os.path.exists(f):
        u = f'https://dl.polyhaven.org/file/ph-assets/Models/jpg/1k/{m}/{m}{"_" + k if k else ""}_{what}_1k.jpg'
        open(f, 'wb').write(urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'asset-fetch/1.0'}), timeout=40).read())
    return Image.open(f)
def rgba(m, k):
    i = get(m, k, 'diff').convert('RGB'); i.putalpha(get(m, k, 'alpha').convert('L')); return i
random.seed(3); P = 512
at = Image.new('RGBA', (1024, 1024), (0, 0, 0, 0))
def put(im, x, y): at.paste(im, (x, y))
# broadleaf
L = rgba('island_tree_02', 'leaves'); cut = [L.crop((int(a * 1024), int(b * 1024), int(c * 1024), int(d * 1024))) for a, b, c, d in [(.01, .01, .15, .42), (.16, .02, .35, .41), (.36, .02, .5, .37), (.51, .03, .67, .37), (.69, .01, .84, .43), (.01, .61, .19, .99), (.2, .57, .37, .99), (.41, .59, .58, .99)]]
card = Image.new('RGBA', (P, P), (0, 0, 0, 0))
for i in range(210):
    a = random.random() * 6.283; r = (random.random() ** .6) * 205; q = random.choice(cut); k = random.uniform(.2, .34); w = q.resize((max(2, int(q.width * k)), max(2, int(q.height * k))), Image.LANCZOS)
    w = ImageEnhance.Brightness(w).enhance((.45 + .75 * i / 210) * random.uniform(.85, 1.15)); w = w.rotate(-np.degrees(a) + 180 + random.uniform(-50, 50), expand=True, resample=Image.BICUBIC); card.alpha_composite(w, (int(max(0, min(P - w.width, P / 2 + np.cos(a) * r - w.width / 2))), int(max(0, min(P - w.height, P / 2 + np.sin(a) * r - w.height / 2)))))
put(card, 0, 0)
# fir: the big twig, fanned out
F = rgba('fir_tree_01', 'twig'); t = F.crop((int(.3 * 1024), int(.4 * 1024), int(.65 * 1024), int(.78 * 1024))); card = Image.new('RGBA', (P, P), (0, 0, 0, 0))
for i in range(22):
    y = 20 + i * 17; sd = -1 if i % 2 else 1; k = .38 + .3 * i / 22; w = ImageEnhance.Brightness(t.resize((int(t.width * k), int(t.height * k)), Image.LANCZOS)).enhance(random.uniform(.8, 1.25)).rotate(-sd * random.uniform(35, 62), expand=True, resample=Image.BICUBIC); card.alpha_composite(w, (int(max(0, min(P - w.width, P / 2 + sd * w.width * .34 - w.width / 2))), int(max(0, min(P - w.height, y - 20)))))
put(card, P, 0)
# frond
J = rgba('jacaranda_tree', 'leaves'); f = J.crop((160, 20, 1024, 480)).resize((P, 272), Image.LANCZOS); card = Image.new('RGBA', (P, P), (0, 0, 0, 0)); card.alpha_composite(f, (0, 120)); put(card, 0, P)
# grass
G = rgba('grass_medium_01', ''); card = Image.new('RGBA', (P, P), (0, 0, 0, 0)); tufts = [G.crop((200, 780, 510, 905)), G.crop((580, 780, 830, 895)), G.crop((230, 910, 520, 1020)), G.crop((600, 910, 830, 1020)), G.crop((20, 910, 220, 1020))]
for i in range(26):
    q = random.choice(tufts); k = random.uniform(1.2, 2.3); w = q.resize((int(q.width * k), int(q.height * k * 1.35)), Image.LANCZOS); w = ImageEnhance.Brightness(w).enhance(.75 + .5 * i / 26); w = w.crop((0, 0, min(w.width, P), min(w.height, P))); card.alpha_composite(w, (random.randint(0, P - w.width), P - w.height))
put(card, P, P)
# bleed colour under the transparent parts so edges never go black
a = np.array(at); A = a[..., 3:].astype(np.float32) / 255; rgb = a[..., :3].astype(np.float32); acc = rgb * A; wt = A.copy()
for r in (2, 6, 18, 60):
    n = np.array(Image.fromarray(np.clip(np.concatenate([rgb * A, A * 255], -1), 0, 255).astype(np.uint8), 'RGBA').filter(ImageFilter.BoxBlur(r))).astype(np.float32); m = n[..., 3:] / 255; fill = n[..., :3] / np.maximum(m, 1e-3); need = (wt < .5) & (m > .02); acc = np.where(need, fill * .999, acc); wt = np.where(need, 1., wt)
out = np.where(A > .5, rgb, acc / np.maximum(wt, 1e-3)); Image.fromarray(np.concatenate([np.clip(out, 0, 255), A * 255], -1).astype(np.uint8), 'RGBA').save('public/a/leaves.webp', quality=82, exact=True)
