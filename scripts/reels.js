// Genera reels d'Instagram (MP4 vertical 1080×1920, 30 fps) a instagram/reels/.
// Cada reel és una pàgina HTML amb una funció render(t) que dibuixa el fotograma
// del segon t; Playwright en fa una captura per fotograma i ffmpeg els uneix.
// El reel del configurador grava la web real: cal el servidor local (BASE_URL).
//
//   node scripts/reels.js                 # tots
//   node scripts/reels.js colors bocamoll # només aquests
//
// Els vídeos no porten música: s'hi afegeix a l'app d'Instagram en publicar-los
// (els àudios en tendència ajuden molt a l'abast).
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
let chromium;
try { ({ chromium } = require('playwright')); } catch (e) { ({ chromium } = require('/opt/node-tools/node_modules/playwright')); }

const ROOT = path.join(__dirname, '..');
const site = require('../data/site.json');
const catalog = require('../data/catalog.json');
const { PRICE } = require('./lib');
const OUT = path.join(ROOT, 'instagram/reels');
const FPS = 30;
const W = 1080;
const H = 1920;
const BASE_URL = process.env.BASE_URL || 'http://localhost:8941';
const asset = (p) => 'file://' + path.join(ROOT, p);
const P = (slug) => catalog.find((p) => p.slug === slug);
const mugImg = (slug, color, side = 'front') => asset(`images/tasses/${slug}/${color}-${side}@2x.webp`);

const C = { cream: '#F4EFE6', ink: '#292823', terra: '#B66F54', deep: '#9C5640', terraDark: '#8A4A33', sage: '#C5CDB8', soft: '#F3E2D9', white: '#FFFEFC' };

const BASE_CSS = `
@font-face { font-family: Lora; src: url('${asset('assets/fonts/lora.woff2')}'); font-weight: 400 700; }
@font-face { font-family: Lora; src: url('${asset('assets/fonts/lora-ext.woff2')}'); font-weight: 400 700; unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF; }
@font-face { font-family: Lora; src: url('${asset('assets/fonts/lora-italic.woff2')}'); font-style: italic; font-weight: 400 700; }
@font-face { font-family: Inter; src: url('${asset('assets/fonts/inter.woff2')}'); font-weight: 100 900; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { width: ${W}px; height: ${H}px; overflow: hidden; }
body { font-family: Inter, sans-serif; color: ${C.ink}; background: ${C.cream}; position: relative; }
.serif { font-family: Lora, serif; }
.abs { position: absolute; }
.center { left: 0; right: 0; text-align: center; }
.pill { display: inline-block; padding: 14px 30px; border-radius: 999px; font-weight: 700; font-size: 30px; letter-spacing: .08em; text-transform: uppercase; }
.layer { position: absolute; inset: 0; }
`;

// Funcions d'animació comunes (dins de la pàgina).
const HELPERS = `
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const prog = (t, a, b) => clamp((t - a) / (b - a));
const ease = (x) => 1 - Math.pow(1 - x, 3);
const fade = (t, a, b, c, d) => Math.min(ease(prog(t, a, b)), d === undefined ? 1 : 1 - ease(prog(t, c, d)));
const $ = (s) => document.querySelector(s);
const show = (el, o, dy = 0, s = 1) => { el.style.opacity = o; el.style.transform = 'translateY(' + dy + 'px) scale(' + s + ')'; };
`;

// Targeta final comuna (preu i com demanar-la).
const END_CARD = `
<div class="layer" id="end" style="background:${C.deep};color:#fff;opacity:0">
  <div class="abs center" style="top:560px">
    <img src="${asset('assets/brand/el-glopet-logo-light.svg')}" style="height:120px">
    <p class="serif" style="font-size:76px;line-height:1.1;margin-top:80px">Tasses amb paraules<br><em style="color:#F6DDD0">catalanes</em></p>
    <p style="font-size:40px;margin-top:60px;font-weight:600">${PRICE} · enviament gratuït</p>
    <p style="font-size:36px;margin-top:22px;color:#F7ECE6">Demana la teva per DM 📩</p>
    <p style="font-size:32px;margin-top:70px;letter-spacing:.04em;color:#F7ECE6">elglopet.com</p>
  </div>
</div>`;
const END_JS = (start) => `show($('#end'), fade(t, ${start}, ${start + 0.4}), 0, 1);`;

