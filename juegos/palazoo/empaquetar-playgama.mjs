/* Prepara el paquete de Playgama: node empaquetar-playgama.mjs <carpeta de salida>. Dentro queda index.html en la raíz, como piden.
   Es el mismo juego con su SDK (Bridge). Cambia lo que allí no se admite: no hay juego en línea ni ranking por servidores de fuera, la partida va por su almacén,
   los efectos son grabaciones (efectos/) y Esc no hace nada. Ver PLAYGAMA.md. */
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { DISCOS, GRADA } from './src/discos.js';
const aqui = path.dirname(fileURLToPath(import.meta.url)), out = process.argv[2]; if (!out) { console.error('Falta la carpeta de salida'); process.exit(1); }
if (fs.existsSync(out) && fs.readdirSync(out).length) { console.error('La carpeta de salida no está vacía'); process.exit(1); }
let h = fs.readFileSync(path.join(aqui, 'index.html'), 'utf8'); const pon = (a, b) => { if (h.split(a).length !== 2) throw new Error('No encuentro: ' + a); h = h.replace(a, () => b); };
/* El SDK va el primero y sin async; hasta que está listo no se ve nada del juego. */
pon('<head>', '<head>\n<script src="https://bridge.playgama.com/v2/stable/playgama-bridge.js"></script>\n<style>html.espera body{visibility:hidden}</style><script>document.documentElement.classList.add("espera")</script>');
pon('<meta name="palazoo:api" content="/api/palazoo">', '<meta name="palazoo:api" content="">'); pon('<script src="game.js"></script>', '<script src="arranque.js"></script>'); h = h.replace(/<meta name="claude:[^>]*>\n/g, '');
const lista = ['game.js', 'letras.css', 'animales.json', 'animales2.json', 'caras.webp', 'publico-m.webp', 'publico.webp', 'materiales-m.webp', 'materiales.webp', ...['azotea', 'playa', 'selva', 'nieve', 'feria', 'puerto', 'canon', 'torre'].map((k) => `cielo-${k}.webp`), ...['azotea', 'playa', 'selva', 'nieve', 'feria', 'puerto', 'canon', 'metro', 'torre'].map((k) => `mapa-${k}.webp`),
  'fotos.LICENSE.txt', 'three.LICENSE.txt', 'noble.LICENSE.txt', 'letras.LICENSE.txt', 'musica/LICENSE.txt', ...[...Object.keys(DISCOS), ...GRADA].map((k) => `musica/${k}.mp3`), 'efectos/LICENSE.txt', ...['nota', 'grave', 'bombo', 'pala', 'cristal', 'muelle', 'ruido'].map((k) => `efectos/${k}.mp3`)];
for (const d of ['musica', 'efectos']) fs.mkdirSync(path.join(out, d), { recursive: true });
fs.writeFileSync(path.join(out, 'index.html'), h); for (const f of ['arranque.js', 'playgama-bridge-config.json']) fs.copyFileSync(path.join(aqui, 'playgama', f), path.join(out, f)); for (const f of lista) fs.copyFileSync(path.join(aqui, f), path.join(out, f));
const n = fs.readdirSync(out, { recursive: true }).reduce((s, f) => { const e = fs.statSync(path.join(out, f)); return s + (e.isFile() ? e.size : 0); }, 0); console.log(`Listo en ${out}: ${(n / 1048576).toFixed(1)} MB`);
