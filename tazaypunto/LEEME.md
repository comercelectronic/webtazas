# Taza y punto (nombre provisional)

Tienda online de tazas con juegos de palabras de amor y posavasos de ganchillo. En castellano, con cesta y pago con Stripe. Todavía es una muestra: no cobra.

## Qué se toca

- `datos/sitio.json`: nombre, dirección de la web, correo, Instagram, quién vende, precio de la taza, envío y plazos.
- `datos/tazas.json`: frases, textos, posavasos con el que sale cada taza y los dos colores del mantel.
- `datos/ganchillo.json`: las piezas de ganchillo. El precio va en céntimos (`600` son 6 €). Con `"agotado": true` deja de venderse.

Después: `npm run build`. Los HTML de `web/` y `netlify/functions/lib/catalogo.mjs` se generan solos; no hay que editarlos.

## Para abrir la tienda

Lo hace la persona dueña, con sus propias cuentas:

1. **Datos.** Rellenar en `datos/sitio.json` `url`, `email` y `vendedor` (nombre, NIF y dirección: la ley obliga a mostrarlos en una tienda online). Revisar los precios y el envío, que ahora son de ejemplo.
2. **Stripe.** Crear la cuenta y verificarla. En los ajustes de métodos de pago, activar tarjeta y Bizum (Bizum necesita aprobación). Activar los recibos por correo a los clientes.
3. **Netlify.** Sitio nuevo con «Base directory» = `tazaypunto`. Activar los formularios (Forms → Enable form detection) y el aviso por correo de los formularios `pedido` y `desistimiento`.
4. **Claves.** En Netlify, como variables secretas (nunca en el repositorio ni en un chat):
   - `STRIPE_SECRET_KEY`: una clave limitada (`rk_…`) con permiso de escritura en Checkout Sessions y nada más.
   - `STRIPE_WEBHOOK_SECRET`: el secreto del webhook. En Stripe, crear un webhook a `https://LA-WEB/api/stripe` con los eventos `checkout.session.completed` y `checkout.session.async_payment_succeeded`.
5. **Probar** con claves de prueba (`rk_test_…`) una compra entera: que cobre, que llegue el correo del pedido y que la devolución funcione.
6. **Abrir.** Poner `"abierta": true`, hacer `npm run build` y cambiar a las claves reales. Si falta algún dato obligatorio, la web no se genera y dice cuál.

Cada desistimiento que llegue hay que contestarlo por correo confirmando que se ha recibido, con la fecha.

## Cómo funciona el pago

La cesta vive en el navegador y solo manda qué se compra y cuántas unidades. `netlify/functions/pagar.mjs` pone los precios desde el catálogo y abre la página de Stripe. Cuando el pago se confirma, Stripe llama a `aviso-stripe.mjs`, que manda el pedido por correo con el formulario `pedido`. Si el aviso falla, Stripe lo repite.

`npm test` comprueba todo esto sin conectarse a Stripe.

## Añadir una taza

1. `python3 taller/disenos.py original.jpg nombre-corto` limpia el dibujo y deja el archivo de imprenta en `imprenta/` (20 cm a 327 ppp). Esa carpeta no se sube al repositorio.
2. Añadirla en `datos/tazas.json`.
3. `npm run fotos -- nombre-corto` hace sus fotos (necesita Playwright).
4. `npm run build`.

`npm run 3d` solo hace falta si se cambia `taller/src/mesa.js`.
