"""Convierte la foto de un cliente en el dibujo de su taza.
Uso: python perro.py foto.jpg mensaje.txt      mensaje.txt es el pedido tal como llega por Instagram o correo.
Si el pedido trae varios perros, añade el nombre: python perro.py trufa.jpg mensaje.txt Trufa
Deja todo en ../pedidos/<nombre> (no se sube al repositorio). Después: npm run imprenta -- pedidos/<nombre>
Si hace falta ajustar: python perro.py foto.jpg mensaje.txt 0,0,1,0.7   (parte que se usa: izquierda, arriba, derecha, abajo)
Necesita numpy, pillow, opencv-python-headless y onnxruntime. La primera vez baja el modelo que quita el fondo (180 MB)."""
import sys, os, re, json, unicodedata, urllib.request
import numpy as np, onnxruntime as ort
from PIL import Image, ImageOps
from dibujo import haz, AQUI
foto, msg = sys.argv[1], open(sys.argv[2], encoding='utf8').read(); extra = sys.argv[3:]
marco = next(([float(x) for x in a.split(',')] for a in extra if re.fullmatch(r'[\d.]+(,[\d.]+){3}', a)), [0, 0, 1, 1]); cual = next((a for a in extra if ',' not in a), None)
CAB = r'^- *\d+ × Taza de «(.+?)» \((macho|hembra)\)'; perros = {re.search(CAB, b, re.M)[1]: b for b in re.split(r'(?m)^(?=- *\d+ ×)', msg) if re.search(CAB, b, re.M)}
if not perros: sys.exit('No encuentro ninguna línea «Taza de «…» (macho/hembra)» en el mensaje.')
if cual is None and len(perros) > 1: sys.exit(f'Hay varios perros: {", ".join(perros)}. Añade el nombre del de esta foto.')
if cual is not None and cual not in perros: sys.exit(f'«{cual}» no está en el pedido. Están: {", ".join(perros)}.')
msg = perros[cual] if cual else next(iter(perros.values()))
def dato(k, m=re.S):
    r = re.search(rf'^\s*{k}: *(.+?)\s*$', msg, re.M)
    if not r: sys.exit(f'No encuentro «{k}:» en el mensaje.')
    return r[1]
q = re.search(CAB, msg, re.M)
nombre, slug = q[1], re.sub(r'[^a-z0-9]+', '-', unicodedata.normalize('NFD', q[1].lower()).encode('ascii', 'ignore').decode()).strip('-') or 'perro'
modelo = f'{AQUI}/isnet.onnx'
if not os.path.exists(modelo): urllib.request.urlretrieve('https://github.com/danielgatis/rembg/releases/download/v0.0.0/isnet-general-use.onnx', modelo + '.tmp'); os.replace(modelo + '.tmp', modelo)
im = ImageOps.exif_transpose(Image.open(foto)).convert('RGB'); im.thumbnail((2400, 2400)); s = ort.InferenceSession(modelo, providers=['CPUExecutionProvider'])
x = (np.asarray(im.resize((1024, 1024), Image.LANCZOS), np.float32) / 255 - .5).transpose(2, 0, 1)[None]
a = s.run(None, {s.get_inputs()[0].name: x})[0][0, 0]; a = Image.fromarray(((a - a.min()) / (a.max() - a.min()) * 255).astype('uint8')).resize(im.size, Image.LANCZOS)
D = f'{AQUI}/../pedidos/{slug}'; os.makedirs(D, exist_ok=True); im.putalpha(a); im.crop(a.point(lambda v: 255 * (v > 90)).getbbox()).save(f'{D}/recorte.png')
_, m = haz(slug, dict(marco=marco), f'{D}/recorte.png', f'{D}/dibujo.webp'); f = dato('Frase').split(' / ')
json.dump(dict(slug=slug, raza='Tu propio perro', nombre=nombre, sexo='h' if q[2] == 'hembra' else 'm', color=dato('Color'), inicio=f[0], remate=f[1:], trabajo=dato('Trabajo'), gusta=dato('Le gusta'), odia=dato('No soporta'), corte=0, m=m), open(f'{D}/pedido.json', 'w'), indent=1, ensure_ascii=False)
if min(im.size) < 900: print('Aviso: la foto es pequeña; pide una más grande si puedes.')
print(f'Listo: pedidos/{slug}. Ahora: npm run imprenta -- pedidos/{slug}')
