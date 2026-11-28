/* Avsnittssidan V. Repetition – universum (Fysik · Kraft och rörelse), med texterna A Universums uppbyggnad och
 * B Solsystemet och människan, en bok per text och nivå (arbetsorder 41, 2026-11-26). Byggd som repetitionen VI (titeln
 * "Repetition", omslaget "Repetition: {text}") med samma kod. Inga djupdykningar. Bara data; motorn är bokskal/. Fälten
 * beskrivs i Fysik/README.md. */
Bok.delkapitel({
  id: 'fysik-universum-repetition',          // nyckeln för det eleven sparat (sida, nivå) – byt det aldrig
  amne: 'Fysik',
  smulor: [{ text: 'Fysik', href: '../../index.html' },            // brödsmulorna länkar till startsidan
           { text: 'Kraft och rörelse', href: '../index.html' }], // och till kapitelindexet
  nummer: 5,                                 // brödsmulan "5. Repetition" och etiketten "Avsnitt V"
  titel: 'Repetition',
  undertitel: 'universum',                   // bannerns rad: "— universum —"
  overrad: 'Fysik · Kraft och rörelse',       // över titeln på bokens första sida
  upphov: { namn: 'Joachim Björkman', ar: 2026 },
  kapitel: '../kapitel.js',                  // kapitlets gemensamma data: omslaget (överrad, titel, illustration)
  omslag: { undertitel: 'Repetition: {text}' },   // omslagets undertitel; {text} blir textens namn

  // Texterna A och B: var och en en egen bok per nivå, i innehall/<text-id>/<nivå>.js. id är nyckeln för det eleven
  // sparat – byt det aldrig. Källan till A: kallor/kap3/V-A-Repetition-Universums-uppbyggnad-alla-nivaer-v5.md, omvandlad
  // av verktyg/kap3-omvandlare.js --text una; till B: kallor/kap3/V-B-Repetition-Solsystemet-och-manniskan-alla-nivaer-v3.md,
  // --text unb. Ingen ruta "Vill du gå vidare?" (raderna i verktyg/vidare-rutor.js saknar avsnitt).
  texter: [
    { id: 'universums-uppbyggnad', titel: 'Universums uppbyggnad' },
    { id: 'solsystemet-och-manniskan', titel: 'Solsystemet och människan' }
  ],

  // Nivåerna är plattformens (📗 Enkel · 📘 Standard · 📕 Fördjupning).
  nivaer: [
    { id: 'enkel', namn: 'Enkel', ikon: '📗' }, { id: 'standard', namn: 'Standard', ikon: '📘' },
    { id: 'fordjupning', namn: 'Fördjupning', ikon: '📕' }
  ],

  // Plattformens hjälpmedel. Utan adress är de synliga, märkta "kommer" och inte klickbara (inga föreläsningar,
  // musikvideor eller djupdykningar ännu, arbetsorder 41).
  hjalpmedel: {
    forelasning:    { href: null },
    musikvideo:     { href: null },
    ova:            { href: null },
    sjalvskattning: { href: null },
    begreppslista:  { href: null },
    elevbok:        { href: null }
  }
});
