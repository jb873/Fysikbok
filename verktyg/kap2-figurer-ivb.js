// Figurerna till kapitel 2 Ljud och ljus, IV B Optiska instrument (verktyg/kap3-omvandlare.js --text 2ivb): [{ borjar, figurer }].
// Arbetsorder 40 (2026-11-26). Figurtypen ljus i bokskal/figurer.js med avsnitt IV:s egna lägen (id:t i texten är källans).
// Varje [BILD …]-rad är specifikationen, bildtexterna är skrivna här. Strålar som visar vägen är #c2410c; där färgen är
// poängen ritas ljuset i spektralfärgerna (--spektrum-*, färgregeln 2026-11-26).
const fig = (nr, lage, bildtext) => ({ borjar: `[BILD ${nr}:`, figurer: [{ id: 'bild-' + nr.toLowerCase(), typ: 'figur', namn: 'ljus', lage, bildtext }] });
module.exports = [
  // struktur: större vinkel med lupp
  fig('B1', 'lupp-vinkel', 'Med luppen kan frimärket vara mycket närmare ögat. Vinkeln blir större, och bilden på näthinnan blir större. Brytningen är ritad förenklat i linsens mitt.'),
  // förlopp: objektivets bild verklig och upp och ned, okularet förstorar, slutbilden upp och ned
  fig('B2', 'mikroskop', 'Objektivet gör en förstorad bild som är upp och ned, och okularet förstorar den bilden en gång till. Brytningen är ritad förenklat i linsens mitt.'),
  // förlopp: knippena parallella in, bilden upp och ned nära F
  fig('B3', 'kikare', 'Objektivet samlar ljuset till en liten bild som är upp och ned, och okularet förstorar den som en lupp. Brytningen är ritad förenklat i linsens mitt.'),
  // struktur: fyra totalreflexer i prismorna
  fig('B4', 'prismakikare', 'I prismorna totalreflekteras ljuset fyra gånger. Prismorna är ritade i samma plan, förenklat.'),
  // förlopp: konkav spegel längst ned, plan spegel i 45°, okularet på sidan
  fig('B5', 'spegelteleskop', 'Den konkava spegeln samlar ljuset, och en liten plan spegel för ut det genom rörets sida till okularet.'),
  // struktur: strålarna korsar varandra i objektivet, bilden upp och ned på sensorn
  fig('B6', 'kamera', 'Objektivet gör en bild som är upp och ned på bildsensorn. Bländaren avgör hur mycket ljus som kommer in, och slutaren hur länge.'),
  // tabell: bokens tabellblock på bildens plats, i samma stil som III A6 (id:t som figurernas, så att ordagrant.js hoppar över den)
  { borjar: '[BILD B7:', figurer: [{ id: 'bild-b7', typ: 'tabell', rubriker: ['Del', 'Kameran', 'Ögat'],
    rader: [['Bryter ljuset', 'objektivet', 'hornhinnan och linsen'], ['Släpper in lagom mycket ljus', 'bländaren', 'pupillen'], ['Tar emot bilden', 'bildsensorn', 'näthinnan'],
            ['Ställer in skärpan', 'flyttar linsen', 'ändrar linsens form'], ['Bilden är', 'upp och ned', 'upp och ned']] }] },
  // stapeldiagram i samma skala, neutral färg
  fig('B8', 'oppningar', 'Öppningen i Galileis kikare och Newtons teleskop var några centimeter. James Webbs spegel är 6,5 meter, nästan fyra gånger så lång som en människa.')
];
