# Punto de taza

Tienda online de tazas con juegos de palabras de amor y ganchillo: posavasos y una funda que tapa la taza entera. En castellano, con cesta y pago con Stripe. Todavía es una muestra: no cobra.

## Qué se toca

- `datos/sitio.json`: nombre, dirección de la web, correo, Instagram, quién vende, precio de la taza, envío y plazos. También los descuentos de pack (`packs`: con cuántas cosas y qué tanto por ciento) y las tres mesas ya puestas (`propuestas`). El envío gratis se mira con el descuento ya restado.
- `datos/tazas.json`: frases, textos, posavasos con el que sale cada taza y los colores del mantel (cuadro claro, cuadro fuerte y tono de los textos). `osea` es lo que quiere decir la frase; `doble`, la palabra trampa en la frase y en `osea`, que salen marcadas; `quien`, el personaje del titular («Cosas bonitas dichas por un queso»). `dice` es lo que suelta Punto cuando la eliges y `decir`, en qué grupo sale en el buscador «¿Qué le quieres decir?» (`quiero`, `nadie`, `conmigo` o `feliz`).
- `datos/ganchillo.json`: las piezas de ganchillo. El precio va en céntimos (`600` son 6 €). Con `"agotado": true` deja de venderse. Los precios del ganchillo que hay ahora son de ejemplo.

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

## Punto y la mesa

Punto es el ovillo con ojitos: el punto final de la marca y quien acompaña la visita. Teje el posavasos al entrar, saluda, comenta lo que se elige, pone la funda, ata el lazo del paquete y da las gracias al final. Su dibujo es `web/assets/punto.svg`; el de 3D está en `taller/src/mesa.js`.

- La entrada se ve una vez por visita. Al tocar o bajar, se acelera. Mientras la web es una muestra, sale cada vez que se abre la portada.
- «Pon tú la mesa» es el montador de packs: hasta 4 tazas, 4 posavasos y 2 fundas. La cuenta es la misma que hace el servidor al cobrar.
- Si el aparato no tiene 3D o la persona ha pedido menos movimiento, la web se ve con fotos o quieta, y se compra igual.

## Cómo funciona el pago

La cesta vive en el navegador y solo manda qué se compra y cuántas unidades. `netlify/functions/pagar.mjs` pone los precios desde el catálogo y el descuento, y abre la página de Stripe vestida con los colores de la tienda. Cuando el pago se confirma, Stripe llama a `aviso-stripe.mjs`, que manda el pedido por correo con el formulario `pedido`. Si el aviso falla, Stripe lo repite.

`npm test` comprueba todo esto sin conectarse a Stripe.

## Añadir una taza

1. `python3 taller/disenos.py original.jpg nombre-corto` limpia el dibujo y deja el archivo de imprenta en `imprenta/` (20 cm a 327 ppp). Esa carpeta no se sube al repositorio.
2. Añadirla en `datos/tazas.json`.
3. `python taller/estudio.py nombre-corto` hace sus fotos: por delante, por detrás y la de compartir (unos 4 minutos).
4. `npm run build`.

Si se cambian las `propuestas`, sus fotos se rehacen con `python taller/estudio.py packs`.

## Las fotos

Las hace `taller/estudio.py`, un estudio de fotos por ordenador: calcula cómo rebota la luz en la loza, la tela y el hilo con Blender Cycles. No hace falta instalar Blender; basta Python 3.13 y `pip install bpy==5.2.6 pillow opencv-python-headless`. El ganchillo sale de las fotos de las piezas de verdad.

- `taller/cafe.py` dibuja la espuma del café.
- La tela (`gingham_check`) y la luz del porche (`veranda`) son de Poly Haven, con licencia CC0: se pueden usar en una tienda sin pagar ni citar. Están en `taller/material/`, y en ligero en `web/img/` para la mesa en 3D.
- Son imágenes hechas por ordenador: antes de abrir, conviene sumar alguna foto de una taza ya impresa.

`npm run 3d` solo hace falta si se cambia `taller/src/mesa.js`.

## La muestra pública

Mientras la tienda no está abierta, hay una copia para enseñarla en `elglopet.com/puntodetaza/` y en `comercelectronic.github.io/webtazas/puntodetaza/`. No cobra y no sale en los buscadores. En `main` solo está la web ya montada, en `puntodetaza/`: para ponerla al día se borra esa carpeta de `main` y se copia ahí el contenido de `puntodetaza/web/`. Cuando la tienda tenga su dominio, hay que quitarla.
