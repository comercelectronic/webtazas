# Punto de taza

Tienda online de nueve tazas con juegos de palabras de pera, sandía y fresa, y tres posavasos de ganchillo con forma de fruta. En castellano, con cesta y pago con Stripe. Todavía es una muestra: no cobra.

## Qué se toca

- `datos/sitio.json`: nombre, dirección de la web, correo, Instagram, quién vende, precio de la taza, envío y plazos. También los descuentos de pack (`packs`: con cuántas cosas y qué tanto por ciento) y las tres mesas ya puestas (`propuestas`). El envío gratis se mira con el descuento ya restado.
- `datos/tazas.json`: frases, textos, fruta (`pera`, `sandia` o `fresa`: decide el campo del fondo y quién la presenta), posavasos con el que sale cada taza y sus tres colores en `mantel` (claro, fuerte y tono de los textos). `osea` es lo que quiere decir la frase; `doble`, la palabra trampa en la frase y en `osea`, que salen marcadas; `quien`, el personaje del titular («Cosas bonitas dichas por una pera»). `dice` es lo que suelta la fruta cuando la eliges. «Del año de la pera» lleva además `pregunta` y `opciones`: las edades y los años entre los que se elige.
- `datos/ganchillo.json`: los posavasos. El precio va en céntimos (`600` son 6 €). Con `"agotado": true` deja de venderse. Los precios que hay ahora son de ejemplo.

La notita de regalo: en la cesta se puede escribir un mensaje de hasta 180 letras. Llega en el correo del pedido, en el campo `notita`, y **hay que copiarlo en una tarjeta y meterlo en el paquete**. Si no se quiere ofrecer, `"notita": false` en `datos/sitio.json` y desaparece de toda la web.

Después: `npm run build`. Los HTML de `web/` y `netlify/functions/lib/catalogo.mjs` se generan solos; no hay que editarlos.

## Para abrir la tienda

Lo hace la persona dueña, con sus propias cuentas:

1. **Datos.** Rellenar en `datos/sitio.json` `url`, `email` y `vendedor` (nombre, NIF y dirección: la ley obliga a mostrarlos en una tienda online). Poner los precios de verdad del ganchillo.
2. **Stripe.** Crear la cuenta y verificarla. En los ajustes de métodos de pago, activar tarjeta y Bizum (Bizum necesita aprobación). Activar los recibos por correo a los clientes.
3. **Netlify.** Sitio nuevo con «Base directory» = `puntodetaza`. Activar los formularios (Forms → Enable form detection) y el aviso por correo de los formularios `pedido` y `desistimiento`.
4. **Claves.** En Netlify, como variables secretas (nunca en el repositorio ni en un chat):
   - `STRIPE_SECRET_KEY`: una clave limitada (`rk_…`) con permiso de escritura en Checkout Sessions y nada más.
   - `STRIPE_WEBHOOK_SECRET`: el secreto del webhook. En Stripe, crear un webhook a `https://LA-WEB/api/stripe` con los eventos `checkout.session.completed` y `checkout.session.async_payment_succeeded`.
5. **Probar** con claves de prueba (`rk_test_…`) una compra entera: que cobre, que llegue el correo del pedido y que la devolución funcione.
6. **Abrir.** Poner `"abierta": true`, hacer `npm run build` y cambiar a las claves reales. Si falta algún dato obligatorio, la web no se genera y dice cuál.

Cada desistimiento que llegue hay que contestarlo por correo confirmando que se ha recibido, con la fecha.

## La fruta y el campo

Perita, Sandi y Fresi son las tres frutas de ganchillo que acompañan la visita: sale la de la taza que se está mirando. Tejen el posavasos al entrar, saludan, comentan lo que se elige, atan el lazo del paquete y dan las gracias al final. Su dibujo está en `web/assets/`; el de 3D, en `taller/src/fruta.js`.

Detrás de la mesa está el sitio donde crece cada fruta: un huerto de perales, un sandiar y un fresal. Los monta `taller/campo.py` hoja a hoja y los guarda en `web/img/campo/`. En la película (`taller/src/mesa.js`) se pasa de un campo a otro con una ráfaga de hojas.

