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
| `images/tasses/<tassa>/<color>-front\|back.jpg` | Fotos de cada tassa en els 6 colors. `images/tassa-en-blanc/` són les bases del configurador. |
| `assets/drawings.svg` | Dibuixos del configurador. |
| `images/estampes/`, `images/ninots/`, `images/tasses3d/` | Peces de la tassa viva: estampat transparent (davant i darrere), dibuix retallat com un adhesiu i tassa ja fotografiada en 3D. |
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
torna a fer les imatges per compartir. Qui demana una tassa des del test
escriu «He fet el test…» al missatge d'Instagram.

**Promoció de la portada:** `promos` a `data/site.json`. Canvia sola segons
la data de la visita (Nadal, Reis, Sant Valentí, Sant Jordi…), cada any.

**Portada:** la paraula gegant, la tassa 3D i «Escriu la teva paraula»
(`portada()` a `scripts/pages-shop.js` i `assets/portada.js`). Les paraules
que hi surten són a `heroWords`, i els colors de fons (`fons`, `text`,
`accent`), a `colors`, tot a `data/site.json`. Els quatre cartells de sota
són a `CARTELLS`. Si el navegador no té WebGL, tot funciona amb imatges.

**Tassa 3D** (`assets/tassa3d.js`): surt de `scripts/3d/tassa.js` amb
`npm run 3d`. La fan servir la portada, les fitxes i el configurador
(`assets/estampa.js` hi pinta els textos que escriu qui visita la web).
Per posar-hi una tassa nova, amb les fotos ja a `images/tasses/<tassa>/`:

```bash
python3 scripts/3d/estampes.py <tassa>   # treu l'estampat i retalla el dibuix
npm run fotos -- <tassa>                 # fotografia la tassa en 3D (cal Playwright)
npm run build
```

Mentre no tingui aquestes peces, la tassa es veu amb les fotos de sempre.

**Guies i llistes de paraules** (`/idees-de-regal/`): `scripts/articles.js`.
**Targeta de regal per imprimir:** `/targeta-de-regal/`.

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
- **Formulari de contacte:** activa *Forms → Form detection* a Netlify. Els missatges hi apareixen i pots activar-ne l'avís per correu.
- **Resend:** cal verificar el domini del remitent (registres DNS) abans d'enviar.
- **Stripe:** activa els rebuts per correu als clients (Settings → Customer emails) si vols que en rebin.
- **Netlify Blobs** (estoc, valoracions, newsletter) no necessita configuració.

## Administració (`/admin/`)

- **Valoracions:** cap es publica sense aprovació. Les sospitoses arriben marcades.
- **Newsletter:** llistat amb data i origen del consentiment, exportació CSV, esborrat i enviament de correus (amb prova prèvia). Cada correu inclou la baixa amb un clic.
- **Estoc i vendes:** buit = sense límit; amb un número, la tassa deixa de vendre's a 0. Les vendes compten només pagaments confirmats.

## Abans de publicar

`npm run build` llista les dades que falten a `data/site.json` (titular, NIF,
domicili, IVA, transportista i fitxa tècnica de les tasses). Mentre falten, es
veuen marcades com a `[Pendent: ...]` a les pàgines legals.

Els textos legals són una base de treball: cal que els revisi un professional
(els comentaris `REVISIÓ JURÍDICA` dins de `scripts/legal.js` indiquen on).
