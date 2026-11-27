/* Avsnittssida IV. Ljus vi ser och ljus vi inte ser (Fysik · Ljud och ljus), med texterna A Ögat och synen, B Optiska
 * instrument, C Färger och D Det elektromagnetiska spektrumet, en bok per text och nivå (arbetsorder 40, 2026-11-26).
 * Byggd som avsnitt III. Inga djupdykningar än: rubriken "Vill du veta mer?" står inte förrän det finns kort (motorns
 * norm). Bara data; motorn är bokskal/. Fälten beskrivs i Fysik/README.md. */
Bok.delkapitel({
  id: 'fysik-ljus-vi-ser-och-inte-ser',            // nyckeln för det eleven sparat (sida, nivå) – byt det aldrig
  amne: 'Fysik',
  smulor: [{ text: 'Fysik', href: '../../index.html' },            // brödsmulorna länkar till startsidan
           { text: 'Ljud och ljus', href: '../index.html' }],      // och till kapitelindexet
  nummer: 4,                                 // brödsmulan "4. Ljus vi ser och ljus vi inte ser" och etiketten "Avsnitt IV"
  titel: 'Ljus vi ser och ljus vi inte ser',
  undertitel: 'ögat och synen, optiska instrument, färger och det elektromagnetiska spektrumet',  // bannerns rad: kapitelindexets beskrivning av IV
  overrad: 'Fysik · Ljud och ljus',           // över titeln på bokens första sida
  upphov: { namn: 'Joachim Björkman', ar: 2026 },
  kapitel: '../kapitel.js',                  // kapitlets gemensamma data: omslaget (överrad, titel, illustration)

  // Texterna A–D: var och en en egen bok per nivå, i innehall/<text-id>/<nivå>.js. id är nyckeln för det eleven sparat –
  // byt det aldrig. Källorna: kallor/kap2/Kap2-IV-A…D-…-v2.md (C och D: -v3.md), omvandlade av verktyg/kap3-omvandlare.js --text 2iva … 2ivd.
  // Ingen ruta "Vill du gå vidare?" än (ordern; raderna i verktyg/vidare-rutor.js saknar avsnitt). Inga föreläsningar
  // eller musikvideor än (hjälpmedlen "kommer").
  texter: [
    { id: 'ogat-och-synen', titel: 'Ögat och synen' },
    { id: 'optiska-instrument', titel: 'Optiska instrument' },
    { id: 'farger', titel: 'Färger' },
    { id: 'elektromagnetiska-spektrumet', titel: 'Det elektromagnetiska spektrumet' }
  ],

  // Nivåerna är plattformens (📗 Enkel · 📘 Standard · 📕 Fördjupning).
  nivaer: [
    { id: 'enkel', namn: 'Enkel', ikon: '📗' }, { id: 'standard', namn: 'Standard', ikon: '📘' },
    { id: 'fordjupning', namn: 'Fördjupning', ikon: '📕' }
  ],

  // Plattformens hjälpmedel. Utan adress är de synliga, märkta "kommer" och inte klickbara.
  hjalpmedel: {
    forelasning:    { href: null },
    musikvideo:     { href: null },
    ova:            { href: null },
    sjalvskattning: { href: null },
    begreppslista:  { href: null },
    elevbok:        { href: null }
  }
});
