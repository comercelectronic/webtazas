// Reels (MP4 vertical 1080 × 1920, 30 fps, sense música) del calendari: para-muse/elglopet/<data>_…_reel-…/reel.mp4 i portada.jpg.
// La tassa és la mateixa del web en 3D (assets/tassa3d.js), fotograma a fotograma. Execució: node scripts/calendari-reels.js [part/parts] [data] [segon]
// Amb un segon, només desa aquell fotograma a la portada (per provar).
const fs = require('fs'), path = require('path'), { spawn } = require('child_process'), { chromium } = require('playwright');
const { CAL, CAT, carpeta } = require('./calendari'), PAR = require('../data/paraules.json'), site = require('../data/site.json');
const ROOT = path.join(__dirname, '..'), HEX = Object.fromEntries(site.colors.map((c) => [c.id, c.hex])), FPS = 30;
const uri = (f, t) => `data:${t};base64,${fs.readFileSync(path.join(ROOT, f)).toString('base64')}`, font = (n) => uri(`assets/fonts/${n}.woff2`, 'font/woff2');
const [de, cada] = (process.argv[2] || '0/1').split('/').map(Number), sola = process.argv[3], segon = process.argv[4];
const PAL = { crema: ['#F4EFE6', '#292823', '#9C5640'], terra: ['#B66F54', '#FFFEFC', '#F9E4D6'], sage: ['#C5CDB8', '#292823', '#7A3B26'], tinta: ['#292823', '#FFFEFC', '#E3A58B'], rosat: ['#F3E2D9', '#292823', '#9C5640'] }, RONDA = ['terra', 'sage', 'tinta', 'rosat', 'crema'];
const CSS = `
@font-face{font-family:Lora;src:url(${font('lora')});font-weight:400 700}@font-face{font-family:Lora;src:url(${font('lora-ext')});font-weight:400 700;unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF}
@font-face{font-family:Lora;src:url(${font('lora-italic')});font-style:italic;font-weight:400 700}@font-face{font-family:Inter;src:url(${font('inter')});font-weight:100 900}
*{box-sizing:border-box;margin:0;padding:0}body{width:1080px;height:1920px;overflow:hidden;color:var(--t);font:400 46px/1.4 Inter}canvas{position:absolute;inset:0;width:1080px;height:1920px}
.x{position:absolute;left:84px;right:84px;top:250px;opacity:0}.x .g{font-family:Lora;font-weight:500;letter-spacing:-.015em;line-height:1.08;text-wrap:balance}.x em{color:var(--a)}.x small{display:block;font:400 46px/1.35 Inter;margin-top:26px}
.op{display:grid;gap:18px;margin-top:40px}.op div{display:grid;grid-template-columns:90px 1fr;align-items:center;background:#FFFEFC;color:#292823;border-radius:26px;padding:22px 30px 22px 10px;font-size:42px;line-height:1.25;transition:none}.op b{font:500 60px/1 Lora;color:#9C5640;text-align:center}
.bar{height:12px;border-radius:6px;background:var(--a);margin-top:34px;transform-origin:0 50%}.peu{position:absolute;left:0;right:0;top:1560px;text-align:center;font:500 44px/1.3 Inter;opacity:0}.peu img{display:block;height:84px;margin:0 auto 18px}`;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

