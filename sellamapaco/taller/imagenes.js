// Fotos del catálogo (img/tazas/*-a|b.webp) e imagen para compartir de cada raza (img/social/*.jpg).  Uso: node imagenes.js [raza,raza]
const path = require('path'), { abrir, guarda, uri, razas, W } = require('./lienzo'), only = process.argv[2] && process.argv[2].split(',');
(async () => { const { b, pg } = await abrir();
  for (const t of razas) { if (only && !only.includes(t.slug)) continue;
    const r = await pg.evaluate(async ([t, u]) => { const img = await carga(u), a = taza(t, img, 'a', 800), b = taza(t, img, 'b', 800), [c, x] = lienzo(1200, 630); x.fillStyle = '#f3ede4'; x.fillRect(0, 0, 1200, 630); x.drawImage(b, 575, 20, 600, 600); x.drawImage(a, 25, 20, 600, 600); return [a.toDataURL('image/webp', .86), b.toDataURL('image/webp', .86), c.toDataURL('image/jpeg', .86)]; }, [t, uri(`img/perros/${t.slug}.webp`, 'image/webp')]);
    guarda(path.join(W, `img/tazas/${t.slug}-a.webp`), r[0]); guarda(path.join(W, `img/tazas/${t.slug}-b.webp`), r[1]); guarda(path.join(W, `img/social/${t.slug}.jpg`), r[2]); }
  await b.close(); })();