- La entrada dura unos diez segundos: Perita cuelga de su rama, se suelta, rebota en la mesa, teje el posavasos, cae la taza y una ráfaga se lleva las hojas. Los tiempos están en `GUION`, en `taller/src/mesa.js`. La rama la hace `taller/rama.py`.
- La entrada se ve una vez por visita. Al tocar o bajar, se acelera, y hay un botón para saltarla. Mientras la web es una muestra, sale cada vez que se abre la portada.
- El botón transparente «Desliza, que hay más» sale en la portada al acabar la entrada, y «Sigue deslizando», en cada escena. Al tocarlos, la página baja sola hasta la siguiente.
- «Pon tú la mesa» es el montador de packs: hasta 4 tazas y 4 posavasos. La cuenta es la misma que hace el servidor al cobrar.
- Si el aparato no tiene 3D o la persona ha pedido menos movimiento, la web se ve con fotos o quieta, y se compra igual.

## Cómo funciona el pago

La cesta vive en el navegador y solo manda qué se compra y cuántas unidades. `netlify/functions/pagar.mjs` pone los precios desde el catálogo y el descuento, y abre la página de Stripe vestida con los colores de la tienda. Cuando el pago se confirma, Stripe llama a `aviso-stripe.mjs`, que manda el pedido por correo con el formulario `pedido`. Si el aviso falla, Stripe lo repite.

`npm test` comprueba todo esto sin conectarse a Stripe.

## Añadir una taza

1. Guardar el dibujo en la carpeta de originales, apuntarlo en `NOMBRES` dentro de `taller/disenos.py` (nombre corto y nombre del archivo) y ejecutar `python taller/disenos.py carpeta`. Deja el archivo de imprenta en `imprenta/` (21 × 9,5 cm a 200 ppp). Esa carpeta no se sube al repositorio.
2. Añadirla en `datos/tazas.json`.
3. `python taller/estudio.py nombre-corto` hace sus fotos: por delante, por detrás y la de compartir (unos 4 minutos).
4. `npm run build`.

Si se cambian las `propuestas`, sus fotos se rehacen con `python taller/estudio.py packs`. Si se cambia la taza de la portada, con `python taller/estudio.py portada`.

De «Del año de la pera» hay ocho versiones (30, 40, 50 y 60 años; 1967, 1977, 1987 y 1997). Solo la de 40 años y la de 1987 tienen el dibujo entero en grande: **para imprimir las otras seis hay que pedir su original**.

## Los posavasos son provisionales

Los tres están dibujados por ordenador con `taller/frutas.py`. Cuando haya fotos de los de verdad: recortarlas en cuadrado con el fondo transparente, guardarlas en `web/img/ganchillo/` con el mismo nombre (`pera.webp`, `sandia.webp` y `fresa.webp`), quitar `"provisional": true` en `datos/ganchillo.json` y rehacer las fotos con `python taller/estudio.py --otra`.

## Las fotos

Las hace `taller/estudio.py`, un estudio de fotos por ordenador: calcula cómo rebota la luz en la loza, las hojas y el hilo con Blender Cycles. No hace falta instalar Blender; basta Python 3.13 y `pip install bpy==5.2.6 pillow opencv-python-headless`.

- `taller/cafe.py` dibuja la espuma del café.
- La madera (`hinoki_planks`), la tierra (`farm_soil`), los paisajes del fondo (`dry_orchard_meadow` y `lilienstein`) y la luz del porche (`veranda`) son de Poly Haven, con licencia CC0: se pueden usar en una tienda sin pagar ni citar. Están en `taller/material/`.
- Son imágenes hechas por ordenador: antes de abrir, conviene sumar alguna foto de una taza ya impresa.

`npm run 3d` solo hace falta si se cambia algo de `taller/src/`.

## La muestra pública

Mientras la tienda no está abierta, hay una copia para enseñarla en `elglopet.com/puntodetaza/` y en `comercelectronic.github.io/webtazas/puntodetaza/`. No cobra y no sale en los buscadores. En `main` solo está la web ya montada, en `puntodetaza/`: para ponerla al día se borra esa carpeta de `main` y se copia ahí el contenido de `puntodetaza/web/`. Cuando la tienda tenga su dominio, hay que quitarla.