// ---------- Reel 1: una paraula, 9 colors ----------
function reelColors() {
  const slug = 'aixopluc';
  const colors = site.colors.filter((c) => fs.existsSync(path.join(ROOT, `images/tasses/${slug}/${c.id}-front@2x.webp`)));
  const step = 0.55;
  const t0 = 1.4;
  const tEnd = t0 + colors.length * step + 0.3;
  const html = `
<div class="abs center" id="title" style="top:250px">
  <p class="serif" style="font-size:96px;line-height:1.05">Una paraula.</p>
  <p class="serif" style="font-size:96px;line-height:1.05;font-style:italic;color:${C.terraDark}">${colors.length} colors.</p>
</div>
<div class="abs" id="mugbox" style="left:90px;right:90px;top:640px;height:900px;background:#fff;border-radius:60px;overflow:hidden">
  ${colors.map((c, i) => `<img data-c="${i}" src="${mugImg(slug, c.id)}" style="position:absolute;inset:40px;width:calc(100% - 80px);height:calc(100% - 80px);object-fit:contain;opacity:${i ? 0 : 1}">`).join('')}
</div>
<div class="abs center" id="label" style="top:1590px"><span class="pill" id="pill" style="background:${C.soft};color:${C.terraDark};font-size:40px;padding:18px 40px">${colors[0].name}</span></div>
${END_CARD}
<script>${HELPERS}
const COLORS = ${JSON.stringify(colors.map((c) => ({ name: c.name, hex: c.hex })))};
function render(t) {
  show($('#title'), fade(t, 0, 0.5), (1 - ease(prog(t, 0, 0.5))) * 40);
  show($('#mugbox'), fade(t, 0.2, 0.8), (1 - ease(prog(t, 0.2, 0.8))) * 80);
  const i = Math.max(0, Math.min(COLORS.length - 1, Math.floor((t - ${t0}) / ${step})));
  document.querySelectorAll('[data-c]').forEach((im) => { im.style.opacity = +im.dataset.c === i ? 1 : 0; });
  const k = (t - ${t0}) / ${step} - i;
  $('#mugbox').style.transform += ' scale(' + (t > ${t0} ? 1 + 0.025 * Math.max(0, 1 - k * 4) : 1) + ')';
  $('#pill').textContent = COLORS[i].name;
  $('#pill').style.boxShadow = '0 0 0 6px ' + COLORS[i].hex;
  show($('#label'), fade(t, 0.6, 1.0));
  ${END_JS(tEnd)}
}
</script>`;
  return { name: 'colors', duration: tEnd + 2.6, html, cover: 2.2 };
}

// ---------- Reel 2: tots tenim un bocamoll ----------
function reelWord(slug, hook1, hook2, cta) {
  const p = P(slug);
  const c = p.defaultColor;
  const defs = [p.def1, p.def2];
  const tType = 2.6;
  const tTypeEnd = tType + 2.6;
  const tMug = tTypeEnd + 0.6;
  const tBack = tMug + 2.0;
  const tCta = tBack + 1.8;
  const tEnd = tCta + 1.6;
  const html = `
<div class="abs center" id="h1" style="top:640px;padding:0 90px">
  <p class="serif" style="font-size:92px;line-height:1.08">${hook1}</p>
  <p class="serif" id="h2" style="font-size:92px;line-height:1.08;font-style:italic;color:${C.terraDark};margin-top:20px">${hook2}</p>
</div>
<div class="abs" id="dict" style="left:80px;right:80px;top:560px;background:#fff;border-radius:48px;padding:70px 70px 80px;opacity:0">
  <p><span class="serif" style="font-size:120px;font-weight:500">${p.name.toLowerCase()}</span></p>
  <p class="serif" style="font-size:38px;opacity:.6;margin-top:6px">${p.phonetic || ''}</p>
  <div style="height:3px;background:${C.terra};margin:34px 0 40px;opacity:.7"></div>
  ${defs.map((d, i) => `<p style="font-size:42px;line-height:1.35;margin-top:${i ? 26 : 0}px;min-height:114px"><span style="color:${C.terra};font-weight:700">${i + 1}.</span> <span data-def="${i}"></span></p>`).join('')}
</div>
<div class="abs" id="mug" style="left:90px;right:90px;top:520px;height:980px;background:#fff;border-radius:60px;overflow:hidden;opacity:0">
  <img id="front" src="${mugImg(slug, c)}" style="position:absolute;inset:40px;width:calc(100% - 80px);height:calc(100% - 80px);object-fit:contain">
  <img id="back" src="${mugImg(slug, c, 'back')}" style="position:absolute;inset:40px;width:calc(100% - 80px);height:calc(100% - 80px);object-fit:contain;opacity:0">
</div>
<div class="abs center" id="side" style="top:1560px;opacity:0"><span class="pill" style="background:${C.soft};color:${C.terraDark}" id="sidepill">Davant</span></div>
<div class="abs center" id="cta" style="top:300px;opacity:0"><p class="serif" style="font-size:84px;line-height:1.1">${cta}</p></div>
${END_CARD}
<script>${HELPERS}
const DEFS = ${JSON.stringify(defs)};
function render(t) {
  show($('#h1'), fade(t, 0, 0.5, ${tType - 0.5}, ${tType - 0.1}));
  show($('#h2'), fade(t, 1.0, 1.4), (1 - ease(prog(t, 1.0, 1.4))) * 30);
  show($('#dict'), fade(t, ${tType - 0.2}, ${tType + 0.2}, ${tTypeEnd + 0.4}, ${tTypeEnd + 0.8}), (1 - ease(prog(t, ${tType - 0.2}, ${tType + 0.2}))) * 50);
  const total = DEFS.join('').length;
  let n = Math.floor(total * prog(t, ${tType + 0.3}, ${tTypeEnd}));
  DEFS.forEach((d, i) => { const k = Math.max(0, Math.min(d.length, n)); document.querySelector('[data-def="' + i + '"]').textContent = d.slice(0, k); n -= d.length; });
  show($('#mug'), fade(t, ${tMug}, ${tMug + 0.4}), 0, 0.94 + 0.06 * ease(prog(t, ${tMug}, ${tMug + 0.6})));
  const back = prog(t, ${tBack}, ${tBack + 0.35});
  $('#front').style.opacity = 1 - back; $('#back').style.opacity = back;
  show($('#side'), fade(t, ${tMug + 0.3}, ${tMug + 0.6}));
  $('#sidepill').textContent = back > 0.5 ? 'Darrere' : 'Davant';
  show($('#cta'), fade(t, ${tCta}, ${tCta + 0.4}), (1 - ease(prog(t, ${tCta}, ${tCta + 0.4}))) * 30);
  ${END_JS(tEnd)}
}
</script>`;
  return { name: slug, duration: tEnd + 2.6, html, cover: tType + 2.2 };
}

