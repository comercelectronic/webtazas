// Material imprès per als enviaments: targeta per dins de la tassa (7 × 9 cm, dues cares)
// i enganxines rodones (4,5 cm). Genera PDF en A4 per imprimir al 100 % (sense «ajustar a la pàgina»).
//
//   node scripts/impremta.js <carpeta de sortida>
//
// targetes.pdf: pàgina 1 = davant, pàgina 2 = darrere (6 targetes per full, una per frase).
// Imprimeix-lo a doble cara girant pel costat llarg. El fons del davant és continu i sobresurt
// 3 mm de les línies de tall, i el text queda a 7 mm o més de la vora: si la impressora desquadra
// el darrere uns mil·límetres, no surten vores blanques ni es talla res. Talla per les marques.
const fs = require('fs');
const path = require('path');
let chromium;
try { ({ chromium } = require('playwright')); } catch (e) { ({ chromium } = require('/opt/node-tools/node_modules/playwright')); }

const ROOT = path.join(__dirname, '..');
const OUT = path.resolve(process.argv[2] || '.');
const asset = (p) => 'file://' + path.join(ROOT, p);
const C = { cream: '#F4EFE6', ink: '#292823', terra: '#B66F54', terraDark: '#8A4A33', sage: '#C5CDB8', white: '#FFFEFC' };

const FRASES = [
  'Que cada glop et faci el dia una mica més bonic.',
  'Hi ha paraules que escalfen més que el cafè.',
  'Per als matins difícils i les tardes tranquil·les.',
  'Les paraules boniques, millor amb cafè.',
  'Gaudeix-ne a glops petits.',
  'Que no et falti mai una bona paraula (ni un bon cafè).',
];

const CSS = `
@font-face { font-family: Lora; src: url('${asset('assets/fonts/lora.woff2')}'); font-weight: 400 700; }
@font-face { font-family: Lora; src: url('${asset('assets/fonts/lora-italic.woff2')}'); font-style: italic; font-weight: 400 700; }
@font-face { font-family: Inter; src: url('${asset('assets/fonts/inter.woff2')}'); font-weight: 100 900; }
@page { size: A4; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: Inter, sans-serif; color: ${C.ink}; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.sheet { width: 210mm; height: 297mm; position: relative; page-break-after: always; overflow: hidden; }
.grid { position: absolute; left: 0; top: 13.5mm; display: grid; grid-template-columns: repeat(3, 70mm); grid-auto-rows: 90mm; }
.card { width: 70mm; height: 90mm; position: relative; overflow: hidden; outline: .1mm dashed #bbb; outline-offset: -.05mm; }
.serif { font-family: Lora, serif; }
.note { position: absolute; left: 0; right: 0; bottom: 3mm; text-align: center; font-size: 7pt; color: #999; }
`;

function front(frase) {
  return `<div class="card" style="background:${C.cream}">
  <img src="${asset('assets/brand/el-glopet-logo.svg')}" style="position:absolute;left:0;right:0;margin:auto;top:12mm;height:11mm">
  <div style="position:absolute;left:8mm;right:8mm;top:31mm;height:38mm;display:flex;align-items:center;justify-content:center;text-align:center">
    <p class="serif" style="font-size:15pt;line-height:1.3;font-style:italic">${frase}</p>
  </div>
  <div style="position:absolute;left:0;right:0;bottom:9mm;text-align:center">
    <div style="width:14mm;height:.5mm;background:${C.terra};margin:0 auto 3mm"></div>
    <p style="font-size:7.5pt;letter-spacing:.12em;text-transform:uppercase;color:${C.terraDark};font-weight:600">Tasses amb paraules catalanes</p>
  </div>
</div>`;
}

