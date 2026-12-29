# Barcelona Drift · documento de diseño

**En una frase:** repartes comida en patinete por toda Barcelona. Derrapar paga, tu patinete se convierte en una bestia y tú, en alguien que ya no necesita jefe.

**Para quién:** adolescentes que juegan 5–10 minutos entre clases, en el navegador del móvil o en un portátil sencillo.

**De clic a conducir:** un toque en JUGAR y ya estás de pie junto al patinete. `E` para subir. No hay menús antes de jugar.

## 1. Qué lo hace distinto

| | Miami Rideout | Barcelona Drift |
|---|---|---|
| Vehículo | Motos y bicis | **Patinetes-bestia**: seis animales de Barcelona, tres formas cada uno, modeladas aparte |
| Ciudad | Inspirada | **La ciudad entera**, con sus calles reales, Collserola y el mar |
| Motivo | Dinero | **Una historia**: el repartidor precario que acaba montando una cooperativa |
| Normas | — | **Las del patinete de verdad**: acera, carril bici, semáforo, radar, papeles |
| Mañana | — | Reto del día, misiones, un huevo que madura de noche y «mi calle» |
| Además | — | Metro por la vía, contenedores donde esconderse, un rocódromo y 32 postales |

## 2. El mapa por zonas

13 × 13 km de datos abiertos (OpenStreetMap y Overture) con relieve real. Son **2.572 km de calles y unos 98 km de túneles**, todos conectados. El nombre de la calle sale en pantalla, en las placas de las esquinas y en el mapa, que tiene **buscador**: escribes tu calle, vas y la marcas como «mi calle» para cobrar un premio diario allí.

| Zona | Barrios | Qué se hace |
|---|---|---|
| **Eixample** | Sagrada Família, Dreta, Esquerra | Inicio. Calles anchas y chaflanes: la escuela del derrape |
| **Ciutat Vella** | Gòtic, Raval, Born, Barceloneta, Port Vell | Callejones, turistas, la Rambla. Despistar a los Mossos |
| **Litoral** | Vila Olímpica, Poblenou, Glòries, Fòrum, Diagonal Mar | Hotel Vela, Torre Glòries (Agbar), playas, rectas largas |
| **Montjuïc** | Montjuïc, Poble-sec | Curvas de subida, Font Màgica, castillo, miradores y **la Foixarda**, donde te bajas y escalas |
| **Port i Zona Franca** | Zona Franca | Terminal de contenedores. Hay 29 abiertos: te metes en uno, se cierran las puertas y la policía pasa de largo |
| **Gràcia y colinas** | Gràcia, Park Güell, Carmel, Guinardó, Horta | Cuestas, búnkers, saltos |
| **Zona alta y oeste** | Sarrià, Sant Gervasi, Pedralbes, Les Corts, Sants | Camp Nou, Diagonal, Sants |
| **Norte y vecinos** | Clot, Sagrera, Sant Andreu, Nou Barris, L'Hospitalet, Badalona… | Barrio de verdad: puertas, talleres y persianas |
| **Collserola** | Tibidabo, Vallvidrera, pistas forestales | Tierra, bajadas y **jabalíes** que te persiguen |
| **Mar** | Puerto y costa | El patinete flota: más lento, sin tráfico ni policía cerca |
| **Rondas** | Ronda de Dalt y Litoral | Coches a 80 km/h. Están **prohibidas** para patinetes: suben la búsqueda, pagan más y te pueden atropellar |
| **Metro** | Líneas y estaciones reales | Se entra por las bocas y se circula por andenes y vías. Es delito, pasan trenes y paga |

Son 37 barrios conquistables y unos 36 edificios icónicos hechos sobre su planta real.

**Para quien no conoce Barcelona** hay 32 **postales**: pasas junto a un sitio famoso y te llevas su foto, qué es y un dato en una frase. En el mapa cada sitio sale con su miniatura y su tipo («iglesia», «playa», «estadio»), y el buscador entiende «beach» o «estadio».

**Lo que la hace Barcelona:** chaflanes, persianas grafiteadas, terrazas llenas, guiris con flotador, culés cerca del Camp Nou, castellers en la plaza, senyeres y estelades, contenedores de cinco colores, bicis públicas, fuentes, quioscos, vendedores de lotería, cruces verdes de farmacia, motos aparcadas que caen en dominó y jabalíes. Todos los carteles están en catalán. El fondo que compra edificios, **Voltor Capital**, es inventado.

## 3. Vehículos y precios

Todo son patinetes. Cada uno cambia una cosa que se nota, no solo números.

