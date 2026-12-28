# ¡Todos a bordo!

Joc de paraules 3D en castellà. Projecte independent: no té cap relació amb la botiga d'aquest
repositori ni hi ha cap pàgina que l'enllaci.

Cada bitxo porta una lletra amb un valor. Els desperts (amb camí lliure fins al moll) pugen a la barca
i, si la paraula existeix, la barca salpa i puntua. Cal arribar a l'objectiu abans de quedar-se sense
barques. Les lletres del color de la barca valen el doble; les paraules de 5, 6 i 7 lletres sumen
5, 12 i 25 punts. Al moll s'hi poden guardar quatre lletres.

A mesura que s'avança surten seients amb premi (×2 i ×3 per a la lletra, ×2 per a la paraula) i comodins.
Cada nivell dona d'una a tres estrelles segons les barques que sobren, i cada deu nivells canvia el món
(`MONS`, a `escena.js`).

| Fitxer | Què hi ha |
| --- | --- |
| `logica.js` | Regles, cercador de paraules i generador de nivells, sense DOM. |
| `diccionari.js` | 88.783 paraules de 3 a 7 lletres, sense titlles. Es refà amb `eines/diccionari.cjs`. |
| `escena.js` | Bitxos, barques, illa i càmera (three.js). Tot és geometria feta amb codi. |
| `joc.js` | Partida, animacions, ajudes, pantalles i desat (localStorage). |
| `so.js` | Sons amb Web Audio. |
| `sw.js`, `manifest.webmanifest` | Instal·lació al mòbil i joc sense connexió. |

La dificultat és a `recepta(n)`. L'objectiu de cada nivell és una part (`exigencia`) dels punts que treu
l'ordinador jugant amb paraules corrents: per això sempre s'hi pot arribar.

```bash
python3 -m http.server            # i obre http://localhost:8000
node --test proves/*.test.mjs
```

## Llicències de tercers

- three.js 0.170 (MIT) i Grandstander (OFL), a `vendor/`.
- Diccionari: [an-array-of-spanish-words](https://github.com/words/an-array-of-spanish-words) (MIT).
- Paraules corrents (`COMUNES`): derivades de [FrequencyWords](https://github.com/hermitdave/FrequencyWords)
  d'Hermit Dave, **CC BY-SA 4.0**. Es citen a «Cómo se juega».
