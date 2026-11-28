// Figurerna till V A Repetition: universums uppbyggnad (verktyg/kap3-omvandlare.js --text una): [{ borjar, figurer }].
// Arbetsorder 41 (2026-11-26). Figurtypen universum i bokskal/figurer.js (ny); varje [BILD …]-rad är specifikationen,
// bildtexterna är skrivna här. Det som inte är i skala säger bildtexten. Kraftpilar guld som i hela kapitlet.
const fig = (nr, lage, bildtext) => ({ borjar: `[BILD ${nr}:`, figurer: [{ id: 'bild-' + nr.toLowerCase(), typ: 'figur', namn: 'universum', lage, bildtext }] });
module.exports = [
  // struktur: fem rader med namn och storlek
  fig('A1', 'skalor', 'Varje rad är mycket större än raden ovanför. Ritningarna är inte i skala.'),
  // förlopp, steg 1–7 längs en tidslinje
  fig('A2', 'big-bang', 'Från Big Bang till de första galaxerna. Tidslinjen är inte i skala.'),
  // förlopp, steg 1–3: samma prickar på ytan, avstånden växer
  fig('A3', 'ballong', 'Bara ballongens yta motsvarar universum. När ballongen blåses upp blir alla avstånd större.'),
  // förlopp: gemensam början 1–3 och två vägar, 4a–6a och 4b–6b
  fig('A4', 'livscykel', 'Massan avgör hur en stjärna dör. Storlekarna är inte i skala.'),
  // förlopp, steg 1–4: tre lika dippar med lika långt mellan
  fig('A5', 'passage', 'När planeten passerar framför stjärnan blir ljuset lite svagare, och dippen kommer igen varje varv. Storlekarna är inte i skala.'),
  // tabell: bokens tabellblock på bildens plats, i samma stil som IV B7 (id:t som figurernas, så att ordagrant.js hoppar över den)
  { borjar: '[BILD A6:', figurer: [{ id: 'bild-a6', typ: 'tabell', rubriker: ['Enhet', 'Så långt hinner ljuset', 'Exempel'],
    rader: [['Ljussekund', '300 000 km', 'månen ca 1,3 ljussekunder bort'], ['Ljusminut', '18 miljoner km', 'solen ca 8,3 ljusminuter bort'],
            ['Ljusår', 'ca 9 460 miljarder km', 'närmaste stjärnan, Proxima Centauri, 4,2 ljusår bort; Andromedagalaxen 2,5 miljoner ljusår bort']] }] },
  // struktur: två åtskilda rutor, krafterna på gasbiten och trycket i förstoring
  fig('A7', 'stjarna-balans', 'Gravitationen inåt och den resulterande tryckkraften utåt är lika stora, så gasen i stjärnan är i jämvikt. Gasbiten är förstorad i den högra rutan.'),
  // diagram med två kurvor
  fig('A8', 'rotationskurva', 'Stjärnorna långt ut i galaxen rör sig lika fort som de nära mitten. Då behövs mer massa än den vanliga materian.'),
  // struktur: kraft och motkraft på olika föremål
  fig('A9', 'vickar', 'Krafterna verkar på olika föremål och tar inte ut varandra. Stjärnans bana är förstorad för att synas.')
];
