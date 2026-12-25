// Versió lleugera dels reels divulgatius per a les guies de la web: videos/<nom>.mp4 (540 × 960) i videos/<nom>.jpg.
// Execució: node scripts/videos-web.js  (després de scripts/reels-nous.js; només fa els que surten a scripts/articles-llengua.js)
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { REELS, carpetaReel } = require('./reels-nous'), OUT = path.join(__dirname, '../videos');
const noms = [...new Set(require('./articles-llengua').flatMap((a) => a.sections.flatMap((s) => s.videos || [])))], info = {};
fs.mkdirSync(OUT, { recursive: true });
for (const n of noms) {
  const p = REELS.find((r) => r.nom === n); if (!p) throw new Error(`Vídeo desconegut: ${n}`);
  const D = carpetaReel(p), ff = (...a) => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...a]);
  if (!process.argv.includes('--portades')) ff('-i', path.join(D, 'reel.mp4'), '-vf', 'scale=540:960:flags=lanczos', '-c:v', 'libx264', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-crf', '27', '-preset', 'slow', '-c:a', 'aac', '-b:a', '80k', '-movflags', '+faststart', path.join(OUT, `${n}.mp4`));
  // Els mapes tenen tots la mateixa portada: a la web s'hi veu el mapa sencer, amb les paraules posades.
  ff(...(p.motor === 'mapa' ? ['-sseof', '-0.7', '-i', path.join(D, 'reel.mp4'), '-frames:v', '1'] : ['-i', path.join(D, 'portada.jpg')]), '-vf', 'scale=540:960:flags=lanczos', '-q:v', '5', path.join(OUT, `${n}.jpg`));
  const mots = p.motor === 'mapa' && [...new Set(p.llocs.map((l) => l[3]))];
  info[n] = { titol: mots ? `${mots[0][0].toUpperCase()}${mots[0].slice(1)}, ${mots.slice(1).join(', ')}` : p.titol, segons: Math.round(+execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path.join(D, 'reel.mp4')], { encoding: 'utf8' })), text: p.text.split('\n')[0].replace(/[\u{1F000}-\u{1FFFF}\u2600-\u27BF\uFE0F]/gu, '').trim() };
}
fs.writeFileSync(path.join(__dirname, '../data/videos.json'), JSON.stringify(info, null, 1) + '\n');
console.log(`✔ ${noms.length} vídeos a videos/`);