| Patinete | Precio | Hasta forma 2 | Hasta forma 3 | Punta de serie | Su gracia |
|---|---:|---:|---:|---:|---|
| **Gat** (gato) | 0 € | 900 € | 4.560 € | 76 km/h | Ágil y noble, el de empezar |
| **Cotorra** | 1.800 € | 1.260 € | 6.390 € | 83 km/h | Salta más y cobra el doble por truco |
| **Senglar** (jabalí) | 4.500 € | 2.250 € | 11.400 € | 86 km/h | Pesa: aparta coches |
| **Tauró** (tiburón) | 8.500 € | 3.450 € | 17.480 € | 97 km/h | El mejor derrape y rápido en el agua |
| **Ratpenat** (murciélago) | 15.000 € | 5.400 € | 27.360 € | 119 km/h | Aceleración |
| **Drac** (dragón) | 28.000 € | 8.400 € | 42.560 € | 133 km/h | Todo, y trencadís |

**Evolución.** Hay tres mejoras (motor, ruedas, nitro) con tres niveles cada una, que cuestan ×1, ×2,4 y ×5 el precio base del patinete. Con **3 mejoras** pasa a la forma 2 y con **7**, a la forma 3. Las formas cambian cabeza, cola, garras, luces y mosaico.

Las columnas suman desde cero por el camino más barato, repartiendo las mejoras por igual.

**Pinturas** a 400 €. Las especiales (cromo, perla, oro…), los cascos-bestia, las estelas y las bocinas no se compran: se ganan subiendo de nivel.

## 4. Economía

| Acción | Paga |
|---|---|
| Derrape a 50 km/h y 30° | ~11 €/s con ×1, hasta ~57 €/s con ×5 |
| Primer derrape de la vida | +150 € |
| Encadenar sin chocar | El multiplicador sube 0,28 por segundo, tope ×5. Dura 3,2 s entre derrapes. Un choque lo rompe |
| Truco en el aire | Sube el multiplicador 0,3 y recarga nitro |
| Rozar un coche | 18 € × multiplicador; 45 € en la ronda |
| Aguantar en la ronda | +30 € cada 250 m |
| Motos en dominó | +6 € más por cada moto que cae |
| Reparto | 650 € de base + 14 € por segundo que sobra, y más si encadenas pedidos |
| Llevar turista / apagar incendio | 750 € de base |
| Caravana de repartidores | 3.000 € |
| Escapar de los Mossos | 180 € × nivel de búsqueda |
| Que te pillen | −20 % de lo ganado en la sesión, la mitad si tienes los papeles |
| Postal nueva | 150 €, y 2.000 / 5.000 / 12.000 € al llegar a 10, 20 y 30 |
| Escalar una vía de la Foixarda | 120 / 300 / 750 € la primera vez; 30 / 70 / 160 € después |
| Evento diario | 2.500 € |
| Recompensa diaria | 200 → 350 → 500 → 700 → 900 → 1.200 → 2.500 € |

**Ritmo.** La primera recompensa llega con el primer derrape, la primera mejora sobre los 10 s y la forma 2 antes del primer minuto. El segundo patinete cae sobre los 3 minutos y medio, y en 9 minutos se ganan entre 22.000 y 28.000 €. Son tiempos de un bot que juega sin parar: una persona irá más despacio, y habrá que ajustarlos con jugadores reales.

## 5. Trabajos

Duran **60–90 s** y se cogen pasando por encima, sin menú.

1. **Reparto.** La comida se enfría y los golpes la zarandean. Quim, el jefe, te mete prisa por el móvil.
2. **Turista al mirador.** Te sigue en su propio patinete, porque en uno solo cabe una persona. Se abre tras 2 repartos.
3. **Incendio.** Tres focos en una fachada, que apagas con la manguera. Se abre tras 5 repartos.
4. **Caravana.** Una salida de todos los repartidores juntos. Es el clímax de la historia y dura hasta 5 minutos.

Tu lista pedía moto, coches, furgoneta y camión de bomberos. Como después pediste **solo patinetes**, el incendio se apaga en patinete y esos vehículos son tráfico.

## 6. Evento diario

Cambia a medianoche, hora local, con cuenta atrás en la portada. Rotan 14 retos de dos tipos:

- **Derrapa X metros en…** la Rambla (500), la Sagrada Família (700), la Barceloneta (600), Passeig de Gràcia (700), Diagonal (800), Collserola (800)…
- **Llega en X segundos a…** Montjuïc (220 s), Park Güell (175 s), búnkers (190 s), Fòrum (260 s), Tibidabo (300 s).

## 7. Mossos y normas

La policía solo te multa si **te ve** una patrulla, un radar o una cámara. La primera vez siempre es un aviso.

**Faltas:** ir por la acera, saltarse un semáforo, exceso de velocidad, contradirección, entrar en la ronda, adelantar mal y atropellar. Ir por el **carril bici** paga un poco, recarga nitro y baja la búsqueda.

| Nivel | Qué pasa |
|---|---|
| ★ | Una patrulla |
| ★★ | Se suman las motos |
| ★★★ | Refuerzos |
| ★★★★ | Controles que cortan calles, siempre con un hueco para un patinete |
| ★★★★★ | Helicóptero con foco |

Para despistarlos: callejones, el mar, el metro o un contenedor del puerto.

