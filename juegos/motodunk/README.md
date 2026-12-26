# Moto Dunk

Baloncesto en moto en 3D para el navegador (ordenador con teclado o mando, y móvil). Independiente de la tienda.

- `src/sim.mjs`: reglas, física y rivales, sin dibujo. Pruebas en `tests/motodunk.test.mjs`.
- `src/moto.js`, `src/estadio.js`, `src/efectos.js`, `src/sonido.js`, `src/textos.js`: modelos, estadio, efectos, sonido y textos (es/en).
- `src/main.js`: cámara, mandos, menús y repeticiones.
- `game.js`: resultado de `npm install && npm run build` en esta carpeta. Es lo que carga `index.html`.

Para subirlo a un portal hacen falta `index.html`, `game.js`, `cielo.jpg`, `madera.jpg` y `three.LICENSE.txt`.

Materiales de terceros: three.js (MIT); `cielo.jpg` (Belfast Sunset, retocada) y `madera.jpg` (Laminate Floor 02) de Poly Haven, licencia CC0. Tipografía Barlow Condensed (OFL) desde Google Fonts.

`src/suelto/` es un borrador sin terminar y el juego no lo usa: física con el balón suelto (se golpea con la moto), rampas, trucos y rivales para esa física.