function back() {
  const qr = (file, label, sub) => `<div style="text-align:center;width:23mm">
      <div style="background:#fff;padding:1.5mm;border:.3mm solid ${C.sage};border-radius:2mm"><img src="${asset('assets/brand/' + file)}" style="width:100%;display:block"></div>
      <p style="font-size:8pt;font-weight:700;margin-top:1.6mm">${label}</p>
      <p style="font-size:7pt;color:${C.terraDark};font-weight:600">${sub}</p></div>`;
  return `<div class="card" style="background:#fff">
  <div style="position:absolute;left:7mm;right:7mm;top:7mm">
    <p class="serif" style="font-size:15pt;line-height:1.15">Gràcies per triar<br><i style="color:${C.terraDark}">El Glopet</i></p>
    <p style="font-size:8pt;line-height:1.42;margin-top:2.5mm">Esperem que la paraula d'aquesta tassa te la facis teva (o que facis feliç qui la rebi).</p>
  </div>
  <div style="position:absolute;left:8mm;right:8mm;top:40mm;display:flex;justify-content:space-between">
    ${qr('qr-web.svg', 'Web', 'elglopet.com')}
    ${qr('qr-instagram.svg', 'Instagram', '@elglopet')}
  </div>
  <p style="position:absolute;left:7mm;right:7mm;bottom:7mm;font-size:6.5pt;line-height:1.35;color:#777;text-align:center">Comparteix-la i etiqueta'ns · Si hi ha cap problema, escriu-nos</p>
</div>`;
}

// Enganxines: fulls A4 de 12 rodones ja tallades (3 × 4). Si el full real té altres mides,
// només cal canviar ETIQ (diàmetre, files, columnes, marges i separacions, en mm).
// El color de fons sobresurt BLEED mm de la rodona i el contingut queda dins un cercle de SAFE mm,
// perquè si la impressora desquadra uns mil·límetres no es noti.
const ETIQ = { diam: 60, cols: 3, rows: 4, left: 7.5, top: 11.4, gapX: 7.5, gapY: 11.4 };
const BLEED_E = 3, SAFE = 46;
function stickerAt(kind, cx, cy) {
  const D = ETIQ.diam + 2 * BLEED_E;
  const box = `position:absolute;left:${cx - D / 2}mm;top:${cy - D / 2}mm;width:${D}mm;height:${D}mm;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center`;
  if (kind === 'terra') {
    return `<div style="${box};background:${C.terra};color:#fff">
      <img src="${asset('assets/brand/el-glopet-logo-light.svg')}" style="height:12mm">
      <p style="font-size:8pt;letter-spacing:.14em;text-transform:uppercase;margin-top:3mm;font-weight:600">Fet amb estima</p>
      <p style="font-size:8.5pt;margin-top:1.5mm;opacity:.9">elglopet.com</p></div>`;
  }
  return `<div style="${box};background:${C.cream}">
      <div style="position:absolute;left:${(D - SAFE) / 2}mm;top:${(D - SAFE) / 2}mm;width:${SAFE}mm;height:${SAFE}mm;border-radius:50%;border:.6mm solid ${C.terra}"></div>
      <p class="serif" style="font-size:10pt;font-style:italic;color:${C.terraDark}">Paraules catalanes</p>
      <img src="${asset('assets/brand/el-glopet-logo.svg')}" style="height:10mm;margin-top:2mm">
      <p style="font-size:7.5pt;letter-spacing:.12em;text-transform:uppercase;margin-top:2.5mm;font-weight:600">@elglopet</p></div>`;
}
function etiqCentres() {
  const out = [];
  for (let r = 0; r < ETIQ.rows; r += 1) for (let c = 0; c < ETIQ.cols; c += 1) {
    out.push([ETIQ.left + c * (ETIQ.diam + ETIQ.gapX) + ETIQ.diam / 2, ETIQ.top + r * (ETIQ.diam + ETIQ.gapY) + ETIQ.diam / 2]);
  }
  return out;
}
const stickerSheet = (kind) => `<div class="sheet">${etiqCentres().map(([x, y]) => stickerAt(kind, x, y)).join('')}</div>`;
// Full de prova: les rodones on s'imprimirà, per posar-lo a contrallum damunt del full d'enganxines.
const stickerTest = () => `<div class="sheet">${etiqCentres().map(([x, y]) => `
  <div style="position:absolute;left:${x - ETIQ.diam / 2}mm;top:${y - ETIQ.diam / 2}mm;width:${ETIQ.diam}mm;height:${ETIQ.diam}mm;border-radius:50%;border:.25mm solid #000"></div>
  <div style="position:absolute;left:${x - SAFE / 2}mm;top:${y - SAFE / 2}mm;width:${SAFE}mm;height:${SAFE}mm;border-radius:50%;border:.2mm dashed #999"></div>
  <div style="position:absolute;left:${x - 4}mm;top:${y - 0.1}mm;width:8mm;height:.2mm;background:#000"></div>
  <div style="position:absolute;left:${x - 0.1}mm;top:${y - 4}mm;width:.2mm;height:8mm;background:#000"></div>`).join('')}
  <p style="position:absolute;left:0;right:0;top:${ETIQ.top + ETIQ.diam + 1.5}mm;text-align:center;font-size:7pt;color:#555">FULL DE PROVA · imprimeix-lo en paper normal al 100 % i posa'l damunt del full d'enganxines a contrallum. La línia negra ha de coincidir amb la vora de cada rodona.</p>
</div>`;

