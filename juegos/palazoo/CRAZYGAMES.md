# Subir Palazoo a CrazyGames

1. Entra en https://developer.crazygames.com/games con tu cuenta. En **Account → Billing** tienen que estar tus datos: [sin esto no deja enviar el juego](https://docs.crazygames.com/payouts/). Pagan a partir de 100 € acumulados.
2. Pulsa para enviar un juego nuevo. Lo primero son seis casillas que solo puedes marcar tú, y una dice que **alguien que no eres tú lo ha jugado de principio a fin**. Pásale antes el juego a alguien y mira, sin ayudarle, dónde se atasca.
3. Motor: HTML5. En la subida elige **Select folder** y la carpeta `1_juego_palazoo` (dentro está `index.html`). El zip de al lado lleva lo mismo.
4. ¿Guarda la partida? **Sí, con el Data Module del SDK**. Móvil: sí, en vertical y en horizontal (BOTH). Multijugador en línea: de 1 a 4 personas, con salas para amigos y sin chat.
5. Juega un poco en la vista previa hasta que la lista se ponga en verde y pulsa Continue. Contesta la lista de control tal como lo veas.
6. Sube las tres portadas (1920x1080, 800x1200 y 800x800) y los dos vídeos (1920x1080 y 1080x1620), y copia los textos: están más abajo, en inglés porque el portal lo pide.
7. Repásalo todo. Las casillas de condiciones y de PEGI 12 y el botón **Submit for approval** son tuyos.