// ---------- Reels a partir d'una foto de producte (instagram/fotos/<nom>.jpg, 4:5) ----------
// Fons amb la mateixa foto difuminada, la foto a sobre amb un zoom lent cap a la tassa,
// el text a dalt i la targeta final. focus = punt de la tassa dins la foto (0–1).
function reelPhoto({ name, photo, hook, cta, focus = [0.5, 0.62], price }) {
  const src = asset(photo);
  const endCard = price ? END_CARD.replace(`${PRICE} · enviament gratuït`, price) : END_CARD;
  const tZoom = 3.2;
  const tCta = 5.6;
  const tEnd = 7.6;
  const html = `
<div class="layer" style="background:url('${src}') center/cover;filter:blur(40px) brightness(.55);transform:scale(1.15)"></div>
<div class="abs" style="left:0;right:0;top:285px;height:1350px;overflow:hidden">
  <img id="ph" src="${src}" style="width:1080px;height:1350px;object-fit:cover;transform-origin:${focus[0] * 100}% ${focus[1] * 100}%">
</div>
<div class="abs center" id="hook" style="top:70px;padding:0 70px;color:#fff"><p class="serif" style="font-size:62px;line-height:1.12;text-shadow:0 2px 18px rgba(0,0,0,.35)">${hook}</p></div>
<div class="abs center" id="cta" style="top:1660px;opacity:0"><span class="pill" style="background:#fff;color:${C.terraDark};text-transform:none;letter-spacing:0;font-size:42px">${cta}</span></div>
${endCard}
<script>${HELPERS}
function render(t) {
  const z = 1 + 0.05 * ease(prog(t, 0, ${tZoom})) + 0.55 * ease(prog(t, ${tZoom}, ${tCta + 0.6}));
  $('#ph').style.transform = 'scale(' + z + ')';
  show($('#hook'), fade(t, 0.2, 0.7), (1 - ease(prog(t, 0.2, 0.7))) * 30);
  show($('#cta'), fade(t, ${tCta}, ${tCta + 0.4}), (1 - ease(prog(t, ${tCta}, ${tCta + 0.4}))) * 30);
  ${END_JS(tEnd)}
}
</script>`;
  return { name, duration: tEnd + 2.6, html, cover: 2.0 };
}