/** Guió: textos amb inici i final, i què fa la tassa a cada moment. */
function guio(p) {
  const X = [], M = []; let dur;
  const t = (a, b, h, max, alt) => X.push({ a, b, h, max, alt });
  if (p.mode === 'paraula') {
    const c = CAT[p.tassa], w = PAR[p.tassa], defs = c.def1 ? [c.def1, c.def2] : [c.summary, w ? `«${w.exemple}»` : ''];
    t(0, 3, `${c.intro ? `<p class="g" data-r=".5"><em>${esc(c.intro)}</em></p>` : ''}<p class="g">${esc(c.intro ? c.name.toLowerCase() : c.name)}</p>`, 190, 480);
    t(3, 6.2, `<p class="g">${esc(defs[0])}</p>`, 92, 480); t(6.2, 9.4, `<p class="g"><em>${esc(defs[1])}</em></p>`, 92, 480); t(9.4, 12, `<p class="g">${c.category === 'amor' ? 'Envia-la a la teva persona.' : 'Etiqueta qui ja saps.'}</p>`, 130, 480);
    const dors = fs.existsSync(path.join(ROOT, `images/estampes/${p.tassa}-b.webp`)); // sense res al darrere, fa la volta sencera i torna al dibuix
    M.push([0, 'canvia', p.tassa, 'a'], ...(dors ? [[2.8, 'mira', 'b'], [9.2, 'mira', 'a']] : [[2.8, 'canvia', p.tassa, 'a'], [9.2, 'canvia', p.tassa, 'a']])); dur = 12;
  } else if (p.mode === 'endevina') {
    const op = `<div class="op">${p.opcions.map((o, i) => `<div data-op="${i}"><b>${'ABC'[i]}</b><span>${esc(o)}</span></div>`).join('')}</div>`, c = CAT[p.tassa];
    t(0, 8.6, `<small style="margin:0 0 6px">Què vol dir</small><p class="g">${esc((PAR[p.tassa] || {}).terme || c.name.toLowerCase())}?</p>${op}<div class="bar"></div>`, 124, 760);
    t(8.6, 11.5, `<p class="g">${esc(c.def2 || c.summary)}</p>`, 96, 520); M.push([0, 'blanc', p.tassa], [5.7, 'canvia', p.tassa]); dur = 11.5; // en blanc fins que es resol
  } else {
    const n = 1.75; t(0, 1.5, `<p class="g">${esc(p.titol)}</p>`, 150, 420);
    p.paraules.forEach(([s, d], i) => { const a = 1.5 + i * n; t(a, a + n, `<p class="g"><em>${esc(d)}</em></p>`, 120, 420); if (i) M.push([a - .15, 'canvia', s, 'a']); }); M.unshift([0, 'canvia', p.paraules[0][0], 'a']);
    dur = 1.5 + p.paraules.length * n + 2.2; t(dur - 2.2, dur, '<p class="g">I la teva, quina és?</p>', 140, 420);
  }
  return { X, M, dur };
}

