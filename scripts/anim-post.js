// Post animat per al feed d'Instagram (1080×1350): una imatge (JPG) i un vídeo curt en bucle (MP4).
// El dibuix és una pàgina HTML amb render(t); Playwright en fa els fotogrames i ffmpeg el vídeo.
//
//   node scripts/anim-post.js deu-n-hi-do
//
// Surt a instagram/posts/anim-<nom>.jpg i instagram/reels/anim-<nom>.mp4.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
let chromium;
try { ({ chromium } = require('playwright')); } catch (e) { ({ chromium } = require('/opt/node-tools/node_modules/playwright')); }

const ROOT = path.join(__dirname, '..');
const catalog = require('../data/catalog.json');
const asset = (p) => 'file://' + path.join(ROOT, p);
const W = 1080, H = 1350, FPS = 30;

const POSTS = {
  'deu-n-hi-do': {
    slug: 'deu-n-hi-do',
    bg: ['#FFD84D', '#FFB23F'], ray: 'rgba(255,255,255,.28)', ink: '#2A1E16', accent: '#C8322B',
    top: 'Dilluns a les 8 del matí.<br>Arribes a la feina i veus tot el que t\'espera…',
    big: 'DÉU<br>N\'HI DO!',
    sticker: 'Frase<br>feta',
    bottom: 'Serveix per remarcar que una cosa és grossa, important o sorprenent.',
    duration: 6,
  },
};

// Tassa retallada: la imatge de la web amb la màscara del seu color (images/tassa-en-blanc/mascares).
function cutMug(p, dir) {
  const out = path.join(dir, 'mug.png');
  execFileSync('convert', [path.join(ROOT, `images/tasses/${p.slug}/${p.defaultColor}-front@2x.webp`),
    '(', path.join(ROOT, `images/tassa-en-blanc/mascares/${p.defaultColor}.png`), '-alpha', 'extract', ')', '-alpha', 'off', '-compose', 'CopyOpacity', '-composite', out]);
  return 'file://' + out;
}

