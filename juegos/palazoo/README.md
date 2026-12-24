# Palazoo

Pádel en 3D con ocho animales, cada uno con sus atributos y su poder. Para el navegador: ordenador (teclado, ratón o mando) y móvil. Independiente de la tienda.

Tiene una aventura de 24 niveles cortos en cuatro mundos (partidos con reglas raras, globos, monedas, resistencia y un jefe gigante al final de cada mundo), un modo Locura en el que las reglas cambian cada dos puntos, y el partido clásico a dos juegos. Con las monedas se compran gorros; con cada jefe se consigue un animal.

- `src/sim.mjs`: reglas y física de la bola, golpes y poderes, sin dibujo. `src/bots.mjs`: rivales y pareja. Pruebas en `tests/palazoo.test.mjs`.
- `src/niveles.mjs`: los 24 niveles y el modo Locura. Cambiar un nivel es cambiar una línea.
- `src/arcilla.js` y `src/animales.js`: modelado de los animales. `src/anima.js`: animación. `src/palas.js`: las seis palas. `src/gorros.js`: los ocho gorros y su precio.
- `src/pista.js`: pista, público y los cuatro escenarios. `src/magia.js` y `src/efectos.js`: bola, marcas en el suelo, poderes, cajas sorpresa, bomba, globos, monedas y lo que cae del cielo.
- `src/motor.js`, `src/mandos.js`, `src/sonido.js`, `src/textos.js` (es, ca, en) y `src/main.js`: imagen, controles, sonido y música, textos, y el juego en sí con menús, mapa, marcadores y repeticiones.
- `game.js`: resultado de `npm install && npm run build` en esta carpeta. Es lo que carga `index.html`.
- `animales.json`: mallas ya calculadas (`npm run hornear` si se cambia algún animal; `caras.webp` son sus retratos).

Para subirlo a un portal hacen falta `index.html`, `game.js`, `animales.json`, `caras.webp` y `three.LICENSE.txt`.

Personajes, dibujos, sonidos y música son propios, hechos con código. De terceros: three.js (MIT) y las tipografías Lilita One y Nunito (OFL) desde Google Fonts.
