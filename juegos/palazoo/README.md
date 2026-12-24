# Palazoo

Pádel en 3D con ocho animales, cada uno con sus atributos y su poder. Para el navegador: ordenador (teclado, ratón o mando) y móvil. Independiente de la tienda.

- `src/sim.mjs`: reglas y física de la bola, golpes y poderes, sin dibujo. `src/bots.mjs`: rivales y pareja. Pruebas en `tests/palazoo.test.mjs`.
- `src/arcilla.js` y `src/animales.js`: modelado de los animales. `src/anima.js`: animación. `src/palas.js`: las seis palas.
- `src/pista.js`: pista, público y los cuatro escenarios. `src/magia.js` y `src/efectos.js`: bola, marcas en el suelo y poderes.
- `src/motor.js`, `src/mandos.js`, `src/sonido.js`, `src/textos.js` (es, ca, en) y `src/main.js`: imagen, controles, sonido y música, textos, y el juego en sí con menús, torneo y repeticiones.
- `game.js`: resultado de `npm install && npm run build` en esta carpeta. Es lo que carga `index.html`.
- `animales.json`: mallas ya calculadas (`npm run hornear` si se cambia algún animal; `caras.webp` son sus retratos).

Para subirlo a un portal hacen falta `index.html`, `game.js`, `animales.json`, `caras.webp` y `three.LICENSE.txt`.

Personajes, dibujos, sonidos y música son propios, hechos con código. De terceros: three.js (MIT) y las tipografías Lilita One y Nunito (OFL) desde Google Fonts.