function html(c, dir) {
  const p = catalog.find((x) => x.slug === c.slug);
  const mug = cutMug(p, dir);
  return `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: Lora; src: url('${asset('assets/fonts/lora.woff2')}'); font-weight: 400 700; }
@font-face { font-family: Lora; src: url('${asset('assets/fonts/lora-italic.woff2')}'); font-style: italic; font-weight: 400 700; }
@font-face { font-family: Inter; src: url('${asset('assets/fonts/inter.woff2')}'); font-weight: 100 900; }
*{box-sizing:border-box;margin:0;padding:0} html,body{width:${W}px;height:${H}px;overflow:hidden}
body{font-family:Inter,sans-serif;color:${c.ink};background:radial-gradient(circle at 50% 55%, ${c.bg[0]}, ${c.bg[1]});position:relative}
.abs{position:absolute}
#rays{left:50%;top:58%;width:2600px;height:2600px;margin:-1300px 0 0 -1300px;
  background:repeating-conic-gradient(${c.ray} 0deg 9deg, transparent 9deg 22.5deg);border-radius:50%}
#top{left:70px;right:70px;top:70px;font-family:Lora,serif;font-size:50px;line-height:1.15;background:#fff;border-radius:34px;padding:28px 36px;box-shadow:0 10px 0 rgba(0,0,0,.12)}
#top:after{content:'';position:absolute;left:120px;bottom:-30px;border:18px solid transparent;border-top:24px solid #fff;border-left:22px solid #fff}
#mugw{left:170px;top:290px;width:720px;height:720px;filter:drop-shadow(0 30px 26px rgba(90,40,0,.28))}
#mug{width:100%;height:100%;object-fit:contain}
#big{left:0;right:0;top:985px;text-align:center;font-weight:900;font-size:136px;line-height:.9;letter-spacing:-.02em;color:${c.accent};
  -webkit-text-stroke:6px ${c.ink};paint-order:stroke fill;text-shadow:0 10px 0 ${c.ink}}
#sticker{right:56px;top:280px;width:190px;height:190px;border-radius:50%;background:${c.ink};color:#fff;display:grid;place-items:center;text-align:center;
  font-weight:800;font-size:38px;line-height:1.05;text-transform:uppercase;letter-spacing:.03em}
#bottom{left:80px;right:80px;bottom:40px;text-align:center;font-size:30px;font-weight:600;opacity:.85}
.spark{font-size:70px;color:#fff;text-shadow:0 4px 0 rgba(0,0,0,.15)}
#logo{left:70px;top:1215px;height:44px;opacity:.0}
</style></head><body>
<div class="abs" id="rays"></div>
<div class="abs spark" id="s1" style="left:90px;top:420px">✦</div>
<div class="abs spark" id="s2" style="left:930px;top:640px">✦</div>
<div class="abs spark" id="s3" style="left:150px;top:860px;font-size:50px">✦</div>
<div class="abs" id="mugw"><img id="mug" src="${mug}"></div>
<div class="abs" id="sticker">${c.sticker}</div>
<div class="abs" id="top">${c.top}</div>
<div class="abs" id="big">${c.big}</div>
<div class="abs" id="bottom">${c.bottom} · @elglopet</div>
<script>
const $=(s)=>document.querySelector(s);
const cl=(x)=>Math.max(0,Math.min(1,x)); const pr=(t,a,b)=>cl((t-a)/(b-a));
const back=(x)=>{const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};
const D=${c.duration};
window.render=function(t){
  $('#rays').style.transform='rotate('+(t*8)+'deg)';
  const m=back(pr(t,0.1,0.8)); const bob=Math.sin(t*2*Math.PI/2)*8*pr(t,0.8,1.2);
  $('#mugw').style.transform='translateY('+((1-m)*500+bob)+'px) rotate('+((1-m)*-14+Math.sin(t*Math.PI)*1.5)+'deg)';
  const tp=back(pr(t,0.5,1.0)); $('#top').style.transform='scale('+tp+')'; $('#top').style.transformOrigin='20% 100%';
  const b=back(pr(t,1.0,1.4)); const pulse=1+0.04*Math.max(0,Math.sin((t-1.4)*Math.PI*1.5))*pr(t,1.4,1.6);
  $('#big').style.transform='scale('+(b*pulse)+') rotate(-3deg)';
  const s=back(pr(t,1.4,1.8)); $('#sticker').style.transform='scale('+s+') rotate('+(12+Math.sin(t*3)*4)+'deg)';
  $('#bottom').style.opacity=0.85*pr(t,1.8,2.2);
  ['#s1','#s2','#s3'].forEach((id,i)=>{const k=(Math.sin(t*4+i*2)+1)/2;$(id).style.opacity=pr(t,1.2+i*.2,1.5+i*.2)*(0.4+0.6*k);$(id).style.transform='scale('+(0.7+0.5*k)+') rotate('+(t*40)+'deg)';});
};
</script></body></html>`;
}

(async () => {
  const names = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(POSTS);
  const browser = await chromium.launch();
  for (const name of names) {
    const c = POSTS[name];
    if (!c) throw new Error(`No hi ha cap post animat «${name}»`);
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'anim-'));
    const file = path.join(tmp, 'p.html'); fs.writeFileSync(file, html(c, tmp));
    const page = await browser.newPage({ viewport: { width: W, height: H } });
    await page.goto('file://' + file, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const n = Math.round(c.duration * FPS);
    for (let f = 0; f < n; f += 1) {
      await page.evaluate((t) => window.render(t), f / FPS);
      await page.screenshot({ path: path.join(tmp, `f${String(f).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 92 });
    }
    await page.evaluate((t) => window.render(t), 3.0);
    await page.screenshot({ path: path.join(ROOT, `instagram/posts/anim-${name}.jpg`), type: 'jpeg', quality: 92 });
    await page.close();
    const mp4 = path.join(ROOT, `instagram/reels/anim-${name}.mp4`);
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(tmp, 'f%04d.jpg'),
      '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=stereo', '-shortest',
      '-c:v', 'libx264', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-crf', '19', '-preset', 'medium', '-r', String(FPS),
      '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', mp4]);
    fs.rmSync(tmp, { recursive: true, force: true });
    console.log(`✔ instagram/posts/anim-${name}.jpg i instagram/reels/anim-${name}.mp4`);
  }
  await browser.close();
})();
