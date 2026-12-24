// Articles de la secció «Idees de regal» (/idees-de-regal/).
// Cada secció pot portar text (HTML), una llista de paraules amb significat
// (words: [paraula, significat, slug de la tassa si en té]) i una llista de tasses (slugs del catàleg),
// que es mostren amb la targeta de producte de la botiga.
// Els preus i els terminis surten de data/site.json: no s'escriuen a mà.
const { PRICE, DELIVERY } = require('./lib');

module.exports = [
  {
    slug: 'amic-invisible-en-catala',
    title: 'Idees per a l\'amic invisible en català (per menys de 12 €)',
    metaTitle: 'Amic invisible: idees de regal en català per menys de 12 €',
    description: 'Regals per a l\'amic invisible de la feina, dels amics o de la família: tasses amb paraules catalanes per a cada manera de ser, per menys de 12 €.',
    published: '2026-11-22',
    image: '/images/tasses/cagadubtes/verd-front.jpg',
    lead: `L'amic invisible té una regla d'or: un pressupost petit i un regal que faci somriure. Si a més és en català i diu alguna cosa de la persona que el rep, millor. Aquí tens idees per a cada mena de company, totes a ${PRICE} amb l'enviament gratuït.`,
    sections: [
      {
        h2: 'Per a qui no és persona fins al primer cafè',
        html: '<p>A tota feina hi ha algú a qui és millor no dir-li res abans de les nou. Un regal per a la tassa de cada matí no falla mai, i amb una frase en català encara fa més gràcia a la sala del cafè.</p>',
        products: ['sense-cafe-no-soc-persona', 'cafe-sol', 'tallat'],
      },
      {
        h2: 'Per a qui sempre arriba tard o no es decideix mai',
        html: '<p>El <em>baliga-balaga</em> diu «arribo en cinc minuts» i arriba en mitja hora. El <em>cagadubtes</em> tarda vint minuts a triar l\'entrepà i al final demana el de sempre. Tots en tenim un al grup, i segur que s\'hi reconeixerà.</p>',
        products: ['baliga-balaga', 'cagadubtes'],
      },
      {
        h2: 'Per al company que se les sap totes',
        html: '<p>El <em>bocamoll</em>, que explica la sorpresa abans d\'hora; la <em>manefla</em>, que s\'assabenta de tots els xafardeigs de l\'oficina; o l\'<em>escalfacadires</em>, amb un talent especial per semblar molt ocupat. Paraules catalanes de tota la vida que, a la feina, encaixen massa bé.</p>',
        products: ['bocamoll', 'manefla', 'escalfacadires'],
      },
      {
        h2: 'Per al de la colla que mai no paga',
        html: '<p>Si el teu amic invisible sempre es deixa la cartera a casa quan toca pagar els cafès, ja saps què li has de regalar.</p>',
        products: ['garrepa', 'llepafils'],
      },
      {
        h2: 'Si no el coneixes gaire: un insult d\'autor (amb afecte)',
        html: '<p>Quan et toca algú que coneixes poc, l\'humor és el camí més segur. Les comparacions catalanes clàssiques fan riure tothom i no ofenen ningú. I si no saps quina triar, l\'<em>Arsenal d\'insults</em> en porta setze en una sola tassa.</p>',
        products: ['mes-pesat-que-una-vaca-en-bracos', 'mes-cara-que-esquena', 'arsenal-insults'],
      },
      {
        h2: 'Si et toca algú que estimes',
        html: '<p>L\'amic invisible de la família o de la colla de sempre és l\'excusa perfecta per dir allò que no dius gaire. <em>Tros de pa</em>, per a la persona més bona que coneixes; <em>aixopluc</em>, per a qui sempre hi és quan plou.</p>',
        products: ['tros-de-pa', 'aixopluc'],
      },
      {
        h2: 'Si vols encertar segur: crea-la tu',
        html: '<p>Si coneixes la paraula que el defineix (o el renom que li diu tothom), la pots posar en una tassa: tries la frase, el dibuix, les emoticones i el color de l\'interior. <a href="/crea-la-teva-tassa/">Crea la teva tassa</a> i veuràs com queda abans de demanar-la.</p>',
      },
      {
        h2: 'Com demanar-la a temps',
        html: `<p>Totes les tasses costen ${PRICE} amb l'enviament inclòs, i triguen ${DELIVERY} a arribar. Si la vols per a un amic invisible amb data, demana-la amb temps i digues-nos quan la necessites: et confirmarem si hi arriba.</p>`,
      },
    ],
  },
  {
    slug: 'regals-de-nadal-en-catala',
    title: 'Regals de Nadal en català: idees per a tothom',
    metaTitle: 'Regals de Nadal en català: idees originals per a tothom',
    description: 'Idees de regal de Nadal en català per a la parella, la família, els amics i la feina: tasses amb paraules catalanes per al tió, el dia de Nadal o Reis.',
    published: '2026-11-22',
    image: '/images/tasses/caliu/taronja-front.jpg',
    lead: `Per al tió, per al dia de Nadal o per Reis: un regal en català té una cosa especial, perquè diu les coses amb les nostres paraules. Hem ordenat les tasses per a qui les vols regalar. Totes costen ${PRICE} amb l'enviament gratuït.`,
    sections: [
      {
        h2: 'Per a la parella',
        html: '<p>Hi ha paraules que diuen <em>t\'estimo</em> sense dir-ho. <em>Caliu</em> és l\'escalfor que no s\'apaga; <em>deler</em>, les ganes de tornar-te a veure encara que fa una estona que us heu dit adeu; <em>encís</em>, la persona que fa màgia de les coses petites. Al darrere de cada tassa hi ha la definició de diccionari i la nostra.</p>',
        products: ['caliu', 'deler', 'encis', 'aixopluc'],
      },
      {
        h2: 'Per a la mare, el pare o els avis',
        html: '<p>Per a qui ha fet de casa un lloc on tothom torna: <em>niu</em>, la casa on sempre hi ha lloc per a tu; <em>arrel</em>, d\'on véns i el que et sosté; <em>tros de pa</em>, per a la persona més bona que coneixes.</p>',
        products: ['niu', 'arrel', 'tros-de-pa'],
      },
      {
        h2: 'Per als amics',
        html: '<p>Els amics de veritat es poden riure de les manies dels altres. Una tassa per al <em>bocamoll</em> del grup, per al <em>cap de trons</em> que té les millors idees a les tres de la matinada o per al <em>corcó</em> que insisteix fins que se surt amb la seva.</p>',
        products: ['bocamoll', 'cap-de-trons', 'corco'],
      },
      {
        h2: 'Per a la feina',
        html: '<p>Per a l\'amic invisible de l\'oficina o per als companys de taula: humor en català per a la tassa de cada dia. També tens el <a href="/#packs">Pack Feina</a>, amb tres paraules de feina a millor preu.</p>',
        products: ['escalfacadires', 'pixatinters', 'pocatraca'],
      },
      {
        h2: 'Per a qui li agrada riure',
        html: '<p>Les nostres «Coses que…» són llistes enginyoses amb un final inesperat. I per als matins de mala lluna, un avís previ: <em>Compte, que avui tinc mala llet</em>.</p>',
        products: ['coses-que-es-veuen-millor-de-lluny', 'coses-que-s-escalfen-de-seguida', 'mala-llet'],
      },
      {
        h2: 'Per a qui ho té tot',
        html: '<p>Si la persona a qui vols regalar ja té de tot, fes-li una tassa única: amb el seu renom, una paraula que només entengueu vosaltres o una frase que digui sovint. <a href="/crea-la-teva-tassa/">Crea la teva tassa</a> amb la paraula, el dibuix i el color que vulguis.</p>',
      },
      {
        h2: 'Packs per regalar a més d\'una persona',
        html: '<p>Si en regales unes quantes, els packs surten a millor preu: el Pack Família, el Pack Parella, el Pack Feina i el Pack Cafè. Els trobaràs a la <a href="/#packs">pàgina d\'inici</a>.</p>',
      },
      {
        h2: 'Quan l\'he de demanar perquè arribi per Nadal?',
        html: `<p>L'enviament és gratuït i triga ${DELIVERY}. Com que les setmanes abans de Nadal van carregades, et recomanem demanar-la amb una mica de marge i dir-nos per a quin dia la vols. Si és personalitzada, compta un parell de dies més per preparar el disseny.</p>`,
      },
    ],
  },
  {
    slug: 'insults-en-catala',
    title: 'Insults en català: 30 paraules amb molta gràcia i què volen dir',
    metaTitle: 'Insults en català: llista de 30 amb el significat',
    description: 'Llista d\'insults en català amb el significat: capsigrany, gamarús, tabalot, somiatruites, sapastre… Paraules de tota la vida per renyar algú amb gràcia.',
    published: '2026-12-23',
    image: '/images/tasses/gamarus/verd-front.jpg',
    lead: 'El català insulta amb animals, verdures i trastos de casa. El resultat sona més a renyina d\'àvia que a ofensa. Aquí en tens trenta, amb el que volen dir.',
    sections: [
      {
        h2: 'Per a qui no hi toca gaire',
        words: [
          ['capsigrany', 'Persona de poc seny. També és el nom d\'un ocell de cap gros.'],
          ['gamarús', 'Persona curta d\'enteniment. És, a més, un ocell nocturn parent de l\'òliba.', 'gamarus'],
          ['talòs', 'Persona a qui li costa entendre les coses.'],
          ['babau', 'Persona massa innocent, fàcil d\'enganyar.'],
          ['tanoca', 'Persona beneitona, sense malícia.'],
          ['cap de fava', 'Persona de poc enteniment.'],
          ['poca-solta', 'Qui diu o fa coses sense cap ni peus.'],
          ['cap de suro', 'Persona de poc cervell o que té el cap en una altra banda.', 'cap-de-suro'],
        ],
      },
      {
        h2: 'Per a qui no fa gaire feina',
        words: [
          ['dropo', 'Gandul, que defuig la feina.'],
          ['estaquirot', 'Qui es queda dret, palplantat, sense fer res.'],
          ['ganàpia', 'Persona gran que encara fa criaturades.'],
          ['escalfacadires', 'Qui passa hores assegut i produeix més aviat poc.', 'escalfacadires'],
          ['sapastre', 'Qui fa les coses malament i sense polidesa.'],
          ['matusser', 'Qui treballa de qualsevol manera, sense cura.'],
        ],
      },
      {
        h2: 'Per a qui parla massa o es creu massa',
        words: [
          ['bocamoll', 'Qui no sap guardar un secret.', 'bocamoll'],
          ['manefla', 'Qui fica el nas en els afers dels altres.', 'manefla'],
          ['bufanúvols', 'Persona presumida, que es creu més del que és.', 'bufanuvols'],
          ['milhomes', 'Qui presumeix de valent i de capaç de tot.'],
          ['setciències', 'Qui es pensa que ho sap tot.', 'setciencies'],
          ['llepaculs', 'Qui adula els altres per treure\'n profit.'],
        ],
      },
      {
        h2: 'Per a qui no es pot prendre seriosament',
        words: [
          ['baliga-balaga', 'Persona sense formalitat, amb qui no es pot comptar.', 'baliga-balaga'],
          ['tabalot', 'Persona esbojarrada, de poc judici.'],
          ['tocacampanes', 'Persona de poc seny, que va d\'una cosa a l\'altra.'],
          ['somiatruites', 'Qui viu d\'il·lusions que no s\'acompliran.'],
          ['cap de trons', 'Qui fa les coses sense pensar-hi.', 'cap-de-trons'],
          ['cagadubtes', 'Qui no es decideix mai.', 'cagadubtes'],
        ],
      },
      {
        h2: 'I quatre més per tenir a mà',
        words: [
          ['garrepa', 'Qui no vol gastar ni un cèntim.', 'garrepa'],
          ['llepafils', 'Persona molt primmirada, sobretot amb el menjar.', 'llepafils'],
          ['ploramiques', 'Qui plora o es queixa per no res.'],
          ['pixapins', 'Com en diuen, a pagès i a muntanya, de la gent de ciutat que hi va de visita.'],
        ],
      },
      {
        h2: 'Es pot regalar, un insult?',
        html: '<p>Sí, si hi ha confiança. L\'<em>Arsenal d\'insults</em> en porta setze en una sola tassa, i les comparacions de tota la vida («més pesat que una vaca en braços») fan riure fins i tot qui les rep. I si no saps quina paraula li escau, <a href="/quina-paraula-ets/">fes-li fer el test</a>.</p>',
        products: ['arsenal-insults', 'mes-pesat-que-una-vaca-en-bracos', 'mes-cara-que-esquena', 'mes-inutil-que-un-cendrer-de-moto'],
      },
    ],
  },
  {
    slug: 'paraules-boniques-en-catala',
    title: 'Paraules boniques en català i el que volen dir',
    metaTitle: 'Paraules boniques en català: 21 amb el significat',
    description: 'Paraules boniques en català amb el significat: caliu, aixopluc, moixaina, llostre, xiuxiueig, enyorança… Per escriure en una targeta o dir-les a algú.',
    published: '2026-12-23',
    image: '/images/tasses/moixaina/taronja-front.jpg',
    lead: 'N\'hi ha que són boniques pel so i n\'hi ha que ho són pel que diuen. Aquestes vint-i-una ho són per totes dues coses. Serveixen per a una targeta, un missatge o, simplement, per tornar-les a fer servir.',
    sections: [
      {
        h2: 'Per dir a algú que l\'estimes',
        words: [
          ['caliu', 'Brasa colgada sota la cendra que conserva l\'escalfor. També, afecte.', 'caliu'],
          ['aixopluc', 'Lloc on t\'arreceres de la pluja.', 'aixopluc'],
          ['moixaina', 'Carícia tendra.', 'moixaina'],
          ['deler', 'Desig ardent d\'alguna cosa.', 'deler'],
          ['encís', 'Atractiu que captiva, com un encanteri.', 'encis'],
          ['redós', 'Lloc arrecerat del vent i del fred.', 'redos'],
          ['niu', 'On fan casa els ocells. I, per extensió, casa.', 'niu'],
        ],
      },
      {
        h2: 'De la llum i del temps',
        words: [
          ['llostre', 'Claror tènue de l\'alba o del capvespre.', 'llostre'],
          ['solell', 'Lloc on toca molt el sol.', 'solell'],
          ['rosada', 'Gotes que es formen sobre l\'herba a la matinada.', 'rosada'],
          ['ventijol', 'Vent suau i agradable.', 'ventijol'],
          ['bonança', 'Calma del mar i del temps.', 'bonanca'],
          ['cuca de llum', 'Insecte que fa llum les nits d\'estiu.', 'cuca-de-llum'],
          ['capvespre', 'El moment en què es fa fosc.'],
        ],
      },
      {
        h2: 'Per tornar-les a dir més sovint',
        words: [
          ['enyorança', 'Tristesa per l\'absència d\'algú o d\'un lloc.'],
          ['xiuxiueig', 'Parla molt baixa, gairebé a cau d\'orella.'],
          ['pessigolles', 'El que fa riure sense voler quan et toquen els peus.'],
          ['tendresa', 'Afecte dolç i delicat.'],
          ['esma', 'Instint que et guia sense pensar-hi.', 'esma'],
          ['arrel', 'La part que subjecta la planta i la nodreix.', 'arrel'],
          ['lletraferit', 'Que estima amb passió les lletres i els llibres.', 'lletraferit'],
        ],
      },
      {
        h2: 'Quatre paraules per regalar',
        html: '<p>A les nostres tasses, la paraula és al davant («Tu ets el meu caliu») i al darrere hi ha dues definicions: la de diccionari i la nostra. Si la que busques no hi és, <a href="/la-teva-paraula/">te\'n fem una proposta</a>, gratuïta i sense compromís.</p>',
        products: ['caliu', 'aixopluc', 'moixaina', 'llostre'],
      },
    ],
  },
  {
    slug: 'frases-fetes-en-catala',
    title: 'Frases fetes en català: 24 expressions i què volen dir',
    metaTitle: 'Frases fetes en català: 24 expressions i el significat',
    description: 'Frases fetes en català amb el significat: s\'ha acabat el bròquil, bufar i fer ampolles, pensar en les musaranyes, tocar el dos… Explicades amb poques paraules.',
    published: '2026-12-23',
    image: '/images/tasses/sha-acabat-el-broquil/verd-front.jpg',
    lead: 'Hi ha frases que un diccionari no explica paraula per paraula: ningú no pentina cap gat ni pasta fang de veritat. Aquí tens vint-i-quatre expressions catalanes i el que volen dir.',
    sections: [
      {
        h2: 'Per dir que ja n\'hi ha prou',
        words: [
          ['S\'ha acabat el bròquil', 'Ja n\'hi ha prou: no s\'hi donen més voltes.', 'sha-acabat-el-broquil'],
          ['Anar a pastar fang', 'Engegar algú a passeig.', 'anar-a-pastar-fang'],
          ['Estar de mala llet', 'Estar de mal humor.', 'estar-de-mala-llet'],
          ['Tocar el dos', 'Anar-se\'n.'],
          ['Estar-ne fins al capdamunt', 'Estar tip d\'una cosa o d\'algú.'],
          ['No fotis', 'Exclamació de sorpresa o d\'incredulitat.', 'no-fotis'],
        ],
      },
      {
        h2: 'Sobre la feina (i sobre no fer-ne)',
        words: [
          ['Bufar i fer ampolles', 'Ser molt fàcil.', 'bufar-i-fer-ampolles'],
          ['Qui no té feina, el gat pentina', 'Es diu de qui s\'entreté amb coses inútils.', 'qui-no-te-feina-el-gat-pentina'],
          ['Fer el ronsa', 'Fer el gandul, allargar les coses.', 'fer-el-ronsa'],
          ['Pensar en les musaranyes', 'Estar distret.', 'pensar-en-les-musaranyes'],
          ['Fer un pet com un glà', 'Rebentar o espatllar-se del tot.', 'fer-un-pet-com-un-gla'],
          ['Suar la cansalada', 'Suar molt, treballar de valent.'],
        ],
      },
      {
        h2: 'Sobre la gent',
        words: [
          ['Ser un tros de pa', 'Ser molt bona persona.', 'tros-de-pa'],
          ['Tenir més cara que esquena', 'Ser un barrut.', 'mes-cara-que-esquena'],
          ['Tenir mala pell', 'Tenir mala intenció.', 'tenir-mala-pell'],
          ['Ser curt de gambals', 'Tenir poc enteniment.'],
          ['Tenir la paella pel mànec', 'Ser qui mana en una situació.'],
          ['No tenir pèls a la llengua', 'Dir les coses clares.'],
        ],
      },
      {
        h2: 'Per a tota la resta',
        words: [
          ['Déu n\'hi do', 'Remarca que una cosa és considerable: ni poc ni gens.', 'deu-n-hi-do'],
          ['Ploure a bots i barrals', 'Ploure molt fort.', 'ploure-a-bots-i-barrals'],
          ['A cal Déu', 'Molt lluny.', 'a-cal-deu'],
          ['Roda el món i torna al Born', 'Per molt que viatgis, com a casa enlloc.', 'roda-el-mon-i-torna-al-born'],
          ['Salut i força al canut', 'Desig de bona salut i de diners.', 'salut-i-forca-al-canut'],
          ['De mica en mica s\'omple la pica', 'Amb constància, tot s\'aconsegueix.'],
        ],
      },
      {
        h2: 'Un bon regal per a qui aprèn català',
        html: '<p>Una frase feta a la tassa del matí s\'aprèn sense estudiar. Cada tassa d\'aquesta col·lecció porta l\'expressió amb un dibuix, i a la fitxa n\'expliquem el significat.</p>',
        products: ['deu-n-hi-do', 'sha-acabat-el-broquil', 'bufar-i-fer-ampolles', 'pensar-en-les-musaranyes'],
      },
    ],
  },
  {
    slug: 'regals-de-sant-valenti-en-catala',
    title: 'Regals de Sant Valentí en català',
    metaTitle: 'Regals de Sant Valentí en català per menys de 12 €',
    description: 'Idees de regal per Sant Valentí en català: tasses amb paraules d\'amor com caliu, deler o aixopluc, frases per a la targeta i què regalar segons la parella.',
    published: '2026-12-23',
    image: '/images/tasses/deler/vermell-front.jpg',
    lead: `Per dir «t'estimo» sense haver-ho de dir, el català té paraules de sobres. Tries la que li escau i li arriba en una tassa que farà servir cada matí. Costa ${PRICE}, amb l'enviament gratuït.`,
    sections: [
      { h2: 'Si fa poc que us coneixeu', html: '<p>Encara no toca posar-se gaire solemne. <em>Encís</em> és per a la persona que fa màgia de les coses petites, i <em>solell</em>, per a algú amb qui s\'està bé faci el temps que faci. Diuen molt sense espantar ningú.</p>', products: ['encis', 'solell'] },
      { h2: 'Si ja feu casa junts', html: '<p><em>Caliu</em> és l\'escalfor que queda sota la cendra quan sembla que el foc s\'ha apagat. <em>Niu</em> és el lloc on sempre es torna. I <em>aixopluc</em>, la persona amb qui et sents a recer.</p>', products: ['caliu', 'niu', 'aixopluc'] },
      { h2: 'Si us veieu menys del que voldríeu', html: '<p><em>Deler</em> són les ganes immenses de tornar-se a veure, encara que faci una estona que us heu dit adeu. Per a relacions a distància o per a horaris impossibles.</p>', products: ['deler', 'llostre'] },
      { h2: 'Si el vostre amor és riure l\'un de l\'altre', html: '<p>Hi ha parelles que s\'estimen a cop de renom. Si és el vostre cas, una paraula de caràcter diu «et conec massa bé» millor que qualsevol cor.</p>', products: ['cagadubtes', 'llepafils', 'soc-un-tros-de-pa'] },
      { h2: 'Què escriure a la targeta', html: '<ul><li>«Fa anys que ets el meu caliu. No t\'apaguis mai.»</li><li>«Quan plou, penso en tu. Quan fa sol, també.»</li><li>«Fa una estona que has marxat i ja tinc deler.»</li><li>«T\'estimo més que al primer cafè. I ja saps què vol dir, això.»</li></ul><p>Pots posar-la en una <a href="/targeta-de-regal/">targeta per imprimir</a>, també amb la paraula de la tassa.</p>' },
      { h2: 'Quan l\'he de demanar?', html: `<p>L'enviament és gratuït i triga ${DELIVERY}. Per tenir-la el 14 de febrer, demana-la la primera setmana del mes i digues-nos per a quin dia és. Si en voleu una cadascú, mira el <a href="/#packs">Pack Parella</a>.</p>` },
    ],
  },
  {
    slug: 'regals-de-sant-jordi-en-catala',
    title: 'Regals de Sant Jordi: què regalar a més del llibre i la rosa',
    metaTitle: 'Regals de Sant Jordi originals en català',
    description: 'Idees de regal per Sant Jordi en català, a més del llibre i la rosa: tasses per a lletraferits, somiadors i parelles, i què escriure a la dedicatòria.',
    published: '2026-12-23',
    image: '/images/tasses/lletraferit/groc-front.jpg',
    lead: 'La rosa dura una setmana i el llibre, si és bo, un parell de nits. Una tassa amb una paraula catalana fa companyia a tots dos: és el que tindrà a la mà mentre llegeix.',
    sections: [
      { h2: 'Per a qui no surt de casa sense un llibre', html: '<p><em>Lletraferit</em> és qui estima les lletres amb passió, fins al punt de llegir les etiquetes del xampú. Difícilment trobaràs una paraula més de Sant Jordi que aquesta.</p>', products: ['lletraferit', 'somiador'] },
      { h2: 'Per a la parella', html: '<p>Si la rosa ja diu que l\'estimes, la tassa pot dir per què: perquè és el teu <em>caliu</em>, el teu <em>encís</em> o la primera claror del dia.</p>', products: ['caliu', 'encis', 'llostre'] },
      { h2: 'Per a l\'amic que corregeix la dedicatòria', html: '<p>Sempre hi ha algú que troba la falta. El <em>setciències</em> ho fa amb tota la bona intenció, i el <em>llepafils</em>, a més, et dirà que l\'edició anterior era millor.</p>', products: ['setciencies', 'llepafils'] },
      { h2: 'Idees per a la dedicatòria', html: '<ul><li>«Perquè el llibre tingui companyia. I tu també.»</li><li>«Per a qui sempre en llegeix un capítol més.»</li><li>«El drac era un cagadubtes: encara no ha decidit a qui es menja.»</li></ul>' },
      { h2: 'Quan l\'he de demanar?', html: `<p>L'enviament és gratuït i triga ${DELIVERY}. Per al 23 d'abril, demana-la abans del dia 10 i digues-nos que és per Sant Jordi. Si és <a href="/la-teva-paraula/">per encàrrec</a>, compta uns quants dies més per al disseny.</p>` },
    ],
  },
  {
    slug: 'regals-per-a-mestres-en-catala',
    title: 'Regals per a mestres en català: idees per a final de curs',
    metaTitle: 'Regals per a mestres en català per a final de curs',
    description: 'Idees de regal per a mestres i professors en català: tasses amb una paraula que els defineix, frases per a la targeta i com fer el regal entre tota la classe.',
    published: '2026-12-23',
    image: '/images/tasses/soc-un-tros-de-pa/groc-front.jpg',
    lead: 'Els mestres tenen moltes tasses que diuen «la millor mestra del món». N\'hi ha poques que diguin com és aquella mestra. Aquí tens paraules per encertar-la.',
    sections: [
      { h2: 'Per a qui té una paciència infinita', html: '<p><em>Tros de pa</em> és la persona tan bona que no trencaria ni un plat, ni quan n\'hi trenquen tres a l\'hora del menjador. I <em>aixopluc</em>, la persona amb qui un nen se sent segur.</p>', products: ['soc-un-tros-de-pa', 'tros-de-pa', 'aixopluc'] },
      { h2: 'Per a qui ensenya llengua o porta la biblioteca', html: '<p>El <em>lletraferit</em> s\'ho llegeix tot. El <em>setciències</em> corregeix fins i tot el corrector: per a mestres amb sentit de l\'humor.</p>', products: ['lletraferit', 'setciencies'] },
      { h2: 'Per a la sala de professors', html: '<p>Primer cafè, vuit del matí, vint-i-cinc criatures a punt d\'entrar. Hi ha tasses que ho entenen.</p>', products: ['sense-cafe-no-soc-persona', 'cafe-sol', 'deu-n-hi-do'] },
      { h2: 'Un regal de tota la classe', html: '<p>Si cada alumne escriu en un paper com és la mestra, segur que surt una paraula que es repeteix. Envia\'ns-la i us fem una <a href="/la-teva-paraula/">proposta de tassa</a> amb la frase, el dibuix i la definició, gratuïta i sense compromís.</p>' },
      { h2: 'Quan l\'he de demanar?', html: `<p>L'enviament és gratuït i triga ${DELIVERY}. Per a final de curs, demana-la a principi de juny. Si és per encàrrec, millor a finals de maig.</p>` },
    ],
  },
  ...require('./articles-nous'),
];
