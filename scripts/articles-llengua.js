// Guies de llengua i costums d'«Idees de regal i paraules», lligades als reels divulgatius (data/reels.js).
// `videos`: noms de videos/<nom>.mp4 (els prepara scripts/videos-web.js). Paraules contrastades amb DCVB, DECat, GEC, IEC i 3Cat.
const JUGA = '<p>I si vols jugar: <a href="/frase-del-dia/">endevina la frase feta d\'avui</a> o descobreix <a href="/d-on-es-el-teu-catala/">d\'on és el teu català</a>.</p>';

module.exports = [
  {
    slug: 'les-hores-en-catala',
    title: 'Les hores en català: com funcionen els quarts',
    metaTitle: 'Les hores en català: els quarts, amb taula i vídeo',
    description: 'Com es diuen les hores en català: un quart de nou, dos quarts de nou, tres quarts de nou… El truc per entendre els quarts, una taula minut a minut i un vídeo.',
    published: '2026-12-25',
    image: '/images/guies/hores.jpg',
    lead: 'El sistema de quarts sembla un trencaclosques fins que entens una cosa: no es mira l\'hora que hem deixat enrere, sinó la que ve. Aquí ho tens amb un vídeo de vint segons, una taula i quatre exercicis.',
    sections: [
      { h2: 'El truc, en una frase', html: '<p><strong>Compta quarts cap a l\'hora que ve.</strong> Una hora té quatre quarts. A les 8.15 ja n\'ha passat un, de camí cap a les nou: és <em>un quart de nou</em>. A les 8.30 n\'han passat dos: <em>dos quarts de nou</em>. I a les 8.45, tres: <em>tres quarts de nou</em>.</p>', videos: ['hores'] },
      { h2: 'De les vuit a les nou, minut a minut', words: [
        ['8.00', 'Les vuit.'], ['8.05', 'Les vuit i cinc.'], ['8.10', 'Les vuit i deu.'], ['8.15', 'Un quart de nou.'], ['8.20', 'Un quart i cinc de nou.'], ['8.25', 'Un quart i deu de nou.'],
        ['8.30', 'Dos quarts de nou.'], ['8.35', 'Dos quarts i cinc de nou.'], ['8.40', 'Dos quarts i deu de nou.'], ['8.45', 'Tres quarts de nou.'], ['8.50', 'Tres quarts i cinc de nou.'], ['8.55', 'Tres quarts i deu de nou, o les nou menys cinc.'], ['9.00', 'Les nou.'],
      ] },
      { h2: 'Mig quart: per a qui no mira els minuts', html: '<p>Un quart són quinze minuts. Mig quart, set o vuit. Per això, quan són les 8.07, pots dir que és <em>mig quart de nou</em>. I a les 8.22, <em>un quart i mig de nou</em>. És la manera més catalana de dir «més o menys».</p>' },
      { h2: 'És obligatori dir-ho amb quarts?', html: '<p>No. El sistema de quarts és el tradicional en català central, i és viu sobretot a Catalunya. Al País Valencià, a les Illes i a la Catalunya del Nord és més habitual <em>les vuit i mitja</em> (o <em>les huit i mitja</em>). Totes dues maneres són bones.</p><p>Als horaris de tren, als bitllets i als cartells es fan servir els números: 20.30 h, <em>les vint i trenta</em>.</p>' },
      { h2: 'Quatre errors que se senten sovint', html: '<ul><li><strong>«Són dos quarts de les nou».</strong> Sense article: <em>dos quarts de nou</em>.</li><li><strong>«Ens veiem a les dos quarts».</strong> Millor: <em>ens veiem a dos quarts de nou</em>.</li><li><strong>«Què hora és?».</strong> Es pregunta <em>quina hora és?</em></li><li><strong>«Les nou menys quart».</strong> En el sistema de quarts és <em>tres quarts de nou</em>.</li></ul>' },
      { h2: 'Posa\'t a prova', html: '<p>Digues-ho en veu alta abans d\'obrir la resposta.</p><div class="faq"><details><summary>10.30</summary><p>Dos quarts d\'onze.</p></details><details><summary>4.45</summary><p>Tres quarts de cinc.</p></details><details><summary>12.15</summary><p>Un quart d\'una.</p></details><details><summary>7.20</summary><p>Un quart i cinc de vuit.</p></details></div>', videos: ['hores-repte'] },
      { h2: 'I quan un català diu «marxem»?', html: `<p>Aquesta hora no surt en cap taula. Entre el primer «bé, nosaltres marxem» i el cotxe pot passar una hora i quaranta minuts.</p>${JUGA}`, videos: ['marxem'], products: ['fer-el-ronsa', 'apalancat'] },
    ],
  },
  {
    slug: 'com-es-diu-a-cada-lloc',
    title: 'Com es diu a cada lloc: 12 coses que canvien de nom segons el poble',
    metaTitle: 'Com es diu a cada lloc: paraules segons el dialecte',
    description: 'Tomàquet, tomata, tomaca o tomàtiga? Patata, trumfa o creïlla? Dotze coses que en català tenen un nom diferent a Barcelona, Lleida, València, Mallorca o Perpinyà.',
    published: '2026-12-25',
    image: '/images/guies/mapa.jpg',
    short: 'Com es diu a cada lloc',
    lead: 'La mateixa llengua, la mateixa amanida i cinc noms per al tomàquet. Cap és més bo que l\'altre: tots són català, i cada un diu d\'on vens. Aquí en tens dotze, amb el lloc on se senten més.',
    sections: [
      { h2: 'A la cuina', words: [
        ['Tomàquet', 'Tomata a Lleida i al Rosselló, tomaca a València, tomàtiga a les Illes (i domàtiga en alguns pobles de Mallorca), pomata a l\'Alguer.'],
        ['Patata', 'Trumfa a la Cerdanya i al Rosselló, trumfo a Osona, creïlla a València, pataca a Alacant.'],
        ['Blat de moro', 'Moresc al Camp de Tarragona, panís a Lleida i a l\'Ebre, dacsa a València i a Eivissa, blat de les Índies a Mallorca.'],
        ['Got', 'Tassó a Mallorca, veire al Rosselló.'],
      ], videos: ['mapa-tomaquet', 'mapa-blat-de-moro', 'mapa-patata'] },
      { h2: 'A casa', words: [
        ['Escombra', 'Granera a Lleida, al País Valencià i a les Illes. Per això uns escombren i els altres agranen.'],
        ['Mirall', 'Espill al País Valencià i, tradicionalment, també a Lleida i a l\'Ebre.'],
        ['Tarda', 'Vesprada al País Valencià, horabaixa a les Illes.'],
        ['Sortir', 'Eixir al País Valencià i en bona part de les terres de Lleida i de l\'Ebre.'],
      ], videos: ['mapa-escombra'] },
      { h2: 'La família i el gos', words: [
        ['Nen', 'Xiquet a l\'Ebre, a Lleida i al País Valencià, nin a Mallorca, fiet a Menorca, mainatge al Rosselló.'],
        ['Noi', 'Xic al País Valencià i a Lleida, al·lot a les Illes, pallago al Rosselló.'],
        ['Avi', 'Padrí a Lleida i a Mallorca, iaio a València.'],
        ['Gos', 'Ca a les Illes. I el gat, moix.'],
      ], videos: ['mapa-nen'] },
      { h2: 'Compte amb el berenar', html: '<p>Hi ha paraules que no canvien de nom, però sí d\'hora. A Barcelona es <em>berena</em> a la tarda. A Mallorca i a Menorca, <em>berenar</em> també és el primer àpat del dia. Si hi quedes per berenar, pregunta a quina hora.</p>', videos: ['berenar'] },
      { h2: 'I els verbs?', html: '<p>També et delaten. El que a Barcelona i a Lleida és <em>jo canto</em>, a València és <em>jo cante</em>, a les Illes <em>jo cant</em> i a Perpinyà <em>jo canti</em>. Quatre maneres de dir el mateix i cap de desafinada.</p>' },
      { h2: 'I tu, d\'on ets?', html: '<p>Hem fet un test de vuit preguntes: contesta com parles a casa i et direm <a href="/d-on-es-el-teu-catala/">d\'on és el teu català</a>. Si al teu poble teniu una altra paraula, <a href="/la-teva-paraula/">digues-nos-la</a>: les millors acaben en una tassa.</p>', products: ['tros-de-pa', 'moixaina', 'niu', 'aixopluc'] },
    ],
  },
  {
    slug: 'com-dir-que-plou-en-catala',
    title: 'Com dir que plou (i que fa fred) en català: 22 maneres',
    metaTitle: 'Com dir que plou en català: 22 paraules i expressions',
    description: 'Xim-xim, plugim, ruixat, xàfec, aiguat, a bots i barrals… Paraules catalanes per a cada pluja, de menys a més, i per a cada grau de fred, amb el que volen dir.',
    published: '2026-12-25',
    image: '/images/guies/pluja.jpg',
    short: 'Com dir que plou en català',
    lead: 'En català no «plou i ja està». Hi ha una paraula per a quan amb prou feines mulla i una altra per a quan toca córrer. Aquí les tens de menys a més, i després, les del fred.',
    sections: [
      { h2: 'Quan amb prou feines mulla', words: [
        ['Quatre gotes', 'Tan poca pluja que ni treus el paraigua.'], ['Xim-xim', 'Pluja fina i constant, d\'aquelles que no fan soroll i t\'acaben mullant.'], ['Plugim', 'Pluja molt menuda.'], ['Ruixim', 'Pluja fina, com si algú et ruixés de lluny.'], ['Roina', 'Pluja menuda. Quan en cau, roina o roineja.'], ['Plovisquejar', 'Ploure poc i amb gotes petites. També es diu plovinejar.'],
      ] },
      { h2: 'Quan ja cal paraigua', words: [
        ['Ruixat', 'Pluja de curta durada: ve, mulla i se\'n va.'], ['Xàfec', 'Pluja forta i sobtada, de les que t\'enxampen sense paraigua.'], ['Aiguat', 'Molta aigua i molt seguida.'], ['Tamborinada', 'Tempesta amb molts llamps i trons i, sovint, poca aigua.'], ['Calamarsa', 'Trossets de gel que cauen amb la tempesta. Si són grossos, pedra.'], ['Ploure a bots i barrals', 'Ploure moltíssim. Un bot és un sac de cuir per portar vi, i un barral, un barril petit.', 'ploure-a-bots-i-barrals'],
      ], videos: ['escala-pluja'], products: ['ploure-a-bots-i-barrals', 'aixopluc'] },
      { h2: 'I quan para', words: [
        ['Escampar', 'Marxar els núvols.'], ['Arc de Sant Martí', 'L\'arc de colors que surt quan plou i fa sol alhora.'], ['Aixopluc', 'El lloc on t\'esperes que passi. I també la persona.', 'aixopluc'], ['Bonança', 'El temps tranquil que ve després.', 'bonanca'],
      ] },
      { h2: 'Fred, de menys a més', words: [
        ['Fa fresqueta', 'Encara és agradable. Jaqueta fina.'], ['Fa fresca', 'Ja no ho és tant.'], ['Fa fred', 'Ho diu tothom a l\'ascensor.'], ['Fa rasca', 'Fa molt fred, dit en confiança.'], ['Fa un fred que pela', 'Fred intens, dels que es noten a la cara.'], ['Estar garratibat', 'Estar encarcarat de fred, que no et pots ni moure.'],
      ], videos: ['escala-fred'] },
      { h2: 'Tres refranys per mirar el cel', html: '<ul><li><strong>Cel rogent, pluja o vent.</strong> Si el cel es posa vermell, canviarà el temps.</li><li><strong>Cel a borreguets, aigua a canterets.</strong> Els núvols petits i rodons anuncien pluja.</li><li><strong>Si la Candelera plora, l\'hivern és fora; si la Candelera riu, l\'hivern és viu.</strong> Es mira el 2 de febrer.</li></ul><p>En tens més a la guia de <a href="/idees-de-regal/refranys-catalans/">refranys catalans</a>. I si al teu poble dieu la pluja d\'una altra manera, <a href="/la-teva-paraula/">explica\'ns-la</a>.</p>' },
    ],
  },
  {
    slug: 'embarbussaments-en-catala',
    title: 'Embarbussaments en català: 12 per trencar-s\'hi la llengua',
    metaTitle: 'Embarbussaments en català: 12 per jugar, amb vídeo',
    description: 'Setze jutges d\'un jutjat, en Pinxo i en Panxo, una polla xica, pica… Dotze embarbussaments en català, de fàcils a difícils, amb vídeos.',
    published: '2026-12-25',
    image: '/images/guies/embarbussaments.jpg',
    short: 'Embarbussaments en català',
    lead: 'Un embarbussament és una frase feta per encallar-s\'hi. Serveix per riure a taula, per escalfar la veu i per saber qui de la família té la llengua més ràpida. Van de menys a més: comença a poc a poc.',
    sections: [
      { h2: 'Per escalfar', words: [
        ['Plou poc', 'Plou poc, però pel poc que plou, plou prou.'], ['La Paula', 'Paula, para la taula, para-la bé, que el pare ja ve.'], ['Els tigres', 'Un tigre, dos tigres, tres tigres.'], ['El duc', 'Duc pa sec al sac, m\'assec on soc i el suco amb suc.'],
      ], videos: ['duc-pa-sec'] },
      { h2: 'Els clàssics', words: [
        ['Els setze jutges', 'Setze jutges d\'un jutjat mengen fetge d\'un penjat. Si el penjat es despengés, es menjaria els setze fetges dels setze jutges que l\'han jutjat.'], ['En Pinxo i en Panxo', 'En Pinxo va dir a en Panxo: «Vols que et punxi amb un punxó?». I en Panxo va dir a en Pinxo: «Punxa\'m, però a la panxa no».', 'pinxo'], ['El vesc', 'Visc al bosc i busco vesc, i visc del vesc que busco al bosc.'], ['La son', 'No sé què tinc, que a les cinc tinc son.'],
      ], videos: ['setze-jutges', 'pinxo-i-panxo'] },
      { h2: 'Nivell expert', words: [
        ['El deute', 'Si qui deu deu diu que deu deu, diu el que deu i deu el que diu.'], ['Els cards', 'Cards verds taquen, secs piquen.'], ['El cel', 'El cel està enrajolat, qui el desenrajolarà? El desenrajolador que el desenrajoli, bon desenrajolador serà.'], ['La polla xica', 'Una polla xica, pica, pellarica, camatorta i becarica va tenir sis polls xics, pics, pellarics, camatorts i becarics.'],
      ] },
      { h2: 'Tres maneres de jugar-hi', html: '<ul><li><strong>Qui s\'encalla, para taula.</strong> Funciona amb qualsevol edat.</li><li><strong>Tres vegades seguides.</strong> La primera surt. La tercera, no.</li><li><strong>L\'àudio.</strong> Envia\'n un per missatge i demana que te\'l tornin sense parar a respirar.</li></ul><p>Si et graves, etiqueta <a href="https://www.instagram.com/elglopet/" rel="noopener" target="_blank">@elglopet</a>.</p>' },
      { h2: 'Per què costen tant?', html: `<p>Perquè ajunten sons que es fan gairebé al mateix lloc de la boca: la <em>tj</em> de «jutjat» i la <em>tz</em> de «setze», o la <em>nx</em> i la <em>p</em> d'en Pinxo i en Panxo. Quan vas de pressa, la llengua fa drecera.</p>${JUGA}`, products: ['pinxo', 'xerraire', 'bocamoll'] },
    ],
  },
  {
    slug: 'costums-catalans-d-hivern',
    title: 'Costums catalans d\'hivern: del tortell de Reis a la crema de Sant Josep',
    metaTitle: 'Costums catalans d\'hivern: Reis, Tres Tombs, Candelera',
    description: 'Per què es paga el tortell de Reis, d\'on ve el nom dels Tres Tombs, què diu la Candelera, qui és la Vella Quaresma i per què es menja crema per Sant Josep.',
    published: '2026-12-25',
    image: '/images/guies/costums.jpg',
    short: 'Costums catalans d\'hivern',
    lead: 'De gener a març hi ha una festa cada dues setmanes, i gairebé totes es mengen. Aquí tens cinc costums explicats en un minut, amb la data d\'aquest any.',
    sections: [
      { h2: 'El tortell de Reis (6 de gener)', html: '<p>Dins del tortell hi ha dues sorpreses: una figureta de rei i una fava. Qui troba el rei porta la corona. Qui troba la fava paga el tortell. I cada any hi ha algú que mastega molt a poc a poc i diu que no ha trobat res.</p>', videos: ['tortell-de-reis'] },
      { h2: 'Els Tres Tombs (Sant Antoni, 17 de gener)', html: '<p>Sant Antoni Abat és el patró dels animals domèstics. Aquell dia els animals de càrrega no treballaven: els portaven a beneir i feien tres voltes, <em>tres tombs</em>, a l\'església o a la imatge del sant. A Barcelona la cavalcada està documentada almenys des del 1825. Avui hi van cavalls, gossos, gats i algun conill despistat.</p>', videos: ['tres-tombs'] },
      { h2: 'La Candelera (2 de febrer)', html: '<p>«Si la Candelera plora, l\'hivern és fora; si la Candelera riu, l\'hivern és viu.» Plorar vol dir ploure, i riure, fer sol. No és una ciència exacta, però fa segles que ho mirem per la finestra.</p>', videos: ['candelera'] },
      { h2: 'Dijous Gras i la Vella Quaresma (4 i 10 de febrer del 2027)', html: '<p>Dijous Gras és el dia de la truita, la botifarra d\'ou i la coca de llardons. Sis dies després, Dimecres de Cendra, comença la Quaresma. A moltes cases i escoles es penja la <em>Vella Quaresma</em>: una àvia amb set cames, una per setmana, i un bacallà a la mà. Cada setmana se n\'hi treu una. Quan no n\'hi queda cap, és Pasqua.</p>', videos: ['escala-menjar', 'vella-quaresma'] },
      { h2: 'La crema de Sant Josep (19 de març)', html: '<p>La crema catalana també es diu <em>crema de Sant Josep</em>, perquè es feia per la seva festa, quan gairebé a cada casa hi havia un Josep, una Josepa o un Pep. Llet, ous, sucre, llimona, canyella i paciència. I al final, el crac.</p>', videos: ['crema'] },
      { h2: 'I ara ve Sant Jordi', html: `<p>Després de la crema, la data següent és el 23 d'abril. Si vols regalar alguna cosa més que el llibre i la rosa, mira les <a href="/idees-de-regal/regals-de-sant-jordi-en-catala/">idees per a Sant Jordi</a>.</p>${JUGA}`, products: ['caliu', 'niu', 'solell', 'tros-de-pa'] },
    ],
  },
];