**Dificultad suave:** sin policía los primeros 420 s de la primera sesión, 200 s de la segunda y 75 s de las siguientes. La primera sesión no pasa de ★★; la segunda y la tercera, de ★★★, salvo que ya tengas mucho nivel.

## 8. La historia

Trabajas para **TOTJA** («tot ja», todo ya), una app inventada. Hay seis turnos, y cada uno acaba con una nómina: lo que has facturado, lo que se queda la app (del 25 % al 40 %) y las multas. Julia, Samir y Vera te meten en el grupo, llega la caravana y al final la app es vuestra, sin jefe y sin comisión.

Tu casero también aprieta: **Voltor Capital** se queda un alquiler de cada nómina y quiere vender tu bloque. Si pintas tres de sus lonas, el bloque se salva y dejas de pagarlo.

**De dónde sale:**

- La tasa de emancipación de 16 a 29 años está en el 14,5 % y alquilar en solitario se lleva el 98,7 % del sueldo ([Moncloa.com](https://www.moncloa.com/2026/10/11/emancipacion-juvenil-vivienda-minimo-historico-3446500/)).
- En Europa la edad media para irse de casa es de 26,3 años ([Brussels Times](https://www.brusselstimes.com/2318655/young-adults-in-the-eu-delaying-independence-as-home-leaving-age-climbs-further)).
- En Barcelona el patinete exige 16 años, casco y calzada o carril bici. Ir por la acera son 500 € ([Ajuntament](https://www.barcelona.cat/mobilitat/en/means-of-transport/personal-mobility-vehicle)).
- Desde enero de 2026 hay registro y seguro obligatorios, y los modelos sin certificar no podrán circular desde el 22 de enero de 2027 ([DGT](https://www.dgt.es/comunicacion/notas-de-prensa/20261210-finalizacion-moratoria-vmp-sin-certificacion/)).
- Está prohibido en metro y bus desde 2023. La [UAB](https://www.uab.cat/web/detall-de-noticia/la-prohibicio-de-patinets-al-transport-public-una-mesura-de-seguretat-que-accentua-desigualtats-socials-1345469002000.html?noticiaid=1345940627879) sostiene que eso acentúa desigualdades, y en 2026 [se ha reabierto el debate](https://www.merca2.es/2026/09/23/atm-barcelona-vuelta-patinetes-transporte-publico-2460211/).

El juego no sermonea. Lo cuenta con la nómina, las multas y los mensajes.

## 9. Volver mañana

- **60 niveles** de rider. Cada uno da algo: casco, estela, bocina, pintura, rango o dinero.
- **111 coronas**: tres por barrio (derrapar 1.500 m, dos encargos y tres panots dorados).
- **Tres misiones al día**, de fácil a difícil.
- **Un huevo** que se calienta con las misiones y siempre pasa al menos una noche. La cría viaja en tu mochila.
- **«Mi calle»**: un premio diario por derrapar en tu propia calle.
- **Pantalla de salida**: «Mañana: recompensa día 2 + reto nuevo + tu patinete a X € de evolucionar».

**Regla:** faltar un día nunca quita nada. La racha y el huevo esperan.

## 10. Controles

| | Teclado | Móvil |
|---|---|---|
| Conducir | WASD o flechas | Joystick izquierdo y GAS |
| Derrape | Shift | DERRAPE |
| Freno de mano y salto | Espacio | SALTO |
| Nitro | Q | NITRO |
| Subir / bajar | E | SUBIR / BAJAR |
| Escalar (a pie, contra la pared) | WASD, y Shift para saltar | Joystick y SALTO grande |
| Mapa · progreso · taller · cámara | M · T · G · C | Iconos de arriba |

## 11. Técnica

Three.js y WebGL2 sin paso de compilación, un solo código para PC y móvil, tres calidades automáticas y sonido generado por código.

| Medido el 29-12-2026 | Resultado |
|---|---|
| Descarga hasta jugar | 14,4 MB en 47 archivos, sin comprimir (objetivo: < 20 MB) |
| Peso total del juego | 21,6 MB en 129 archivos |
| Calidad móvil | ≤ 551.000 triángulos y ≤ 260 dibujos por fotograma. El peor punto es la Rambla |
| Calidad media | ≤ 1,48 M de triángulos y ≤ 473 dibujos |
| Calidad alta | ≤ 2,36 M de triángulos y ≤ 646 dibujos |
| Lógica por fotograma | Entre 0,3 y 1,6 ms en calidad móvil |
| Texto más pequeño a 800×450 | 11 px |
| Idiomas | Español, catalán e inglés. Cualquier otro idioma cae a inglés |

**Sin medir:** los 60 fps en un móvil de gama media y en un Chromebook de 4 GB. Aquí no hay GPU ni teléfono, así que es lo primero que toca probar.

**Fallo conocido:** 5 de las 237 bocas de túnel no encajan bien con la calle.
