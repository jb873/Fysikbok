/* Avsnittssida V. Repetition: universum, text B: Solsystemet och människan – nivån standard (📘).
 * Arbetsorder 41 (2026-11-26): kallor/kap3/V-B-Repetition-Solsystemet-och-manniskan-alla-nivaer-v3.md (# 📘 STANDARD), införd ordagrant i
 * strömformatet av verktyg/kap3-omvandlare.js --text unb: ## = avsnitt, ### = rubrik, ett stycke = ett textblock,
 * "Det här lär du dig:" = liten rubrik utan kolon. Tilläggen enligt kapitlets norm: rutan "Så bläddrar du" sist i
 * Inledningen och länkblocket sist i det sista numrerade avsnittet och i Sammanfattningen (ingen ruta "Vill du gå
 * vidare?": ordern). [BILD …] står som kommentar, med figuren efter (kap3-figurer-unb.js).
 */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Repetition: solsystemet och människan' },
        { typ: 'text', text: 'Du har redan arbetat med solsystemet och jorden. Den här repetitionen samlar det viktigaste: vilka himlakroppar som finns i solsystemet, hur människans bild av världen har förändrats, varför vi har dygn, år och årstider, hur jorden skyddar oss, vad som händer vid polarsken och förmörkelser, och vad människan har gjort och vill göra i rymden.' },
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
        { typ: 'text', text: 'Solsystemet bildades för 4,6 miljarder år sedan ur en nebulosa. I mitten finns *solen*, en medelstor stjärna som har nästan all massa i solsystemet, 99,8 procent. Solen lyser själv. Allt annat i solsystemet syns för att det reflekterar solens ljus.' },
        { typ: 'rubrik', text: 'Planeter, månar och dvärgplaneter' },
        { typ: 'text', text: 'En *planet* kretsar kring solen, är nästan rund av sin egen gravitation och dominerar området kring sin bana. Solsystemet har åtta planeter. En *dvärgplanet* kretsar också kring solen och är nästan rund, men den dominerar inte området kring sin bana. En *måne* kretsar kring en planet, en dvärgplanet eller en asteroid. Alla planeter utom Merkurius och Venus har månar. Pluto räknades som planet fram till 2006, men är i dag en dvärgplanet.' },
        { typ: 'rubrik', text: 'Asteroider, kometer och meteorer' },
        { typ: 'text', text: '*Asteroider|asteroid* är stenblock, från några meter till hundratals kilometer stora. De flesta finns i asteroidbältet mellan Mars och Jupiter. Långt utanför Neptunus finns Kuiperbältet med isiga småkroppar, där Pluto finns, och ännu längre ut tror forskarna att det finns ett jättelikt moln av isklumpar, Oorts moln. *Kometer|komet* är klumpar av is och stoft. När en komet kommer nära solen värms isen och blir gas. Gas och stoft frigörs och bildar en lysande svans, som pekar ungefär bort från solen.' },
        { typ: 'text', text: 'En liten stenbit i rymden kallas *meteoroid*. När den rusar in i atmosfären blir luften framför den så het att den glöder. Ljusstrecket kallas *meteor* eller stjärnfall. Det som når ända ned till marken kallas *meteorit|meteorit*. För 66 miljoner år sedan slog en asteroid på ungefär 10 km ned i det som i dag är Mexiko. Nedslaget ledde till att alla dinosaurier dog ut, utom de som blev dagens fåglar.' }
      ]
    },
    {
      id: 'planeterna', titel: 'Planeterna',
      block: [
        { typ: 'rubrik', text: 'Åtta planeter i ordning från solen' },
        { typ: 'text', text: 'Närmast solen ligger fyra *stenplaneter|stenplanet* med fast yta: Merkurius, Venus, Jorden och Mars. Längre ut ligger fyra jätteplaneter utan fast yta: gasjättarna Jupiter och Saturnus och isjättarna Uranus och Neptunus. Alla fyra jätteplaneterna har ringar. Stenplaneterna bildades nära solen, där det var för varmt för att is skulle kunna bildas. Längre ut fanns det också is, och där kunde jätteplaneterna samla mycket gas.' },
        // [BILD B1: solsystemets planeter i ordning, strukturfigur: solen till vänster (bara en kant) och de åtta planeterna på rad åt höger, med storlekarna ungefär rätt i förhållande till varandra, med namn: Merkurius, Venus, Jorden, Mars, (asteroidbältet), Jupiter, Saturnus, Uranus, Neptunus. Under stenplaneterna "stenplaneter", under de fyra yttre "jätteplaneter". Text vid figuren: planeternas storlekar är ungefär rätt i förhållande till varandra, avstånden är inte i skala]
        { id: 'bild-b1', typ: 'figur', namn: 'universum', lage: 'planeter', bildtext: 'Planeternas storlekar är ungefär rätt i förhållande till varandra, men avstånden är inte i skala.' },
        { typ: 'text', text: 'En vanlig minnesramsa är "Min Vän Jan Mäter Jupiters Säkert Underbara Nät", där första bokstaven i varje ord är planetens.' },
        // [BILD B2: tabell, strukturfigur. Kolumner: planet · typ · kännetecken. Rader: Merkurius – stenplanet – minst, nästan ingen atmosfär, +430 °C på dagen och −180 °C på natten · Venus – stenplanet – hetast, ca 465 °C under tjock koldioxidatmosfär, den ljusstarkaste planeten på himlen · Jorden – stenplanet – den enda kända planeten med liv och flytande vatten på ytan, en måne · Mars – stenplanet – röd av järnoxid, Olympus Mons är solsystemets högsta vulkan, två månar · Jupiter – gasjätte – störst, Stora röda fläcken är en storm · Saturnus – gasjätte – tydligast ringar, flest månar · Uranus – isjätte – ligger på sidan, axeln lutar ca 98° · Neptunus – isjätte – blå, solsystemets starkaste vindar]
        { id: 'bild-b2', typ: 'tabell', rubriker: ['Planet', 'Typ', 'Kännetecken'], rader: [['Merkurius', 'stenplanet', 'minst, nästan ingen atmosfär, +430 °C på dagen och −180 °C på natten'], ['Venus', 'stenplanet', 'hetast, ca 465 °C under tjock koldioxidatmosfär, den ljusstarkaste planeten på himlen'], ['Jorden', 'stenplanet', 'den enda kända planeten med liv och flytande vatten på ytan, en måne'], ['Mars', 'stenplanet', 'röd av järnoxid, Olympus Mons är solsystemets högsta vulkan, två månar']] },
        { id: 'bild-b2-jatteplaneter', typ: 'tabell', rubriker: ['Planet', 'Typ', 'Kännetecken'], rader: [['Jupiter', 'gasjätte', 'störst, Stora röda fläcken är en storm'], ['Saturnus', 'gasjätte', 'tydligast ringar, flest månar'], ['Uranus', 'isjätte', 'ligger på sidan, axeln lutar ca 98°'], ['Neptunus', 'isjätte', 'blå, solsystemets starkaste vindar']] }
      ]
    },
    {
      id: 'varldsbilder', titel: 'Världsbilder',
      block: [
        { typ: 'rubrik', text: 'Jorden i mitten' },
        { typ: 'text', text: 'En världsbild är en föreställning om hur världsalltet är uppbyggt. Redan antikens greker visste att jorden är rund. De såg att jordens skugga på månen är rund vid en månförmörkelse och att ett skepp som närmar sig syns med seglen först. Grekerna trodde ändå att jorden stod still i mitten och att månen, solen, planeterna och stjärnorna kretsade runt den. Det kallas den *geocentriska världsbilden*, av grekiskans geo, jord. Ptolemaios gjorde omkring år 150 en modell som kunde förutsäga planeternas lägen. Den gällde i ungefär 1 400 år och stöddes av kyrkan.' },
        // [BILD B3: två världsbilder sida vid sida, strukturfigur: vänster – jorden i mitten, runt den i cirklar månen, Merkurius, Venus, solen, Mars, Jupiter, Saturnus och ytterst stjärnorna, namn "geocentrisk" · höger – solen i mitten, runt den Merkurius, Venus, jorden med månen, Mars, Jupiter, Saturnus, namn "heliocentrisk"]
        { id: 'bild-b3', typ: 'figur', namn: 'universum', lage: 'varldsbilder', bildtext: 'I den geocentriska världsbilden står jorden i mitten, i den heliocentriska solen. Avstånden är inte i skala.' },
        { typ: 'rubrik', text: 'Solen i mitten' },
        { typ: 'text', text: 'År 1543 lade Nikolaus Kopernikus fram den *heliocentriska världsbilden*, av helios, sol. Solen står i mitten, och jorden är en planet som går runt solen på ett år och snurrar runt sin egen axel på ett dygn. Tycho Brahe mätte planeternas lägen mycket noga, och Johannes Kepler visade med hans mätningar att planeternas banor inte är cirklar utan ellipser. År 1609 riktade Galileo Galilei ett teleskop mot himlen. År 1610 såg han att Jupiter har månar, alltså att inte allt kretsar kring jorden, och att Venus har faser som Ptolemaios modell inte kunde förklara. Det gav starkt stöd åt den heliocentriska världsbilden. Galilei dömdes av kyrkan och fick sitta i husarrest resten av livet. År 1687 förklarade Isaac Newton att det är gravitationen som håller planeterna i sina banor, samma kraft som får ett äpple att falla.' },
        { typ: 'rubrik', text: 'Vår tids världsbild' },
        { typ: 'text', text: 'I dag vet vi att solen inte heller är någon mittpunkt. Den är en vanlig stjärna i Vintergatan, som är en av hundratals miljarder galaxer. Universum har ingen mittpunkt alls. Världsbilden har ändrats varje gång nya observationer och bättre instrument har kommit.' }
      ]
    },
    {
      id: 'dygn-ar-och-manad', titel: 'Dygn, år och månad',
      block: [
        { typ: 'rubrik', text: 'Jorden snurrar och går runt solen' },
        { typ: 'text', text: 'Ett *dygn* är den tid det tar för jorden att snurra ett varv runt sin axel, 24 timmar. Jorden snurrar mot öster. Därför går solen upp i öster och ned i väster, och det är dag på den sida av jorden som är vänd mot solen. Ett *år* är den tid det tar för jorden att gå ett varv runt solen, ungefär 365 och ett kvarts dygn. Kvartsdagarna samlas ihop till ett skottdygn, normalt vart fjärde år.' },
        { typ: 'rubrik', text: 'Månaden kommer från månen' },
        { typ: 'text', text: 'En *månad* kommer från månen. Månen går ett varv runt jorden på ungefär 27,3 dygn, men från en nymåne till nästa tar det ungefär 29,5 dygn, eftersom jorden samtidigt har gått en bit runt solen. Månen snurrar ett varv runt sin egen axel på samma tid som den går runt jorden, och därför ser vi alltid samma sida av den. Månen lyser inte själv, den reflekterar solens ljus. Hur mycket av den belysta sidan vi ser beror på var månen är i sin bana runt jorden. Det ger månens faser. Vid nymåne är månen mellan jorden och solen, och den belysta sidan är vänd bort från oss. Vid fullmåne är månen på andra sidan jorden, och vi ser hela den belysta sidan. Faserna har inget med jordens skugga att göra.' },
        // [BILD B4: månens faser, strukturfigur sedd ovanifrån: jorden i mitten, solljuset kommer från vänster (strålar #c2410c), månen i åtta lägen runt jorden med den solbelysta halvan alltid åt vänster. Utanför varje läge en liten bild av hur månen ser ut från norra halvklotet, med namn på alla åtta: nymåne, växande skära, första kvarteret (halvmåne), växande, fullmåne, avtagande, sista kvarteret (halvmåne), avtagande skära. Text vid figuren: inte i skala]
        { id: 'bild-b4', typ: 'figur', namn: 'universum', lage: 'manfaser8', bildtext: 'Månen är alltid belyst på den halva som är vänd mot solen. Inte i skala.' }
      ]
    },
    {
      id: 'arstider', titel: 'Årstider',
      block: [
        { typ: 'rubrik', text: 'Jordaxeln lutar' },
        { typ: 'text', text: 'Jordaxeln lutar ungefär 23,5 grader jämfört med en linje som står vinkelrätt mot jordens bana, och den pekar hela tiden åt samma håll i rymden, mot Polstjärnan. När jorden går runt solen lutar därför norra halvklotet ibland mot solen och ibland bort från den.' },
        // [BILD B5: årstiderna, strukturfigur: solen i mitten och jorden i fyra lägen runt den, jordaxeln lutad lika mycket och åt samma håll i alla fyra. Namn vid lägena, för norra halvklotet: sommarsolstånd (juni), höstdagjämning (september), vintersolstånd (december), vårdagjämning (mars). Text vid figuren: avstånden och storlekarna är inte i skala]
        { id: 'bild-b5', typ: 'figur', namn: 'universum', lage: 'arstider4', bildtext: 'Jordaxeln lutar åt samma håll hela året. Avstånden och storlekarna är inte i skala.' },
        { typ: 'text', text: 'När norra halvklotet lutar mot solen står solen högt på himlen. Solljuset träffar marken mer rakt, så energin sprids över en mindre yta, och dagarna är långa. Det är sommar. Ett halvår senare lutar norra halvklotet bort från solen. Solen står lågt, ljuset träffar marken snett och sprids över en större yta, och dagarna är korta. Det är vinter. På södra halvklotet är det tvärtom.' },
        // [BILD B6: rakt och snett solljus, jämförelse sida vid sida, strukturfigur: båda knippena lika breda mätt vinkelrätt mot strålarna. Vänster – en knippe solstrålar (#c2410c) träffar marken rakt och lyser upp en liten yta, namn "sommar: energin på en liten yta" · höger – samma knippe träffar marken snett och lyser upp en större yta, namn "vinter: energin sprids ut"]
        { id: 'bild-b6', typ: 'figur', namn: 'universum', lage: 'solvinkel', bildtext: 'Samma solljus sprids över en större yta när det kommer snett.' },
        { typ: 'rubrik', text: 'Många tror att årstiderna beror på avståndet till solen' },
        { typ: 'text', text: 'Det låter rimligt att det är sommar när jorden är närmast solen, men det stämmer inte. Jorden är faktiskt närmast solen i början av januari, mitt i den svenska vintern. Om avståndet bestämde årstiderna skulle det dessutom vara sommar på hela jorden samtidigt. Det är lutningen som avgör.' },
        { typ: 'rubrik', text: 'Midnattssol och polarnatt' },
        { typ: 'text', text: 'Vid sommarsolståndet, omkring 21 juni, har norra halvklotet årets längsta dag och vid vintersolståndet, omkring 21 december, årets kortaste. Vid vårdagjämningen i mars och höstdagjämningen i september är dag och natt ungefär lika långa överallt. Norr om polcirkeln går solen inte ned alls kring midsommar. Det kallas midnattssol. Kring jul går solen inte upp alls. Det kallas polarnatt.' }
      ]
    },
    {
      id: 'jordens-skydd', titel: 'Jordens skydd',
      block: [
        { typ: 'rubrik', text: 'Solen skickar ut farlig strålning' },
        { typ: 'text', text: 'Solen skickar ut synligt ljus och värme, men också farlig ultraviolett strålning, röntgenstrålning och en ström av laddade partiklar som kallas *solvinden*. Jorden har två skydd mot det.' },
        // [BILD B7: jordens två skydd, strukturfigur: solen till vänster, jorden till höger. Runt jorden magnetfältets linjer, sammantryckta på solsidan och utdragna på bortsidan, och solvindens partiklar som böjs av runt magnetfältet, namn "magnetfältet: leder bort laddade partiklar". Närmast jorden ett tunt skal, namn "atmosfären med ozonlagret: stoppar röntgen och det mesta av UV", där UV-strålning (streckad violett) går rakt genom magnetfältet och det mesta stoppas i atmosfären. Text vid figuren: inte i skala]
        { id: 'bild-b7', typ: 'figur', namn: 'universum', lage: 'jordens-skydd', bildtext: 'Magnetfältet leder bort laddade partiklar, och atmosfären stoppar det mesta av UV. Inte i skala.' },
        { typ: 'rubrik', text: 'Magnetfältet och atmosfären' },
        { typ: 'text', text: 'Det första skyddet är jordens *magnetfält*. Det bildas av rörelser i den flytande metallen i jordens yttre kärna och leder bort en stor del av solvindens laddade partiklar. Mot strålning, som UV och röntgen, skyddar magnetfältet inte. Det gör det andra skyddet, *atmosfären*. Den stoppar röntgenstrålningen, och *ozonlagret|ozonlagret*, 15–35 km upp, stoppar det mesta av den ultravioletta strålningen. Den UV-strålning som ändå når marken kan ge solbränna, skada huden och på sikt ge hudcancer. I atmosfären brinner också de flesta meteoroider upp. Månen saknar både en tät atmosfär och ett magnetfält som skyddar hela månen. Utan atmosfär når fler meteoroider ytan, därför är den full av kratrar, och temperaturen växlar mellan ungefär +120 och −170 °C.' }
      ]
    },
    {
      id: 'himlafenomen', titel: 'Polarsken och förmörkelser',
      block: [
        { typ: 'rubrik', text: 'Så uppstår polarsken' },
        { typ: 'text', text: 'Polarsken heter norrsken på norra halvklotet och sydsken på södra. Så här uppstår de:' },
        // [BILD B8: polarsken i numrerade steg: 1 solvinden når jordens magnetfält · 2 laddade partiklar leds längs magnetfältets linjer ned mot områdena kring polerna · 3 100–300 km upp krockar partiklarna med atomer och molekyler i atmosfären · 4 atomerna och molekylerna får energi och skickar ut den som ljus: syre lyser grönt och rött, kväve blått och lila]
        { id: 'bild-b8', typ: 'figur', namn: 'universum', lage: 'polarsken', bildtext: 'Polarsken uppstår när partiklar från solen krockar med atomer och molekyler högt upp i atmosfären. Inte i skala.' },
        { typ: 'text', text: 'Solen skickar ut laddade partiklar med solvinden, extra många vid solstormar. Jordens magnetfält leder laddade partiklar längs sina linjer ned mot områdena kring polerna. På 100–300 km höjd krockar de med atomer och molekyler i atmosfären. Dessa får energi, och den skickar de ut som ljus. Syre lyser grönt och ibland rött, kväve blått och lila. Norrsken syns oftast i norra Sverige, men vid kraftiga solstormar syns de långt söderut, som i maj 2024.' },
        { typ: 'rubrik', text: 'Månförmörkelse och solförmörkelse' },
        { typ: 'text', text: 'Vid en förmörkelse står solen, jorden och månen på en rad.' },
        // [BILD B9: två förmörkelser, jämförelse ovanför varandra, strukturfigur: överst – solen, jorden och månen på rad med jorden i mitten; jordens skugga faller på månen, namn "månförmörkelse: vid fullmåne", kärnskuggan och halvskuggan utmärkta · nederst – solen, månen och jorden på rad med månen i mitten; månens skugga faller på en liten del av jorden, kärnskuggan och halvskuggan utmärkta, namn "solförmörkelse: vid nymåne". Solljuset som strålar #c2410c. Text vid figuren: inte i skala]
        { id: 'bild-b9', typ: 'figur', namn: 'universum', lage: 'formorkelser', bildtext: 'Vid en månförmörkelse står jorden i mitten, vid en solförmörkelse månen. Inte i skala.' },
        { typ: 'text', text: 'Vid en *månförmörkelse* står jorden mellan solen och månen, och månen går in i jordens skugga. Det kan bara hända vid fullmåne. Vid en total månförmörkelse blir månen ändå inte svart utan kopparröd. Jordens atmosfär böjer av lite solljus in mot månen, och det blå ljuset sprids bort på vägen, samma sak som gör solnedgången röd.' },
        { typ: 'text', text: 'Vid en *solförmörkelse* står månen mellan solen och jorden, och månens skugga faller på jorden. Det kan bara hända vid nymåne. Solen är ungefär 400 gånger större än månen men också ungefär 400 gånger längre bort, och därför ser de ungefär lika stora ut på himlen. Där månens kärnskugga träffar jorden blir förmörkelsen total i några minuter. Runt omkring blir den delvis. Titta aldrig direkt på solen, inte ens vid en förmörkelse. Använd särskilda solförmörkelseglasögon.' },
        { typ: 'text', text: 'Det blir inte sol- och månförmörkelser varje månad, eftersom månens bana lutar ungefär 5 grader mot jordens bana. Oftast passerar månen strax ovanför eller under linjen mellan solen och jorden.' }
      ]
    },
    {
      id: 'manniskan-i-rymden', titel: 'Människan i rymden',
      block: [
        { typ: 'rubrik', text: 'Det människan har gjort' },
        { typ: 'text', text: 'Rymdåldern började 1957, när Sovjetunionen skickade upp den första satelliten, Sputnik 1. År 1961 blev Jurij Gagarin den första människan i rymden, och 1963 blev Valentina Teresjkova den första kvinnan. USA och Sovjetunionen tävlade om att komma först, och år 1969 gick Neil Armstrong och Buzz Aldrin på månen med Apollo 11. Fram till 1972 gick tolv människor på månen. Sedan dess har människan byggt rymdstationer, och den internationella rymdstationen ISS har varit bemannad sedan år 2000. Robotar har landat på Mars, och med rymdteleskop som Hubble och James Webb kan forskarna studera mycket avlägsna galaxer och hur universum såg ut tidigt i sin historia. Christer Fuglesang blev den första svensken i rymden år 2006. I april 2026 flög fyra astronauter runt månen med Artemis II, de första människorna vid månen sedan 1972.' },
        { typ: 'rubrik', text: 'Satelliter i vardagen' },
        { typ: 'text', text: 'Tusentals satelliter kretsar runt jorden. De används för GPS, väderprognoser, tv, telefon och internet. Gamla satelliter, raketdelar och splitter blir *rymdskrot*. Om skrot krockar bildas mer skrot, och det kan till slut förstöra satelliter som vi är beroende av.' },
        { typ: 'rubrik', text: 'Det människan planerar' },
        { typ: 'text', text: 'Nästa mål är att landa människor på månen igen och bygga en bas vid månens sydpol, där det finns is. Isen kan ge dricksvatten, syre att andas och bränsle till raketer. Efter månen är målet Mars. Med dagens raketer tar en resa dit ungefär sju till nio månader, och tur och retur tar två till tre år.' },
        { typ: 'rubrik', text: 'Många tror att det inte finns någon gravitation i rymden' },
        { typ: 'text', text: 'Astronauterna på ISS svävar, men det beror inte på att gravitationen saknas. ISS ligger ungefär 400 km upp, och där är gravitationen nästan lika stark som på marken. Astronauterna svävar för att de och rymdstationen faller fritt runt jorden tillsammans hela tiden. Det läser du mer om i Fördjupningen. Att vara tyngdlös länge är påfrestande för kroppen. Musklerna och skelettet försvagas, och därför tränar astronauterna ungefär två timmar om dagen.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Solsystemet har solen i mitten och åtta planeter. En planet dominerar området kring sin bana, en dvärgplanet gör det inte. Det finns också månar, asteroider och kometer.',
          'Planeterna i ordning: Merkurius, Venus, Jorden och Mars är stenplaneter. Jupiter, Saturnus, Uranus och Neptunus är jätteplaneter.',
          'En meteoroid är en stenbit i rymden, en meteor är ljusstrecket i atmosfären och en meteorit är det som når marken.',
          'Den geocentriska världsbilden har jorden i mitten, den heliocentriska solen. Kopernikus, Kepler, Galilei och Newton visade att jorden går runt solen.',
          'Ett dygn är ett varv runt jordens axel, ett år ett varv runt solen och en månad ungefär tiden mellan två nymånar, 29,5 dygn.',
          'Årstiderna beror på att jordaxeln lutar, inte på avståndet till solen.',
          'Magnetfältet leder bort solvindens laddade partiklar. Atmosfären och ozonlagret stoppar röntgen och det mesta av UV-strålningen.',
          'Polarsken uppstår när solvindens partiklar leds ned mot polerna och får atomer i atmosfären att lysa.',
          'Vid månförmörkelse står jorden mellan solen och månen, vid fullmåne. Vid solförmörkelse står månen mellan solen och jorden, vid nymåne.',
          'Människan har skickat upp satelliter sedan 1957, varit i rymden sedan 1961 och på månen 1969–1972. Nu planeras en månbas och resor till Mars.',
          'Astronauterna svävar för att de faller fritt, inte för att gravitationen saknas.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