// ---------- Reel de frases fetes: passen unes quantes tasses amb el que vol dir cada frase ----------
function reelFrases(name, hook1, hook2, slugs, cta) {
  const tHook = 2.4, per = 1.9;
  const tCta = tHook + per * slugs.length;
  const tEnd = tCta + 1.8;
  const items = slugs.map((s) => { const p = P(s); return { name: p.name, sum: p.summary, img: mugImg(s, p.defaultColor) }; });
  const html = `
<div class="abs center" id="h1" style="top:640px;padding:0 90px">
  <p class="serif" style="font-size:88px;line-height:1.08">${hook1}</p>
  <p class="serif" id="h2" style="font-size:88px;line-height:1.08;font-style:italic;color:${C.terraDark};margin-top:20px">${hook2}</p>
</div>
${items.map((it, i) => `<div class="layer" id="f${i}" style="opacity:0">
  <div class="abs center" style="top:230px;padding:0 70px"><p class="serif" style="font-size:80px;line-height:1.06">«${it.name}»</p></div>
  <div class="abs" style="left:90px;right:90px;top:560px;height:860px;background:#fff;border-radius:60px;overflow:hidden">
    <img src="${it.img}" style="position:absolute;inset:30px;width:calc(100% - 60px);height:calc(100% - 60px);object-fit:contain"></div>
  <div class="abs center" style="top:1480px;padding:0 100px"><p style="font-size:40px;line-height:1.35">${it.sum}</p></div>
</div>`).join('')}
<div class="abs center" id="cta" style="top:760px;opacity:0;padding:0 90px"><p class="serif" style="font-size:84px;line-height:1.1">${cta}</p></div>
${END_CARD}
<script>${HELPERS}
function render(t) {
  show($('#h1'), fade(t, 0, 0.5, ${tHook - 0.35}, ${tHook - 0.05}));
  show($('#h2'), fade(t, 0.8, 1.2), (1 - ease(prog(t, 0.8, 1.2))) * 30);
  ${items.map((_, i) => `{ const a = ${tHook} + ${per} * ${i}; show($('#f${i}'), fade(t, a, a + 0.25, a + ${per} - 0.2, a + ${per}), 0, 0.96 + 0.04 * ease(prog(t, a, a + 0.4))); }`).join('\n  ')}
  show($('#cta'), fade(t, ${tCta}, ${tCta + 0.4}), (1 - ease(prog(t, ${tCta}, ${tCta + 0.4}))) * 30);
  ${END_JS(tEnd)}
}
</script>`;
  return { name, duration: tEnd + 2.6, html, cover: tHook + 0.9 };
}

// ---------- Reels divulgatius (sense tasses) ----------
// Targeta final per seguir el compte (no ven res).
const FOLLOW_CARD = `
<div class="layer" id="end" style="background:#2F6B72;color:#fff;opacity:0">
  <div class="abs center" style="top:620px">
    <img src="${asset('assets/brand/el-glopet-logo-light.svg')}" style="height:110px">
    <p class="serif" style="font-size:74px;line-height:1.12;margin-top:80px">Una mica de català<br><em style="color:#DCEBEC">cada setmana</em></p>
    <p style="font-size:42px;margin-top:70px;font-weight:700">Segueix @elglopet</p>
    <p style="font-size:34px;margin-top:22px;opacity:.9">Desa't el vídeo i comparteix-lo 📌</p>
  </div>
</div>`;
// mode 'wr': mostra la forma que se'ns cola, compte enrere i la correcta. mode 'w': paraula + definició.
function reelEdu(name, hook1, hook2, items, mode, cta) {
  const tHook = 2.6, per = mode === 'wr' ? 3.0 : 3.2;
  const tCta = tHook + per * items.length, tEnd = tCta + 1.8;
  const card = (it, i) => mode === 'wr' ? `
  <div class="abs center" style="top:420px"><span class="pill" style="background:#fff;color:#B03A2E">✗ Se'ns cola</span></div>
  <div class="abs center" style="top:540px;padding:0 60px"><p class="serif" id="w${i}" style="font-size:150px;line-height:1.05;color:#7d746b">${it[0]}</p></div>
  <div class="abs center" id="c${i}" style="top:800px"><p style="font-size:120px;font-weight:800;color:#2F6B72"></p></div>
  <div class="abs center" id="r${i}" style="top:1000px;padding:0 60px;opacity:0">
    <span class="pill" style="background:#2E7D4F;color:#fff">✓ En català</span>
    <p class="serif" style="font-size:150px;line-height:1.05;margin-top:40px">${it[1]}</p>
    <p class="serif" style="font-size:46px;margin-top:50px;font-style:italic;opacity:.8">«${it[2]}»</p>
  </div>` : `
  <div class="abs" style="left:90px;right:90px;top:520px;background:#fff;border-radius:48px;padding:80px 70px 90px">
    <p class="serif" style="font-size:${it[0].length > 14 ? 104 : 130}px;line-height:1;font-weight:500">${it[0]}</p>
    <div style="height:5px;width:150px;background:${C.terra};margin:50px 0 44px;border-radius:3px"></div>
    <p style="font-size:50px;line-height:1.35;min-height:200px"><span id="d${i}"></span></p>
    ${it[2] ? `<p class="serif" id="n${i}" style="font-size:42px;margin-top:30px;font-style:italic;color:${C.terraDark};opacity:0">${it[2]}</p>` : ''}
  </div>`;
  const html = `
<div class="abs center" id="h1" style="top:620px;padding:0 80px">
  <p class="serif" style="font-size:92px;line-height:1.08">${hook1}</p>
  <p class="serif" id="h2" style="font-size:92px;line-height:1.08;font-style:italic;color:${C.terraDark};margin-top:24px">${hook2}</p>
</div>
<div class="abs center" id="cnt" style="top:200px;opacity:0"><p style="font-size:38px;font-weight:700;color:#2F6B72;letter-spacing:.06em" id="cnttxt"></p></div>
${items.map((it, i) => `<div class="layer" id="f${i}" style="opacity:0">${card(it, i)}</div>`).join('')}
<div class="abs center" id="cta" style="top:780px;opacity:0;padding:0 90px"><p class="serif" style="font-size:90px;line-height:1.1">${cta}</p></div>
${FOLLOW_CARD}
<script>${HELPERS}
const IT = ${JSON.stringify(items)};
function render(t) {
  show($('#h1'), fade(t, 0, 0.5, ${tHook - 0.35}, ${tHook - 0.05}));
  show($('#h2'), fade(t, 0.9, 1.3), (1 - ease(prog(t, 0.9, 1.3))) * 30);
  const k = Math.floor((t - ${tHook}) / ${per});
  show($('#cnt'), (k >= 0 && k < IT.length) ? 1 : 0);
  if (k >= 0 && k < IT.length) $('#cnttxt').textContent = (k + 1) + ' / ' + IT.length;
  IT.forEach((it, i) => {
    const a = ${tHook} + ${per} * i;
    show($('#f' + i), fade(t, a, a + 0.25, a + ${per} - 0.2, a + ${per}), (1 - ease(prog(t, a, a + 0.3))) * 30);
    ${mode === 'wr' ? `
    const rv = prog(t, a + 1.35, a + 1.6);
    const cd = t - a; const c = $('#c' + i + ' p');
    c.textContent = cd > 0.45 && cd < 1.35 ? String(3 - Math.min(2, Math.floor((cd - 0.45) / 0.3))) : '';
    $('#r' + i).style.opacity = ease(rv);
    const w = $('#w' + i); w.style.textDecoration = rv > 0 ? 'line-through' : 'none'; w.style.textDecorationColor = '#B03A2E'; w.style.textDecorationThickness = '8px';` : `
    const d = it[1]; const n = Math.floor(d.length * prog(t, a + 0.4, a + ${per} - 1.0));
    $('#d' + i).textContent = d.slice(0, n);
    const ne = document.getElementById('n' + i); if (ne) ne.style.opacity = ease(prog(t, a + ${per} - 0.9, a + ${per} - 0.6));`}
  });
  show($('#cta'), fade(t, ${tCta}, ${tCta + 0.4}), (1 - ease(prog(t, ${tCta}, ${tCta + 0.4}))) * 30);
  ${END_JS(tEnd)}
}
</script>`;
  return { name, duration: tEnd + 2.8, html, cover: mode === 'wr' ? tHook + 2.0 : tHook + per - 0.4 };
}

