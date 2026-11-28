/* Avsnittssida V. Repetition: universum, text B: Solsystemet och människan – nivån fordjupning (📕).
 * Arbetsorder 41 (2026-11-26): kallor/kap3/V-B-Repetition-Solsystemet-och-manniskan-alla-nivaer-v3.md (# 📕 FÖRDJUPNING), införd ordagrant i
 * strömformatet av verktyg/kap3-omvandlare.js --text unb: ## = avsnitt, ### = rubrik, ett stycke = ett textblock,
 * "Det här lär du dig:" = liten rubrik utan kolon. Tilläggen enligt kapitlets norm: rutan "Så bläddrar du" sist i
 * Inledningen och länkblocket sist i det sista numrerade avsnittet och i Sammanfattningen (ingen ruta "Vill du gå
 * vidare?": ordern). [BILD …] står som kommentar, med figuren efter (kap3-figurer-unb.js).
 */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Samma krafter i rymden som på jorden' },
        { typ: 'text', text: 'Newton visade att samma lagar för kraft och rörelse gäller på jorden och i rymden. I den här fördjupningen använder du det du kan om tröghetslagen, gravitationen, tyngd, fritt fall och kraft och motkraft för att förklara varför planeterna går i banor, varför du skulle väga olika på olika himlakroppar, varför vi har ebb och flod, och hur en raket och en rymdstation fungerar.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'varför planeter och satelliter går i banor i stället för att falla rakt ned eller flyga iväg',
          'skillnaden mellan massa och tyngd på andra himlakroppar',
          'hur månens dragningskraft ger ebb och flod',
          'hur en raket kan accelerera i tomma rymden, och varför astronauter svävar'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'planetbanor', titel: 'Planetbanor',
      block: [
        { typ: 'rubrik', text: 'Tröghet och gravitation tillsammans' },
        { typ: 'text', text: 'Enligt tröghetslagen fortsätter ett föremål rakt fram med samma fart om den resulterande kraften på det är noll. Om solens gravitation plötsligt försvann skulle jorden därför fortsätta rakt ut i rymden. Om jorden i stället stod still skulle gravitationen dra den rakt in i solen. Men jorden har fart åt sidan, och gravitationen är den enda kraft som verkar på den. Gravitationen drar hela tiden mot solen och ändrar rörelsens riktning lite i varje ögonblick. Så blir det en bana runt solen.' },
        { typ: 'rubrik', text: 'Newtons kanon' },
        { typ: 'text', text: 'Newton förklarade det med ett tankeexperiment. Tänk dig en kanon på ett mycket högt berg:' },
        // [BILD B10: Newtons kanon i numrerade steg: luftmotståndet bortses från. 1 en kula skjuts ut vågrätt med låg fart och faller ned nära berget · 2 med högre fart landar den längre bort · 3 med ännu högre fart kröker marken bort lika fort som kulan faller, och kulan går runt hela jorden, en bana · 4 med lite högre fart blir banan en ellips · 5 med för hög fart lämnar kulan jorden. Jorden ritad som en cirkel med berget överst. Inte i skala]
        { id: 'bild-b10', typ: 'figur', namn: 'universum', lage: 'kanon5', bildtext: 'Med rätt fart faller kulan runt jorden hela tiden. Luftmotståndet bortses från, och figuren är inte i skala.' },
        { typ: 'text', text: 'Tankeexperimentet bortser från luftmotståndet. Skjuter man kulan vågrätt faller den i en båge mot marken, som en kaströrelse. Ju högre fart, desto längre bort landar den. Men jorden är rund. Vid en viss fart, omkring 8 km/s nära jordytan, kröker marken bort lika fort som kulan faller. Då når kulan aldrig marken. Den faller hela tiden men missar, och går runt jorden. Med lite högre fart blir banan en ellips, precis som Kepler visade att planeternas banor är. Med ännu högre fart lämnar kulan jorden. Så fungerar en satellit, och så fungerar månens bana runt jorden och planeternas banor runt solen.' }
      ]
    },
    {
      id: 'tyngd-pa-andra-planeter', titel: 'Tyngd på andra himlakroppar',
      block: [
        { typ: 'rubrik', text: 'Massan är densamma, tyngden ändras' },
        { typ: 'text', text: 'Din massa är hur mycket materia du består av, och den är densamma var du än befinner dig. Din tyngd är den kraft som gravitationen drar i dig med, och den beror på var du är. På jorden drar gravitationen med ungefär 9,8 N/kg. På månen är det bara 1,6 N/kg, på Mars 3,7 N/kg och på Jupiter ungefär 25 N/kg, om man tänker sig att man står vid toppen av molnen.' },
        { typ: 'exempel', rubrik: 'Tyngd på Mars', stycken: [
          ['En elev har massan 50 kg. Hur stor är elevens tyngd på jorden och på Mars?'],
          ['Givet: m = 50 kg, g på jorden = 9,8 N/kg, g på Mars = 3,7 N/kg. Sökt: tyngden F på jorden och på Mars.'],
          ['Lösning:',
           'På jorden: F = m · g = 50 kg · 9,8 N/kg = 490 N',
           'På Mars: F = m · g = 50 kg · 3,7 N/kg = 185 N',
           'Svar: Tyngden är ungefär 490 N på jorden och 185 N på Mars, ungefär 40 procent. Massan är 50 kg på båda ställena.']
        ] },
        { typ: 'text', text: 'Om du lämnar marken med samma fart kommer du därför ungefär två och en halv gånger så högt på Mars som på jorden. Det förklarar också varför bergen kan bli högre på Mars. Solsystemets högsta vulkan, Olympus Mons, är ungefär 22 km hög.' }
      ]
    },
    {
      id: 'ebb-och-flod', titel: 'Ebb och flod',
      block: [
        { typ: 'rubrik', text: 'Månen drar olika mycket i olika delar av jorden' },
        { typ: 'text', text: 'Månens gravitation blir svagare ju längre bort man kommer. På den sida av jorden som är vänd mot månen dras vattnet starkare mot månen än jordens mitt dras. På den motsatta sidan dras vattnet svagare mot månen än jordens mitt. Jämfört med jorden blir det därför en påverkan utåt på båda sidor, och vattnet höjs på båda sidorna. Där är det flod. Mellan upphöjningarna sjunker vattnet, och där är det ebb.' },
        // [BILD B11: ebb och flod, strukturfigur sedd ovanifrån: jorden i mitten med ett vattenskal som är utdraget till en oval, med en upphöjning mot månen och en på andra sidan, namn "flod (upphöjning)", och lägre vatten på sidorna, namn "ebb". Månen till höger. Tre pilar i guld på jordens mittlinje för månens dragningskraft: längst på sidan närmast månen, mellan i jordens mitt, kortast på bortre sidan. Text vid figuren: vattnets upphöjning kraftigt överdriven, inte i skala]
        { id: 'bild-b11', typ: 'figur', namn: 'universum', lage: 'tidvatten', bildtext: 'Månen drar mest i den sida av jorden som är närmast månen. Vattnets upphöjning är kraftigt överdriven, inte i skala.' },
        { typ: 'rubrik', text: 'Två gånger om dygnet' },
        { typ: 'text', text: 'Jorden snurrar runt under upphöjningarna. På många platser vid kusten är det därför flod ungefär var tolfte timme och tjugofemte minut, alltså två gånger på lite mer än ett dygn. Det tar lite mer än 24 timmar eftersom månen samtidigt har gått en bit i sin bana. Kusternas form och havets djup påverkar också. Solen ger ebb och flod men svagare. När solen och månen står på rad, vid nymåne och fullmåne, blir skillnaden mellan ebb och flod störst. Det kallas *springflod|springflod*. Vid halvmåne drar de åt olika håll, och skillnaden blir minst. Det kallas *nipflod|nipflod*. I Östersjön märks ebb och flod nästan inte alls, eftersom havet är litet och bara har smala sund ut till världshaven.' }
      ]
    },
    {
      id: 'raketen-och-tyngdlosheten', titel: 'Raketen och tyngdlösheten',
      block: [
        { typ: 'rubrik', text: 'Raketen är kraft och motkraft' },
        { typ: 'text', text: 'En raket behöver ingen luft att trycka mot. I raketmotorn bränns bränsle, och heta gaser trycks ut bakåt med mycket hög fart. Eftersom det inte finns luft i rymden har raketen med sig sitt eget syre, eller ett annat ämne som bränslet kan brinna med. Raketen trycker gaserna bakåt, och gaserna trycker raketen framåt med en lika stor kraft. Det är kraft och motkraft. Därför fungerar en raket även i vakuum, och många raketmotorer fungerar till och med bättre där. Det är samma sak som när du står på en skateboard och kastar en tung boll framåt. Du rullar då bakåt.' },
        // [BILD B12: raketen, strukturfigur: en raket med gaser som strömmar ut baktill. Två lika långa kraftpilar i guld, på två olika föremål: en på gaserna riktad bakåt, namn "raketen trycker gaserna bakåt", och en på raketen riktad framåt, namn "gaserna trycker raketen framåt"]
        { id: 'bild-b12', typ: 'figur', namn: 'universum', lage: 'raket', bildtext: 'Kraften och motkraften är lika stora och verkar på olika föremål, gaserna och raketen.' },
        { typ: 'text', text: 'Det krävs mycket mindre bränsle för att lyfta från månen än från jorden, eftersom månens gravitation bara är ungefär en sjättedel så stark. Det är en av anledningarna till att man vill bygga en bas på månen inför resor längre ut.' },
        { typ: 'rubrik', text: 'Tyngdlöshet är fritt fall' },
        { typ: 'text', text: 'I texten om fritt fall läste du att allt som faller fritt på samma plats får samma acceleration, om luftmotståndet inte märks. ISS och astronauterna faller fritt runt jorden, precis som kulan i Newtons kanon. Astronauterna påverkas fortfarande av gravitationen, som där är ungefär 90 procent så stark som på jordytan. Men de och rymdstationen faller tillsammans med samma acceleration. Astronauterna trycker därför inte mot golvet, och golvet behöver inte trycka upp dem med någon normalkraft. Därför känner de ingen tyngd och svävar. Samma känsla får du en kort stund i en berg-och-dalbana när vagnen störtar nedåt.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En planet eller satellit har fart åt sidan, och gravitationen ändrar hela tiden rörelsens riktning. Den faller hela tiden mot det den kretsar kring, men missar. Banan kan vara en cirkel eller en ellips.',
          'Massan är densamma överallt. Tyngden beror på gravitationen: 9,8 N/kg på jorden, 1,6 N/kg på månen, 3,7 N/kg på Mars och ungefär 25 N/kg på Jupiter.',
          'Ebb och flod uppstår för att månen drar olika hårt i olika delar av jorden. Det ger två upphöjningar av vattnet och flod på många platser var tolfte timme och tjugofemte minut. Springflod vid ny- och fullmåne, nipflod vid halvmåne.',
          'En raket trycker gaser bakåt, och gaserna trycker raketen framåt. Det är kraft och motkraft, och det fungerar i vakuum.',
          'Astronauter är tyngdlösa för att de faller fritt med samma acceleration som rymdstationen, inte för att gravitationen saknas.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
