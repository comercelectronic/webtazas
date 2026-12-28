# Tots a bord!

Trencaclosques 3D en català. Projecte independent: no té cap relació amb la botiga d'aquest
repositori ni hi ha cap pàgina que l'enllaci.

Toca un bitxo despert. Si és del color de la barca, hi puja; si no, espera al moll (5 llocs).
Amb tres bitxos la barca salpa. Si el moll és ple i ningú pot embarcar, s'ha acabat.

| Fitxer | Què hi ha |
| --- | --- |
| `logica.js` | Regles i generador de nivells, sense DOM. Cada nivell es construeix a partir d'una solució. |
| `escena.js` | Bitxos, barques, illa i càmera (three.js). Tot és geometria feta amb codi. |
| `joc.js` | Partida, animacions, ajudes, pantalles i desat (localStorage). |
| `so.js` | Sons amb Web Audio. |
| `sw.js`, `manifest.webmanifest` | Instal·lació al mòbil i joc sense connexió. |
| `vendor/` | three.js 0.170 (MIT) i la lletra Grandstander (OFL). |

La corba de dificultat és a `recepta(n)`: mida, colors, ous (nivell 9), caus (14) i l'objectiu de
victòries d'un jugador simulat. Canviar-la canvia tots els nivells.

```bash
python3 -m http.server            # i obre http://localhost:8000
node --test proves/*.test.mjs     # 300 nivells i un any de reptes amb solució comprovada
```
