/* Avsnittssida V. Repetition: universum, text B: Solsystemet och människan – nivån enkel (📗).
 * Arbetsorder 41 (2026-11-26): kallor/kap3/V-B-Repetition-Solsystemet-och-manniskan-alla-nivaer-v3.md (# 📗 ENKEL), införd ordagrant i
 * strömformatet av verktyg/kap3-omvandlare.js --text unb: ## = avsnitt, ### = rubrik, ett stycke = ett textblock,
 * "Det här lär du dig:" = liten rubrik utan kolon. Tilläggen enligt kapitlets norm: rutan "Så bläddrar du" sist i
 * Inledningen och länkblocket sist i det sista numrerade avsnittet och i Sammanfattningen (ingen ruta "Vill du gå
 * vidare?": ordern). [BILD …] står som kommentar, med figuren efter (kap3-figurer-unb.js).
 */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Repetition: solsystemet och människan' },
        { typ: 'text', text: 'Du har redan arbetat med solsystemet och jorden. Den här repetitionen samlar det viktigaste.' },
        { typ: 'text', text: 'Du får repetera vilka himlakroppar som finns i solsystemet och hur människans bild av världen har förändrats. Du får repetera varför vi har dygn, år och årstider. Du får repetera hur jorden skyddar oss och vad som händer vid polarsken och förmörkelser. Till sist får du repetera vad människan har gjort i rymden och vad hon vill göra.' },
        { typ: 'underrubrik', text: 'Det här repeterar du' },
        { typ: 'punkter', punkter: [
          '*planet*, *måne*, *dvärgplanet*, *asteroid*, *komet* och *meteor*',
          'planeterna i ordning från solen',
          'den *geocentriska|geocentrisk* och den *heliocentriska|heliocentrisk* världsbilden',
          '*dygn*, *månad*, *år* och årstider',
          'hur magnetfältet och atmosfären skyddar jorden',
          '*polarsken*, *månförmörkelse* och *solförmörkelse*',
          'människan i rymden'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'himlakroppar', titel: 'Himlakropparna',
      block: [
        { typ: 'rubrik', text: 'Solen är solsystemets mitt' },
        { typ: 'text', text: 'Solsystemet bildades för 4,6 miljarder år sedan. Det bildades ur ett stort moln av gas och stoft, en nebulosa.' },
        { typ: 'text', text: 'I mitten finns *solen*. Solen är en stjärna. Den har nästan all massa i solsystemet, 99,8 procent. Solen lyser själv. Allt annat i solsystemet lyser inte själv. Vi ser det för att det reflekterar solens ljus.' },
        { typ: 'rubrik', text: 'Planeter, månar och dvärgplaneter' },
        { typ: 'text', text: 'En *planet* är en himlakropp som kretsar kring solen. Den är nästan rund av sin egen gravitation. Och den är störst och starkast i området kring sin bana. Den dominerar området.' },
        { typ: 'text', text: 'Solsystemet har åtta planeter.' },
        { typ: 'text', text: 'En *dvärgplanet* kretsar också kring solen och är nästan rund. Men den dominerar inte området kring sin bana.' },
        { typ: 'text', text: 'En *måne* kretsar kring en planet, en dvärgplanet eller en asteroid. Alla planeter utom Merkurius och Venus har månar. Pluto räknades som planet fram till år 2006. I dag är Pluto en dvärgplanet.' },
        { typ: 'rubrik', text: 'Asteroider, kometer och meteorer' },
        { typ: 'text', text: '*Asteroider|asteroid* är stenblock. De kan vara från några meter till hundratals kilometer stora. De flesta finns i asteroidbältet. Det ligger mellan Mars och Jupiter.' },
        { typ: 'text', text: 'Långt utanför Neptunus finns Kuiperbältet. Där finns isiga småkroppar, och där finns också Pluto. Ännu längre ut tror forskarna att det finns ett jättelikt moln av isklumpar. Det kallas Oorts moln.' },
        { typ: 'text', text: '*Kometer|komet* är klumpar av is och stoft. När en komet kommer nära solen värms isen och blir gas. Gas och stoft frigörs. Då bildas en lysande svans. Svansen pekar ungefär bort från solen.' },
        { typ: 'text', text: 'Tre ord blandas ofta ihop:' },
        { typ: 'punkter', punkter: [
          'En *meteoroid* är en liten stenbit i rymden.',
          'När den rusar in i atmosfären blir luften framför den så het att den glöder. Ljusstrecket kallas *meteor* eller stjärnfall.',
          'Det som når ända ned till marken kallas *meteorit|meteorit*.'
        ] },
        { typ: 'text', text: 'För 66 miljoner år sedan slog en asteroid ned i det som i dag är Mexiko. Den var ungefär 10 km stor. Nedslaget ledde till att alla dinosaurier dog ut, utom de som blev dagens fåglar.' }
      ]
    },
    {
      id: 'planeterna', titel: 'Planeterna',
      block: [
        { typ: 'rubrik', text: 'Åtta planeter i ordning från solen' },
        { typ: 'text', text: 'Närmast solen ligger fyra *stenplaneter|stenplanet*. De har fast yta. De heter Merkurius, Venus, Jorden och Mars.' },
        { typ: 'text', text: 'Längre ut ligger fyra jätteplaneter. De har ingen fast yta. Jupiter och Saturnus är gasjättar. Uranus och Neptunus är isjättar. Alla fyra jätteplaneterna har ringar.' },
        { typ: 'text', text: 'Varför ligger stenplaneterna närmast solen? Nära solen var det för varmt för is när planeterna bildades. Där kunde bara sten och metall bilda fasta korn. Längre ut fanns det också is. Där kunde planeterna växa sig stora och samla mycket gas. Där bildades jätteplaneterna.' },
        // [BILD B1: solsystemets planeter i ordning, strukturfigur: solen till vänster (bara en kant) och de åtta planeterna på rad åt höger, med storlekarna ungefär rätt i förhållande till varandra, med namn: Merkurius, Venus, Jorden, Mars, (asteroidbältet), Jupiter, Saturnus, Uranus, Neptunus. Under stenplaneterna "stenplaneter", under de fyra yttre "jätteplaneter". Text vid figuren: planeternas storlekar är ungefär rätt i förhållande till varandra, avstånden är inte i skala]
        { id: 'bild-b1', typ: 'figur', namn: 'universum', lage: 'planeter', bildtext: 'Planeternas storlekar är ungefär rätt i förhållande till varandra, men avstånden är inte i skala.' },
        // [BILD B2: tabell, strukturfigur. Kolumner: planet · typ · kännetecken. Rader: Merkurius – stenplanet – minst, nästan ingen atmosfär, +430 °C på dagen och −180 °C på natten · Venus – stenplanet – hetast, ca 465 °C under tjock koldioxidatmosfär, den ljusstarkaste planeten på himlen · Jorden – stenplanet – den enda kända planeten med liv och flytande vatten på ytan, en måne · Mars – stenplanet – röd av järnoxid, Olympus Mons är solsystemets högsta vulkan, två månar · Jupiter – gasjätte – störst, Stora röda fläcken är en storm · Saturnus – gasjätte – tydligast ringar, flest månar · Uranus – isjätte – ligger på sidan, axeln lutar ca 98° · Neptunus – isjätte – blå, solsystemets starkaste vindar]
        { id: 'bild-b2', typ: 'tabell', rubriker: ['Planet', 'Typ', 'Kännetecken'], rader: [['Merkurius', 'stenplanet', 'minst, nästan ingen atmosfär, +430 °C på dagen och −180 °C på natten'], ['Venus', 'stenplanet', 'hetast, ca 465 °C under tjock koldioxidatmosfär, den ljusstarkaste planeten på himlen'], ['Jorden', 'stenplanet', 'den enda kända planeten med liv och flytande vatten på ytan, en måne'], ['Mars', 'stenplanet', 'röd av järnoxid, Olympus Mons är solsystemets högsta vulkan, två månar']] },
        { id: 'bild-b2-jatteplaneter', typ: 'tabell', rubriker: ['Planet', 'Typ', 'Kännetecken'], rader: [['Jupiter', 'gasjätte', 'störst, Stora röda fläcken är en storm'], ['Saturnus', 'gasjätte', 'tydligast ringar, flest månar'], ['Uranus', 'isjätte', 'ligger på sidan, axeln lutar ca 98°'], ['Neptunus', 'isjätte', 'blå, solsystemets starkaste vindar']] },
        { typ: 'text', text: 'Så här kan du komma ihåg ordningen: "Min Vän Jan Mäter Jupiters Säkert Underbara Nät". Första bokstaven i varje ord är första bokstaven i planetens namn.' }
      ]
    },
    {
      id: 'varldsbilder', titel: 'Världsbilder',
      block: [
        { typ: 'rubrik', text: 'Jorden i mitten' },
        { typ: 'text', text: 'En världsbild är en föreställning om hur världsalltet är uppbyggt.' },
        { typ: 'text', text: 'Redan i antikens Grekland visste man att jorden är rund. Grekerna såg två saker. Jordens skugga på månen är rund vid en månförmörkelse. Och när ett skepp närmar sig syns seglen först.' },
        { typ: 'text', text: 'Ändå trodde grekerna att jorden stod still i mitten. Månen, solen, planeterna och stjärnorna kretsade runt jorden. Det kallas den *geocentriska världsbilden*. Geo betyder jord på grekiska.' },
        { typ: 'text', text: 'Omkring år 150 gjorde Ptolemaios en modell av den geocentriska världsbilden. Med den kunde man räkna ut var planeterna skulle synas. Modellen gällde i ungefär 1 400 år. Kyrkan stödde den.' },
        // [BILD B3: två världsbilder sida vid sida, strukturfigur: vänster – jorden i mitten, runt den i cirklar månen, Merkurius, Venus, solen, Mars, Jupiter, Saturnus och ytterst stjärnorna, namn "geocentrisk" · höger – solen i mitten, runt den Merkurius, Venus, jorden med månen, Mars, Jupiter, Saturnus, namn "heliocentrisk"]
        { id: 'bild-b3', typ: 'figur', namn: 'universum', lage: 'varldsbilder', bildtext: 'I den geocentriska världsbilden står jorden i mitten, i den heliocentriska solen. Avstånden är inte i skala.' },
        { typ: 'rubrik', text: 'Solen i mitten' },
        { typ: 'text', text: 'Så här förändrades världsbilden:' },
        { typ: 'punkter', punkter: [
          'År 1543 lade Nikolaus Kopernikus fram den *heliocentriska världsbilden*. Helios betyder sol. Solen står i mitten. Jorden är en planet som går runt solen på ett år och snurrar runt sin egen axel på ett dygn.',
          'Tycho Brahe mätte var planeterna fanns på himlen, mycket noga.',
          'Johannes Kepler använde Tycho Brahes mätningar. Han visade att planeternas banor inte är cirklar utan ellipser, en sorts tillplattade cirklar.',
          'År 1609 riktade Galileo Galilei ett teleskop mot himlen. År 1610 såg han att Jupiter har månar. Alltså kretsar inte allt kring jorden. Han såg också att Venus har faser, som månen. Det kunde Ptolemaios modell inte förklara. Det gav starkt stöd åt den heliocentriska världsbilden. Galilei dömdes av kyrkan och fick sitta i husarrest resten av livet.',
          'År 1687 förklarade Isaac Newton att det är gravitationen som håller planeterna i sina banor. Det är samma kraft som får ett äpple att falla.'
        ] },
        { typ: 'rubrik', text: 'Vår tids världsbild' },
        { typ: 'text', text: 'I dag vet vi att solen inte heller är någon mittpunkt. Solen är en vanlig stjärna i Vintergatan. Vintergatan är en av hundratals miljarder galaxer. Universum har ingen mittpunkt alls.' },
        { typ: 'text', text: 'Världsbilden har ändrats varje gång vi har fått nya observationer och bättre instrument.' }
      ]
    },
    {
      id: 'dygn-ar-och-manad', titel: 'Dygn, år och månad',
      block: [
        { typ: 'rubrik', text: 'Jorden snurrar och går runt solen' },
        { typ: 'text', text: 'Ett *dygn* är den tid det tar för jorden att snurra ett varv runt sin axel. Det tar 24 timmar.' },
        { typ: 'text', text: 'Jorden snurrar mot öster. Därför går solen upp i öster och ned i väster. På den sida av jorden som är vänd mot solen är det dag. På andra sidan är det natt.' },
        { typ: 'text', text: 'Ett *år* är den tid det tar för jorden att gå ett varv runt solen. Det tar ungefär 365 dygn och en kvarts dygn. Normalt vart fjärde år har fyra kvartsdagar blivit ett helt dygn. Då får året ett extra dygn, ett skottdygn.' },
        { typ: 'rubrik', text: 'Månaden kommer från månen' },
        { typ: 'text', text: 'Ordet *månad* kommer från månen. Månen går ett varv runt jorden på ungefär 27,3 dygn. Men från en nymåne till nästa tar det ungefär 29,5 dygn. Det beror på att jorden samtidigt har gått en bit runt solen.' },
        { typ: 'text', text: 'Månen snurrar ett varv runt sin egen axel på samma tid som den går ett varv runt jorden. Därför ser vi alltid samma sida av månen.' },
        { typ: 'text', text: 'Månen lyser inte själv. Den reflekterar solens ljus. Solen lyser alltid upp halva månen. Men hur mycket av den belysta halvan vi ser beror på var månen är i sin bana runt jorden. Därför ser månen ut att ändra form. Det kallas månens faser. Faserna har inget med jordens skugga att göra.' },
        { typ: 'text', text: 'Vid nymåne är månen mellan jorden och solen. Den belysta sidan är vänd bort från oss, och vi ser inget. Vid fullmåne är månen på andra sidan jorden. Då ser vi hela den belysta sidan.' },
        // [BILD B4: månens faser, strukturfigur sedd ovanifrån: jorden i mitten, solljuset kommer från vänster (strålar #c2410c), månen i åtta lägen runt jorden med den solbelysta halvan alltid åt vänster. Utanför varje läge en liten bild av hur månen ser ut från norra halvklotet, med namn på alla åtta: nymåne, växande skära, första kvarteret (halvmåne), växande, fullmåne, avtagande, sista kvarteret (halvmåne), avtagande skära. Text vid figuren: inte i skala]
        { id: 'bild-b4', typ: 'figur', namn: 'universum', lage: 'manfaser8', bildtext: 'Månen är alltid belyst på den halva som är vänd mot solen. Inte i skala.' }
      ]
    },
    {
      id: 'arstider', titel: 'Årstider',
      block: [
        { typ: 'rubrik', text: 'Jordaxeln lutar' },
        { typ: 'text', text: 'Jordaxeln är en tänkt linje genom nordpolen och sydpolen. Jorden snurrar runt den. Jordaxeln lutar ungefär 23,5 grader. Lutningen mäts från en linje som står rakt upp från jordens bana. Axeln pekar hela tiden åt samma håll i rymden, mot Polstjärnan.' },
        { typ: 'text', text: 'När jorden går runt solen lutar därför norra halvklotet ibland mot solen och ibland bort från den.' },
        // [BILD B5: årstiderna, strukturfigur: solen i mitten och jorden i fyra lägen runt den, jordaxeln lutad lika mycket och åt samma håll i alla fyra. Namn vid lägena, för norra halvklotet: sommarsolstånd (juni), höstdagjämning (september), vintersolstånd (december), vårdagjämning (mars). Text vid figuren: avstånden och storlekarna är inte i skala]
        { id: 'bild-b5', typ: 'figur', namn: 'universum', lage: 'arstider4', bildtext: 'Jordaxeln lutar åt samma håll hela året. Avstånden och storlekarna är inte i skala.' },
        { typ: 'text', text: 'När norra halvklotet lutar mot solen är det sommar hos oss. Då händer tre saker:' },
        { typ: 'punkter', punkter: [
          'Solen står högt på himlen.',
          'Solljuset träffar marken mer rakt. Energin samlas på en mindre yta och värmer mer.',
          'Dagarna är långa.'
        ] },
        { typ: 'text', text: 'Ett halvår senare lutar norra halvklotet bort från solen. Då är det vinter hos oss. Solen står lågt. Ljuset träffar marken snett och sprids ut över en större yta. Dagarna är korta.' },
        { typ: 'text', text: 'På södra halvklotet är det tvärtom. När det är vinter i Sverige är det sommar i Australien.' },
        // [BILD B6: rakt och snett solljus, jämförelse sida vid sida, strukturfigur: båda knippena lika breda mätt vinkelrätt mot strålarna. Vänster – en knippe solstrålar (#c2410c) träffar marken rakt och lyser upp en liten yta, namn "sommar: energin på en liten yta" · höger – samma knippe träffar marken snett och lyser upp en större yta, namn "vinter: energin sprids ut"]
        { id: 'bild-b6', typ: 'figur', namn: 'universum', lage: 'solvinkel', bildtext: 'Samma solljus sprids över en större yta när det kommer snett.' },
        { typ: 'rubrik', text: 'Många tror att årstiderna beror på avståndet till solen' },
        { typ: 'text', text: 'Det låter rimligt att det är sommar när jorden är närmast solen. Men det stämmer inte.' },
        { typ: 'text', text: 'Jorden är faktiskt närmast solen i början av januari. Då är det vinter i Sverige. Om avståndet bestämde årstiderna skulle det dessutom vara sommar på hela jorden samtidigt. Det är lutningen som avgör.' },
        { typ: 'rubrik', text: 'Midnattssol och polarnatt' },
        { typ: 'text', text: 'Några dagar har egna namn:' },
        { typ: 'punkter', punkter: [
          'Sommarsolståndet, omkring 21 juni: årets längsta dag hos oss.',
          'Höstdagjämningen, i september: dag och natt är ungefär lika långa.',
          'Vintersolståndet, omkring 21 december: årets kortaste dag hos oss.',
          'Vårdagjämningen, i mars: dag och natt är ungefär lika långa.'
        ] },
        { typ: 'text', text: 'Norr om polcirkeln går solen inte ned alls kring midsommar. Det kallas midnattssol. Kring jul går solen inte upp alls. Det kallas polarnatt.' }
      ]
    },
    {
      id: 'jordens-skydd', titel: 'Jordens skydd',
      block: [
        { typ: 'rubrik', text: 'Solen skickar ut farlig strålning' },
        { typ: 'text', text: 'Solen skickar ut synligt ljus och värme. Det behöver vi. Men solen skickar också ut farlig strålning:' },
        { typ: 'punkter', punkter: [
          'ultraviolett strålning, UV',
          'röntgenstrålning',
          'en ström av laddade partiklar, som kallas *solvinden*.'
        ] },
        { typ: 'text', text: 'Jorden har två skydd mot det.' },
        // [BILD B7: jordens två skydd, strukturfigur: solen till vänster, jorden till höger. Runt jorden magnetfältets linjer, sammantryckta på solsidan och utdragna på bortsidan, och solvindens partiklar som böjs av runt magnetfältet, namn "magnetfältet: leder bort laddade partiklar". Närmast jorden ett tunt skal, namn "atmosfären med ozonlagret: stoppar röntgen och det mesta av UV", där UV-strålning (streckad violett) går rakt genom magnetfältet och det mesta stoppas i atmosfären. Text vid figuren: inte i skala]
        { id: 'bild-b7', typ: 'figur', namn: 'universum', lage: 'jordens-skydd', bildtext: 'Magnetfältet leder bort laddade partiklar, och atmosfären stoppar det mesta av UV. Inte i skala.' },
        { typ: 'rubrik', text: 'Magnetfältet och atmosfären' },
        { typ: 'text', text: 'Det första skyddet är jordens *magnetfält*. Det bildas av rörelser i jordens yttre kärna. Där finns flytande metall, mest järn. Magnetfältet leder bort en stor del av solvindens laddade partiklar. Men mot strålning, som UV och röntgen, skyddar magnetfältet inte.' },
        { typ: 'text', text: 'Det andra skyddet är *atmosfären*, luften runt jorden. Den stoppar röntgenstrålningen. Högt upp i atmosfären, 15–35 km upp, finns *ozonlagret|ozonlagret*. Det stoppar det mesta av UV-strålningen. Den UV-strålning som ändå når marken kan ge solbränna. Den kan skada huden och på sikt ge hudcancer. I atmosfären brinner också de flesta meteoroider upp.' },
        { typ: 'text', text: 'Månen har ingen tät atmosfär. Därför når fler meteoroider månens yta, och den är full av kratrar. Temperaturen växlar mellan ungefär +120 °C och −170 °C. Månen har inte heller något magnetfält som skyddar hela månen.' }
      ]
    },
    {
      id: 'himlafenomen', titel: 'Polarsken och förmörkelser',
      block: [
        { typ: 'rubrik', text: 'Så uppstår polarsken' },
        { typ: 'text', text: 'Polarsken heter norrsken på norra halvklotet och sydsken på södra halvklotet. Så här uppstår de:' },
        { typ: 'punkter', punkter: [
          'Solen skickar ut laddade partiklar med solvinden. Vid solstormar blir det extra många.',
          'Jordens magnetfält leder laddade partiklar längs sina linjer ned mot områdena kring polerna.',
          'På 100–300 km höjd krockar partiklarna med atomer och molekyler i atmosfären.',
          'Atomerna och molekylerna får energi. Energin skickar de ut som ljus.'
        ] },
        // [BILD B8: polarsken i numrerade steg: 1 solvinden når jordens magnetfält · 2 laddade partiklar leds längs magnetfältets linjer ned mot områdena kring polerna · 3 100–300 km upp krockar partiklarna med atomer och molekyler i atmosfären · 4 atomerna och molekylerna får energi och skickar ut den som ljus: syre lyser grönt och rött, kväve blått och lila]
        { id: 'bild-b8', typ: 'figur', namn: 'universum', lage: 'polarsken', bildtext: 'Polarsken uppstår när partiklar från solen krockar med atomer och molekyler högt upp i atmosfären. Inte i skala.' },
        { typ: 'text', text: 'Olika ämnen lyser i olika färger. Syre lyser grönt och ibland rött. Kväve lyser blått och lila.' },
        { typ: 'text', text: 'Norrsken syns oftast i norra Sverige. Men vid kraftiga solstormar syns de långt söderut. Det hände till exempel i maj 2024.' },
        { typ: 'rubrik', text: 'Månförmörkelse och solförmörkelse' },
        { typ: 'text', text: 'Vid en förmörkelse står solen, jorden och månen på en rad.' },
        // [BILD B9: två förmörkelser, jämförelse ovanför varandra, strukturfigur: överst – solen, jorden och månen på rad med jorden i mitten; jordens skugga faller på månen, namn "månförmörkelse: vid fullmåne", kärnskuggan och halvskuggan utmärkta · nederst – solen, månen och jorden på rad med månen i mitten; månens skugga faller på en liten del av jorden, kärnskuggan och halvskuggan utmärkta, namn "solförmörkelse: vid nymåne". Solljuset som strålar #c2410c. Text vid figuren: inte i skala]
        { id: 'bild-b9', typ: 'figur', namn: 'universum', lage: 'formorkelser', bildtext: 'Vid en månförmörkelse står jorden i mitten, vid en solförmörkelse månen. Inte i skala.' },
        { typ: 'text', text: 'Vid en *månförmörkelse* står jorden mellan solen och månen. Månen går in i jordens skugga. Det kan bara hända vid fullmåne.' },
        { typ: 'text', text: 'Vid en total månförmörkelse blir månen ändå inte svart. Den blir kopparröd. Jordens atmosfär böjer av lite solljus in mot månen. På vägen sprids det blå ljuset bort, och kvar blir rött ljus. Det är samma sak som gör solnedgången röd.' },
        { typ: 'text', text: 'Vid en *solförmörkelse* står månen mellan solen och jorden. Månens skugga faller på jorden. Det kan bara hända vid nymåne.' },
        { typ: 'text', text: 'Solen är ungefär 400 gånger större än månen. Men solen är också ungefär 400 gånger längre bort. Därför ser de ungefär lika stora ut på himlen, och månen kan täcka solen. Där månens kärnskugga träffar jorden blir förmörkelsen total i några minuter. Runt omkring blir den delvis.' },
        { typ: 'text', text: 'Titta aldrig direkt på solen, inte ens vid en förmörkelse. Använd särskilda solförmörkelseglasögon.' },
        { typ: 'text', text: 'Det blir inte sol- och månförmörkelser varje månad. Månens bana lutar ungefär 5 grader mot jordens bana. Oftast passerar månen strax ovanför eller under linjen mellan solen och jorden.' }
      ]
    },
    {
      id: 'manniskan-i-rymden', titel: 'Människan i rymden',
      block: [
        { typ: 'rubrik', text: 'Det människan har gjort' },
        { typ: 'text', text: 'Så här har människan tagit sig ut i rymden:' },
        { typ: 'punkter', punkter: [
          'År 1957 skickade Sovjetunionen upp den första satelliten, Sputnik 1. Då började rymdåldern.',
          'År 1961 blev Jurij Gagarin den första människan i rymden.',
          'År 1963 blev Valentina Teresjkova den första kvinnan i rymden.',
          'USA och Sovjetunionen tävlade om att komma först till månen. År 1969 gick Neil Armstrong och Buzz Aldrin på månen med Apollo 11.',
          'Fram till år 1972 gick tolv människor på månen.',
          'Sedan dess har människan byggt rymdstationer. Den internationella rymdstationen ISS har haft människor ombord sedan år 2000.',
          'Robotar har landat på Mars. Med rymdteleskop som Hubble och James Webb kan forskarna se mycket avlägsna galaxer. De kan se hur universum såg ut tidigt i sin historia.',
          'År 2006 blev Christer Fuglesang den första svensken i rymden.',
          'I april 2026 flög fyra astronauter runt månen med Artemis II. De var de första människorna vid månen sedan 1972.'
        ] },
        { typ: 'rubrik', text: 'Satelliter i vardagen' },
        { typ: 'text', text: 'Tusentals satelliter kretsar runt jorden. Vi använder dem för GPS, väderprognoser, tv, telefon och internet.' },
        { typ: 'text', text: 'Gamla satelliter, raketdelar och splitter blir *rymdskrot*. Om skrot krockar bildas ännu mer skrot. Det kan till slut förstöra satelliter som vi behöver.' },
        { typ: 'rubrik', text: 'Det människan planerar' },
        { typ: 'text', text: 'Nästa mål är att landa människor på månen igen. Man vill bygga en bas vid månens sydpol. Där finns is. Isen kan ge dricksvatten, syre att andas och bränsle till raketer.' },
        { typ: 'text', text: 'Efter månen är målet Mars. Med dagens raketer tar en resa dit ungefär sju till nio månader. En resa dit och tillbaka tar två till tre år.' },
        { typ: 'rubrik', text: 'Många tror att det inte finns någon gravitation i rymden' },
        { typ: 'text', text: 'Astronauterna på ISS svävar. Men det beror inte på att gravitationen saknas.' },
        { typ: 'text', text: 'ISS ligger ungefär 400 km upp. Där är gravitationen nästan lika stark som på marken. Astronauterna svävar för att de och rymdstationen faller fritt runt jorden tillsammans hela tiden. Det läser du mer om i Fördjupningen.' },
        { typ: 'text', text: 'Att vara tyngdlös länge är jobbigt för kroppen. Musklerna och skelettet blir svagare. Därför tränar astronauterna ungefär två timmar om dagen.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Solsystemet har solen i mitten och åtta planeter. En planet dominerar området kring sin bana. En dvärgplanet gör det inte.',
          'Det finns också månar, dvärgplaneter, asteroider och kometer.',
          'Stenplaneterna är Merkurius, Venus, Jorden och Mars. Jätteplaneterna är Jupiter, Saturnus, Uranus och Neptunus.',
          'En meteoroid är en stenbit i rymden. En meteor är ljusstrecket i atmosfären. En meteorit är det som når marken.',
          'Den geocentriska världsbilden har jorden i mitten. Den heliocentriska har solen i mitten.',
          'Kopernikus, Kepler, Galilei och Newton visade att jorden går runt solen.',
          'Ett dygn är ett varv runt jordens axel. Ett år är ett varv runt solen. En månad är ungefär tiden mellan två nymånar.',
          'Årstiderna beror på att jordaxeln lutar, inte på avståndet till solen.',
          'Magnetfältet leder bort solvindens laddade partiklar. Atmosfären och ozonlagret stoppar röntgen och det mesta av UV-strålningen.',
          'Polarsken uppstår när solvindens partiklar får atomer i atmosfären att lysa.',
          'Vid månförmörkelse står jorden mellan solen och månen. Vid solförmörkelse står månen mellan solen och jorden.',
          'Den första satelliten kom 1957. Den första människan kom ut i rymden 1961. Människor gick på månen 1969–1972.',
          'Nu planeras en bas på månen och resor till Mars.',
          'Astronauterna svävar för att de faller fritt, inte för att gravitationen saknas.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
