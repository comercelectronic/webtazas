# Se llama Paco

Tazas blancas para 27 razas de perro. Delante, una frase; detrás, la ficha con el nombre del perro. Web, Instagram e imprenta salen de los mismos datos.

- `datos/razas.json`: frase, ficha, color y nombre de ejemplo de cada raza. `{él|ella}` cambia según sea macho o hembra. `corte` es la parte de la foto que queda por debajo del cartel.
- `datos/sitio.json`: marca, precio, correo, Instagram, datos legales y colores.
- `web/`: la web, lista para publicar. `web/assets/pinta.js` dibuja la taza en todas partes.
- `instagram/`: 27 carruseles de 3 imágenes y `calendario.md` con los textos.

## Comandos

- `npm install && npx playwright install chromium` (solo la primera vez; la web no lo necesita)
- `npm run build`: rehace las páginas. `npm run tazas`: rehace las fotos. `npm run instagram`: rehace los carruseles.
- `npm run imprenta -- galgo "Rayo" m`: archivo de imprenta de un pedido, 200 × 90 mm a 300 ppp.
- Raza nueva: recorte con fondo transparente en `taller/recortes/`, entrada en `datos/dibujos.json`, `razas.json` y `creditos.json`, y `python taller/dibujo.py raza`.

## Publicar en Netlify

Sitio nuevo con este repositorio y *Base directory* `sellamapaco`. Al tener dominio, ponlo en `url` de `datos/sitio.json` y ejecuta `npm run build`: hasta entonces la web pide a los buscadores que no la muestren.

## Antes de vender

1. Comprobar el nombre en la OEPM, el dominio y el usuario de Instagram.
2. Completar en `datos/sitio.json` titular, NIF, domicilio, IVA y transportista.
3. Abrir en Flickr las fotos de `datos/creditos.json` y confirmar que siguen con licencia CC BY 2.0. Hay que citar a sus autores (ya salen en la página legal y en los textos de Instagram).
4. Decidir si se aceptan devoluciones de tazas con nombre. La web ahora dice que sí.
5. Pedir una taza de prueba: las fotos originales tienen unos 1024 px.
