// Figurerna till V B Repetition: solsystemet och människan (verktyg/kap3-omvandlare.js --text unb): [{ borjar, figurer }].
// Arbetsorder 41 (2026-11-26). Figurtypen universum i bokskal/figurer.js (ny); varje [BILD …]-rad är specifikationen,
// bildtexterna är skrivna här. Det som inte är i skala säger bildtexten. Kraftpilar guld, solljus som strålar #c2410c,
// UV som en streckad violett våg (som IV D4).
const fig = (nr, lage, bildtext) => ({ borjar: `[BILD ${nr}:`, figurer: [{ id: 'bild-' + nr.toLowerCase(), typ: 'figur', namn: 'universum', lage, bildtext }] });
module.exports = [
  // struktur: planeterna i ordning, diametrarna i samma skala
  fig('B1', 'planeter', 'Planeternas storlekar är ungefär rätt i förhållande till varandra, men avstånden är inte i skala.'),
  // tabell: bokens tabellblock på bildens plats, i samma stil som IV B7 (id:t som figurernas, så att ordagrant.js hoppar över den)
  // I två tabellblock (stenplaneterna, jätteplaneterna): som ett block var tabellen 110 % av sidhöjden, och motorn delar
  // aldrig ett block (arbetsorder 41). Raderna och orden är källans.
  { borjar: '[BILD B2:', figurer: [{ id: 'bild-b2', typ: 'tabell', rubriker: ['Planet', 'Typ', 'Kännetecken'],
    rader: [['Merkurius', 'stenplanet', 'minst, nästan ingen atmosfär, +430 °C på dagen och −180 °C på natten'],
            ['Venus', 'stenplanet', 'hetast, ca 465 °C under tjock koldioxidatmosfär, den ljusstarkaste planeten på himlen'],
            ['Jorden', 'stenplanet', 'den enda kända planeten med liv och flytande vatten på ytan, en måne'],
            ['Mars', 'stenplanet', 'röd av järnoxid, Olympus Mons är solsystemets högsta vulkan, två månar']] },
    { id: 'bild-b2-jatteplaneter', typ: 'tabell', rubriker: ['Planet', 'Typ', 'Kännetecken'],
    rader: [['Jupiter', 'gasjätte', 'störst, Stora röda fläcken är en storm'], ['Saturnus', 'gasjätte', 'tydligast ringar, flest månar'],
            ['Uranus', 'isjätte', 'ligger på sidan, axeln lutar ca 98°'], ['Neptunus', 'isjätte', 'blå, solsystemets starkaste vindar']] }] },
  // struktur: två världsbilder
  fig('B3', 'varldsbilder', 'I den geocentriska världsbilden står jorden i mitten, i den heliocentriska solen. Avstånden är inte i skala.'),
  // struktur: månen i åtta lägen, alla faser med namn
  fig('B4', 'manfaser8', 'Månen är alltid belyst på den halva som är vänd mot solen. Inte i skala.'),
  // struktur: jordaxeln lutar lika mycket och åt samma håll i alla fyra lägena
  fig('B5', 'arstider4', 'Jordaxeln lutar åt samma håll hela året. Avstånden och storlekarna är inte i skala.'),
  // jämförelse: lika breda knippen, rakt och snett
  fig('B6', 'solvinkel', 'Samma solljus sprids över en större yta när det kommer snett.'),
  // struktur: magnetfältet och atmosfären
  fig('B7', 'jordens-skydd', 'Magnetfältet leder bort laddade partiklar, och atmosfären stoppar det mesta av UV. Inte i skala.'),
  // förlopp, steg 1–4
  fig('B8', 'polarsken', 'Polarsken uppstår när partiklar från solen krockar med atomer och molekyler högt upp i atmosfären. Inte i skala.'),
  // struktur: två förmörkelser, kärnskugga och halvskugga
  fig('B9', 'formorkelser', 'Vid en månförmörkelse står jorden i mitten, vid en solförmörkelse månen. Inte i skala.'),
  // förlopp, steg 1–5, luftmotståndet bortses från
  fig('B10', 'kanon5', 'Med rätt fart faller kulan runt jorden hela tiden. Luftmotståndet bortses från, och figuren är inte i skala.'),
  // struktur: tre guldpilar, längst närmast månen
  fig('B11', 'tidvatten', 'Månen drar mest i den sida av jorden som är närmast månen. Vattnets upphöjning är kraftigt överdriven, inte i skala.'),
  // struktur: kraft och motkraft på två olika föremål
  fig('B12', 'raket', 'Kraften och motkraften är lika stora och verkar på olika föremål, gaserna och raketen.')
];
