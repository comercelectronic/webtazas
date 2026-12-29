# Barcelona Drift · plan de producción

**Dónde estamos:** el prototipo ya va más allá de lo mínimo que pediste. Está la ciudad entera, seis patinetes con tres formas, policía con cinco niveles, historia, trabajos, evento diario y progresión. **Lo que falta para publicar es probarlo con gente y con aparatos de verdad**, no añadir más cosas.

## Lo que pide CrazyGames

Hay dos pasos: **Basic Launch**, una prueba pública sin anuncios, y **Full Launch**, con SDK e ingresos, si los números son buenos ([requisitos](https://docs.crazygames.com/requirements/intro/)).

La prueba acaba cuando el juego lleva **7 días y 500 partidas**, o a los 21 días. Miran cuatro cosas ([métricas](https://docs.crazygames.com/resources/basic-launch-metrics/)):

| Métrica | Lo que ellos llaman un buen resultado | Con qué contamos |
|---|---|---|
| Tiempo medio por partida | Más de 10 min | Evolución antes del minuto 1, segundo patinete a los 3–4 min, historia por turnos |
| Vuelven al día siguiente | 10–15 % | Reto y recompensa diarios, huevo que madura de noche, pantalla «Mañana» |
| Conversión (juegan al menos 1 min) | Más del 80 %, carga en menos de 10 s y menos de 20 MB | Un clic y a jugar, 14,4 MB hasta jugar |
| Clics en la portada | Entre el 20 % mejor de su categoría | Tres portadas y vídeo |

## Fase 0 · Antes de subirlo (1–2 semanas)

Bloquea la publicación. Los plazos son para una persona a media jornada.

1. **Probar en aparatos reales.** Un Android de gama media, un iPhone y un Chromebook de 4 GB. CrazyGames quita del Chromebook los juegos que no van finos ([requisitos técnicos](https://docs.crazygames.com/requirements/technical/)). Si no llega a 60 fps en la Rambla, se recorta gente y distancia en la calidad móvil.
2. **Ver jugar a 5–8 adolescentes** sin explicarles nada. Mirar dónde se paran en los 3 primeros minutos y si entienden derrapar, evolucionar y esquivar a la policía.
3. **Revisión legal** de nombres y edificios (abajo).
4. **Arreglar** las 5 bocas de túnel que no encajan y lo que salga de las pruebas.
5. **Subir el ZIP** al portal y pasar su herramienta de control de calidad.

## Fase 1 · Basic Launch (1–3 semanas en público)

**Entra todo lo que ya hay:**

- La ciudad completa con Collserola, mar, puerto, rondas y metro.
- Seis patinetes, tres formas cada uno, y el taller.
- Derrape que paga, trucos, nitro y cadenas.
- Los cuatro trabajos, 14 retos diarios, misiones y recompensa de 7 días.
- Mossos con cinco niveles y normas del patinete.
- La historia completa, 60 niveles, 37 barrios y 32 postales.
- Español, catalán e inglés; teclado y táctil; guardado en el navegador.
- El SDK va conectado, aunque en esta fase es opcional. Así se mide la descarga hasta empezar a jugar (14,4 MB) y no el total (21,6 MB), que se pasaría de los 20 MB que piden para la portada móvil.

**No entra:** anuncios, compras, multijugador ni cuentas obligatorias.

**Cada semana:** mirar las cuatro métricas y cambiar una sola cosa cada vez.

| Si falla | Lo primero que tocaría |
|---|---|
| Conversión | Aligerar la descarga y acortar el camino al primer derrape |
| Tiempo por partida | Adelantar el segundo patinete y repartir mejor los trabajos |
| Vuelta al día siguiente | Hacer más visible el huevo y la pantalla «Mañana» |
| Clics | Cambiar de portada antes que de juego |

## Fase 2 · Full Launch (3–4 semanas, solo si nos eligen)

1. **Anuncios del SDK.** Uno entre turnos y otro opcional con premio (doblar una nómina, saltarse una multa). Nunca en mitad de un derrape.
2. **Progreso en la cuenta de CrazyGames**, para seguir en otro aparato.
3. **Entrar jugando directamente** la primera vez. Aceptan [un clic como máximo](https://docs.crazygames.com/requirements/gameplay/), que es lo que hay hoy, pero prefieren ninguno.
4. **Pase completo de sonido y música.** Hoy todo se genera por código.

## Fase 3 · Que siga vivo (cada mes)

Por orden de lo que más ayuda a volver:

1. **Fantasmas y tabla semanal** del reto diario: competir con amigos sin servidor en directo.
2. **Fechas de aquí:** Sant Jordi, Sant Joan, la Mercè, castanyada, Reyes.
3. **Dos bestias nuevas** y pinturas de temporada.
4. **Pandilla en directo**, para 4–8 jugadores. Es lo más caro, así que solo con buenos números.

## Riesgos

| Riesgo | Qué hago con él |
|---|---|
| **Rendimiento en móvil barato** | Hay tres calidades automáticas, pero sin medir en aparatos reales. Es el riesgo principal |
| **Marcas y edificios** | «Mossos d'Esquadra», los colores de un club, la señal de metro, las bicis públicas y edificios o esculturas modernos pueden tener derechos. No hay escudos ni logotipos oficiales, pero conviene que lo vea un abogado antes de ganar dinero |
| **Tono** | La policía multa y persigue, no hay sangre y la lotería es solo decorado. Pensado para PEGI 12, que es su tope |
| **Datos del mapa** | OpenStreetMap y Overture piden que se les cite. Ya sale en la portada del juego |
| **Ley del patinete** | Cambia rápido: desde el 22 de enero de 2027 no circulan los no certificados ([DGT](https://www.dgt.es/comunicacion/notas-de-prensa/20261210-finalizacion-moratoria-vmp-sin-certificacion/)). El juego lo cuenta con humor y hay que revisar los textos cada año |

## Para entregar a CrazyGames

| Pieza | Estado |
|---|---|
| Juego (21,6 MB, 129 archivos) | Listo |
| Portadas 1920×1080, 800×1200 y 800×800 | Listas, en `portadas/` |
| Vídeos 16:9 y 2:3 | Grabándose |
| Descripción y controles en inglés | Abajo |

> **Barcelona Drift** — Deliver food on an electric scooter across the whole city of Barcelona. Drifting pays, crashing doesn't. Upgrade your scooter until it turns into a beast, dodge the police through alleys, the metro and the port, and quit the app that calls itself your boss.
>
> **Controls:** WASD / arrows to ride · Shift drift · Space jump and handbrake · Q nitro · E get on/off · M map · G garage · C camera.