(async () => {
  const L = CAL.map((p, i) => [p, i]).filter(([p]) => p.tipus === 'reel' && (!sola || sola === '-' || p.data === sola)).filter((_, i) => i % cada === de);
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const [p] of L) {
    const n = CAL.filter((q) => q.tipus === 'reel').indexOf(p), k = PAL[RONDA[n % RONDA.length]], { X, M, dur } = guio(p), D = carpeta(p); fs.mkdirSync(D, { recursive: true });
    const slugs = [...new Set(M.filter((m) => m[1] !== 'mira').map((m) => m[2]))], est = Object.fromEntries(slugs.map((s) => [s, ['a', 'b'].map((c) => { const f = `images/estampes/${s}-${c}.webp`; return fs.existsSync(path.join(ROOT, f)) ? uri(f, 'image/webp') : null; })]));
    const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } }); pg.on('pageerror', (e) => console.log('ERR', e.message));
    await pg.setContent(`<style>${CSS}</style><body style="background:${k[0]};--t:${k[1]};--a:${k[2]}"><canvas></canvas>${X.map((x) => `<div class="x">${x.h}</div>`).join('')}<div class="peu"><img src="${uri(`assets/brand/el-glopet-logo${k[1] === '#FFFEFC' ? '-light' : ''}.svg`, 'image/svg+xml')}">elglopet.com</div></body>`);
    await pg.evaluate(() => { window.requestAnimationFrame = () => 0; }); await pg.addScriptTag({ path: path.join(ROOT, 'assets/tassa3d.js') });
    await pg.evaluate(async ({ X, M, est, hex, dur, p, col }) => {
      await Promise.all(['500 20px Lora', 'italic 500 20px Lora', '400 20px Inter', '500 20px Inter'].map((f) => document.fonts.load(f, 'aàçl·ə')));
      const car = async (u) => { if (!u) return null; const i = new Image(); i.src = u; await i.decode(); return i; }, E = {}; for (const s in est) E[s] = await Promise.all(est[s].map(car)); await document.querySelector('.peu img').decode();
      const T = [...document.querySelectorAll('.x')]; T.forEach((e, i) => { const G = [...e.querySelectorAll('.g')]; for (let f = 1; f > .35; f -= .02) { G.forEach((g) => { g.style.fontSize = `${X[i].max * f * (g.dataset.r || 1)}px`; }); if (e.scrollHeight <= X[i].alt && G.every((g) => g.scrollWidth <= g.clientWidth + 1)) break; } });
      let petita = p.mode === 'endevina'; const t3 = Tassa3D(document.querySelector('canvas'), { color: hex[slug0()], lloc: () => ({ x: .5, y: petita ? .7 : .605, alt: petita ? .3 : .4, ample: .86 }) }); function slug0() { return M[0][2]; }
      const suau = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }, fets = new Set(), ops = [...document.querySelectorAll('[data-op]')], bar = document.querySelector('.bar'), peu = document.querySelector('.peu');
      const ini = M[0][1] === 'blanc' ? [null, null] : E[slug0()]; t3.canvia(ini[0], ini[1], hex[slug0()]); fets.add(0); t3.avanca(1.2);
      window.quadre = (t) => {
        if (petita && t >= 8.5) petita = false;   // un cop resolt, la tassa creix i deixa lloc al logotip
        M.forEach((m, i) => { if (t >= m[0] && !fets.has(i)) { fets.add(i); if (m[1] === 'mira') t3.mira(m[2]); else t3.canvia(E[m[2]][0], E[m[2]][1], hex[m[2]]); } });
        T.forEach((e, i) => { const x = X[i], en = x.a === 0 ? 1 : suau((t - x.a - .12) / .3), su = x.b >= dur ? 0 : suau((t - x.b + .14) / .24); e.style.opacity = t < x.a || t > x.b + .1 ? 0 : en * (1 - su); e.style.transform = `translateY(${(1 - en) * 34 - su * 20}px)`; });
        if (bar) { bar.style.transform = `scaleX(${Math.max(0, 1 - t / 5.6)})`; ops.forEach((o, i) => { const r = suau((t - 5.8) / .3); o.style.opacity = i === p.bona ? 1 : 1 - r * .6; o.style.outline = i === p.bona ? `${6 * r}px solid ${col}` : ''; }); }
        peu.style.opacity = suau((t - dur + 2.3) / .4); t3.avanca(1 / 30);
      };
    }, { X: X.map(({ a, b, max, alt }) => ({ a, b, max, alt })), M, est, hex: Object.fromEntries(slugs.map((s) => [s, HEX[CAT[s].defaultColor]])), dur, p: { mode: p.mode, bona: p.bona }, col: k[2] === '#F9E4D6' ? '#292823' : k[2] });
    const T0 = Date.now(), N = Math.round(dur * FPS), foto = () => pg.screenshot({ type: 'jpeg', quality: 93 });
    if (segon) { for (let f = 0; f <= segon * FPS; f++) await pg.evaluate((t) => quadre(t), f / FPS); fs.writeFileSync(path.join(D, 'portada.jpg'), await foto()); console.log((Date.now() - T0) / (segon * FPS), 'ms/fotograma'); await pg.close(); continue; }
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-', '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=stereo', '-shortest', '-c:v', 'libx264', '-threads', '1', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-crf', '20', '-preset', 'medium', '-c:a', 'aac', '-b:a', '96k', '-movflags', '+faststart', path.join(D, 'reel.mp4')], { stdio: ['pipe', 'inherit', 'inherit'] });
    const port = Math.round((p.mode === 'rafega' ? .9 : 1.4) * FPS);
    for (let f = 0; f < N; f++) { await pg.evaluate((t) => quadre(t), f / FPS); const j = await foto(); if (f === port) fs.writeFileSync(path.join(D, 'portada.jpg'), j); if (!ff.stdin.write(j)) await new Promise((r) => ff.stdin.once('drain', r)); }
    ff.stdin.end(); await new Promise((r) => ff.on('close', r)); await pg.close(); console.log(`${p.data} ${dur.toFixed(1)} s en ${((Date.now() - T0) / 1000).toFixed(0)} s`);
  }
  await b.close();
})();
