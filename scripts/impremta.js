// Material imprès per als enviaments: targeta per dins de la tassa (7 × 9 cm, dues cares)
// i enganxines rodones (4,5 cm). Genera PDF en A4 per imprimir al 100 % (sense «ajustar a la pàgina»).
//
//   node scripts/impremta.js <carpeta de sortida>
//
// targetes-davant.pdf i targetes-darrere.pdf: 9 targetes per full. Per imprimir a doble cara,
// el full del darrere ja té les columnes invertides (gira pel costat llarg).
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
  const qr = (file, label, sub) => `<div style="text-align:center;width:25mm">
      <div style="background:#fff;padding:1.5mm;border:.3mm solid ${C.sage};border-radius:2mm"><img src="${asset('assets/brand/' + file)}" style="width:100%;display:block"></div>
      <p style="font-size:8pt;font-weight:700;margin-top:1.6mm">${label}</p>
      <p style="font-size:7pt;color:${C.terraDark};font-weight:600">${sub}</p></div>`;
  return `<div class="card" style="background:#fff">
  <div style="position:absolute;left:7mm;right:7mm;top:7mm">
    <p class="serif" style="font-size:15pt;line-height:1.15">Gràcies per triar<br><i style="color:${C.terraDark}">El Glopet</i></p>
    <p style="font-size:8pt;line-height:1.42;margin-top:2.5mm">Esperem que la paraula d'aquesta tassa te la facis teva (o que facis feliç qui la rebi).</p>
  </div>
  <div style="position:absolute;left:7mm;right:7mm;top:42mm;display:flex;justify-content:space-between">
    ${qr('qr-web.svg', 'Web', 'elglopet.com')}
    ${qr('qr-instagram.svg', 'Instagram', '@elglopet')}
  </div>
  <p style="position:absolute;left:7mm;right:7mm;bottom:4.5mm;font-size:6.5pt;line-height:1.35;color:#777;text-align:center">Comparteix-la i etiqueta'ns · Si hi ha cap problema, escriu-nos</p>
</div>`;
}

// Enganxines rodones de 45 mm: 4 columnes × 6 files.
function sticker(kind) {
  if (kind === 'terra') {
    return `<div style="width:45mm;height:45mm;border-radius:50%;background:${C.terra};color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;outline:.1mm dashed #bbb">
      <img src="${asset('assets/brand/el-glopet-logo-light.svg')}" style="height:9.5mm">
      <p style="font-size:6.5pt;letter-spacing:.14em;text-transform:uppercase;margin-top:2.5mm;font-weight:600">Fet amb estima</p>
      <p style="font-size:7pt;margin-top:1.2mm;opacity:.9">elglopet.com</p></div>`;
  }
  return `<div style="width:45mm;height:45mm;border-radius:50%;background:${C.cream};border:1.2mm solid ${C.terra};display:flex;flex-direction:column;align-items:center;justify-content:center">
      <p class="serif" style="font-size:8.5pt;font-style:italic;color:${C.terraDark}">Paraules catalanes</p>
      <img src="${asset('assets/brand/el-glopet-logo.svg')}" style="height:8.5mm;margin-top:1.5mm">
      <p style="font-size:6.5pt;letter-spacing:.12em;text-transform:uppercase;margin-top:2mm;font-weight:600">@elglopet</p></div>`;
}

const page = (inner, note) => `<div class="sheet">${inner}<p class="note">${note}</p></div>`;

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const nine = (fn) => Array.from({ length: 9 }, (_, i) => fn(i));
  // Davant: cada full porta les 6 frases (i en repeteix 3).
  const fronts = [0, 1].map((s) => page(`<div class="grid">${nine((i) => front(FRASES[(i + s * 9) % FRASES.length])).join('')}</div>`, 'Targetes 7 × 9 cm · davant · imprimeix al 100 % i retalla per la línia de punts'));
  const backs = [0, 1].map(() => page(`<div class="grid">${nine(() => back()).join('')}</div>`, 'Targetes 7 × 9 cm · darrere · doble cara girant pel costat llarg'));
  const stickers = ['terra', 'crema'].map((k) => page(`<div style="position:absolute;left:12mm;top:12mm;display:grid;grid-template-columns:repeat(4,45mm);grid-auto-rows:45mm;gap:2.7mm">${Array.from({ length: 24 }, () => sticker(k)).join('')}</div>`, 'Enganxines rodones de 45 mm · paper adhesiu A4 · imprimeix al 100 %'));
  const docs = { 'targetes-davant.pdf': fronts, 'targetes-darrere.pdf': backs, 'enganxines.pdf': stickers };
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
