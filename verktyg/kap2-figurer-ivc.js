// Figurerna till kapitel 2 Ljud och ljus, IV C Färger (verktyg/kap3-omvandlare.js --text 2ivc): [{ borjar, figurer }].
// Arbetsorder 40 (2026-11-26). Figurtypen ljus i bokskal/figurer.js med avsnitt IV:s egna lägen (id:t i texten är källans).
// Varje [BILD …]-rad är specifikationen, bildtexterna är skrivna här. Strålar som visar vägen är #c2410c; där färgen är
// poängen ritas ljuset i spektralfärgerna (--spektrum-*, färgregeln 2026-11-26).
const fig = (nr, lage, bildtext) => ({ borjar: `[BILD ${nr}:`, figurer: [{ id: 'bild-' + nr.toLowerCase(), typ: 'figur', namn: 'ljus', lage, bildtext }] });
module.exports = [
  // förlopp: violett bryts mest, mot normalen in och från normalen ut
  fig('C1', 'prisma-steg', 'Violett ljus bryts mest och rött minst. Strålarna i prismat och efter det är ritade i sina färger.'),
  // struktur: bandet 380–750 nm, våglängdsaxel och namn
  fig('C2', 'synligt-band', 'Violett ljus har kortast våglängd, ungefär 380 nm, och rött längst, ungefär 750 nm.'),
  // förlopp: in, mot baksidan, ut; 42° och 40° från punkten mitt emot solen
  fig('C3', 'regnbage', 'Rött ljus når ögat från droppar ungefär 42° från punkten mitt emot solen, violett från droppar ungefär 40° därifrån. Strålarna efter droppen är ritade i sina färger, och i den förstorade droppen är skillnaden mellan färgerna överdriven.'),
  // struktur: den röda ytan svart i blått ljus
  fig('C4', 'rod-yta', 'En röd yta reflekterar rött ljus och tar upp de andra färgerna. I blått ljus finns inget rött att reflektera, och ytan ser svart ut.'),
  // struktur: bara rött genom filtret
  fig('C5', 'rott-filter', 'Ett rött filter släpper främst igenom rött ljus. De andra färgerna tas upp av filtret.'),
  // struktur: additiv och subtraktiv blandning
  fig('C6', 'fargblandning', 'Ljus blandas additivt: alla tre färgerna tillsammans ger vitt. Målarfärg blandas subtraktivt: alla tre tillsammans ger nästan svart.'),
  // förlopp: skuggorna cyan, magenta och gul
  fig('C7', 'fargade-skuggor', 'Där en lampa skyms når ljuset från de två andra väggen: utan rött blir skuggan cyan, utan grönt magenta och utan blått gul.'),
  // struktur: kort och lång väg genom luften, inte i skala
  fig('C8', 'solnedgang', 'Vid solnedgången går ljuset en längre väg genom luften, och nästan allt blått sprids bort innan ljuset når dig. Figuren är inte i skala.'),
  // struktur: emissions- och absorptionslinjerna på samma våglängder
  fig('C9', 'spektrallinjer', 'En gas skickar ut och tar upp ljus med exakt samma våglängder. Linjerna hör till ett påhittat ämne.')
];
