// Figurerna till kapitel 2 Ljud och ljus, IV D Det elektromagnetiska spektrumet (verktyg/kap3-omvandlare.js --text 2ivd): [{ borjar, figurer }].
// Arbetsorder 40 (2026-11-26). Figurtypen ljus i bokskal/figurer.js med avsnitt IV:s egna lägen (id:t i texten är källans).
// Varje [BILD …]-rad är specifikationen, bildtexterna är skrivna här. Strålar som visar vägen är #c2410c; där färgen är
// poängen ritas ljuset i spektralfärgerna (--spektrum-*, färgregeln 2026-11-26).
const fig = (nr, lage, bildtext) => ({ borjar: `[BILD ${nr}:`, figurer: [{ id: 'bild-' + nr.toLowerCase(), typ: 'figur', namn: 'ljus', lage, bildtext }] });
module.exports = [
  // struktur: logaritmisk axel, synligt ljus 380–750 nm i spektralfärger, pilarna mot kort våglängd
  fig('D1', 'em-spektrum', 'Synligt ljus är bara en smal del av spektrumet. Våglängden står på en logaritmisk skala, där varje steg åt höger är tio gånger längre.'),
  // struktur: samma amplitud, energin i proportion till frekvensen
  fig('D2', 'foton-energi', 'Ju kortare våglängden är, desto högre är frekvensen och desto mer energi har varje foton.'),
  // förlopp: kontrolltermometern i skuggan, högst utanför det röda
  fig('D3', 'herschel', 'Termometern utanför det röda visade högst temperatur. Där fanns strålning som inte syns, infraröd strålning.'),
  // förlopp: UV in (kort våg, streckad), synligt blått ut (längre våg)
  fig('D4', 'fluorescens', 'Ett fluorescerande ämne tar upp UV-strålning och skickar ut ljus med längre våglängd, som syns.'),
  // förlopp: detektorn och bilden i två steg
  fig('D5', 'rontgen', 'Benen stoppar mer av röntgenstrålningen än den mjuka vävnaden, så de blir ljusa på bilden.'),
  // struktur: streckad ungefärlig gräns i den kortvågiga delen av UV
  fig('D6', 'jonisering-grans', 'Gränsen mellan joniserande och icke-joniserande strålning går i den kortvågiga delen av UV, och den är inte skarp.'),
  // struktur: vitt, enfärgat och laserljus
  fig('D7', 'laser-vagor', 'I laserljus har vågorna samma våglängd, går åt samma håll och svänger i takt.'),
  // struktur: ljusa och mörka band, ljust i mitten
  fig('D8', 'dubbelspalt', 'Där vågorna från de två springorna förstärker varandra blir det ljust, och där de tar ut varandra blir det mörkt.'),
  // struktur: många röda fotoner, inga elektroner; några få UV-fotoner, elektroner
  fig('D9', 'fotoeffekt', 'Det är energin i varje foton som avgör om elektroner lossnar, inte hur många fotoner som träffar.')
];
