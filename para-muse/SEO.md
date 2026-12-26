# Posicionamiento en Google

Lo técnico está hecho en las dos webs. Google tarda semanas en reflejarlo, y lo que más pesa a partir de aquí es que otras webs enlacen a la tienda. Eso no se puede automatizar: está en «Lo que falta por hacer».

## Hecho

- Cada página tiene un título y una descripción propios, una sola dirección válida y enlaces desde otras páginas.
- Google recibe los datos de cada taza (precio, fotos, disponibilidad), las rutas y los artículos en el formato que pide.
- El mapa del sitio incluye las fotos de las tazas, para que salgan en Google Imágenes.
- Las webs cargan rápido en móvil y no pegan saltos.

### El Glopet: qué búsqueda ataca cada página

| Búsqueda | Página |
| --- | --- |
| tasses catalanes, tasses en català, tasses personalitzades en català | `/`, `/tasses/` y `/la-teva-paraula/` |
| què vol dir *garrepa*, *setciències*, *atzucac*… | La ficha de cada palabra, con ejemplo, sinónimos y equivalente en castellano |
| paraules boniques en català | `/idees-de-regal/paraules-boniques-en-catala/` |
| insults en català | `/idees-de-regal/insults-en-catala/` |
| refranys catalans | `/idees-de-regal/refranys-catalans/` |
| frases d'amor en català | `/idees-de-regal/frases-d-amor-en-catala/` |
| felicitar l'aniversari en català | `/idees-de-regal/felicitar-l-aniversari-en-catala/` |
| castellanismes | `/idees-de-regal/castellanismes-en-catala/` |
| paraules catalanes que es perden | `/idees-de-regal/paraules-catalanes-que-es-perden/` |
| regals de Nadal, Reis, Sant Valentí, dia del pare, Sant Jordi, dia de la mare | Una guía por fecha en `/idees-de-regal/` |

### Se llama Paco

| Búsqueda | Página |
| --- | --- |
| nombres para perros, nombres para perras | `/nombres-para-perros.html` y `/nombres-para-perras.html`, con 374 nombres que se prueban en la taza |
| frases de perros | `/frases.html` |
| taza personalizada perro, taza de *labrador*, *teckel*, *galgo*… | Portada y una página por raza (56) |
| regalos para amantes de los perros | `/regalos-para-amantes-de-los-perros.html` |
| recuerdo de un perro que ha muerto | `/recuerdo.html` |

## Lo que falta por hacer

### El día que se publique

1. **Google Search Console** (search.google.com/search-console). Añade `https://elglopet.com/` (opción «Prefijo de la URL»), verifícalo con la «Etiqueta HTML» (el código va en `googleVerification` de `data/site.json`) y envía `https://elglopet.com/sitemap.xml`. Es gratis y dice con qué búsquedas llega la gente. Es lo más importante de esta lista.
2. **Bing Webmaster Tools.** Se importa desde Search Console en un minuto.
3. En Search Console, pide la indexación de la portada, `/tasses/` y las guías nuevas.
4. **Perfil de empresa en Google**, si hay un sitio donde se atiende al público.
5. **Paco:** cuando tenga dominio, ponlo en `url` de `sellamapaco/datos/sitio.json` y ejecuta `npm run build`. Hasta entonces, la web le pide a Google que no la muestre. Después, repite los pasos 1 a 3.

### Las primeras semanas: conseguir enlaces

Unos pocos enlaces de webs que traten del tema ayudan más que muchas páginas nuevas. Ideas que encajan con lo que ya hay:

- **El Glopet.** Ofrecer la guía de castellanismos y la de palabras que se pierden a profesores de catalán, escuelas de idiomas, consorcios de normalización, bibliotecas y radios locales. El test «Quina paraula catalana ets?» es lo más fácil de compartir.
- **Se llama Paco.** Ofrecer la lista de nombres a protectoras y clínicas veterinarias: dan nombres a perros cada semana.
- Pedir a cada cliente contento una reseña y, si tiene web, un enlace. Nunca comprar enlaces ni reseñas.

### Cada mes, media hora

1. En Search Console, mira las búsquedas en las que una página sale entre la posición 5 y la 20. Esas son las que con poco suben: amplía esa página o mejora su título.
2. Si aparece una búsqueda que ninguna página responde, esa es la siguiente guía.
3. Seis semanas antes de cada fecha (Sant Valentí, día del padre, Sant Jordi, día de la madre, Navidad), repasa su guía y comparte su enlace.