// ---------- Reel llarg d'una frase feta: situacions, significat, origen, ortografia i la tassa ----------
// La tassa es retalla amb la màscara del seu color (images/tassa-en-blanc/mascares).
function cutMug(slug, color) {
  const out = path.join(os.tmpdir(), `mug-${slug}-${color}.png`);
  execFileSync('convert', [path.join(ROOT, `images/tasses/${slug}/${color}-front@2x.webp`),
    '(', path.join(ROOT, `images/tassa-en-blanc/mascares/${color}.png`), '-alpha', 'extract', ')', '-alpha', 'off', '-compose', 'CopyOpacity', '-composite', out]);
  return 'file://' + out;
}
function reelFraseLlarga(c) {
  const p = P(c.slug); const mug = cutMug(c.slug, p.defaultColor);
  const ink = '#2A1E16', red = '#C8322B';
  // línia de temps
  const T = []; let t = 0;
  const add = (id, d) => { T.push({ id, a: t, b: t + d }); t += d; };
  add('hook', 2.8);
  c.situations.forEach((_, i) => { add('s' + i, 1.9); add('r' + i, 1.2); });
  add('mean', 4.0); add('orig', 4.0); add('spell', 3.6); add('mug', 3.4); add('cta', 2.2);
  const tEnd = t;
  const card = (inner) => `<div style="background:#fff;border-radius:48px;padding:70px 70px 80px;box-shadow:0 14px 0 rgba(0,0,0,.12)">${inner}</div>`;
  const label = (txt) => `<span class="pill" style="background:${ink};color:#fff">${txt}</span>`;
  const shout = `<p style="font-weight:900;font-size:190px;line-height:.9;color:${red};-webkit-text-stroke:8px ${ink};paint-order:stroke fill;text-shadow:0 14px 0 ${ink};letter-spacing:-.02em">${c.shout}</p>`;
  const html = `
<div class="layer" style="background:radial-gradient(circle at 50% 55%, #FFD84D, #FFB23F)"></div>
<div class="abs" id="rays" style="left:50%;top:55%;width:3600px;height:3600px;margin:-1800px 0 0 -1800px;border-radius:50%;background:repeating-conic-gradient(rgba(255,255,255,.28) 0deg 9deg, transparent 9deg 22.5deg)"></div>
<div class="abs center" id="hook" style="top:620px;padding:0 80px;opacity:0"><p class="serif" style="font-size:96px;line-height:1.08;color:${ink}">${c.hook}</p></div>
${c.situations.map((s, i) => `
<div class="abs" id="s${i}" style="left:80px;right:80px;top:600px;opacity:0">${card(`<p class="serif" style="font-size:72px;line-height:1.15">${s}</p>`)}</div>
<div class="abs center" id="r${i}" style="top:640px;opacity:0">${shout}</div>`).join('')}
<div class="abs" id="mean" style="left:80px;right:80px;top:520px;opacity:0">${card(`${label('Què vol dir?')}<p class="serif" style="font-size:110px;line-height:1;margin-top:40px">«${p.name}»</p><p style="font-size:52px;line-height:1.35;margin-top:40px">${c.meaning}</p>`)}</div>
<div class="abs" id="orig" style="left:80px;right:80px;top:520px;opacity:0">${card(`${label("D'on ve?")}<p style="font-size:54px;line-height:1.38;margin-top:44px">${c.origin}</p>`)}</div>
<div class="abs" id="spell" style="left:80px;right:80px;top:520px;opacity:0">${card(`${label('Com s\'escriu?')}
  <p style="font-size:84px;line-height:1.25;margin-top:44px"><b style="color:#2E7D4F">✓</b> <span class="serif">${c.spelling.ok}</span></p>
  ${c.spelling.ko.map((k) => `<p style="font-size:70px;line-height:1.3;margin-top:14px;color:#8d837a"><b style="color:#B03A2E">✗</b> <s class="serif">${k}</s></p>`).join('')}
  ${c.spelling.note ? `<p style="font-size:44px;line-height:1.35;margin-top:36px">${c.spelling.note}</p>` : ''}`)}</div>
<div class="abs" id="mugw" style="left:120px;right:120px;top:430px;height:840px;opacity:0;filter:drop-shadow(0 34px 30px rgba(90,40,0,.3))"><img src="${mug}" style="width:100%;height:100%;object-fit:contain"></div>
<div class="abs center" id="mugt" style="top:1330px;padding:0 90px;opacity:0"><p class="serif" style="font-size:80px;line-height:1.1;color:${ink}">${c.mugText}</p></div>
<div class="abs center" id="cta" style="top:760px;padding:0 90px;opacity:0"><p class="serif" style="font-size:104px;line-height:1.08;color:${ink}">${c.cta}</p></div>
${END_CARD}
<script>${HELPERS}
const TL = ${JSON.stringify(T)};
const back = (x) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
function render(t) {
  $('#rays').style.transform = 'rotate(' + (t * 7) + 'deg)';
  for (const s of TL) {
    const el = document.getElementById(s.id); if (!el) continue;
    const o = fade(t, s.a, s.a + 0.2, s.b - 0.15, s.b);
    if (s.id[0] === 'r') { const k = back(prog(t, s.a, s.a + 0.35)); el.style.opacity = o; el.style.transform = 'scale(' + (0.3 + 0.7 * k) + ') rotate(' + (-4 + Math.sin(t * 9) * 1.5) + 'deg)'; }
    else show(el, o, (1 - ease(prog(t, s.a, s.a + 0.3))) * 40);
  }
  const m = TL.find((s) => s.id === 'mug');
  const k = back(prog(t, m.a, m.a + 0.7));
  $('#mugw').style.opacity = fade(t, m.a, m.a + 0.15, m.b - 0.15, m.b);
  $('#mugw').style.transform = 'translateY(' + ((1 - k) * 600 + Math.sin(t * 3) * 8) + 'px) rotate(' + ((1 - k) * -12) + 'deg)';
  show($('#mugt'), fade(t, m.a + 0.6, m.a + 0.9, m.b - 0.15, m.b));
  ${END_JS(tEnd)}
}
</script>`;
  return { name: c.name, duration: tEnd + 3.0, html, cover: T[2].a + 0.6 };
}
const FRASES_LLARGUES = {
  'llarg-deu-n-hi-do': {
    name: 'llarg-deu-n-hi-do', slug: 'deu-n-hi-do', shout: 'DÉU<br>N\'HI DO!',
    hook: 'Si ets català,<br>aquesta la dius<br><em style="color:#8A4A33">cada dia</em> 👀',
    situations: [
      'Dilluns a les 8 del matí i veus tota la feina que t\'espera…',
      'Quan obres la factura de la llum…',
      'Quan l\'àvia et serveix el plat de canelons…',
      'Quan veus la cua del súper el 24 de desembre…',
    ],
    meaning: 'Serveix per remarcar que una cosa és grossa, important o sorprenent. Per bé… o per malament.',
    origin: 'Ve de l\'expressió <b>«Déu n\'hi doni»</b>. Amb el temps, el <i>doni</i> es va escurçar i va quedar <b>«Déu n\'hi do»</b>.',
    spelling: { ok: 'Déu n\'hi do', ko: ['Deu n\'hi do', 'Deunidó'], note: 'Porta accent perquè és <b>Déu</b>, el del cel (i no <i>deu</i>, el número).' },
    mugText: 'I ara, també<br><em style="color:#8A4A33">en tassa</em> ☕',
    cta: 'I tu, quan<br>la dius? 👇',
  },
};

