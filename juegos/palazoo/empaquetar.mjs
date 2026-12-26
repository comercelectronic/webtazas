/* Prepara la carpeta que se sube a CrazyGames: node empaquetar.mjs <carpeta de salida> [servidor] [completo]
   «completo» es para el Full Launch, cuando CrazyGames ya deja poner anuncios: añade el botón de ver un vídeo para doblar las monedas. En el Basic Launch no debe salir.
   Es el mismo juego con su SDK. Jugar en línea funciona sin servidor propio (ver src/cita.js). Lo único que necesita servidor es la
   liga de amigos por código; el reto de la semana y los retos con código no. Va sin él a propósito: con muchas visitas gastaría el plan gratuito de Netlify, que es el de la tienda.
   Para ponerlo: https://elglopet.com/api/palazoo o, mejor, uno aparte. */
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), out = process.argv[2]; if (!out) { console.error('Falta la carpeta de salida'); process.exit(1); }
const COMP = process.argv.includes('completo'), API = process.argv[3] && process.argv[3] !== 'completo' ? process.argv[3] : '', SDK = 'https://sdk.crazygames.com/crazygames-sdk-v3.js'; fs.mkdirSync(out, { recursive: true });
let h = fs.readFileSync(path.join(here, 'index.html'), 'utf8'); const swap = (a, b) => { if (h.split(a).length !== 2) throw new Error('No encuentro: ' + a); h = h.replace(a, b); };
swap('<meta name="palazoo:api" content="/api/palazoo">', `<meta name="palazoo:api" content="${API}">`); swap('<script src="game.js">', `<script src="${SDK}"></script>\n<script src="game.js">`); h = h.replace(/<meta name="claude:[^>]*>\n/g, ''); if (COMP) h = h.replace('</head>', '<meta name="palazoo:video" content="1">\n</head>');
fs.writeFileSync(path.join(out, 'index.html'), h); let n = Buffer.byteLength(h); for (const f of ['game.js', 'letras.css', 'animales.json', 'caras.webp', 'publico.webp', 'materiales.webp', 'cielo-azotea.webp', 'cielo-playa.webp', 'cielo-selva.webp', 'cielo-nieve.webp', 'cielo-feria.webp', 'cielo-puerto.webp', 'cielo-canon.webp', 'cielo-torre.webp', 'fotos.LICENSE.txt', 'three.LICENSE.txt', 'noble.LICENSE.txt', 'letras.LICENSE.txt']) { fs.copyFileSync(path.join(here, f), path.join(out, f)); n += fs.statSync(path.join(here, f)).size; }
console.log(`Listo en ${out}: ${(n / 1048576).toFixed(1)} MB`);