const page = (inner, note) => `<div class="sheet">${inner}<p class="note">${note}</p></div>`;

// Full de targetes: 2 columnes × 3 files de 70 × 90 cm, juntes i centrades. El fons (crema al davant)
// és un sol rectangle que sobresurt 3 mm; les marques de tall van fora, al marge.
const GX = 35, GY = 13.5, CW = 70, CH = 90, BLEED = 3;
function cardSheet(cards, bg, note) {
  const marks = [];
  const xs = [GX, GX + CW, GX + 2 * CW], ys = [GY, GY + CH, GY + 2 * CH, GY + 3 * CH];
  const L = 'position:absolute;background:#555';
  for (const x of xs) {
    marks.push(`<div style="${L};left:${x - 0.1}mm;top:${GY - BLEED - 7}mm;width:.2mm;height:5mm"></div>`);
    marks.push(`<div style="${L};left:${x - 0.1}mm;top:${GY + 3 * CH + BLEED + 2}mm;width:.2mm;height:5mm"></div>`);
  }
  for (const y of ys) {
    marks.push(`<div style="${L};top:${y - 0.1}mm;left:${GX - BLEED - 9}mm;height:.2mm;width:6mm"></div>`);
    marks.push(`<div style="${L};top:${y - 0.1}mm;left:${GX + 2 * CW + BLEED + 3}mm;height:.2mm;width:6mm"></div>`);
  }
  const cells = cards.map((c, i) => `<div style="position:absolute;left:${GX + (i % 2) * CW}mm;top:${GY + Math.floor(i / 2) * CH}mm;width:${CW}mm;height:${CH}mm">${c}</div>`).join('');
  return `<div class="sheet">
  <div style="position:absolute;left:${GX - BLEED}mm;top:${GY - BLEED}mm;width:${2 * CW + 2 * BLEED}mm;height:${3 * CH + 2 * BLEED}mm;background:${bg}"></div>
  ${cells}${marks.join('')}
  <p style="position:absolute;left:0;top:${GY + 3 * CH + BLEED + 1}mm;width:${GX - BLEED - 2}mm;text-align:right;font-size:6pt;color:#999;line-height:1.3">${note}</p>
</div>`;
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  // El fons el posa el full (cardSheet); la targeta només el contingut.
  const plain = (html) => html.replace(/class="card" style="background:[^"]*"/, 'class="card" style="background:transparent;outline:none"');
  const cards = [
    cardSheet(FRASES.map((f) => plain(front(f))), C.cream, 'Pàgina 1<br>davant'),
    cardSheet(FRASES.map(() => plain(back())), '#fff', 'Pàgina 2<br>darrere'),
  ];
  const stickers = [stickerSheet('terra'), stickerSheet('crema')];
  const docs = { 'targetes.pdf': cards, 'enganxines.pdf': stickers, 'enganxines-prova.pdf': [stickerTest()] };
  const browser = await chromium.launch();
  const p = await browser.newPage();
  for (const [name, pages] of Object.entries(docs)) {
    const file = path.join(OUT, name.replace('.pdf', '.html'));
    fs.writeFileSync(file, `<!doctype html><html lang="ca"><head><meta charset="utf-8"><style>${CSS}</style></head><body>${pages.join('')}</body></html>`);
    await p.goto('file://' + file, { waitUntil: 'load' });
    await p.evaluate(() => document.fonts.ready);
    await p.pdf({ path: path.join(OUT, name), format: 'A4', printBackground: true, preferCSSPageSize: true });
    fs.rmSync(file);
    console.log('✔', path.join(OUT, name));
  }
  await browser.close();
})();
