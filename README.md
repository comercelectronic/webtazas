# El Glopet — botiga en línia

Tasses amb paraules catalanes poc habituals. Web estàtica generada a partir de
dades + Netlify Functions per al pagament (Stripe), l'estoc, les valoracions i
la newsletter.

## Com està organitzat

| Carpeta / fitxer | Què hi ha |
| --- | --- |
| `data/catalog.json` | Les tasses: nom, categoria, definicions, imatges i relacionades. |
| `data/site.json` | **Preus** (`unitPriceCents`, `offers`, preu de cada pack, `customPriceCents`), enviament, colors, categories, dades legals i fitxa tècnica. |
| `data/configurator.json` | Configurador «Crea la teva tassa»: estructures, paraules amb definició i dibuixos. |
| `images/tasses/<tassa>/<color>-front\|back.jpg` | Fotos de cada tassa en cada color. `images/tassa-en-blanc/` són les bases del configurador. |
| `assets/drawings.svg` | Dibuixos petits del configurador i del bot. Els grans són a `images/dibuixos/`. |
| `scripts/` | Generador de pàgines (`npm run build`). |
| `assets/` | Estils, JavaScript, icones i tipografies (allotjades al propi web, sense Google Fonts). |
| `netlify/functions/` | Pagament, webhook de Stripe, estoc, valoracions, newsletter i administració. |
| `tests/` | Proves de les funcions (`npm test`). |
| `index.html`, `tasses/`, `newsletter/`, etc. | **Generats.** No els editis a mà: es tornen a crear a cada build. |
| `joc/` | Projecte independent (joc «Agència Digital»). |

El preu que es mostra a la web, el de la cistella i el que es cobra a Stripe
surten del mateix càlcul (`netlify/functions/lib/pricing.js`, a partir de
`data/site.json`). El servidor torna a validar cada línia (color, pack o
tassa personalitzada) abans de cobrar.

**Ofertes:** `offers.items` fixa el preu d'oferta de cada tassa. El preu
habitual ratllat (`offers.showReferencePrice`) només s'ha d'activar quan el
preu habitual s'hagi aplicat almenys els 30 dies anteriors.

**Tasses personalitzades:** el disseny arriba a Stripe dins el nom i la
descripció de la línia i a les metadades `personalitzada_N` de la sessió.

**Test «Quina paraula catalana ets?»** (`/quina-paraula-ets/`): preguntes i
resultats a `data/test.json`. Si canvies les paraules, `npm run test-imatges`
torna a fer les imatges per compartir. Des del resultat es va directament
al formulari de comanda.

**Bot de propostes** (`/la-teva-paraula/#bot`): el client omple el que vol (com és
la persona, la paraula, la frase, les definicions, el dibuix, el color, o res) i el
bot completa la resta, sempre amb dibuix. El que escriu el client no es toca.
- Paraules, trets i sinònims dels dibuixos: `data/proposta.js` (una línia per paraula).
- Motor: `assets/proposta-motor.js`. Treballa al navegador, sense cap cost.
- Estampat: `assets/estampa.js`. Cada comanda i cada proposta porten un enllaç a
  `/impressio/`, on es baixen els dos PNG per imprimir (10 × 9 cm, 711 ppp).
- Dibuixos: `images/dibuixos/`, fets amb `node scripts/estampes/dibuixos.js`.
- Intel·ligència artificial (opcional, apagada): amb `PROPOSTA_IA=1` a les variables de
  Netlify i un desplegament nou, la proposta la fa `netlify/functions/proposta.js` amb
  Netlify AI Gateway. Gasta crèdits del pla (uns 3 cèntims de dòlar per proposta, càlcul
  aproximat). Topall: `PROPOSTA_MAX_DIA` al dia (60 si no es diu res) i 12 per persona.
  `PROPOSTA_MODEL` canvia el model. Si falla o s'arriba al topall, segueix el motor de casa.

**Formulari de comanda** (`/demanar/`, mentre `site.mode` sigui `aparador`):
`scripts/pages-comanda.js` i `assets/demanar.js`. «La vull» hi porta la tassa i
el color, i el configurador hi porta el disseny. Arriba a Netlify Forms com a
formulari `comanda`; si l'enviament falla, la persona ho pot enviar per correu
o per Instagram amb tot el que ja ha escrit.

**Promoció de la portada:** `promos` a `data/site.json`. Canvia sola segons
la data de la visita (Nadal, Reis, Sant Valentí, Sant Jordi…), cada any.

**Tassa en 3D** (portada, «Una paraula, dues definicions» i fitxes):
`assets/tassa.js` i el motor `assets/tassa3d.js`, que surt de
`scripts/3d/tassa.js` amb `npm run 3d`. Fa servir els estampats de
`images/estampes/<tassa>-a.webp` (davant) i `-b.webp` (darrere): transparents,
10 × 9 cm (1400 × 1260 px). Si una tassa no en té, o el navegador no pot amb
el 3D, es veuen les fotos.

**Dibuixos i textos dels estampats:** els de paraules són a `scripts/estampes/`
(`davant.js`, `darrere.js`, `textos.js`) i el text surt de `data/catalog.json`.
`node scripts/estampes/render.js` els torna a fer; amb `IMPREMTA=<carpeta>` surten
al doble de mida per imprimir. Les frases fetes són il·lustracions a part.

**Fotos de les tasses:** es fan amb Blender, amb llum i ceràmica d'estudi.
`scripts/3d/estudi.py` fotografia la tassa en blanc en cada color (només cal
fer-ho una vegada) i `scripts/3d/fotos.py` hi posa cada estampat. Els detalls
són a la capçalera de cada fitxer.

