// Calendari d'Instagram d'El Glopet: 12 setmanes, 4 publicacions per setmana (dl, dc, dv i dg).
// `node scripts/calendari.js` en fa les imatges i `node scripts/calendari-reels.js`, els vídeos; tot va a para-muse/elglopet/.
//
// Tipus:
//  paraula   carrusel de 4: ganxo, paraula amb definició, foto de la tassa i pregunta final
//  llista    carrusel: portada, una targeta per element i final
//  endevina  carrusel de 3: pregunta amb A, B i C, resposta i final
//  frase     carrusel de 2: la frase per reenviar i la tassa
//  reel      vídeo vertical amb la tassa en 3D (mode: paraula | endevina | rafega)
const TAGS = ['#elglopet', '#encatalà', '#paraulescatalanes'];
const VENDA = 'La tassa és a elglopet.com (enllaç a la bio): 11,95 € amb l\'enviament gratuït.';

module.exports = [
  // ---- Setmana 1
  {
    data: '2026-12-28', hora: '19:00', tipus: 'paraula', tassa: 'garrepa',
    ganxo: 'Hi ha una paraula catalana per a qui es deixa la cartera a casa just el dia que toca pagar.',
    final: 'A qui l\'hi enviaries?',
    text: `Sopars de Nadal, regal conjunt, «després fem un Bizum». I sempre hi ha algú que té el mòbil sense bateria.\n\ngarrepa m. i f. Persona que no vol gastar ni un cèntim.\n\nEnvia-l'hi. Si et contesta «quant val?», confirmat. 👇\n\n${VENDA}`,
    tags: ['#nadal'],
  },
  {
    data: '2026-12-30', hora: '19:00', tipus: 'llista', titol: 'Cinc maneres de desitjar bon any en català', tassa: 'salut-i-forca-al-canut',
    elements: [
      ['Bon any nou!', 'La de sempre. Serveix fins i tot amb la boca plena de raïm.'],
      ['Bona entrada d\'any!', 'Per als dies abans, quan encara no toca dir-ho del tot.'],
      ['Per molts anys!', 'No és només per als aniversaris: també va bé per a les festes.'],
      ['Salut i feina!', 'Curta i pràctica. Ho demana tot.'],
      ['Salut i força al canut!', 'La més sincera. El canut era on es guardaven les monedes.'],
    ],
    final: 'Tu quina dius?',
    text: `Cinc maneres de desitjar bon any sense copiar i enganxar el missatge del grup. 🥂\n\nLa cinquena és la nostra preferida: el canut era el tub on es guardaven les monedes. O sigui: salut i diners.\n\nQuina dius tu? Desa-te-la per a demà passat a les dotze i cinc.`,
    tags: ['#anynou', '#bonanynou'],
  },
  {
    data: '2027-01-01', hora: '12:30', tipus: 'frase', tassa: 'fer-el-ronsa',
    frase: 'Propòsit d\'any nou:', cop: 'fer menys cas als propòsits.',
    text: `Dia 1. De moment, complint-lo.\n\nEnvia-ho a qui ja s'ha apuntat al gimnàs. 💪\n\nfer el ronsa: anar fent, a poc a poc, i allargar les coses tant com es pugui.`,
    tags: ['#anynou', '#propòsits'],
  },
  {
    data: '2027-01-03', hora: '19:00', tipus: 'reel', mode: 'rafega', portada: 'Una per a cada amic', titol: 'Etiqueta\'ls tots',
    paraules: [['garrepa', 'el que mai no paga'], ['bocamoll', 'la que ho explica tot'], ['cagadubtes', 'el que encara tria'], ['baliga-balaga', '«arribo en cinc minuts»'], ['pinxo', 'el que es creu el rei'], ['soc-un-tros-de-pa', 'la que us aguanta']],
    text: `Sis amics, sis paraules. Etiqueta'ls i que cadascú accepti la seva. 👇\n\nSi en falta una per al teu grup, digues com és i li busquem la paraula.`,
    tags: ['#amics', '#humorencatalà'],
  },
  // ---- Setmana 2
  {
    data: '2027-01-04', hora: '19:00', tipus: 'paraula', tassa: 'setciencies',
    ganxo: 'Hi ha una paraula catalana per a qui ja sabia què li portarien els Reis.',
    final: 'En tens un a casa?',
    text: `També sabia el resultat del partit, el final de la pel·lícula i que plouria.\n\nsetciències m. i f. Persona que creu saber-ho tot i ho demostra a la mínima.\n\nEtiqueta'l. Segur que et corregeix l'etiqueta.\n\n${VENDA}`,
    tags: ['#reis'],
  },
  {
    data: '2027-01-06', hora: '11:00', tipus: 'frase', tassa: 'pinxo',
    frase: 'Estimats Reis: enguany he estat bona persona.', cop: 'Més o menys. Pregunteu a la veïna.',
    text: `Bon dia de Reis! 👑\n\nQui troba el rei del tortell, corona. Qui troba la fava, paga. I qui s'empassa la fava per no pagar ja sap quina paraula li toca.\n\nQuè t'han portat?`,
    tags: ['#diadereis', '#reismags'],
  },
  {
    data: '2027-01-08', hora: '13:30', tipus: 'frase', tassa: 'deu-n-hi-do',
    frase: 'Dos dies de feina', cop: 'i déu n\'hi do.',
    text: `Setmana curta. Se'ns ha fet llarga igualment.\n\nEnvia-ho al grup de la feina, que ja és divendres. 🙌\n\ndéu n'hi do: ni poc ni gens. No té traducció i no li cal.`,
    tags: ['#divendres', '#feina'],
  },
  {
    data: '2027-01-10', hora: '19:00', tipus: 'reel', mode: 'paraula', tassa: 'esma', portada: 'La paraula de gener', titol: 'La paraula de gener',
    text: `Hi ha setmanes que es fan amb ganes i setmanes que es fan d'esma.\n\nesma f. Instint que et permet fer les coses gairebé sense pensar-hi.\n\nEnvia-la a qui te'n dona quan no te'n queda. 🧭`,
    tags: ['#gener', '#llenguacatalana'],
  },
  // ---- Setmana 3
  {
    data: '2027-01-11', hora: '19:00', tipus: 'paraula', tassa: 'escalfacadires',
    ganxo: 'Hi ha una paraula catalana per al company que fa vuit hores que hi és i no ha començat.',
    final: 'Qui és el del teu despatx?',
    text: `Té la pantalla plena de finestres. Sospira de tant en tant. Va a buscar aigua. Torna. Sospira.\n\nescalfacadires m. i f. Persona que passa hores asseguda sense fer gaire res.\n\nNo cal etiquetar-lo. Ell ja està mirant Instagram. 👀\n\n${VENDA}`,
    tags: ['#feina', '#oficina'],
  },
  {
    data: '2027-01-13', hora: '19:00', tipus: 'llista', titol: 'Cinc castellanismes que s\'amaguen a dins de la frase', compara: true, tassa: 'setciencies',
    elements: [
      ['Tinc que marxar', 'He de marxar'],
      ['No m\'havia donat compte', 'No me n\'havia adonat'],
      ['Avui compleixo trenta anys', 'Avui faig trenta anys'],
      ['Lo important és participar', 'L\'important és participar'],
      ['M\'he despedit de tothom', 'M\'he acomiadat de tothom'],
    ],
    final: 'Quants en dius?',
    text: `Aquests costen de veure perquè totes les paraules semblen catalanes. 🔍\n\nTinc que → he de\nDonar-se compte → adonar-se\nComplir anys → fer anys\nLo important → l'important\nDespedir-se → acomiadar-se\n\nQuants en dius? Sigues sincer. Nosaltres, el primer, quan anem amb pressa.\n\nDesa-ho i envia-ho a qui corregeix fins i tot el corrector.`,
    tags: ['#castellanismes', '#llenguacatalana'],
  },
  {
    data: '2027-01-15', hora: '13:30', tipus: 'frase', tassa: 'baliga-balaga',
    frase: '«Arribo en cinc minuts».', cop: 'Llegenda popular catalana.',
    text: `Transmesa de generació en generació, sobretot des de la dutxa.\n\nEnvia-la a qui avui et farà esperar. ⏰`,
    tags: ['#divendres', '#humorencatalà'],
  },
  {
    data: '2027-01-17', hora: '19:00', tipus: 'reel', mode: 'endevina', tassa: 'baliga-balaga', portada: 'Què vol dir «baliga-balaga»?', titol: 'Què vol dir?',
    opcions: ['Un ball de festa major', 'Una persona poc formal', 'Un gos que borda molt'], bona: 1,
    text: `Què vol dir «baliga-balaga»? Tens cinc segons. ⏳\n\nEscriu A, B o C abans que giri la tassa. No s'hi val a mirar els comentaris.`,
    tags: ['#endevina', '#llenguacatalana'],
  },
  // ---- Setmana 4
  {
    data: '2027-01-18', hora: '19:00', tipus: 'paraula', tassa: 'apalancat',
    ganxo: 'Avui diuen que és el dia més trist de l\'any. Hi ha una paraula catalana per a qui no pensa sortir del sofà.',
    final: 'Avui, qui no?',
    text: `Diuen que el tercer dilluns de gener és el dia més trist de l'any. No hi ha cap estudi seriós que ho demostri, però com a excusa és molt bona.\n\napalancat adj. Que s'ha instal·lat còmodament en un lloc i no hi ha qui el mogui.\n\nEnvia-ho a qui t'agafarà el mòbil sense aixecar-se. 🛋️\n\n${VENDA}`,
    tags: ['#bluemonday', '#dilluns'],
  },
  {
    data: '2027-01-20', hora: '19:00', tipus: 'endevina', paraula: 'atzucac',
    opcions: ['Un insecte de camp', 'Un carrer sense sortida', 'Un plat de cigrons'], bona: 1,
    explica: 'Carrer que no té sortida. I, per extensió, una situació de la qual no saps com sortir.',
    final: 'L\'has encertada?',
    text: `atzucac 🤔\n\nA. Un insecte de camp\nB. Un carrer sense sortida\nC. Un plat de cigrons\n\nRespon abans de passar la imatge. I si a casa en dieu «cul-de-sac», també val.\n\nEn tenim vint-i-set més que es perden, amb el significat, a l'enllaç de la bio.`,
    tags: ['#endevina', '#paraulesenperill'],
  },
  {
    data: '2027-01-22', hora: '13:30', tipus: 'frase', tassa: 'sense-cafe-no-soc-persona',
    frase: 'No estic de mal humor.', cop: 'És la meva cara abans del cafè.',
    text: `I després del cafè, segons el dia.\n\nEnvia-ho a qui convé no parlar-li fins a les deu. ☕`,
    tags: ['#cafè', '#divendres'],
  },
  {
    data: '2027-01-24', hora: '19:00', tipus: 'reel', mode: 'paraula', tassa: 'bufar-i-fer-ampolles', portada: 'Bufar i fer ampolles', titol: 'Una frase feta',
    text: `«Tranquil, això és bufar i fer ampolles.»\n\nHo diuen just abans que es compliqui tot.\n\nbufar i fer ampolles: ser molt fàcil. En castellà diuen «coser y cantar». Nosaltres fem ampolles. 🍾\n\nA qui li has sentit dir i no ho era gens?`,
    tags: ['#frasesfetes', '#llenguacatalana'],
  },
  // ---- Setmana 5
  {
    data: '2027-01-25', hora: '19:00', tipus: 'paraula', tassa: 'manefla',
    ganxo: 'Hi ha una paraula catalana per a qui ja ho sabia abans que tu.',
    final: 'Ja saps a qui enviar-l\'hi.',
    text: `No xafardeja. S'informa.\n\nmanefla m. i f. Persona que es fica en els afers dels altres.\n\nEtiqueta-la i mira quant triga a veure-ho. Menys d'un minut, manefla professional. 🕵️\n\n${VENDA}`,
    tags: ['#humorencatalà'],
  },
  {
    data: '2027-01-27', hora: '19:00', tipus: 'llista', titol: 'Cinc refranys per mirar el cel', tassa: 'ploure-a-bots-i-barrals',
    elements: [
      ['Cel rogent, pluja o vent', 'Si el cel es posa vermell, canviarà el temps.'],
      ['Cel a borreguets, aigua a canterets', 'Els núvols petits i rodons anuncien pluja.'],
      ['Si la Candelera plora, l\'hivern és fora', 'Si plou el 2 de febrer, el fred s\'acaba.'],
      ['Si la Candelera riu, l\'hivern és viu', 'Si fa sol, encara en queda.'],
      ['A l\'abril, cada gota val per mil', 'La pluja d\'abril és la millor per al camp.'],
    ],
    final: 'Quin deia la teva àvia?',
    text: `Abans de l'aplicació del temps hi havia l'àvia. I encertava més. 🌧️\n\nDimarts vinent és la Candelera: si plou, adeu hivern; si fa sol, abriga't.\n\nQuin refrany del temps dieu a casa? Els recollim als comentaris.`,
    tags: ['#refranys', '#lacandelera'],
  },
  {
    data: '2027-01-29', hora: '13:30', tipus: 'frase', tassa: 'a-cal-deu',
    frase: 'Soc molt puntual.', cop: 'El que passa és que visc a cal Déu.',
    text: `I aparquem encara més lluny.\n\nEnvia-ho a l'amic que sempre ve «de l'altra punta». 🗺️\n\na cal Déu: molt lluny o molt amagat.`,
    tags: ['#divendres', '#frasesfetes'],
  },
  {
    data: '2027-01-31', hora: '19:00', tipus: 'reel', mode: 'paraula', tassa: 'cuca-de-llum', portada: 'Tu ets la meva cuca de llum', titol: 'Una paraula, dues definicions',
    text: `cuca de llum f.\n1. Insecte que fa llum a la foscor de les nits d'estiu.\n2. Persona que t'il·lumina les nits més fosques.\n\nEnvia-la a la teva. ✨\n\nI si la vols per Sant Valentí, aquesta és la setmana per demanar-la.`,
    tags: ['#paraulesboniques', '#frasesdamor'],
  },
  // ---- Setmana 6
  {
    data: '2027-02-01', hora: '19:00', tipus: 'paraula', tassa: 'pocatraca',
    ganxo: 'Hi ha una paraula catalana per a qui encalla la impressora només de mirar-la.',
    final: 'Mans enlaire: qui ho és?',
    text: `Li va sobrar un cargol del moble. El moble aguanta. De moment.\n\npocatraça m. i f. Persona que té poca habilitat amb les mans.\n\nEtiqueta'l, però que no toqui res. 🔧\n\n${VENDA}`,
    tags: ['#humorencatalà'],
  },
  {
    data: '2027-02-03', hora: '19:00', tipus: 'frase', tassa: 'llepafils',
    frase: 'Dijous Gras: truita, botifarra d\'ou i coca de llardons.', cop: 'Divendres ja en parlarem.',
    text: `Demà és Dijous Gras i no acceptem dietes, excuses ni amanides. 🍳\n\nEnvia-ho a qui posa la taula. O a qui sempre pregunta «això porta greix?».`,
    tags: ['#dijousgras', '#carnaval'],
  },
  {
    data: '2027-02-05', hora: '13:30', tipus: 'frase', tassa: 'mala-llet',
    frase: 'Per Carnestoltes em disfressaré', cop: 'de persona descansada.',
    text: `No em reconeixerà ningú. 🎭\n\nI tu, de què vas aquest any?`,
    tags: ['#carnaval', '#carnestoltes'],
  },
  {
    data: '2027-02-07', hora: '19:00', tipus: 'reel', mode: 'rafega', portada: 'I tu, què li ets?', titol: 'Tu ets el meu…',
    paraules: [['caliu', 'l\'escalfor que no s\'apaga'], ['aixopluc', 'on m\'arrecero quan plou'], ['deler', 'les ganes de tornar-te a veure'], ['encis', 'la màgia de les coses petites'], ['niu', 'on sempre es torna'], ['llostre', 'la primera llum del dia']],
    text: `Sis maneres de dir «t'estimo» sense dir-ho. ❤️\n\nQuina li escau a la teva persona? Envia-l'hi i no li expliquis res.\n\nFalta una setmana per Sant Valentí. L'enviament triga de 3 a 7 dies laborables: si la vols per al 14, escriu-nos avui i et direm si hi arriba.`,
    tags: ['#santvalentí', '#frasesdamor'],
  },
  // ---- Setmana 7
  {
    data: '2027-02-08', hora: '19:00', tipus: 'paraula', tassa: 'deler',
    ganxo: 'Hi ha una paraula catalana per a les ganes de tornar a veure algú que acaba de marxar.',
    final: 'Per qui en tens?',
    text: `Fa cinc minuts que ha marxat. Ja has mirat el mòbil dues vegades.\n\ndeler m. Desig ardent d'alguna cosa. O ganes immenses de tornar-te a veure.\n\nEnvia-la a qui és lluny. ❤️\n\n${VENDA}`,
    tags: ['#santvalentí', '#paraulesboniques'],
  },
  {
    data: '2027-02-10', hora: '19:00', tipus: 'llista', titol: 'Cinc maneres de dir t\'estimo sense dir-ho', tassa: 'caliu',
    elements: [
      ['«Et guardo l\'últim tros.»', 'Amor del bo.'],
      ['«Avisa\'m quan arribis.»', 'La més sentida de totes.'],
      ['«Quan plou, penso en tu. Quan fa sol, també.»', 'Per als dies bonics.'],
      ['«Porta jaqueta, que refresca.»', 'Hereditària.'],
      ['«T\'estimo. Compra pa.»', 'Després de deu anys.'],
    ],
    final: 'Quina diuen a casa teva?',
    text: `Hi ha qui diu «t'estimo». I hi ha qui diu «avisa'm quan arribis». És el mateix. ❤️\n\nQuina frase vol dir «t'estimo» a casa teva? Ens les llegim totes.`,
    tags: ['#santvalentí', '#frasesdamor'],
  },
  {
    data: '2027-02-12', hora: '13:30', tipus: 'frase', tassa: 'aixopluc',
    frase: 'T\'estimo més que al primer cafè.', cop: 'I ja saps què vol dir, això.',
    text: `La declaració més seriosa que farem mai. ☕❤️\n\nCopia, enganxa i envia. Demà passat és Sant Valentí i encara no li has dit res.`,
    tags: ['#santvalentí', '#cafè'],
  },
  {
    data: '2027-02-14', hora: '11:00', tipus: 'reel', mode: 'paraula', tassa: 'caliu', portada: 'Tu ets el meu caliu', titol: 'Per a la teva persona',
    text: `caliu m.\n1. Brasa colgada sota la cendra que conserva l'escalfor.\n2. Escalfor afectuosa d'algú que, passi el que passi, no s'apaga.\n\nBon Sant Valentí a qui fa anys que no us apagueu. 🔥`,
    tags: ['#santvalentí', '#paraulesboniques'],
  },
  // ---- Setmana 8
  {
    data: '2027-02-15', hora: '19:00', tipus: 'paraula', tassa: 'llepafils',
    ganxo: 'Hi ha una paraula catalana per a qui demana l\'amanida sense ceba, sense olives i sense amanir.',
    final: 'Qui és el de la teva taula?',
    text: `«Porta julivert, això?» Sí. «Ah. Doncs no.»\n\nllepafils m. i f. Persona molt primmirada amb el menjar.\n\nEtiqueta'l i digues-nos què no menja. Volem la llista sencera. 🍽️\n\n${VENDA}`,
    tags: ['#humorencatalà'],
  },
  {
    data: '2027-02-17', hora: '19:00', tipus: 'llista', titol: 'Sis paraules que es perden (i que ens fan falta)', tassa: 'esma',
    elements: [
      ['galvana', 'Mandra de la bona, sobretot després de dinar.'],
      ['becaina', 'Son curta. Diuen.'],
      ['xerinola', 'Gresca, festa sorollosa.'],
      ['esbalaït', 'Tan sorprès que et quedes sense paraules.'],
      ['capficat', 'Que no es pot treure un pensament del cap.'],
      ['nyigui-nyogui', 'De mala qualitat, fet de qualsevol manera.'],
    ],
    final: 'Quina adoptes?',
    text: `Una paraula no desapareix de cop. Un dia te la diu l'àvia i l'endemà ja no te la diu ningú.\n\nAdopta'n una i fes-la servir aquesta setmana. Digues quina als comentaris, que ho comprovarem. 👇\n\nDiumenge és el Dia Internacional de la Llengua Materna.`,
    tags: ['#paraulesenperill', '#llenguacatalana'],
  },
  {
    data: '2027-02-19', hora: '13:30', tipus: 'frase', tassa: 'coses-que-no-serveixen-per-a-res',
    frase: 'Aquesta reunió podia ser un correu.', cop: 'I el correu, un silenci.',
    text: `Bon divendres a qui encara en té una a les quatre. 🫠\n\nEnvia-ho a algú de la reunió. Amb discreció.`,
    tags: ['#feina', '#divendres'],
  },
  {
    data: '2027-02-21', hora: '11:00', tipus: 'reel', mode: 'rafega', portada: 'Paraules que no volem perdre', titol: 'Paraules que no volem perdre',
    paraules: [['esma', 'el que et fa seguir'], ['redos', 'on no bufa el vent'], ['moixaina', 'una carícia'], ['llostre', 'la claror de l\'alba'], ['xerraire', 'qui omple els silencis'], ['lletraferit', 'qui estima els llibres']],
    text: `Avui és el Dia Internacional de la Llengua Materna. 💬\n\nUna llengua es manté viva per una raó molt senzilla: la fem servir. Per demanar el pa, per discutir i per dir t'estimo.\n\nQuina paraula no voldries que es perdés mai?`,
    tags: ['#llenguamaterna', '#llenguacatalana'],
  },
  // ---- Setmana 9
  {
    data: '2027-02-22', hora: '19:00', tipus: 'paraula', tassa: 'xerraire',
    ganxo: 'Hi ha una paraula catalana per a qui envia àudios de set minuts.',
    final: 'De quants minuts és el rècord?',
    text: `Comença amb «va, ràpid». Acaba amb la vida sencera del cunyat.\n\nxerraire m. i f. Que parla molt, sovint sense aturador.\n\nEnvia-li això. Et respondrà amb un àudio. 🎙️\n\n${VENDA}`,
    tags: ['#humorencatalà', '#whatsapp'],
  },
  {
    data: '2027-02-24', hora: '19:00', tipus: 'endevina', paraula: 'fer patxoca',
    opcions: ['Fer mandra', 'Fer goig, tenir bona presència', 'Fer soroll amb els peus'], bona: 1,
    explica: 'Fer goig, tenir bona presència. «Amb aquesta jaqueta fas molta patxoca.»',
    final: 'Avui fas patxoca?',
    text: `fer patxoca 🤔\n\nA. Fer mandra\nB. Fer goig, tenir bona presència\nC. Fer soroll amb els peus\n\nRespon abans de passar la imatge. I després, digues-ho a algú que avui en faci.`,
    tags: ['#endevina', '#paraulesenperill'],
  },
  {
    data: '2027-02-26', hora: '13:30', tipus: 'frase', tassa: 'pensar-en-les-musaranyes',
    frase: 'No m\'he perdut l\'explicació.', cop: 'Pensava en les musaranyes, que també té feina.',
    text: `«M'escoltes?» Sí. «Què he dit?» …\n\nEnvia-ho a qui fa que sí amb el cap. ☁️\n\npensar en les musaranyes: estar distret, amb el cap als núvols.`,
    tags: ['#divendres', '#frasesfetes'],
  },
  {
    data: '2027-02-28', hora: '19:00', tipus: 'reel', mode: 'endevina', tassa: 'fer-un-pet-com-un-gla', portada: 'Què vol dir «fer un pet com un glà»?', titol: 'Què vol dir?',
    opcions: ['Menjar massa cigrons', 'Rebentar, espatllar-se del tot', 'Caure d\'un arbre'], bona: 1,
    text: `Què vol dir «fer un pet com un glà»? No és el que sembla. 🌰\n\nA, B o C, abans que giri la tassa.\n\nI ara digues: què se t'ha espatllat aquesta setmana?`,
    tags: ['#endevina', '#frasesfetes'],
  },
  // ---- Setmana 10
  {
    data: '2027-03-01', hora: '19:00', tipus: 'paraula', tassa: 'corco',
    ganxo: 'Hi ha una paraula catalana per a qui et pregunta «falta gaire?» cada tres minuts.',
    final: 'Digue-li que ja l\'has vist.',
    text: `«Has vist el missatge?» «T'he enviat un missatge.» «Has vist el meu missatge?»\n\ncorcó m. Larva que rosega la fusta per dins. I persona que insisteix fins que aconsegueix el que vol.\n\nEtiqueta el teu. Hi insistirà. 🐛\n\n${VENDA}`,
    tags: ['#humorencatalà'],
  },
  {
    data: '2027-03-03', hora: '19:00', tipus: 'llista', titol: 'Cinc refranys per sobreviure a la feina', tassa: 'qui-no-te-feina-el-gat-pentina',
    elements: [
      ['A poc a poc i bona lletra', 'Per quan et diuen «és urgent».'],
      ['Feina feta no fa destorb', 'Per al divendres a les dues.'],
      ['Qui paga, mana', 'Per a les reunions amb el client.'],
      ['D\'on no n\'hi ha, no en raja', 'Per al pressupost.'],
      ['Qui dia passa, any empeny', 'Per a tota la resta.'],
    ],
    final: 'Quin és el lema del teu equip?',
    text: `El manual de l'empresa que ningú no et va donar el primer dia. 📎\n\nQuin penjaries a la paret de l'oficina? Envia-ho al grup de la feina i que votin.`,
    tags: ['#refranys', '#feina'],
  },
  {
    data: '2027-03-05', hora: '13:30', tipus: 'frase', tassa: 'qui-no-te-feina-el-gat-pentina',
    frase: 'He ordenat els calaixos, els llibres i les espècies.', cop: 'Ara vaig a pentinar el gat.',
    text: `Tot per no fer allò que havia de fer. 🐈\n\nEnvia-ho a qui neteja la casa quan té un examen.\n\nqui no té feina, el gat pentina: es diu de qui s'entreté amb coses que no serveixen per a res.`,
    tags: ['#divendres', '#frasesfetes'],
  },
  {
    data: '2027-03-07', hora: '19:00', tipus: 'reel', mode: 'paraula', tassa: 'pinxo', portada: 'Soc un pinxo', titol: 'Una paraula, dues definicions',
    text: `pinxo m.\n1. Persona que va per la vida com si fos el rei del mambo, encara que ningú li hagi donat la corona.\n2. Més xulo que un vuit.\n\nEtiqueta'l. Li encantarà. 👑`,
    tags: ['#humorencatalà'],
  },
  // ---- Setmana 11
  {
    data: '2027-03-08', hora: '11:00', tipus: 'paraula', tassa: 'arrel',
    ganxo: 'Hi ha una paraula catalana per a la dona que t\'ha sostingut tota la vida sense fer soroll.',
    final: 'Avui, digues-li.',
    text: `Pot ser la mare, l'àvia, una tieta, una mestra o una amiga.\n\narrel f. Persona d'on vens, que et sosté sense fer soroll i et fa créixer.\n\n8 de març. Escriu el seu nom als comentaris. 💜`,
    tags: ['#8m', '#diadeladona'],
  },
  {
    data: '2027-03-10', hora: '19:00', tipus: 'endevina', paraula: 'nyigui-nyogui',
    opcions: ['Un joc de nens', 'Una cosa de mala qualitat', 'El soroll d\'una porta'], bona: 1,
    explica: 'De mala qualitat, fet de qualsevol manera. «Aquest paraigua és de nyigui-nyogui.»',
    final: 'Què tens a casa que ho sigui?',
    text: `nyigui-nyogui 🤔\n\nA. Un joc de nens\nB. Una cosa de mala qualitat\nC. El soroll d'una porta\n\nRespon abans de passar la imatge.\n\nPista: ho deia l'àvia quan et compraves sabates al mercat.`,
    tags: ['#endevina', '#paraulesenperill'],
  },
  {
    data: '2027-03-12', hora: '13:30', tipus: 'frase', tassa: 'ploure-a-bots-i-barrals',
    frase: 'He estès la roba.', cop: 'Plou a bots i barrals.',
    text: `No falla. Si vols pluja, digues-nos-ho i estenem. 🌧️\n\nEnvia-ho a qui acaba de rentar el cotxe.`,
    tags: ['#divendres', '#frasesfetes'],
  },
  {
    data: '2027-03-14', hora: '19:00', tipus: 'reel', mode: 'paraula', tassa: 'sha-acabat-el-broquil', portada: 'S\'ha acabat el bròquil', titol: 'Una frase feta',
    text: `La diu la mare a les onze de la nit, amb el comandament a la mà. I no hi ha segona part.\n\ns'ha acabat el bròquil: ja n'hi ha prou, fins aquí hem arribat. 🥦\n\nA qui li sents dir més?`,
    tags: ['#frasesfetes', '#llenguacatalana'],
  },
  // ---- Setmana 12
  {
    data: '2027-03-15', hora: '19:00', tipus: 'paraula', tassa: 'soc-un-tros-de-pa',
    ganxo: 'Hi ha una expressió catalana per a qui et ve a buscar a qualsevol hora i diu «no costa res».',
    final: 'Divendres és Sant Josep.',
    text: `A les tres de la matinada, amb el pijama a sota de la jaqueta. «No costa res.»\n\ntros de pa m. Persona tan bona que no trencaria ni un plat.\n\nDivendres és Sant Josep. Si la vols per a ell, escriu-nos avui i et direm si hi arriba. 🥖\n\n${VENDA}`,
    tags: ['#diadelpare', '#santjosep'],
  },
  {
    data: '2027-03-17', hora: '19:00', tipus: 'llista', titol: 'Quina paraula és el teu pare?', tassa: 'apalancat',
    elements: [
      ['setciències', 'No necessita el GPS. Tampoc no heu arribat.'],
      ['apalancat', '«No dormo, miro la tele.»'],
      ['garrepa', '«Qui s\'ha deixat aquest llum encès?»'],
      ['pocatraça', '«Això ho arreglo jo en un moment.»'],
      ['tros de pa', '«Tens diners? Té.»'],
    ],
    final: 'Digue\'ns quina és.',
    text: `«No dormo, miro la tele.»\n«Qui s'ha deixat aquest llum encès?»\n«Això ho arreglo jo en un moment.»\n\nTots els pares són un d'aquests cinc. La majoria, tots cinc. 👨\n\nEnvia-ho als germans i poseu-vos d'acord.`,
    tags: ['#diadelpare', '#santjosep'],
  },
  {
    data: '2027-03-19', hora: '11:00', tipus: 'frase', tassa: 'arrel',
    frase: 'Pare: tenies raó.', cop: 'No ho tornaré a dir fins l\'any que ve.',
    text: `Bon Sant Josep! 🥮\n\nEnvia-l'hi amb una foto de la crema. I si avui el trobes a faltar, una abraçada.`,
    tags: ['#diadelpare', '#santjosep'],
  },
  {
    data: '2027-03-21', hora: '11:00', tipus: 'reel', mode: 'paraula', tassa: 'lletraferit', portada: 'Soc un lletraferit', titol: 'Dia Mundial de la Poesia',
    text: `Avui és el Dia Mundial de la Poesia. 📖\n\nlletraferit m.\n1. Persona molt aficionada a la lectura i a la literatura.\n2. Sempre amb un llibre a la mà i una història al cap.\n\nEtiqueta qui en té una pila a la tauleta i en continua comprant. Falta un mes per Sant Jordi.`,
    tags: ['#poesia', '#llibres'],
  },
].map((p) => ({ ...p, tags: [...TAGS, ...(p.tags || [])].slice(0, 5) }));

// Les tasses en oferta no diuen el preu: pot canviar abans que surti la publicació.
const { offers } = require('./site.json');
for (const p of module.exports) if (offers.items[p.tassa]) p.text = p.text.replace(VENDA, 'La tassa és a elglopet.com (enllaç a la bio), amb l\'enviament gratuït.');
