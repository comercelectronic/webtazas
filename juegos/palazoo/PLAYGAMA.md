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
| 2.1 y 2.2 Anuncios | Entre partidos, y uno voluntario para doblar las monedas, que solo paga si se ve entero |

## Revisión

Su herramienta de pruebas, en modo agente: 59 de 59 (30 de diciembre de 2026). Fue en un navegador sin tarjeta gráfica, con los archivos servidos en local y anuncios simulados. Falta probarlo en un móvil de verdad.

## Dudas para su revisión

- **3.3.2, música**: las canciones van en MP3, pero se hicieron con un programa propio (`musica/canciones.py`). Pueden considerarla música hecha por código.
- **4.1.11, botes de premio**: dan cosas al azar. Se ganan jugando, nunca con dinero, y enseñan las probabilidades, pero la decisión es suya.
- **Juego en línea**: se puede recuperar con el módulo multijugador de Bridge. Necesita la clave pública de la ficha del juego.
