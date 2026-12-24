// Junta los datos: razas (una por taza de catálogo) y pelajes (otras fotos de la misma raza, con su misma frase y ficha).
const fs = require('fs'), path = require('path'), lee = (f) => JSON.parse(fs.readFileSync(path.join(__dirname, '../datos', f)));
const sitio = lee('sitio.json'), medidas = lee('medidas.json'), creditos = lee('creditos.json');
const razas = lee('razas.json').map((r) => ({ ...r, m: medidas[r.slug] })), otros = lee('pelajes.json').map((p) => ({ ...razas.find((r) => r.slug === p.de), ...p, m: medidas[p.slug] }));
const todas = [...razas, ...otros], pelajes = (r) => [r, ...otros.filter((p) => p.de === r.slug)];
module.exports = { sitio, creditos, razas, todas, pelajes };