Hasta tener historial solo se puede tener un juego en revisión, y tres rechazos seguidos obligan a esperar 14 días ([preguntas frecuentes](https://docs.crazygames.com/faq/)). Si lo rechazan, no lo reenvíes igual: arregla antes lo que digan.

## De Basic Launch a Full Launch

El Basic Launch es la prueba: el juego está publicado, sin anuncios ni dinero. Dura al menos 7 días y necesita 500 partidas; si no llega, se cierra a los 21 días. Si los números son buenos, te proponen el Full Launch, que es cuando se reparten los ingresos de los anuncios.

### Lo que pasó con Last Spot

Lo rechazaron el 8 de diciembre de 2026 por no llegar a la nota del Basic Launch. No fue por fallos ni por la portada:

- La nota es de **14 puntos sobre 20, por separado para ordenador y para móvil y tableta**. Cuentan cuatro cosas, de 1 a 5 puntos cada una: clics en la portada, visitas que juegan un minuto, tiempo medio y cuántos vuelven al día siguiente. Los umbrales dependen de la categoría. Last Spot sacó 9 en ordenador y 10 en móvil.
- La portada iba bien, sobre todo en móvil (5 de 5). Fallaron el tiempo de juego (2 min 35 s y 2 min 8 s, 1 de 5), la vuelta al día siguiente (1,6 %, 2 de 5) y el primer minuto (57 % y 31 %, 2 de 5).
- La mejora grande se subió el octavo día. **Solo cuentan los últimos 7 días**, así que casi no puntuó.

### Plan para los 7 días

1. **Día 0**: que lo juegue alguien nuevo antes de enviarlo.
2. **Días 2 y 3**: mira las cuatro notas del panel, en ordenador y en móvil. Si alguna está en 1 o 2, se arregla ese mismo día. Las versiones nuevas entran al momento.
3. **Antes del día 7**: si aún no llega a 14, decide si usar **Restart Basic Launch**. Solo existe una vez por juego y solo en los 7 primeros días, así que úsalo después de subir la mejora, no antes.
4. Un juego rechazado solo puede volver como juego nuevo y con cambios importantes.

### Dónde están los juegos que funcionan

Lo que dice CrazyGames en [su guía de métricas](https://docs.crazygames.com/resources/basic-launch-metrics/):

| Métrica | Un juego fuerte | Qué hay en Palazoo para eso |
|---|---|---|
| Clics en la portada (CTR) | Entre el 20 % mejor de su categoría | Portada con un remate en la red contra un rival: se ve que es pádel y contra quién juegas. El vídeo empieza con la portada, sigue con una jugada y enseña una evolución |
| Conversión: visitas que juegan 1 minuto o más | 80 % o más, carga de menos de 10 s y menos de 20 MB | 1,75 MB hasta el menú y el resto se baja jugando. Se entra directamente en la pista: tres pasos que se pueden saltar y el primer partido. El personaje se elige después de ganarlo, y cada truco se enseña antes del partido en que hace falta |
| Tiempo medio por partida | 10 minutos o más | Partidos cortos encadenados, 54 niveles, evoluciones, 69 logros, botes de premio y ranking con el siguiente rival a la vista |
| Vuelven al día siguiente | Entre el 10 y el 15 % | Regalo diario que crece, tres retos, copa nueva, dos eventos por semana con cuenta atrás, y el aviso «Mañana te espera» |

### Qué mirar en el panel y qué cambiar

El panel se actualiza una vez al día y se pueden subir versiones nuevas cuando se quiera. Cambia una sola cosa cada vez y espera dos o tres días para saber si ha servido.

- **Pocos clics**: cambia la portada. Prueba otro personaje u otro fondo.
- **Muchos clics y poca conversión**: la gente se va al principio. Toca acortar el tutorial o aligerar la carga.
- **Poco tiempo de partida**: mira la dificultad de los primeros niveles.
- **No vuelven**: sube el regalo del segundo día o acerca la primera evolución (`EVO` en `src/evolucion.mjs`).

### Requisitos

Comprobado con los documentos de [requisitos](https://docs.crazygames.com/requirements/intro/) y con un simulador del portal, no con el portal de verdad.

| Requisito | Fase | Estado |
|---|---|---|
| Descarga inicial de 50 MB como mucho (20 MB para la portada del móvil) | Basic | Sí, 1,75 MB hasta el menú. El paquete entero, con la música, ocupa 14,9 MB |
| 1.500 archivos como mucho y rutas relativas | Basic | Sí, 42 |
| Inglés, e idioma según el portal | Basic | Sí; también español y catalán |
| Letra de 11 px o más a 800x450 | Basic | Sí |
| Misma física en pantallas de 60, 144 y 165 Hz | Basic | Sí, paso fijo |
| Apto para PEGI 12, sin enlaces a otros juegos ni entrada con otras cuentas | Basic | A mi juicio, sí; lo decide su equipo |
| Sin botón de pantalla completa propio | Basic | Sí |
| Nada de pago: los botes de premio se ganan jugando, con las probabilidades a la vista | Basic | Sí |
| Música y sonidos con derechos | Basic | Sí: propios, y golpes de batería CC0 (`musica/LICENSE.txt`) |
| Sin botones de anuncio con premio que no funcionen | Basic | Sí, no salen en este paquete |
| Aviso de empezar y parar de jugar | Full | Sí |
| Respetar el silencio y el «sin chat» del portal | Full | Sí; sin chat tampoco hay gestos |
| Jugar con un clic como mucho | Full | Sí, elegir personaje |
| Nombre y foto de la cuenta | Full | Sí, en la portada del juego |
| Partida guardada en la cuenta, también si se entra a media sesión | Full | Sí |
| Salas, invitaciones y entrada directa a multijugador | Full | Sí |
| Anuncios solo entre partidos, con el juego en pausa y sin sonido | Full | Sí, por su SDK |
| Móviles y Chromebooks modestos sin tirones | Las dos | Sin probar en aparatos de verdad. El juego baja la calidad solo |

Cuando te acepten en Full Launch, vuelve a empaquetar con `node empaquetar.mjs <carpeta> completo`. Añade el botón de ver un vídeo para doblar las monedas, una de cada tres veces. No lo subas antes, porque en Basic los anuncios están apagados y el botón no haría nada.

Las tablas de puntos de CrazyGames son solo por invitación. Si te las ofrecen, se pueden conectar al ranking.

## Title

Palazoo

## Short description

Play padel in a glass cage: 2 vs 2, the ball bounces off the walls and you smash it back. Evolve your beast, beat nine bosses or play online with friends. No login needed.

## Description

Palazoo is a 3D padel game you understand in one rally: two against two in a glass cage, and the ball stays alive when it comes off the walls. Hit it where they are not and the point is yours.

You are on court within seconds. Three short steps teach you to hit, serve and run, and your first match starts right away. No login needed.

Your beast evolves early: win two matches and it changes shape. There are twelve beasts, each with its own stats, power and missions, and every one has three forms.

Every shot is yours. Hold to charge, aim while you hold, and let go at the right moment. Too soft and it sits up, too hard and it flies out. Flick up for a lob that sails over your rivals, or flick down to crush a high ball. Stuck against the back wall? Play it off your own glass. Did the ball fly out of the cage? Run through the door and hit it back from outside. The serve takes two taps: one to bounce the ball, one to hit it. Catch it at the very top for your fastest serve. You call the tactics too: seven orders for your partner, from going to the net to using their power.

- Evolution: 36 forms to discover, and powers that grow with them
- Adventure: 54 levels in nine worlds, with a giant boss at the end of each one and a story about who cut the lights
- Nine courts with their own twist: portals, waves, conveyor belts, a dust devil, a passing train and blackouts
- League: seven divisions, monthly seasons and a world ranking of game rivals, joined by real players who choose to appear
- Cup of the day: eight pairs, three matches, a new bracket every day
- Online: 1 vs 1 or 2 vs 2 against real players, or a private room with friends
- Events: two every week, each with its own court, its own rule and an outfit you can only win there
- 23 badges with three steps each, and prize cans full of hats, trails, dances and rackets. You earn them by playing, never with money
- Crazy mode: the rules change every two points
- A quick tutorial you can skip, and a shot school to master serves, volleys, smashes, lobs and glass shots
- An original soundtrack, with a theme for each kind of court, the League and the bosses
- Character missions, rackets, trails, outfits and dances to unlock
- Left-handed controls, camera distance, vibration, graphics and separate music and sound volume

## Controls

Keyboard and mouse:
- Arrows or W A S D: move
- Space or left click: hold to charge, release to hit. On serve, tap to bounce the ball and tap again to hit it
- Arrows or mouse: aim while you hold, no mouse needed. Down lowers the power
- E, right click or flick the mouse up: lob. A quick tap on E is a drop shot
- F or flick the mouse down: smash a high ball. On a low ball it is a drop shot, and next to your glass it goes off your own wall
- Q or Shift: power
- T, G, B: tell your partner to go to the net, play free or stay back
- Y, H, N, U: tell your partner mine, yours, lob or power
- 1 to 4: quick emotes
- Esc or P: pause

Touch: move with your left thumb. Hold Hit and slide it slowly to aim, release to hit. Flick up for a lob, flick down for a smash. Tap Power when it is full. Your partner has their own order buttons. Left-handed mode and separate Lob and Smash buttons are in Settings.

A gamepad works too, and two people can play on the same computer.

## Tags

padel, tennis, sports, 3D, multiplayer, 2 player, online, skill, animal, evolution

## Lo que no puedo prometer

- Que lo acepten, que pase a Full Launch ni cuánto gana. Depende de su revisión y de la gente que juegue.
- El juego en línea y la gente real del ranking usan servidores públicos gratuitos. No tienen garantía, y en algunas redes de instituto o de móvil no deja conectar. Si llega a haber mucha gente, conviene poner uno propio.
- Los rivales del ranking son inventados hasta que se apunte gente. El juego lo dice en esa misma pantalla.
- El filtro de apodos para las palabrotas más habituales, no todas.
- La música está comprobada con medidas (volumen, graves y agudos, notas, corte al repetir), pero no la ha escuchado nadie antes que tú. Si alguna canción no te gusta, borra su línea de `DE_PISTA` en `src/discos.js` o cambia el MP3 por otro con el mismo nombre y pon su duración en `DISCOS`.

## Primera actualización, tras la primera prueba en el portal

Lo que se vio en una partida real de 25 minutos, y en otra larga simulada, y cómo queda:

- **Velo oscuro**: en vertical, el tutorial oscurecía media pantalla con un círculo. Ahora es un velo suave e igual en toda la pantalla, y la guía de los menús deja un hueco limpio sin sombras gigantes.
- **Poder**: pulsado en el saque o entre puntos no hacía nada, y un toque muy corto se podía perder. Ahora queda pedido, con un anillo, y sale al sacar. El Poder que se pide a la pareja lleva su cara para no confundirlos.
- **Cámara**: la distancia «Normal» se abre más, sobre todo en vertical, para que la pareja no se salga.
- **Partido sin paradas**: la explicación de las órdenes paraba el partido. Ahora es una línea entre dos puntos, y con la bola en juego no sale ningún aviso. Los gritos a la pareja aparecen a partir del cuarto partido.
- **Dibujos de los premios**: gorros, aspectos y estelas se veían vacíos o negros porque compartían clase con las fotos del mapa. Las próximas formas de cada personaje se ven con cara.
- **Idioma**: al cambiarlo en Ajustes, la portada se queda entera en el idioma nuevo.
- **Dificultad**: en el primer mundo no suben los rivales aunque se gane con tres estrellas, la pareja juega mejor y los niveles de monedas, dianas o aguante piden menos cada vez que se pierden.

## Segunda actualización: la partida no se pierde

- **Trofeos a cero**: al entrar en una cuenta de CrazyGames con otra partida, o con el juego abierto en dos pestañas, una partida borraba a la otra. Ahora se juntan (`une` en `src/guardado.mjs`): niveles, trofeos, experiencia y premios de las dos.
- **Botones sueltos de Globo y Remate** (se activan en Ajustes): el panel de órdenes tapaba el de Globo en vertical, y el de Remate a los zurdos en horizontal.
- **Paquete sin subcarpetas**: la música va suelta con el resto, para poder arrastrar los archivos al panel.

### El embudo del primer día (28 de diciembre)

9.400 impresiones, unas 203 visitas, 101 jugadores, unos 71 pasan del minuto y unos 11 de los diez. Las visitas salen de cruzar los clics (2,2 %) con los dos porcentajes del panel (34,98 % y 5,42 %), que solo encajan con 203. La mitad se va antes de que cuente como partida, así que arreglar solo el tutorial no puede pasar del 50 % de conversión.

## Tercera actualización: la versión del Restart

Sale del embudo del primer día. Solo se puede pulsar Restart Basic Launch una vez y en los siete primeros días, así que esta versión se sube justo antes de pulsarlo.

- Quien entra por primera vez aparece en la pista, sin menús. Tres pasos (golpear y apuntar, sacar, correr) y el primer partido, a tres puntos y sin Poder, órdenes ni golpes especiales. Cada cosa sale en pantalla cuando se explica.
- El personaje se elige después del primer partido. La experiencia ganada pasa al elegido.
- La primera evolución llega con la segunda victoria.
- Entre partidos hay dos toques: reclamar y siguiente. Abrir botes y mejorar a la pareja son botones que se pueden dejar para luego.
- Los primeros niveles son más fáciles, y el rival afloja si vas perdiendo. En la Liga no se pierden trofeos hasta Bronce.
- Al perder un punto, en los primeros partidos, se dice por qué y qué hacer.

Con jugadores simulados, el primer partido empieza a los 0,4 minutos (antes, entre 1,3 y 2) y la primera evolución llega hacia los 3 (antes, 5,4). Una persona torpe gana el primer partido el 89 % de las veces (antes, el 73 %) y el tercero, el 88 % (antes, el 57 %). Son simulaciones: lo que cuenta es el panel.

Lleva también los arreglos de la prueba de Playgama (30 de diciembre): puntos que no se eternizan en aparatos lentos, Reiniciar partido, monedas x2 a la vista, y pantallas sin textos cortados ni solapados. Ver `PLAYGAMA.md`.
