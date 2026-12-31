# Palazoo en Playgama

Paquete: `npm run build && node empaquetar-playgama.mjs <carpeta vacía>`, y se comprime el contenido con `index.html` en la raíz. El paquete de CrazyGames (`empaquetar.mjs`) va aparte y no cambia.

## Qué es distinto

| Regla | Cómo queda |
|---|---|
| Primero el SDK, luego el juego | `playgama/arranque.js` inicia Bridge, lee la partida y entonces carga `game.js`. Si el SDK no responde, se puede jugar sin guardar |
| 3.2.1 Guardar solo por su almacén | `src/puente.js`. Como mucho una vez cada 4 segundos, y siempre al acabar un partido o salir. Si no se pudo leer la partida, en esa visita no se escribe, para no pisarla |
| 1.2.5 Nada de servidores de fuera | Sin juego en línea, sin Amigos y sin la insignia de jugar en línea. El ranking se llama «de la Liga» y avisa de que los rivales los lleva el ordenador |
| Pausa del portal | Mientras Playgama tenga el juego en pausa no se puede reanudar, y una tecla no despierta el sonido |
| 3.3.2 Nada de sonido hecho por código | Los efectos son grabaciones CC0 (`efectos/LICENSE.txt`), cambiadas de tono al vuelo |
| 1.5.2 Sin Esc | Se pausa con P |
| 1.5.4 Sin botones táctiles en ordenador | Los de Golpe, Globo y Remate no se ven con teclado y ratón |
| 3.4.2 Idioma del portal | Inglés, español y catalán. Catalán no se puede declarar en la ficha |
| 2.1 y 2.2 Anuncios | En cada descanso, nunca jugando. Y varios voluntarios, que dicen qué dan y solo pagan si se ven enteros |

## Revisión

Su herramienta de pruebas, en modo agente: 59 de 59 (30 de diciembre de 2026). Fue en un navegador sin tarjeta gráfica, con los archivos servidos en local y anuncios simulados. Falta probarlo en un móvil de verdad.

## Segunda versión: lo que salió en dos horas de prueba (30 de diciembre)

- **Teclado tras un anuncio.** Al cerrarlo, el juego recupera el teclado e insiste tres segundos. Si el portal no lo suelta, el partido se queda en pausa. Espacio, flechas y Av Pág nunca mueven la página del portal (`src/mandos.js`).
- **Monedas x2.** El botón sale en la primera pantalla del resumen, sobre Reclamar, y sigue ahí después (`#eJa`).
- **Puntos sin fin.** Venían de aparatos lentos: el juego iba a cámara lenta. Ahora sigue el reloj. Si nadie toca la bola, los que lleva el ordenador se cansan entre los 7 y los 16 segundos; en cualquier peloteo largo, entre los 28 y los 50 (`SOLO` y `LARGO` en `src/sim.mjs`). La bola bomba enseña la cuenta atrás.
- **Anuncios en los descansos** (`corte` y `descanso`, en `src/main.js`). Se piden al reclamar el premio, al salir de un partido o al menú, al reiniciar y antes de empezar otro partido. Nunca antes del primero de la visita, jugando, ni en el descanso en que ya se ha visto un vídeo voluntario. El juego no lleva cuentas: cada cuánto sale uno lo decide Bridge, y si es pronto se sigue en el acto. La medida de Playgama (0,71) coincide con anuncios por visita (17 en 24), no por partido, así que lo que más pesa es que quien juega un solo partido también vea uno: por eso se pide al reclamar.
- **Vídeos voluntarios** (`anun`). Doblar las monedas del partido; doblar el regalo del día; un bote de plata, tres al día, al perder o en Premios; 50 monedas cuando faltan para comprar algo; y saltar un nivel de la Aventura tras perderlo dos veces, menos los de jefe. No se ofrece recuperar trofeos tras una derrota: la regla 2.2.4 no deja hacerlo en cada una.
- **Reiniciar partido** en la pausa. En la Liga cuenta como derrota y lo avisa. No sale en la Copa, en línea ni en el tutorial.
- **Textos cortados.** Revisadas unas 40 pantallas en nueve tamaños (de 320×568 a 1280×720) y tres idiomas. Lo que no cabe se desplaza, y una flecha lo avisa (`masAbajo` en `src/main.js`).

## Dudas para su revisión

- **3.3.2, música**: las canciones van en MP3, pero se hicieron con un programa propio (`musica/canciones.py`). Pueden considerarla música hecha por código.
- **4.1.11, botes de premio**: dan cosas al azar. Se ganan jugando, nunca con dinero, y enseñan las probabilidades, pero la decisión es suya.
- **Juego en línea**: se puede recuperar con el módulo multijugador de Bridge. Necesita la clave pública de la ficha del juego.

## Versiones publicadas

| Fecha (UTC) | Paquete | Qué cambia |
|---|---|---|
| 30-12-2026 09:05 | palazoo-playgama-1.0.1 | Primera publicación |
| 30-12-2026 22:29 | palazoo-playgama-1.1.0 | Los seis fallos de la prueba larga. Control de calidad de Playgama: 59 de 59. Trae un fallo: al reiniciar un partido desde la pausa, se queda parado hasta pulsar P |
| Sin publicar | palazoo-playgama-1.2.0 | Más anuncios en los descansos, más vídeos voluntarios y el fallo de reiniciar, arreglado |

Al publicar otra versión, el enlace y las partidas guardadas se mantienen. Las metas de la consola se calculan con las últimas 200 partidas válidas del juego, sin separar por versión, y se ponen al día una vez cada noche. El juego no manda número de versión, así que la telemetría tampoco se separa.

Antes de publicar la 1.1.0 (30-12, 22:26): 1.516 eventos, 48 sesiones, 39 jugadores, 57 partidos empezados, 13 anuncios entre partidos y 4 con premio.
