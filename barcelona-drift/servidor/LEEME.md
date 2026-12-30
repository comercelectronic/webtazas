# Servidor de la ciudad pública

Reparte posiciones, gestos y rankings entre los jugadores. Es un solo archivo, gasta muy poco y no guarda datos personales. **El juego funciona sin él**: entonces los demás patinetes son repartidores del juego, sin nombre, y las salas de amigos van directas entre navegadores.

## Probarlo en tu ordenador

```
cd servidor
npm install
node servidor.mjs
```

Abre el juego con `?srv=ws://localhost:8787` en dos pestañas y te verás en las dos.

## Alojarlo

Sirve cualquier sitio que acepte un `Dockerfile` y WebSocket (Fly.io, Railway, Render o un VPS). Netlify y GitHub Pages no sirven, porque no mantienen conexiones abiertas.

| Variable | Para qué |
|---|---|
| `PORT` | Puerto. Por defecto, 8787 |
| `ORIGENS` | Dominios que pueden conectarse, separados por comas. Ponla siempre en público |
| `JOC_ID` | Identificador del juego en CrazyGames. Sin él, los nombres los pone el juego |
| `DADES` | Archivo donde se guarda el ranking de la semana. Tiene que estar en un disco que no se borre al reiniciar |
| `PER_IP` | Conexiones máximas por dirección. Por defecto, 24 |

Después, escribe la dirección (`wss://…`) en `SERVIDOR`, al principio de `js/xarxa.js`, y vuelve a publicar el juego.

## Límites

- 32 jugadores por sala pública y 16 por sala de amigos. Al llenarse una, abre otra.
- Cada jugador solo recibe a quien tiene a menos de 700 m.
- El ranking no acepta más de 120 € por segundo, para frenar trampas.
- Funciona en una sola máquina. Para miles de jugadores a la vez habría que repartir las salas entre varias.
