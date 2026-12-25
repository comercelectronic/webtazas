// Reels divulgatius d'El Glopet (data/reels.js): vídeo vertical 1080 × 1920 a 30 fps amb música i efectes propis.
// Execució: node scripts/reels-nous.js [part/parts] [nom|-]           → para-muse/elglopet/<data>_…_reel-<nom>/reel.mp4 i portada.jpg
//           node scripts/reels-nous.js prova <nom> <segons,…> <carpeta> → només fotogrames, per revisar
// Dibuixos 3D: Fluent Emoji de Microsoft (llicència MIT), a scripts/reels/emoji/. El so el fa scripts/reels/so.py (cal numpy; PYTHON=ruta).
const fs = require('fs'), path = require('path'), { spawn, spawnSync } = require('child_process');
const { REELS } = require('../data/reels'), ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'para-muse/elglopet'), FPS = 30;
const carpetaReel = (p) => path.join(OUT, `${p.data}_${p.hora.replace(':', '')}_reel-${p.nom}`);
module.exports = { REELS, carpetaReel };
if (require.main !== module) return;

const { chromium } = require('playwright');
const uri = (f, t) => `data:${t};base64,${fs.readFileSync(path.join(ROOT, f)).toString('base64')}`, font = (n) => uri(`assets/fonts/${n}.woff2`, 'font/woff2');
const MOTOR = fs.readFileSync(path.join(__dirname, 'reels/motor.js'), 'utf8'), EMO = [...new Set((MOTOR + JSON.stringify(REELS)).match(/['"][0-9a-f]{4,5}(-[0-9a-f]{4,5})*['"]/g).map((x) => x.slice(1, -1)))].filter((c) => fs.existsSync(path.join(__dirname, `reels/emoji/${c}.webp`)));
const CSS = `
@font-face{font-family:Lora;src:url(${font('lora')});font-weight:400 700}@font-face{font-family:Lora;src:url(${font('lora-ext')});font-weight:400 700;unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF}
@font-face{font-family:Lora;src:url(${font('lora-italic')});font-style:italic;font-weight:400 700}@font-face{font-family:Inter;src:url(${font('inter')});font-weight:100 900}
*{box-sizing:border-box;margin:0;padding:0}body{width:1080px;height:1920px;overflow:hidden;background:#000}#s{position:absolute;inset:0;overflow:hidden;color:var(--t);--t:#292823;--a:#9C5640}
.g{font-family:Lora;font-weight:500;letter-spacing:-.018em;line-height:1.08;text-wrap:balance}.g em{color:var(--a)}.p{font-family:Inter;font-weight:500;line-height:1.35;text-wrap:balance}
.e,.c{position:absolute;filter:none}.e{will-change:transform}.fi img{height:92px;display:block}
.cap{position:absolute;left:84px;right:84px;top:236px;z-index:30;display:flex;justify-content:space-between;align-items:center;font:600 34px/1 Inter;color:#292823}.cap img{height:52px;display:block}.cap .b{display:none}.cap.clar{color:#FFFEFC}.cap.clar .a{display:none}.cap.clar .b{display:block}
.pin{position:absolute;color:#FFFEFC;border-radius:30px;padding:18px 34px 20px;white-space:nowrap;box-shadow:0 14px 34px #0003}.pin b{display:block;font:500 92px/1.05 Lora;letter-spacing:-.015em}.pin small{display:block;font:500 34px/1.2 Inter;opacity:.85}
.w{display:inline-block;transform-origin:50% 80%}.op{position:absolute;left:84px;right:84px;height:360px;border-radius:44px;background:#FFFEFC;box-shadow:0 10px 30px #29282314;display:grid;place-items:center;font-family:Lora;font-weight:500;letter-spacing:-.015em}.op span{text-decoration-thickness:9px}
.nom{position:absolute;z-index:4;color:#FFFEFC;font:500 60px/1 Lora;padding:20px 32px 24px;border-radius:26px}.g>span{background:linear-gradient(#C0452F,#C0452F) 0 58%/0 14px no-repeat;padding:0 14px}
.xc{display:flex;align-items:center;gap:26px;padding:0 60px}.xc>b{width:120px;height:120px;border-radius:50%;background:#B66F54;color:#fff;font:500 60px/112px Lora;text-align:center;border:4px solid #E7E0D3;flex:none}.xc strong{display:block;font:600 48px/1.2 Inter}.xc small{font:400 36px/1.3 Inter;opacity:.65}
.ms{font:500 52px/1.25 Inter;padding:26px 36px 30px;border-radius:38px;max-width:800px;background:#FFFEFC;color:#292823;transform-origin:0 100%}.ms small{display:block;font:600 30px/1.3 Inter;color:#4C6A86;margin-bottom:6px}.ms.aina{justify-self:start;border-bottom-left-radius:10px}.ms.laia{justify-self:end;background:#B66F54;color:#FFFEFC;border-bottom-right-radius:10px;transform-origin:100% 100%}.ms.laia small{color:#F9E4D6}.ms.dia{justify-self:center;background:#29282318;font-size:36px;padding:16px 30px;border-radius:30px;transform-origin:50% 50%}`;
(async () => {
  const prova = process.argv[2] === 'prova', [de, cada] = prova ? [0, 1] : (process.argv[2] || '0/1').split('/').map(Number), sola = process.argv[3], L = REELS.filter((r) => !sola || sola === '-' || sola.split(',').includes(r.nom)).filter((_, i) => i % cada === de);
  const E = Object.fromEntries(EMO.map((c) => [c, uri(`scripts/reels/emoji/${c}.webp`, 'image/webp')])), logo = uri('assets/brand/el-glopet-logo.svg', 'image/svg+xml'), logoClar = uri('assets/brand/el-glopet-logo-light.svg', 'image/svg+xml'), mapa = JSON.parse(fs.readFileSync(path.join(__dirname, 'reels/mapa.json')));
  const b = await chromium.launch();
  for (const p of L) {
    const T0 = Date.now(), pg = await b.newPage({ viewport: { width: 1080, height: 1920 } }); pg.on('pageerror', (e) => console.log('ERR', p.nom, e.message)); pg.on('console', (m) => m.type() === 'error' && console.log('ERR', p.nom, m.text()));
    await pg.setContent(`<!DOCTYPE html><meta charset="utf-8"><style>${CSS}</style><body><div id="s"></div><div class="cap"><span><img class="a" src="${logo}"><img class="b" src="${logoClar}"></span><span>${p.nomSerie}</span></div></body>`);
    await pg.addScriptTag({ content: MOTOR }); const teu = new Set(EMO.filter((c) => JSON.stringify(p).includes(c) || MOTOR.includes(`'${c}'`)));
    const info = await pg.evaluate(async ({ p, E, logo, logoClar, mapa }) => { await Promise.all(['500 20px Lora', 'italic 500 20px Lora', '400 20px Inter', '500 20px Inter', '600 20px Inter'].map((f) => document.fonts.load(f, 'aàçl·ə'))); const r = prepara(p, { E, logo, logoClar, mapa }); await Promise.all([...document.images].map((i) => i.decode().catch(() => 0))); return r; }, { p, E: Object.fromEntries([...teu].map((c) => [c, E[c]])), logo, logoClar, mapa });
    const cdp = await pg.context().newCDPSession(pg), foto = async (t, q = 92) => { await pg.evaluate((x) => quadre(x), t); return Buffer.from((await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: q, optimizeForSpeed: true })).data, 'base64'); };
    if (prova) { const D = process.argv[5], S = process.argv[4] === 'auto' ? Array.from({ length: 12 }, (_, i) => +(info.dur * (i + .35) / 12).toFixed(2)) : process.argv[4].split(',').map(Number); fs.mkdirSync(D, { recursive: true }); for (const s of S) fs.writeFileSync(path.join(D, `${p.nom}-${String(s.toFixed(2)).padStart(5, '0')}.jpg`), await foto(s)); console.log(p.nom, info.dur.toFixed(1), 's', info.so.length, 'sons'); await pg.close(); continue; }
    const D = carpetaReel(p); fs.mkdirSync(D, { recursive: true }); const wav = path.join(require('os').tmpdir(), `so-${p.nom}-${process.pid}.wav`);
    const r = spawnSync(process.env.PYTHON || 'python3', [path.join(__dirname, 'reels/so.py'), wav], { input: JSON.stringify({ dur: info.dur, so: info.so, musica: info.musica, llavor: REELS.indexOf(p) }), encoding: 'utf8' }); if (r.status) throw new Error(`so.py: ${r.stderr}`);
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-', '-i', wav, '-shortest', '-c:v', 'libx264', '-threads', '1', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-crf', '21', '-preset', 'medium', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', path.join(D, 'reel.mp4')], { stdio: ['pipe', 'inherit', 'inherit'] });
    fs.writeFileSync(path.join(D, 'portada.jpg'), await foto(info.port, 93)); await pg.evaluate(() => quadre(0));
    for (let f = 0, N = Math.round(info.dur * FPS); f < N; f++) if (!ff.stdin.write(await foto(f / FPS))) await new Promise((q) => ff.stdin.once('drain', q));
    ff.stdin.end(); await new Promise((q) => ff.on('close', q)); fs.unlinkSync(wav); await pg.close(); console.log(`${p.data} ${p.nom} ${info.dur.toFixed(1)} s en ${((Date.now() - T0) / 1000).toFixed(0)} s`);
  }
  await b.close();
})();
