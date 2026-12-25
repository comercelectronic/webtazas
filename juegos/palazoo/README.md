# Palazoo

Pádel callejero en 3D con ocho bestias, cada una con sus atributos y su poder. Pensado para adolescentes. Para el navegador: ordenador (teclado, ratón o mando) y móvil. Independiente de la tienda.

- **Historia**: Los Cinco se han quedado con las pistas de la ciudad. Se les gana uno a uno y se unen a tu banda. Escenas cortas con los personajes, piques antes de cada partido y elección de personaje al empezar.
- **Amigos**: siete pruebas por semana, iguales para todos, con tabla de puntos. Se invita con un enlace o un código, y hay liga por código.
- **En línea**: uno contra uno o dos contra dos con personas de verdad, a 5 puntos y en pista limpia. Se busca partido o se abre una sala con código o enlace para jugar con amigos, y ahí se eligen los sitios. Los huecos los juega el ordenador. Si alguien se va o pone pausa, el ordenador ocupa su sitio, y quien llega tarde entra en el siguiente punto. Si se va quien tenía la sala, otra persona la hereda y el partido sigue. Hay gestos rápidos durante el juego. No hay chat, y con desconocidos solo se ven nombres del portal o puestos por el juego.
- **Liga**: partidos a 5 puntos en pista limpia, sin cajas, bombas ni reglas raras (eso queda para la Aventura y el modo Locura), trofeos, siete divisiones y estelas para la bola. Se juega contra la máquina o contra gente de nivel parecido, y los dos suman y restan trofeos. Salirse a medias cuenta como derrota. Los rivales de la máquina tienen nombre, ropa y pala propios, se acuerdan de cómo quedasteis y a veces vuelven a por la revancha. Cada mes es una temporada con sus premios.
- **Copa de hoy**: ocho parejas y tres partidos (cuartos, semifinal y final). El cuadro sale de la fecha, así que es el mismo para todo el mundo. Si se pierde, se vuelve a cuartos. El premio gordo es uno al día, y con tres copas se gana la pala Laurel.
- **Aventura**: 30 niveles cortos en cinco mundos (reglas raras, dianas, monedas, resistencia y un jefe gigante al final de cada mundo). Cada jefe da un personaje.
- **Modo Locura**: las reglas cambian cada dos puntos. También está el partido clásico a dos juegos.
- **Golpe con puntería y fuerza**: mientras se mantiene el botón se apunta (arrastrándolo, con las flechas, el ratón o la palanca derecha) y crece la fuerza. Tirando hacia abajo (dedo, ratón, rueda, flecha abajo o palanca derecha) la fuerza se rebaja y se queda donde se deja; hacia arriba vuelve a subir. Casi al máximo el golpe es perfecto; si se pasa, la bola se va fuera. Un toque corto deja la bola cerca de la red. Con teclado: W A S D para correr, espacio golpe, E globo, Q poder y flechas para apuntar y medir la fuerza.
- **Saque en dos tiempos**: se mantiene el botón para apuntar y medir la fuerza, al soltarlo la bola bota y hay que volver a pulsar para darle cuando está arriba. A tiempo sale más rápido; pronto o tarde, flojo. Si no se pulsa, la bola vuelve a la mano y no se pierde el punto. Con el botón Globo el saque va cortado. Si nadie lo devuelve, es ace.
- **Partidos sin ayudas**: en todos los partidos (`pure` en `sim.mjs`) el personaje solo se mueve si lo mueve quien juega, no hay marcas de dónde ponerse ni de dónde caerá el golpe, y la barra de fuerza es blanca, sin zona buena. Solo una flecha corta enseña hacia qué lado se apunta.
- **Tutorial**: aquí sí hay ayudas. Lecciones cortas (la primera vez salen antes de jugar y se pueden saltar), con un último paso sin ninguna ayuda, como en los partidos; una escuela con seis golpes (saque, volea, remate, globo, cristal y fuego), diez bolas cada uno y tres estrellas con 5, 7 y 9 aciertos; y Dianas, quince bolas con récord y cuatro medallas. Con las dieciocho estrellas se gana la estela Maestro. Al acabar cada partido hay una nota de técnica, de D a S, con lo que toca mejorar, y en Tutorial se ven las últimas veinte.
- **Reto de la semana**: el jueves son Dianas, con las mismas quince bolas para todo el mundo.
- **Poderes**: una ficha explica qué hace cada uno, cuándo usarlo y cómo se carga. Cuando lo usa un rival, el aviso dice cómo defenderse.
- **Mejor jugada**: al acabar se puede ver en bucle y guardar como vídeo vertical de 720 por 1280.
- Cada personaje sube de nivel al jugar con él: al 3 mejora su poder, al 6 lo carga antes y al 10 consigue el aspecto de oro. Con las monedas se compran colores, accesorios y bailes.

