# Barcelona Drift · plan de producción

**Dónde estamos:** está la ciudad entera, once patinetes con tres formas, caballito y derrape que pagan, policía con cinco niveles, historia, encargos, retos, temporadas, colles y salas de amigos. **Lo que falta para publicar es probarlo con gente y con aparatos de verdad**, no añadir más cosas.

## Lo que pide CrazyGames

Hay dos pasos: **Basic Launch**, una prueba pública sin anuncios, y **Full Launch**, con SDK e ingresos, si los números son buenos ([requisitos](https://docs.crazygames.com/requirements/intro/)).

La prueba acaba cuando el juego lleva **7 días y 500 partidas**, o a los 21 días. Miran cuatro cosas ([métricas](https://docs.crazygames.com/resources/basic-launch-metrics/)):

| Métrica | Lo que ellos llaman un buen resultado | Con qué contamos |
|---|---|---|
| Tiempo medio por partida | Más de 10 min | Policía en el primer minuto, primera mejora a los pocos minutos, estilos caros como meta de ahorro, historia por turnos |
| Vuelven al día siguiente | 10–15 % | Recompensa de 7 días con patinete exclusivo el cuarto, retos, huevo que madura de noche, pantalla «Mañana» |
| Conversión (juegan al menos 1 min) | Más del 80 %, carga en menos de 10 s y menos de 20 MB | Naces montado, sin menú; 5,9 MB hasta jugar y 15,9 MB en total |
| Clics en la portada | Entre el 20 % mejor de su categoría | Tres portadas y vídeo |

## Fase 0 · Antes de subirlo (1–2 semanas)

Bloquea la publicación. Los plazos son para una persona a media jornada.

1. **Probar en aparatos reales.** Un Android de gama media, un iPhone y un Chromebook de 4 GB, con **Pausa → Ver FPS** encendido: enseña FPS, peor fotograma, segundos de carga y calidad. CrazyGames quita del Chromebook los juegos que no van finos ([requisitos técnicos](https://docs.crazygames.com/requirements/technical/)). Si no llega a 60 fps en la Rambla, se recorta gente y distancia en la calidad móvil.
2. **Ver jugar a 5–8 adolescentes** sin explicarles nada. Mirar dónde se paran en los 3 primeros minutos y si entienden derrapar, evolucionar y esquivar a la policía. Con eso se ajustan los pagos: hoy están medidos con un bot.
3. **Revisión legal** de nombres y edificios (abajo).
4. **Arreglar** lo que salga de las pruebas en móviles reales.
5. **Decidir el servidor.** La ciudad pública necesita alojar `servidor/` (instrucciones en su `LEEME.md`). Se puede publicar sin él: los demás patinetes son repartidores del juego, sin nombre, y las salas de amigos funcionan igual.
6. **Subir el ZIP** al portal y pasar su herramienta de control de calidad.

## Fase 1 · Basic Launch (1–3 semanas en público)

**Entra todo lo que ya hay:**

- La ciudad completa con Collserola, mar, puerto, rondas y metro.
- Once patinetes, tres formas cada uno, taller y estilos.
- Caballito y derrape que pagan, zonas de riesgo, trucos y cinco pistas.
- Encargos, 14 retos diarios, misiones, tema semanal, temporada y recompensa de 7 días.
- Guàrdia Urbana y Mossos con cinco niveles, y las normas del patinete.
- La historia completa, 60 niveles, 37 barrios, 23 locales y 32 postales.
- Salas de amigos con código, lista de jugadores con ruta, gestos, dos rankings en la plaza y colles.
- Español, catalán e inglés; teclado y táctil; guardado en el navegador.
- El SDK conectado. En esta fase es opcional: con 15,9 MB en total, el juego cabe en los 20 MB que piden para la portada móvil.

**No entra:** anuncios, compras ni cuentas obligatorias. El anuncio de la prueba de 5 minutos está programado y apagado (`ANUNCIS` en `js/cg.js`).

**Cada semana:** mirar las cuatro métricas y cambiar una sola cosa cada vez.

| Si falla | Lo primero que tocaría |
|---|---|
| Conversión | Mirar en qué segundo se van y simplificar los tres pasos del tutorial |
| Tiempo por partida | Subir lo que paga el caballito y acercar los encargos |
| Vuelta al día siguiente | Hacer más visible la Gavina del cuarto día y la pantalla «Mañana» |
| Clics | Cambiar de portada antes que de juego |

## Fase 2 · Full Launch (3–4 semanas, solo si nos eligen)

1. **Anuncios del SDK.** El de la prueba de 5 minutos ya está: se enciende con una palabra. Después, uno entre turnos. Nunca en mitad de un caballito.
2. **Ciudad pública**, con el servidor alojado y los nombres de las cuentas de CrazyGames.
3. **Progreso en la cuenta**, para seguir en otro aparato.
4. **Pase completo de sonido y música.** Hoy todo se genera por código.

## Fase 3 · Que siga vivo

Una actualización cada una o dos semanas: es lo que devuelve el juego a los listados del portal.

| Cuándo | Qué sale |
|---|---|
| Cada semana | Cambio de tema, ajuste de pagos y arreglos |
| Cada dos semanas | Un patinete nuevo o una pista de trucos |
| Cada mes | Temporada con 10 objetos y su bestia. Las diez fiestas ya están hechas; cada una necesita su patinete, porque hoy todas dan el Fènix |
| Con buenos números | Carreras cortas entre jugadores y salas de más de 8 |

## Riesgos

| Riesgo | Qué hago con él |
|---|---|
| **Rendimiento en móvil barato** | Hay tres calidades automáticas, pero sin medir en aparatos reales. Es el riesgo principal |
| **Marcas y edificios** | «Guàrdia Urbana», «Mossos d'Esquadra», los colores de un club, la señal de metro, las bicis públicas y edificios o esculturas modernos pueden tener derechos. No hay escudos ni logotipos oficiales, pero conviene que lo vea un abogado antes de ganar dinero |
| **Tono** | La policía multa y persigue, no hay sangre y la lotería es solo decorado. Pensado para PEGI 12, que es su tope |
| **Jugadores entre ellos** | No hay chat: solo ocho gestos. Las salas de amigos van directas entre navegadores, así que quien entra puede ver la dirección IP de los demás. La ciudad pública pasa por el servidor y no la enseña |
| **Datos del mapa** | OpenStreetMap y Overture piden que se les cite. Ya sale en la portada del juego |
| **Ley del patinete** | Cambia rápido: desde el 22 de enero de 2027 no circulan los no certificados ([DGT](https://www.dgt.es/comunicacion/notas-de-prensa/20261210-finalizacion-moratoria-vmp-sin-certificacion/)). El juego lo cuenta con humor y hay que revisar los textos cada año |

## Para entregar a CrazyGames

| Pieza | Estado |
|---|---|
| Juego (15,9 MB, 200 archivos) | Listo |
| Portadas 1920×1080, 800×1200 y 800×800 | Listas, en `portadas/` |
| Vídeos 16:9 (1920×1080) y 2:3 (1080×1620), 15,6 s, sin sonido | Listos, en `portadas/` |
| Descripción y controles en inglés | Abajo |

> **Spawn a scooter, pull wheelies for cash and explore Barcelona!**
>
> Hold a wheelie, chain it into a drift and get paid by the second. The riskier the spot, the bigger the payout: sidewalks, La Rambla, or right in front of a police patrol. Upgrade your scooter until it turns into a beast, outrun the cops through alleys, the metro and the port, and come back tomorrow for your next reward.
>
> - A whole real city: 2,500 km of streets, beaches, hills and metro tunnels
> - 11 beast scooters, each with 3 evolutions
> - Daily and weekly challenges, seasonal hunts and crews
> - Ride with friends using a room code
>
> **Controls:** WASD / arrows to ride · **Space wheelie** (W/S to balance) · Shift drift · F jump · Q nitro · E get on/off · R reset · M map · G garage · T challenges · J friends · C camera · 1–8 emotes.
