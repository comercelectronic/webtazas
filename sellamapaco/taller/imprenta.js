// Archivo de imprenta de un pedido: PNG transparente de 200 × 90 mm a 300 ppp, en ../imprenta.
// Uso: npm run imprenta -- galgo "Rayo" m      (raza o pelaje, nombre y m/h; sin datos, genera todas con su nombre de ejemplo)
//      npm run imprenta -- pedidos/curro            (pedido de «Pon a tu perro», preparado antes con perro.py; deja ahí también una muestra para el cliente)
// La cara delantera va centrada a 155 mm y la trasera a 45 mm. Para sublimación, activa «modo espejo» en la impresora.
const path = require('path'), { abrir, guarda, uri, todas } = require('./lienzo'), fs = require('fs'); let [slug, nombre = '', sx] = process.argv.slice(2);
const dir = slug && fs.existsSync(path.join(slug, 'pedido.json')) && path.resolve(slug), razas = dir ? [JSON.parse(fs.readFileSync(path.join(dir, 'pedido.json')))] : todas;
if (dir) { slug = razas[0].slug; nombre = razas[0].nombre; sx = razas[0].sexo; }
if (slug && !razas.some((t) => t.slug === slug)) { console.error(`No conozco la raza «${slug}». Son: ${razas.map((t) => t.slug).join(', ')}`); process.exit(1); }
(async () => { const { b, pg } = await abrir();
  for (const t of razas.filter((t) => !slug || t.slug === slug)) { const o = { nombre, sexo: sx || t.sexo }, d = await pg.evaluate(async ([t, u, o]) => { const img = await carga(u), f = 2362 / 2000, px = Math.round(900 * f), [c, x] = lienzo(2362, 1063); x.drawImage(PINTA.cara(document, 'b', t, K[t.color], img, o, px), 0, 0); x.drawImage(PINTA.cara(document, 'a', t, K[t.color], img, o, px), Math.round(1100 * f), 0); return c.toDataURL('image/png'); }, [t, dir ? `data:image/webp;base64,${fs.readFileSync(path.join(dir, 'dibujo.webp')).toString('base64')}` : uri(`img/perros/${t.slug}.webp`, 'image/webp'), o]);
    if (dir) guarda(path.join(dir, 'muestra.jpg'), await pg.evaluate(async ([t, u, o]) => { const img = await carga(u), [c, x] = lienzo(1600, 840); x.fillStyle = '#f6efe4'; x.fillRect(0, 0, 1600, 840); x.drawImage(taza(t, img, 'b', 800, o), 770, 20); x.drawImage(taza(t, img, 'a', 800, o), 30, 20); return c.toDataURL('image/jpeg', .9); }, [t, `data:image/webp;base64,${fs.readFileSync(path.join(dir, 'dibujo.webp')).toString('base64')}`, o]));
    // 300 ppp en la cabecera (bloque pHYs)
    const b0 = Buffer.from(d.split(',')[1], 'base64'), z = Buffer.alloc(21); z.writeUInt32BE(9, 0); z.write('pHYs', 4); z.writeUInt32BE(11811, 8); z.writeUInt32BE(11811, 12); z[16] = 1; z.writeUInt32BE(require('zlib').crc32 ? require('zlib').crc32(z.subarray(4, 17)) : 0x78a53f76, 17);
    guarda(path.join(dir || path.join(__dirname, '../imprenta'), `${t.slug}-${(nombre || t.nombre).normalize('NFD').replace(/[^\w-]+/g, '') || 'perro'}.png`), 'x,' + Buffer.concat([b0.subarray(0, 33), z, b0.subarray(33)]).toString('base64')); }
  await b.close(); })();
