/* Avsnittssida IV. Ljus vi ser och ljus vi inte ser, text B: Optiska instrument – nivån fordjupning (📕).
 * Arbetsorder 40 (2026-11-26): kallor/kap2/Kap2-IV-B-Optiska-instrument-alla-nivaer-v2.md (# 📕 FÖRDJUPNING), införd ordagrant i
 * strömformatet av verktyg/kap3-omvandlare.js --text 2ivb: ## = avsnitt, ### = rubrik, ett stycke = ett textblock,
 * "Det här lär du dig:" = liten rubrik utan kolon. Tilläggen enligt kapitlets norm: rutan "Så bläddrar du" sist i
 * Inledningen och länkblocket sist i det sista numrerade avsnittet och i Sammanfattningen (ingen ruta "Vill du gå
 * vidare?": ordern). [BILD …] står som kommentar, med figuren efter (kap2-figurer-ivb.js).
 */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Hur mycket och hur skarpt?' },
        { typ: 'text', text: 'I Standard lärde du dig hur instrumenten fungerar. Här får du räkna ut hur mycket de förstorar, och se varför förstoring inte är allt. Ett teleskop kan förstora en suddig bild hur mycket som helst, men den blir inte skarpare för det. Det som avgör hur små detaljer man kan se är något annat, och det förklarar varför astronomer bygger allt större teleskop och varför man har skickat teleskop ut i rymden.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur man räknar ut förstoringen för en lupp, en kikare och ett mikroskop',
          'varför stora teleskop både samlar mer ljus och ser skarpare',
          'vad som gör rymdteleskopen Hubble och James Webb speciella',
          'varför det finns en gräns för hur små detaljer ett ljusmikroskop kan visa'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'forstoring', titel: 'Att räkna förstoring',
      block: [
        { typ: 'rubrik', text: 'Luppen jämförs med närpunkten' },
        { typ: 'text', text: 'En lupps förstoring jämför hur stor saken ser ut genom luppen med hur stor den ser ut på jämförelseavståndet 25 centimeter. När ögat tittar avslappnat genom luppen gäller ungefär att förstoringen är 25 centimeter delat med luppens brännvidd.' },
        { typ: 'formel', uttryck: 'förstoring för en lupp ≈ 25 cm / f', forklaring: 'f luppens brännvidd i cm' },
        { typ: 'text', text: 'En lupp med brännvidden 5 cm förstorar alltså ungefär 25/5 = 5 gånger.' },
        { typ: 'rubrik', text: 'Kikarens förstoring är förhållandet mellan brännvidderna' },
        { typ: 'text', text: 'För en kikare eller ett teleskop är förstoringen objektivets brännvidd delat med okularets.' },
        { typ: 'formel', uttryck: 'förstoring för en kikare = f_objektiv / f_okular', forklaring: 'brännvidderna räknas utan minustecken, även för Galileis konkava okular' },
        { typ: 'exempel', rubrik: 'Förstoringen i ett teleskop', stycken: [
          ['Ett teleskop har ett objektiv med brännvidden 90 cm och ett okular med brännvidden 1,5 cm. Hur mycket förstorar det?'],
          ['Givet: f_objektiv = 90 cm, f_okular = 1,5 cm. Sökt: förstoringen.'],
          ['Lösning:',
           'förstoring = f_objektiv / f_okular = 90 cm / 1,5 cm = 60',
           'Svar: Teleskopet förstorar 60 gånger.']
        ] },
        { typ: 'text', text: 'Byter man till ett okular med kortare brännvidd ökar förstoringen. Därför har teleskop ofta flera okular att byta mellan. Siffrorna på en fältkikare, till exempel 8 × 42, betyder att den förstorar 8 gånger och att objektivet är 42 millimeter i diameter.' },
        { typ: 'text', text: 'För ett mikroskop multipliceras förstoringarna, som du såg i Standard: 40× gånger 10× blir 400×.' }
      ]
    },
    {
      id: 'stora-teleskop', titel: 'Stora teleskop',
      block: [
        { typ: 'rubrik', text: 'Större spegel ger mer ljus och skarpare bild' },
        { typ: 'text', text: 'Ett teleskops viktigaste mått är inte förstoringen, utan hur stor spegeln eller objektivet är. Det har två skäl. Det första är ljuset. En spegel med dubbla diametern har fyra gånger så stor yta och samlar fyra gånger så mycket ljus. Då syns svagare och mer avlägsna stjärnor och galaxer.' },
        { typ: 'text', text: 'Det andra är skärpan. Förmågan att skilja två detaljer som ligger nära varandra kallas *upplösningsförmåga*. Ljus är en vågrörelse, och när det går genom en öppning sprids det lite grann. Det kallas *diffraktion*. Därför blir en stjärna aldrig en helt skarp punkt, utan en liten suddig fläck. Ju större öppningen är, desto mindre blir fläcken, och desto bättre blir upplösningsförmågan: två stjärnor kan ligga närmare varandra och ändå synas som två. Att förstora en suddig fläck gör den bara till en större suddig fläck.' },
        { typ: 'rubrik', text: 'Teleskop i rymden' },
        { typ: 'text', text: 'Luften över jorden rör sig hela tiden och får stjärnorna att blinka, vilket gör bilderna suddigare. Den stoppar också mycket av den infraröda strålningen. Därför har man skickat teleskop ut i rymden. Rymdteleskopet Hubble har en spegel som är 2,4 meter i diameter och har tagit bilder sedan 1990. Rymdteleskopet James Webb, som skickades upp 2021, har en spegel som är 6,5 meter bred. Den är för stor för att få plats i en raket, så den består av 18 sexkantiga delar som vecklades ut i rymden. James Webb ser framför allt infraröd strålning, vilket du läser om i texten om det elektromagnetiska spektrumet. Med den kan man se några av de första galaxerna som bildades efter Big Bang.' },
        // [BILD B8: hur stor öppningen är, objektivlins eller spegel, stapeldiagram: Galileis kikare ca 0,04 m · Newtons teleskop ca 0,03 m · Hubble 2,4 m · James Webb 6,5 m, med en människa (1,7 m) som jämförelse vid sidan. Staplarna i neutral färg. Namn och mått vid varje stapel]
        { id: 'bild-b8', typ: 'figur', namn: 'ljus', lage: 'oppningar', bildtext: 'Öppningen i Galileis kikare och Newtons teleskop var några centimeter. James Webbs spegel är 6,5 meter, nästan fyra gånger så lång som en människa.' }
      ]
    },
    {
      id: 'mikroskopets-grans', titel: 'Mikroskopets gräns',
      block: [
        { typ: 'rubrik', text: 'Ljusets våglängd sätter en gräns' },
        { typ: 'text', text: 'Samma diffraktion sätter en gräns för mikroskopets upplösningsförmåga. Ett ljusmikroskop kan inte visa detaljer som är mycket mindre än ungefär en halv våglängd av ljuset, alltså runt 0,2 mikrometer. En bakterie, som är ungefär en mikrometer lång, går att se. De flesta virus är ungefär tio gånger mindre och kan inte urskiljas i ett vanligt ljusmikroskop. Mer förstoring hjälper inte, eftersom bilden bara blir större utan att fler detaljer blir synliga.' },
        { typ: 'rubrik', text: 'Elektronmikroskopet går förbi gränsen' },
        { typ: 'text', text: 'I ett *elektronmikroskop* används en stråle av elektroner i stället för ljus. Elektromagnetiska linser, som är byggda av magneter, styr och fokuserar elektronerna. Elektronerna beter sig som vågor med mycket kortare våglängd än ljus. Därför kan ett elektronmikroskop visa virus, delar av celler och till och med rader av enskilda atomer. Bilderna visas i gråskala, där ljusa och mörka områden motsvarar olika starka uppmätta signaler. Färgerna du ibland ser i sådana bilder är tillagda i efterhand.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En lupp förstorar ungefär 25 cm / f gånger. En kikare förstorar f_objektiv / f_okular gånger. I ett mikroskop multipliceras objektivets och okularets förstoring.',
          'Ett större teleskop samlar mer ljus och har bättre upplösningsförmåga, eftersom diffraktionen blir mindre. Dubbla diametern ger fyra gånger så mycket ljus.',
          'Rymdteleskop slipper luftens oro. Hubble har en spegel på 2,4 m, James Webb på 6,5 m och ser infrarött.',
          'Diffraktionen gör att ett ljusmikroskop inte kan visa detaljer mindre än ungefär 0,2 mikrometer. Ett elektronmikroskop använder elektroner med kortare våglängd och kan visa virus och atomer.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
