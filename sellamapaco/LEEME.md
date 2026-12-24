# Se llama Paco

Tazas blancas para 56 razas de perro (80 dibujos contando pelajes) y para el perro de cada cliente. Delante, una frase; detrás, la ficha con su nombre. Web, Instagram e imprenta salen de los mismos datos.

- `datos/razas.json`: frase, ficha, color y nombre de ejemplo de cada raza. `{él|ella}` cambia según sea macho o hembra. `corte` es la parte del dibujo que queda por debajo del cartel.
- `datos/pelajes.json`: otros colores de una raza (labrador negro, rubio…). Usan la frase y la ficha de su raza.
- `datos/sitio.json`: marca, precios (11,95 € y 16,95 € la de «Pon a tu perro»), correo, Instagram, datos legales y colores. `carteles` son las razas a pantalla completa de la portada y `desfile`, las que se turnan al llegar.
- `web/`: la web, lista para publicar. En `web/assets`: `pinta.js` dibuja la taza en todas partes, `taza.js` es la taza 3D (su código está en `taller/src`) y `recorte.js` convierte la foto del cliente en dibujo dentro de su navegador.
- `instagram/`: 57 carruseles y `calendario.md` con los textos.

## Un pedido de «Pon a tu perro»

1. Guarda la foto original que te manden y copia su mensaje en un archivo `mensaje.txt`.
2. `python taller/perro.py foto.jpg mensaje.txt` hace el dibujo y deja todo en `pedidos/<nombre>` (no se sube al repositorio).
3. `npm run imprenta -- pedidos/<nombre>` crea el archivo de imprenta y `muestra.jpg`. Manda la muestra y espera el visto bueno antes de imprimir.

Lo que se ve en la web es una vista previa rápida. El dibujo bueno es el del paso 2, que usa la foto a toda su resolución.

## Comandos

- `npm install && npx playwright install chromium` y `pip install numpy pillow opencv-python-headless onnxruntime` (solo la primera vez; la web no los necesita)
- `npm run build`: rehace las páginas. `npm run tazas`: rehace las fotos. `npm run instagram`: rehace los carruseles. `npm run 3d`: recompila la taza 3D.
- `npm run imprenta -- galgo "Rayo" m`: archivo de imprenta de un pedido del catálogo, 200 × 90 mm a 300 ppp. Sirve también un pelaje: `labrador-negro`.
- Raza o pelaje nuevo: recorte con fondo transparente en `taller/recortes/`, entrada en `datos/dibujos.json`, `razas.json` o `pelajes.json` y `creditos.json`; después `python taller/dibujo.py nombre`, `npm run tazas` y `npm run build`.

## Publicar en Netlify

Sitio nuevo con este repositorio y *Base directory* `sellamapaco`. Al tener dominio, ponlo en `url` de `datos/sitio.json` y ejecuta `npm run build`: hasta entonces la web pide a los buscadores que no la muestren.

## Antes de vender

1. Comprobar el nombre en la OEPM, el dominio y el usuario de Instagram.
2. Completar en `datos/sitio.json` titular, NIF, domicilio, IVA y transportista.
3. Abrir en Flickr las fotos de `datos/creditos.json` y confirmar que siguen con licencia CC BY 2.0. Hay que citar a sus autores (ya salen en la página legal y en los textos de Instagram).
4. Pedir una taza de prueba: las fotos originales tienen unos 1024 px.
