# El Chorrito

Tienda de tazas en castellano, hermana de El Glopet. Es independiente: no toca nada de la web catalana.

| Carpeta | Qué hay |
| --- | --- |
| `web/` | La web lista para publicar. **Las páginas HTML se generan**: no las edites a mano. |
| `datos/sitio.json` | Nombre, dominio, precio, contacto, colores, categorías y datos legales. |
| `datos/tazas.json` | Nombre, categoría y texto de cada taza. |
| `datos/frases.json` | La frase para reenviar de cada taza y a quién mandársela. |
| `taller/disenos-*.js` | Los dibujos, vectoriales. `del` es la cara delantera y `det` la trasera. |
| `instagram/` | 50 carruseles de 2 imágenes y `calendario.md` con los textos listos para copiar. |

## Órdenes

```bash
npm install
npm run build                    # web, después de tocar datos/
npm run tazas                    # imágenes 3D (o: npm run tazas -- slug)
npm run instagram                # publicaciones y calendario
npm run imprenta                 # PNG de 200 × 90 mm a 300 ppp en imprenta/
```

## Publicar

1. En Netlify, crea un sitio nuevo con este repositorio y pon `elchorrito` en *Base directory*.
2. Cuando haya dominio, escríbelo en `url` de `datos/sitio.json` y ejecuta `npm run build`. Hasta entonces la web lleva `noindex`.
3. Cambia `email` e `instagram` si El Chorrito estrena cuentas propias. Ahora los pedidos llegan a El Glopet.
4. Rellena `legal` y `envio.transportista`: lo que falta sale marcado como «Pendiente» en la página legal.

Para cambiar de nombre, edita `marca` y ejecuta `npm run build` y `npm run instagram`.

## Añadir una taza

Añade el dibujo en `taller/`, su ficha en `datos/tazas.json`, su frase en `datos/frases.json` y su hueco en el plan de `taller/instagram.js`. Luego ejecuta las cuatro órdenes.
