# Instagram de El Glopet y Se llama Paco

Este paquete tiene todo lo que hay que publicar del **28 de diciembre de 2026 al 21 de marzo de 2027**: 96 publicaciones, 4 por semana en cada cuenta. Las imágenes, los vídeos y los textos están terminados. Solo hay que publicarlos el día y a la hora que tocan.

## Qué hay aquí

| Archivo | Para qué sirve |
| --- | --- |
| `calendario.html` | El calendario con imágenes. Ábrelo en el navegador: tiene botones para copiar cada texto y mandar o descargar las imágenes, y una casilla para marcar lo publicado |
| `calendario.csv` | Lo mismo en tabla, para Excel, Google Sheets o Meta Business Suite |
| `calendario.json` | Lo mismo para un programa o un asistente |
| `elglopet/` y `sellamapaco/` | Una carpeta por publicación |

Cada carpeta se llama `fecha_hora_tema`, por ejemplo `2026-12-28_1900_paraula-garrepa`. Dentro hay:

- `1.jpg`, `2.jpg`, `3.jpg`…: el carrusel, en ese orden. En los reels, `reel.mp4` y `portada.jpg`.
- `texto.txt`: el texto que acompaña la publicación, con sus etiquetas.
- `alt.txt`: el texto alternativo de cada imagen, para quien no la puede ver.

## Las dos cuentas

| | El Glopet | Se llama Paco |
| --- | --- | --- |
| Cuenta | @elglopet | **Pendiente de crear.** No publiques nada de `sellamapaco/` en @elglopet |
| Idioma | Catalán | Castellano |
| Días | Lunes, miércoles, viernes y domingo | Lunes, miércoles, viernes y domingo |
| Tono | Sobrio, con gracia. Una palabra, dos definiciones | De andar por casa. Frases cortas que se reenvían |

## Cómo publicar

**Desde el móvil, lo más rápido:** abre `https://elglopet.com/para-muse/calendario.html` (funciona cuando la web nueva esté publicada; no sale en Google) y toca «Enviar a Instagram» en la publicación de hoy. Se abre el menú de compartir con las imágenes en orden y el texto queda copiado: solo hay que elegir Instagram y pegarlo. Si ese botón no aparece o no funciona en tu móvil, sigue los pasos de abajo.

Paso a paso:

1. Mira en `calendario.csv` qué toca hoy en cada cuenta. Las horas son de Madrid.
2. Crea la publicación con las imágenes de la carpeta, **en orden**. No las recortes: ya miden 1080 × 1350 (reels, 1080 × 1920).
3. Copia `texto.txt` tal cual. No cambies precios, plazos ni definiciones.
4. Pega el texto alternativo: *Configuración avanzada → Texto alternativo*.
5. En los reels, elige `portada.jpg` como portada y añade música de la biblioteca de Instagram a volumen bajo. Los vídeos no llevan sonido. Si la cuenta es de empresa, usa solo la música que Instagram ofrece para empresas.
6. Haz lo que dice la columna «historia».
7. Marca la publicación como hecha.

Si un día no se puede publicar, sáltate esa publicación si era de una fecha señalada (Reyes, San Valentín…). Si no, publícala al día siguiente. No publiques dos seguidas en la misma cuenta.

## Durante la primera hora

Es cuando más se nota responder.

- Contesta a todos los comentarios con una frase, no con un emoji.
- Si alguien pregunta el precio, el de Paco es siempre el mismo: «11,95 €, con el envío a España incluido. El enlace está en la bio». En El Glopet algunas tazas están de oferta: mira antes el precio de esa taza en la web («11,95 €, amb l'enviament gratuït. L'enllaç és a la bio»).
- Si alguien escribe desde fuera de España por una taza de Paco: «De momento solo enviamos a España. ¡Gracias por preguntar!».
- Si alguien pide una taza por mensaje, pásaselo a la tienda. No confirmes plazos, colores ni encargos por tu cuenta.
- Si alguien se queja o tiene un problema con un pedido, no lo resuelvas en público: «Escríbenos por mensaje y lo miramos», y avisa a la tienda.