// Reels de paraula (definició que s'escriu + tassa davant i darrere): [slug, ganxo 1, ganxo 2, crida].
const WORD_REELS = [
  ['bocamoll', 'Tots tenim un amic…', 'que no sap guardar un secret 🤫', 'Etiqueta el teu 👇'],
  ['llepafils', 'A tots els sopars de Nadal hi ha algú…', 'que troba un però a tot 🍽️', 'Etiqueta el teu 👇'],
  ['deler', 'Hi ha una paraula catalana…', 'per a qui trobes a faltar ❤️', 'Envia-li-ho 💌'],
  ['cap-de-trons', 'Tots tenim un amic…', 'amb idees brillants a les tres de la matinada 🎉', 'Etiqueta el teu 👇'],
  ['esma', 'Per tornar a la rutina…', 'necessites la teva esma 🧭', 'Envia-li-ho 💌'],
];

// Reels de foto: afegeix-ne un per cada foto nova.
const PHOTO_REELS = [
  // { name: 'foto-<paraula>', photo: 'instagram/fotos/<paraula>.jpg', hook: '…', cta: '…', focus: [0.5, 0.62], price: '8,95 € · enviament gratuït' (opcional, per a ofertes) },
];

// ---------- Reel 3: crea la teva (grava el configurador real) ----------
async function configuratorStates(browser, dir) {
  const ctx = await browser.newContext({ viewport: { width: 420, height: 900 }, deviceScaleFactor: 2.4 });
  await ctx.addInitScript(() => { try { localStorage.setItem('tdm-consent', JSON.stringify({ v: 2, analytics: false, at: Date.now() })); } catch (e) { /* res */ } });
  const page = await ctx.newPage();
  await page.goto(`${BASE_URL}/crea-la-teva-tassa/`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.querySelectorAll('[data-consent], .consent, .cookie-banner').forEach((e) => e.remove()));
  const states = [];
  let n = 0;
  const snap = async (caption, hold) => {
    await page.waitForTimeout(120);
    const file = path.join(dir, `s${String(n++).padStart(3, '0')}.png`);
    await (await page.$('.mug-photo')).screenshot({ path: file });
    states.push({ file, caption, hold });
  };
  // 1. Estructura i paraula, lletra a lletra
  await page.click('label.choice:nth-child(2)');
  await page.click('[data-gender="f"]');
  await page.fill('#mk-word', '');
  await page.fill('#mk-def1', '');
  await snap('1. Tria la frase', 0.9);
  for (const ch of 'tastaolletes') { await page.type('#mk-word', ch); await snap('2. Escriu la paraula', 0.09); }
  await snap('2. Escriu la paraula', 0.5);
  await page.fill('#mk-sub', 'avui ioga, demà ceràmica ');
  await page.click('#mk-sub'); await page.keyboard.press('End');
  await page.click('.emoji-btn[data-emoji="🤪"]');
  await snap('3. Afegeix-hi emoticones', 1.1);
  for (const d of ['cara-rialla', 'globus', 'estel']) { await page.click(`label.drawing:has(input[value="${d}"])`); await snap('4. Tria un dibuix', 0.55); }
  for (const c of ['Rosa', 'Verd', 'Taronja']) { await page.click(`label.swatch[title="${c}"]`); await snap('5. I el color', 0.55); }
  await page.fill('#mk-def2', 'Ho vol provar tot i no acaba mai res 😅');
  await page.click('[data-mug-view="back"]');
  await snap('6. Al darrere, la definició', 1.6);
  await ctx.close();
  return states;
}

