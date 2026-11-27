/* Avsnittssida IV. Ljus vi ser och ljus vi inte ser, text C: Färger – nivån fordjupning (📕).
 * Arbetsorder 40 (2026-11-26): kallor/kap2/Kap2-IV-C-Farger-alla-nivaer-v3.md (# 📕 FÖRDJUPNING), införd ordagrant i
 * strömformatet av verktyg/kap3-omvandlare.js --text 2ivc: ## = avsnitt, ### = rubrik, ett stycke = ett textblock,
 * "Det här lär du dig:" = liten rubrik utan kolon. Tilläggen enligt kapitlets norm: rutan "Så bläddrar du" sist i
 * Inledningen och länkblocket sist i det sista numrerade avsnittet och i Sammanfattningen (ingen ruta "Vill du gå
 * vidare?": ordern). [BILD …] står som kommentar, med figuren efter (kap2-figurer-ivc.js).
 */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Ljusets färger berättar saker' },
        { typ: 'text', text: 'I Standard lärde du dig att färgen hänger ihop med våglängden. Här ska du se att det förklarar varför himlen är blå, varför solen blir röd när den går ned och varför månen kan bli kopparröd. Du får också veta varför det ibland syns två regnbågar, och hur forskare kan säga vad en stjärna består av utan att någonsin ha varit där.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'varför himlen är blå och solnedgången röd',
          'varför månen blir röd vid en total månförmörkelse',
          'hur en dubbel regnbåge uppstår',
          'vad spektrallinjer är och hur de används'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'himlen-och-solnedgangen', titel: 'Himlen och solnedgången',
      block: [
        { typ: 'rubrik', text: 'Kortare våglängder sprids mer' },
        { typ: 'text', text: 'Luften består av mycket små molekyler, mycket mindre än ljusets våglängd. När solljus träffar dem sprids en liten del av ljuset åt alla håll. Det kallas *Rayleighspridning|rayleighspridning*. Kort våglängd sprids mycket mer än lång: blått ljus kring 450 nm sprids ungefär fem gånger så mycket som rött kring 700 nm. När du tittar upp mot himlen en klar dag ser du det spridda ljuset, som kommer från alla håll, och det är mest blått. Därför är himlen blå. Att den inte ser violett ut fast violett sprids ännu mer beror på att solljuset innehåller mindre violett och att ögat är mindre känsligt för det. På månen, där det inte finns någon luft, är himlen svart mitt på dagen.' },
        { typ: 'rubrik', text: 'Solnedgången är röd' },
        { typ: 'text', text: 'När solen står lågt måste ljuset gå en mycket längre väg genom luften innan det når dig. Längs vägen sprids en större andel av det blå ljuset bort åt sidorna. Det som blir kvar i den raka strålen är mest gult, orange och rött ljus. Därför kan solen se orange eller röd ut och färga molnen när den går ned.' },
        // [BILD C8: solljus mitt på dagen och vid solnedgång, jämförelse sida vid sida, strukturfigur: jorden med ett tunt luftlager. Vänster – solen högt, kort väg genom luften, lite blått sprids åt sidan, solen vit eller gul, himlen blå, namn "mitt på dagen" · höger – solen vid horisonten, lång väg genom luften, nästan allt blått sprids bort längs vägen, kvar når rött ljus betraktaren, namn "solnedgång". Inte i skala]
        { id: 'bild-c8', typ: 'figur', namn: 'ljus', lage: 'solnedgang', bildtext: 'Vid solnedgången går ljuset en längre väg genom luften, och nästan allt blått sprids bort innan ljuset når dig. Figuren är inte i skala.' },
        { typ: 'rubrik', text: 'Den röda månen' },
        { typ: 'text', text: 'I texten om ljus och seende läste du att månen blir rödaktig vid en total månförmörkelse. Då står jorden mellan solen och månen, och månen är helt i jordens helskugga, och inget solljus borde nå fram. Men jordens atmosfär böjer av en del av solljuset in i jordens skugga. Det ljuset har gått en lång väg genom luften, precis som ljuset vid solnedgången, och har förlorat det mesta av sitt blå. Det som når månen är rött. Man kan säga att månen lyses upp av alla jordens solnedgångar och soluppgångar på en gång.' }
      ]
    },
    {
      id: 'dubbel-regnbage', titel: 'Dubbel regnbåge',
      block: [
        { typ: 'rubrik', text: 'Två reflektioner ger en andra båge' },
        { typ: 'text', text: 'Ibland syns en svagare regnbåge utanför den vanliga, ungefär 51 grader från punkten motsatt solen. Den uppstår av ljus som reflekteras två gånger inne i dropparna innan det går ut. Vid varje reflektion inne i droppen reflekteras bara en del av ljuset, och resten går ut ur droppen. Efter två reflektioner finns därför mindre ljus kvar, och den yttre bågen blir svagare. Den extra reflektionen vänder också färgordningen. I den inre bågen är rött ytterst, i den yttre är rött innerst. Mellan bågarna är himlen tydligt mörkare, eftersom dropparna där skickar mycket lite ljus mot ögat längs de vägar som bildar de två bågarna. Det mörka området kallas Alexanders mörka band.' }
      ]
    },
    {
      id: 'spektrallinjer', titel: 'Spektrallinjer',
      block: [
        { typ: 'rubrik', text: 'Varje ämne har sitt streckmönster' },
        { typ: 'text', text: 'Ett glödande fast ämne, som tråden i en glödlampa, ger ett sammanhängande spektrum, ett *kontinuerligt spektrum*. Men om man tillför energi till en tunn gas, till exempel med elektricitet, så att den lyser, och låter ljuset gå genom ett prisma blir det inget sammanhängande spektrum, utan några skarpa färgade linjer. Det kallas ett *emissionsspektrum*. Varje grundämne har sitt eget mönster av linjer, ungefär som en streckkod. Natrium lyser till exempel med två tätt liggande gula linjer, och det är därför de gamla gatlamporna var gula. Det kommer av att elektronerna i atomerna bara kan ha vissa bestämda energier. När en elektron går över till en lägre energi skickas skillnaden ut som ljus med en bestämd våglängd. Åt andra hållet kan atomen ta upp, absorbera, ljus med just de våglängderna, och då går elektronen till en högre energi.' },
        { typ: 'rubrik', text: 'Stjärnornas streckkod' },
        { typ: 'text', text: 'Solljuset ger ett nästan sammanhängande spektrum, men tittar man noga finns där hundratals tunna mörka linjer. De uppstår när gaserna i solens yttre lager absorberar just de våglängder som deras atomer själva skulle skicka ut. Ett spektrum med mörka linjer kallas ett *absorptionsspektrum*. Genom att jämföra linjerna med mönstren från olika grundämnen kan man se vad solen och andra stjärnor består av. År 1868 hittade man linjer i solens spektrum som inte stämde med något känt ämne. Det nya grundämnet fick namnet helium, efter det grekiska ordet för sol. Först nästan 30 år senare hittade man helium på jorden.' },
        // [BILD C9: spektrallinjer, strukturfigur i tre rader: överst ett sammanhängande spektrum från violett till rött, namn "kontinuerligt spektrum: glödande fast ämne" · i mitten samma band nästan svart med några skarpa ljusa linjer, namn "emissionsspektrum: lysande tunn gas" · nederst ett sammanhängande spektrum med mörka linjer på exakt samma ställen som de ljusa linjerna, namn "absorptionsspektrum: samma gas framför ett glödande ämne". Principbild med ett enda påhittat grundämne, inte ett uppmätt spektrum]
        { id: 'bild-c9', typ: 'figur', namn: 'ljus', lage: 'spektrallinjer', bildtext: 'En gas skickar ut och tar upp ljus med exakt samma våglängder. Linjerna hör till ett påhittat ämne.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Luftens molekyler sprider kort våglängd mycket mer än lång, Rayleighspridning. Därför är himlen blå.',
          'Vid solnedgången går ljuset en lång väg genom luften, det blå sprids bort och solen ser röd ut.',
          'Vid en total månförmörkelse lyses månen upp av rött ljus som böjts av i jordens atmosfär.',
          'En yttre regnbåge uppstår av två reflektioner i dropparna. Den är svagare och har omvänd färgordning.',
          'Ett glödande fast ämne ger ett kontinuerligt spektrum.',
          'En lysande tunn gas ger ett emissionsspektrum med ljusa linjer. Samma gas framför ett glödande ämne ger ett absorptionsspektrum med mörka linjer på samma ställen.',
          'Varje grundämne har sitt eget mönster av spektrallinjer. Med dem kan man se vad stjärnor består av. Helium upptäcktes i solen innan det hittades på jorden.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