## Lo que no hay que hacer

- Inventar opiniones, clientes, ventas o plazos.
- Publicar fotos de perros o de clientes sin su permiso por escrito.
- Quitar el crédito de la foto en los textos de Se llama Paco. La licencia obliga a citar al autor.
- Comprar seguidores ni comentar en serie en otras cuentas.
- Activar a la vez la publicación automática de la web (`data/instagram.json`). Está en pausa y tiene publicaciones distintas de estas.

## Perfil de El Glopet

- **Nombre** (sale en las búsquedas): `El Glopet · Tasses en català`
- **Biografía:**
  > Una paraula, dues definicions ☕
  > Tasses amb paraules i frases catalanes
  > 11,95 € · enviament gratuït
  > 👇 Tria la teva o demana'n una
- **Enlace:** `https://elglopet.com`
- **Fijadas arriba:** `2026-12-28 garrepa`, `2027-01-03 una per a cada amic` y `2027-01-13 castellanismes`. Son las que mejor explican de qué va la cuenta.
- **Foto de perfil:** la que ya tenéis.
- **Historias destacadas** (portadas en `elglopet/perfil/`): *Tasses*, *Paraules*, *A mida*, *Enviaments* y *Quina ets?* (el test de la web).

## Perfil de Se llama Paco

- **Nombre:** `Se llama Paco · Tazas con tu perro`
- **Biografía:**
  > Tu perro, su nombre y toda la verdad 🐶
  > Tazas hechas con su foto y su frase
  > 11,95 € · envío a España incluido
  > 👇 Sube su foto y mira cómo queda
- **Enlace:** la web, cuando tenga dominio.
- **Foto de perfil:** `sellamapaco/perfil/perfil.jpg`
- **Historias destacadas** (portadas en `sellamapaco/perfil/`): *Cómo va*, *Perros*, *Frases*, *Nombres* y *Envíos*.
- **Fijadas arriba:** `2026-12-28 frances`, `2027-01-13 «He dicho paseo»` y `2027-01-10 chihuahua`.

## Qué mirar cada domingo

Diez minutos, en *Panel para profesionales*. Lo importante, por este orden:

1. **Compartidos.** Es lo que hace crecer la cuenta. Apunta las tres publicaciones más compartidas.
2. **Guardados.** Dicen qué listas y palabras interesan.
3. **Visitas al perfil y toques en el enlace.** Dicen qué vende.

Los «me gusta» cuentan poco. Cada cuatro semanas, repite el formato que más se comparte y quita el que menos. Las horas (19:00 y 20:30 entre semana, 11:00 los domingos) son un punto de partida: cámbialas cuando Instagram diga a qué hora se conecta vuestra gente.

## Cuando se acabe

El calendario llega hasta el 21 de marzo. Para seguir, en `sellamapaco/instagram/` hay 45 carruseles más de Se llama Paco, uno por raza, con sus textos en `calendario.md`. Para El Glopet, lo mejor es repetir los formatos que más se hayan compartido con palabras nuevas. La fecha fuerte es Sant Jordi, el 23 de abril: conviene empezar a prepararla la última semana de marzo.

## Si Muse es un asistente de inteligencia artificial

Dale esta carpeta y pégale esto:

```text
Eres quien publica en Instagram para El Glopet (catalán) y Se llama Paco (castellano). Lee LEEME.md y calendario.json.
Cada día, mira qué publicaciones tienen la fecha de hoy (zona Europe/Madrid). Para cada una, prepara el carrusel o el reel con los archivos de su carpeta, en orden, y usa el campo «texto» sin cambiar nada. Añade el texto alternativo y prográmala a su hora en la cuenta que indica «cuenta».
No publiques nada de Se llama Paco hasta que te diga cuál es su cuenta. No inventes textos, precios ni opiniones. Si falta un archivo o algo no cuadra, no publiques y avísame.
Los domingos, dime qué tres publicaciones se han compartido más.
```