function reelConfigurator(states) {
  let t = 1.4;
  const timeline = states.map((s) => { const a = t; t += s.hold; return { ...s, a }; });
  const tEnd = t + 0.4;
  const html = `
<div class="abs center" id="title" style="top:200px">
  <p class="serif" style="font-size:88px;line-height:1.05">No trobes la paraula?</p>
  <p class="serif" style="font-size:88px;line-height:1.05;font-style:italic;color:${C.terraDark}">Crea-la tu.</p>
</div>
<div class="abs" id="box" style="left:70px;right:70px;top:500px;height:940px;background:#fff;border-radius:60px;overflow:hidden">
  ${timeline.map((s, i) => `<img data-i="${i}" src="file://${s.file}" style="position:absolute;inset:20px;width:calc(100% - 40px);height:calc(100% - 40px);object-fit:contain;opacity:${i ? 0 : 1}">`).join('')}
</div>
<div class="abs center" id="cap" style="top:1500px"><span class="pill" id="pill" style="background:${C.ink};color:#fff;text-transform:none;letter-spacing:0;font-size:40px">${timeline[0].caption}</span></div>
${END_CARD}
<script>${HELPERS}
const TL = ${JSON.stringify(timeline.map((s) => ({ a: s.a, caption: s.caption })))};
function render(t) {
  show($('#title'), fade(t, 0, 0.5), (1 - ease(prog(t, 0, 0.5))) * 40);
  show($('#box'), fade(t, 0.2, 0.7));
  let i = 0; TL.forEach((s, k) => { if (t >= s.a) i = k; });
  document.querySelectorAll('[data-i]').forEach((im) => { im.style.opacity = +im.dataset.i === i ? 1 : 0; });
  $('#pill').textContent = TL[i].caption;
  show($('#cap'), fade(t, 0.6, 1.0));
  ${END_JS(tEnd)}
}
</script>`;
  return { name: 'crea-la-teva', duration: tEnd + 2.6, html, cover: 4.2 };
}

