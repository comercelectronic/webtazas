# Palazoo

Pádel callejero en 3D con ocho bestias, cada una con sus atributos y su poder. Pensado para adolescentes. Para el navegador: ordenador (teclado, ratón o mando) y móvil. Independiente de la tienda.

- **Liga**: partidos a 5 puntos, trofeos, siete divisiones y estelas para la bola. Salirse a medias cuenta como derrota.
- **Aventura**: 30 niveles cortos en cinco mundos (reglas raras, dianas, monedas, resistencia y un jefe gigante al final de cada mundo). Cada jefe da un personaje.
- **Modo Locura**: las reglas cambian cada dos puntos. También está el partido clásico a dos juegos.
- **Mejor jugada**: al acabar se puede ver en bucle y guardar como vídeo vertical de 720 por 1280.
- Cada personaje sube de nivel al jugar con él: al 3 mejora su poder, al 6 lo carga antes y al 10 consigue el aspecto de oro. Con las monedas se compran colores, accesorios y bailes.

Cada mundo tiene lo suyo en la pista: portales en la azotea, olas en la playa, setas trampolín en la selva, bolas de nieve que ruedan y topes de pinball en la feria. En un ordenador pueden jugar dos personas, juntas o una contra otra (mismo teclado o mandos). Cada día hay tres retos con premio y racha. En la aventura, los rivales aprietan si se encadenan tres estrellas y aflojan si se pierde.

- `src/sim.mjs`: reglas y física de la bola, golpes y poderes, sin dibujo. `src/bots.mjs`: rivales y pareja. Pruebas en `tests/palazoo.test.mjs`.
- `src/niveles.mjs`: los 30 niveles, el modo Locura y el partido de Liga. Cambiar un nivel es cambiar una línea.
- `src/liga.mjs`: divisiones, trofeos y niveles de personaje. `src/retos.mjs`: retos del día y racha. `src/guardado.mjs`: convierte las partidas de la primera versión.
- `src/arcilla.js` y `src/animales.js`: modelado de los personajes y sus colores. `src/anima.js`: animación y los ocho bailes. `src/palas.js`: las seis palas. `src/gorros.js`: los ocho accesorios y su precio.
- `src/pista.js`: pista, público y los cinco escenarios. `src/magia.js` y `src/efectos.js`: bola, estelas, marcas en el suelo, poderes, cajas sorpresa, bomba, dianas, monedas y lo propio de cada pista.
- `src/motor.js`, `src/mandos.js`, `src/sonido.js`, `src/textos.js` (es, ca, en) y `src/main.js`: imagen, controles, sonido y música, textos, y el juego en sí con menús, mapa, Liga, marcadores, repeticiones y vídeo.
- `game.js`: resultado de `npm install && npm run build` en esta carpeta. Es lo que carga `index.html`.
- `animales.json`: mallas ya calculadas (`npm run hornear` si se cambia algún personaje; `caras.webp` son sus retratos, en el orden de `CAST`).

Para subirlo a un portal hacen falta `index.html`, `game.js`, `animales.json`, `caras.webp` y `three.LICENSE.txt`.

Personajes, dibujos, sonidos y música son propios, hechos con código. De terceros: three.js (MIT) y las tipografías Anton y Barlow (OFL) desde Google Fonts.