Cada mundo tiene lo suyo en la pista: portales en la azotea, olas en la playa, setas trampolín en la selva, bolas de nieve que ruedan y topes de pinball en la feria. En un ordenador pueden jugar dos personas, juntas o una contra otra (mismo teclado o mandos). Cada día hay tres retos con premio y racha. En la aventura, los rivales aprietan si se encadenan tres estrellas y aflojan si se pierde.

- `src/sim.mjs`: reglas y física de la bola, golpes y poderes, sin dibujo. `src/bots.mjs`: rivales y pareja. Pruebas en `tests/palazoo.test.mjs`.
- `src/niveles.mjs`: los 30 niveles, el modo Locura y el partido de Liga. Cambiar un nivel es cambiar una línea.
- `src/tecnica.mjs`: cortes de la nota de técnica y de las medallas de Dianas.
- `src/cuento.mjs`: las escenas y los piques, en los tres idiomas. Cambiar una frase es cambiar una línea; cada escena sale una vez y se puede repetir desde el mapa.
- `src/amigos.mjs`: pruebas de la semana, puntos, tabla y códigos. `src/pandilla.js`: la pantalla de Amigos.
- En línea: `src/enlinea.js` es la pantalla, `src/sala.mjs` las reglas de la sala (sitios, huecos del ordenador, entrar tarde, revancha), `src/estado.mjs` lo que se manda del partido y cómo se ve desde cada sitio, `src/red.js` la conexión directa entre navegadores (WebRTC) y `src/cita.js` cómo se encuentran. El partido lo calcula el navegador de quien tiene la sala; si se va, sigue el de otra persona de la sala.
- `../../netlify/functions/palazoo.mjs`: servidor de la liga de amigos, en `/api/palazoo`. Guarda apodo, puntos y personaje de cada uno en Netlify Blobs y borra a quien lleva 60 días sin entrar. Sin servidor siguen funcionando los retos con código.
- `src/portal.js`: lo propio de cada sitio (enlaces, idioma, anuncios y guardado de CrazyGames).
- `src/liga.mjs`: divisiones, trofeos y niveles de personaje. `src/temporada.mjs`: temporadas de un mes. `src/copa.mjs`: el cuadro de cada día. `src/gente.mjs`: nombres, aspecto y memoria de los rivales. `src/retos.mjs`: retos del día y racha. `src/guardado.mjs`: convierte las partidas de la primera versión.
- `src/arcilla.js` y `src/animales.js`: modelado de los personajes y sus colores. `src/anima.js`: animación y los ocho bailes. `src/palas.js`: las siete palas. `src/gorros.js`: los ocho accesorios y su precio.
- `src/pista.js`: pista, público y los cinco escenarios. `src/magia.js` y `src/efectos.js`: bola, estelas, marcas en el suelo, poderes, cajas sorpresa, bomba, dianas, monedas y lo propio de cada pista.
- `src/motor.js`, `src/mandos.js`, `src/sonido.js`, `src/textos.js` (es, ca, en) y `src/main.js`: imagen, controles, sonido y música, textos, y el juego en sí con menús, mapa, Liga, marcadores, repeticiones y vídeo.
- `game.js`: resultado de `npm install && npm run build` en esta carpeta. Es lo que carga `index.html`.
- `animales.json`: mallas ya calculadas (`npm run hornear` si se cambia algún personaje; `caras.webp` son sus retratos, en el orden de `CAST`).

Para CrazyGames: `node empaquetar.mjs <carpeta>` deja lista la carpeta que se sube, con su SDK. Va sin servidor de amigos para no gastar el plan de Netlify de la tienda; el propio archivo explica cómo ponerlo. Para otro portal valen `index.html`, `game.js`, `letras.css`, `animales.json`, `caras.webp` y las licencias.

Al subirlo a CrazyGames hay que marcarlo como multijugador, con salas de 2 a 4 personas, invitación por enlace y sin chat. El juego ya avisa al portal de la sala y de si cabe alguien, entra con la invitación y abre sala directamente si el portal lo pide.

**Cómo se encuentran las personas.** Para no pagar servidor, los avisos de «busco partido» pasan por cinco servidores públicos de Nostr (lista `RELAYS` en `src/cita.js`). Son mensajes que no se guardan, firmados con una clave nueva en cada sesión, y los datos de conexión van cifrados. Después los navegadores hablan directamente, así que cada uno ve la dirección IP del otro, como en cualquier juego entre iguales. Límites: esos servidores son de voluntarios y no dan garantías (basta con que funcione uno), y sin servidor intermedio (TURN) algunas redes de instituto o de móvil no dejan conectar; entonces el juego lo dice. Si llega a haber mucha gente, conviene un servidor propio.

Personajes, dibujos, sonidos y música son propios, hechos con código. De terceros: three.js (MIT), @noble/secp256k1 (MIT) y las tipografías Anton y Barlow (OFL), incluidas en `letras.css`.