async function render(browser, reel) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), `reel-${reel.name}-`));
  const htmlFile = path.join(tmp, 'reel.html');
  fs.writeFileSync(htmlFile, `<!doctype html><html lang="ca"><head><meta charset="utf-8"><style>${BASE_CSS}</style></head><body>${reel.html}</body></html>`);
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  await page.goto('file://' + htmlFile, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => Promise.all([...document.images].map((i) => (i.complete ? 0 : new Promise((r) => { i.onload = r; i.onerror = r; })))));
  const frames = Math.round(reel.duration * FPS);
  for (let f = 0; f < frames; f += 1) {
    await page.evaluate((t) => window.render(t), f / FPS);
    await page.screenshot({ path: path.join(tmp, `f${String(f).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 92 });
  }
  await page.evaluate((t) => window.render(t), reel.cover);
  fs.mkdirSync(OUT, { recursive: true });
  await page.screenshot({ path: path.join(OUT, `${reel.name}-portada.jpg`), type: 'jpeg', quality: 90 });
  await page.close();
  const mp4 = path.join(OUT, `${reel.name}.mp4`);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(tmp, 'f%05d.jpg'),
    '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=stereo', '-shortest',
    '-c:v', 'libx264', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-crf', '20', '-preset', 'medium', '-r', String(FPS),
    '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', mp4]);
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`✔ ${path.relative(ROOT, mp4)} (${reel.duration.toFixed(1)} s)`);
}

(async () => {
  const only = process.argv.slice(2);
  const want = (n) => !only.length || only.includes(n);
  const browser = await chromium.launch();
  if (want('colors')) await render(browser, reelColors());
  for (const [slug, h1, h2, cta] of WORD_REELS) if (want(slug)) await render(browser, reelWord(slug, h1, h2, cta));
  if (want('edu-castellanismes')) await render(browser, reelEdu('edu-castellanismes', '5 castellanismes…', 'que se\'ns colen cada dia 👀', [['Vale', "D'acord", "D'acord, quedem a les vuit."], ['Tenir que', 'Haver de', "He d'anar a comprar pa."], ['Enterar-se', 'Assabentar-se', "M'he assabentat de tot."], ['Despedir-se', 'Acomiadar-se', 'Ens hem acomiadat a la porta.'], ['Lograr', 'Aconseguir', 'Ho hem aconseguit!']], 'wr', 'Quants n\'has encertat? 👇'));
  if (want('edu-paraules')) await render(browser, reelEdu('edu-paraules', 'Paraules catalanes…', 'que haurien de ser més famoses ✨', [['sobretaula', 'Estona de conversa que es fa a taula, després de dinar o sopar.', 'La millor part dels dinars de Nadal.'], ['xiuxiuejar', 'Parlar en veu molt baixa, gairebé sense fer soroll.', ''], ['endormiscar-se', 'Començar a adormir-se; quedar-se mig adormit.', 'Al sofà, després de dinar.'], ['gatzara', 'Cridòria alegre de gent que es diverteix.', 'Quan arriben els cosins.']], 'w', 'Quina és la teva preferida? 👇'));
  for (const [k, c] of Object.entries(FRASES_LLARGUES)) if (want(k)) await render(browser, reelFraseLlarga(c));
  if (want('frases-fetes')) await render(browser, reelFrases('frases-fetes', 'Frases fetes que…', 'tots hem dit alguna vegada 😂', ['deu-n-hi-do', 'sha-acabat-el-broquil', 'qui-no-te-feina-el-gat-pentina', 'cap-de-suro', 'ploure-a-bots-i-barrals', 'fer-el-ronsa'], 'Quina dius tu més? 👇'));
  for (const r of PHOTO_REELS) if (want(r.name) || want('fotos')) await render(browser, reelPhoto(r));
  if (want('crea-la-teva')) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'reel-states-'));
    const states = await configuratorStates(browser, dir);
    await render(browser, reelConfigurator(states));
    fs.rmSync(dir, { recursive: true, force: true });
  }
  await browser.close();
})();
