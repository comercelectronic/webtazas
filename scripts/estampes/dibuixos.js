// Els dibuixos de les tasses de paraules, sols i amb el fons transparent, per al configurador i per al
// bot de propostes: images/dibuixos/<tassa>.webp (720 x 480) i, per als fitxers d'impressió (/impressio/),
// images/dibuixos/gran/<tassa>.webp (1800 x 1200). Surten de davant.js, ajustats tots a la mateixa caixa.
// Ús: PY=<python amb pillow> node scripts/estampes/dibuixos.js
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
let chromium;
try { ({ chromium } = require('playwright')); } catch (e) { ({ chromium } = require('/opt/node-tools/node_modules/playwright')); }
const { D } = require('./davant');
const ROOT = path.join(__dirname, '../..'), OUT = path.join(ROOT, 'images/dibuixos');
const b64 = (f) => `data:font/woff2;base64,${fs.readFileSync(path.join(ROOT, 'assets/fonts', f)).toString('base64')}`;

(async () => {
  const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'dibuixos-')); fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch(), pg = await b.newPage({ viewport: { width: 1200, height: 800 }, deviceScaleFactor: 2 });
  await pg.setContent(`<style>@font-face{font-family:Lora;src:url(${b64('lora.woff2')});font-weight:400 700}@font-face{font-family:Lora;font-style:italic;src:url(${b64('lora-italic.woff2')});font-weight:400 700}html,body{margin:0;background:transparent}svg{display:block;font-family:Lora}</style><div id="x"></div>`);
  await pg.evaluate(() => Promise.all(['500 20px Lora', 'italic 500 20px Lora'].map((f) => document.fonts.load(f, 'aàç'))));
  for (const s of Object.keys(D)) {
    await pg.evaluate((h) => { document.querySelector('#x').innerHTML = h; }, `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="-150 -100 1200 800"><g fill="none" stroke-linecap="round" stroke-linejoin="round" color="#fff">${D[s]()}</g></svg>`);
    await pg.screenshot({ omitBackground: true, path: path.join(TMP, `${s}.png`) });
  }
  await b.close();
  execFileSync(process.env.PY || 'python3', ['-c', `import sys,os
from PIL import Image
a,b=sys.argv[1:3]
os.makedirs(f'{b}/gran',exist_ok=True)
for n in os.listdir(a):
  i=Image.open(f'{a}/{n}'); i=i.crop(i.getchannel('A').getbbox()); k=min(1780/i.width,1180/i.height,1.15)
  i=i.resize((round(i.width*k),round(i.height*k)),Image.LANCZOS); g=Image.new('RGBA',(1800,1200)); g.paste(i,((1800-i.width)//2,1190-i.height))
  g.save(f'{b}/gran/{n[:-4]}.webp',quality=90,method=5); g.resize((720,480),Image.LANCZOS).save(f'{b}/{n[:-4]}.webp',quality=88,method=6)`, TMP, OUT]);
  fs.rmSync(TMP, { recursive: true });
  console.log(`✔ ${Object.keys(D).length} dibuixos`);
})().catch((e) => { console.error(e); process.exit(1); });
