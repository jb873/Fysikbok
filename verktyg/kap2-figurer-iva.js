// Figurerna till kapitel 2 Ljud och ljus, IV A Ögat och synen (verktyg/kap3-omvandlare.js --text 2iva): [{ borjar, figurer }].
// Arbetsorder 40 (2026-11-26). Figurtypen ljus i bokskal/figurer.js med avsnitt IV:s egna lägen (id:t i texten är källans).
// Varje [BILD …]-rad är specifikationen, bildtexterna är skrivna här. Strålar som visar vägen är #c2410c; där färgen är
// poängen ritas ljuset i spektralfärgerna (--spektrum-*, färgregeln 2026-11-26).
const fig = (nr, lage, bildtext) => ({ borjar: `[BILD ${nr}:`, figurer: [{ id: 'bild-' + nr.toLowerCase(), typ: 'figur', namn: 'ljus', lage, bildtext }] });
module.exports = [
  // struktur: elva namn; gula fläcken mitt emot linsen, blinda fläcken där synnerven går ut
  fig('A1', 'ogat-delar', 'Ögat i genomskärning. Gula fläcken ligger mitt emot linsen, och blinda fläcken där synnerven går ut.'),
  // förlopp: strålarna korsar varandra inne i ögat, bilden upp och ned; signaler längs synnerven
  fig('A2', 'ogat-bild', 'Strålarna från trädets topp och fot korsar varandra i ögat, så bilden på näthinnan blir upp och ned. Hjärnan tolkar signalerna så att vi upplever världen rättvänd.'),
  // struktur: linsen tunn för långt, rundare för nära; muskeln och trådarna
  fig('A3', 'ackommodation', 'När du tittar på något nära drar muskeln ihop sig, trådarna slaknar, och linsen blir rundare och bryter mer.'),
  // struktur: liten pupill i starkt ljus, stor i svagt
  fig('A4', 'pupillen', 'Pupillen är liten i starkt ljus och stor i svagt ljus.'),
  // struktur: krysset och pricken ca 8 cm isär i en Chromebook
  fig('A5', 'blinda-flacken', 'På en Chromebook är det ungefär 8 cm mellan krysset och pricken. På en mindre skärm blir avståndet kortare, och då försvinner pricken när ögat är närmare skärmen.'),
  // struktur: närsynt (framför, konkav lins) och översynt (bakom, konvex lins)
  fig('A6', 'synfel-fyra', 'Ett närsynt öga är lite för långt och rättas med en konkav lins. Ett översynt öga är lite för kort och rättas med en konvex lins.'),
  // struktur: i luft, under vatten och med simglasögon
  fig('A7', 'hornhinnan-vatten', 'Under vatten bryter hornhinnan nästan inte alls, eftersom vattnet och hornhinnan har nästan samma optiska täthet.'),
  // diagram: tre kurvor med topp vid 420, 530 och 560 nm, i spektralfärger
  fig('A8', 'tappar', 'De tre sorternas tappar är känsligast för olika våglängder. Kurvorna för de grönkänsliga och de rödkänsliga tapparna överlappar mycket.'),
  // förlopp: pennan sedd från två vinklar
  fig('A9', 'stereo', 'Ögonen ser pennan från lite olika håll, och hjärnan använder skillnaden mellan bilderna för att uppleva avståndet.')
];