**Guies i llistes de paraules** (`/idees-de-regal/`): `scripts/articles.js` i
`scripts/articles-nous.js`. **«Què vol dir…?»** a cada fitxa:
`data/paraules.json` (exemple, sinònims i equivalent en castellà).

**Calendari d'Instagram** (`para-muse/`): 12 setmanes de publicacions de les
dues botigues, una carpeta per dia amb imatges, text i text alternatiu.
Comença pel seu `LEEME.md`. Els textos són a `data/calendari.js` i, els de
Se llama Paco, a `sellamapaco/datos/calendario.js`. Per refer-lo:

```bash
RETALL=1 python scripts/3d/fotos.py <estudi> para-muse/.tasses  # tasses sense fons
node scripts/calendari.js && node scripts/calendari-reels.js
(cd sellamapaco && node taller/calendario.js && node taller/calendario-reels.js)
PYTHON=ruta/python node scripts/reels-nous.js                    # reels divulgatius (cal numpy i scipy)
node scripts/para-muse.js                                       # textos, taula i calendari visual
```

La cua automàtica (`data/instagram.json`) és una altra cosa i està en pausa:
no facis servir les dues alhora.

**Targeta de regal per imprimir:** `/targeta-de-regal/`.

### Reels divulgatius, jocs i guies de llengua

- `data/reels.js`: els 36 reels de dimarts, dijous i dissabte (guió, text i fonts). El
  moviment és a `scripts/reels/motor.js` i el so, sintetitzat, a `scripts/reels/so.py`.
- `data/frase-del-dia.json`: les frases del joc `/frase-del-dia/` (frase, emojis, significat
  i, si en té, la tassa). Si n'hi afegeixes, executa `EMOJI=…/assets node scripts/jugar-imatges.js`.
- `data/parlars.json`: preguntes i resultats de `/d-on-es-el-teu-catala/`.
- `scripts/articles-llengua.js`: les guies amb vídeo. `node scripts/videos-web.js` en fa la
  versió lleugera a `videos/`.

## Ordres

```bash
npm install
npm run build   # genera les pàgines i avisa de les dades pendents
npm test        # proves de pagament, estoc, valoracions i newsletter
```

Netlify executa `npm run build` a cada desplegament.

## Configuració a Netlify

Variables d'entorn (Site settings → Environment variables):

| Variable | Per a què |
| --- | --- |
| `STRIPE_SECRET_KEY` | Pagaments. Comença per `sk_test_` (proves) o `sk_live_` (real). |
| `STRIPE_WEBHOOK_SECRET` | Webhook de Stripe (`whsec_...`). Endpoint: `/.netlify/functions/stripe-webhook`, esdeveniments `checkout.session.completed` i `checkout.session.async_payment_succeeded`. |
| `ADMIN_PASSWORD` | Contrasenya de `/admin/` (valoracions, newsletter i estoc). |
| `RESEND_API_KEY` | Enviament de correus de la newsletter ([resend.com](https://resend.com)). |
| `NEWSLETTER_FROM` | Remitent verificat a Resend, p. ex. `El Glopet <hola@elglopet.com>`. |
| `SITE_URL` | Adreça pública: `https://elglopet.com` (per als enllaços dels correus). |
| `HASH_SALT` | Text aleatori llarg per xifrar els identificadors anti-abús. |
| `IG_ACCESS_TOKEN` | Token d'Instagram (API amb inici de sessió d'Instagram) per publicar sol les publicacions aprovades de `data/instagram.json`. Es renova sol. Opcional: `IG_USER_ID`. |

Altres passos:
- **Formularis (comanda, contacte i proposta):** activa *Forms → Form detection* a Netlify i torna a desplegar; sense això no arriba res. Els missatges hi apareixen. Perquè arribin al correu: *Project configuration → Notifications → Emails and webhooks → Form submission notifications → Add notification → Email notification*, adreça `elglopet@gmail.com` i «Any form». Si aquesta adreça no és d'un membre de l'equip de Netlify, primer hi arriba un correu per confirmar-la: fins que no es confirma, no hi arriben avisos.
- **Resend:** cal verificar el domini del remitent (registres DNS) abans d'enviar.
- **Stripe:** activa els rebuts per correu als clients (Settings → Customer emails) si vols que en rebin.
- **Netlify Blobs** (estoc, valoracions, newsletter) no necessita configuració.

## Administració (`/admin/`)

- **Valoracions:** cap es publica sense aprovació. Les sospitoses arriben marcades.
- **Newsletter:** llistat amb data i origen del consentiment, exportació CSV, esborrat i enviament de correus (amb prova prèvia). Cada correu inclou la baixa amb un clic.
- **Estoc i vendes:** buit = sense límit; amb un número, la tassa deixa de vendre's a 0. Les vendes compten només pagaments confirmats.

## Abans de publicar

`npm run build` llista les dades que falten a `data/site.json` (titular, NIF,
domicili, IVA, transportista i fitxa tècnica de les tasses). En mode aparador, el
nom, el NIF i el domicili no surten a la web si no són a `data/site.json`: hi
consta «El Glopet» i el correu de la botiga. No els hi posis sense permís del
titular. Amb la botiga oberta es veuen marcades com a `[Pendent: ...]`.

Els textos legals són una base de treball: cal que els revisi un professional
(els comentaris `REVISIÓ JURÍDICA` dins de `scripts/legal.js` indiquen on).
