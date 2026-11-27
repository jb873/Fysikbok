/* Avsnittssida IV. Ljus vi ser och ljus vi inte ser, text C: Färger – nivån standard (📘).
 * Arbetsorder 40 (2026-11-26): kallor/kap2/Kap2-IV-C-Farger-alla-nivaer-v3.md (# 📘 STANDARD), införd ordagrant i
 * strömformatet av verktyg/kap3-omvandlare.js --text 2ivc: ## = avsnitt, ### = rubrik, ett stycke = ett textblock,
 * "Det här lär du dig:" = liten rubrik utan kolon. Tilläggen enligt kapitlets norm: rutan "Så bläddrar du" sist i
 * Inledningen och länkblocket sist i det sista numrerade avsnittet och i Sammanfattningen (ingen ruta "Vill du gå
 * vidare?": ordern). [BILD …] står som kommentar, med figuren efter (kap2-figurer-ivc.js).
 */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Färgen finns i ljuset' },
        { typ: 'text', text: 'Ett moget äpple är rött, gräset är grönt och himlen blå. Det verkar som om färgen sitter i sakerna. Men i ett helt mörkt rum kan du inte se äpplets röda färg, och under en blå lampa ser det nästan svart ut. Vilken färg vi uppfattar beror på tre saker tillsammans: ljuset, föremålet och hur ögat och hjärnan tolkar ljuset. I den här texten får du veta vad färg är, varför ett prisma och en regnbåge delar upp ljuset, varför saker har olika färger och varför blandning av ljus och blandning av målarfärg ger helt olika resultat.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'att solljuset är en blandning av alla färger, och att ett prisma delar upp det i ett *spektrum*',
          'att olika färger har olika *våglängd* och bryts olika mycket',
          'hur en *regnbåge* uppstår och varför den är rund',
          'varför ett föremål har en viss färg',
          'hur färger blandas på en skärm och i en målarlåda'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'vitt-ljus', titel: 'Vitt ljus',
      block: [
        { typ: 'rubrik', text: 'Newton delade upp solljuset' },
        { typ: 'text', text: 'År 1666 mörklade den engelske forskaren Isaac Newton sitt rum och lät en smal solstråle gå genom ett *prisma*, en trekantig glaskropp. På väggen bakom syntes inte en vit fläck, utan ett band av färger från rött till violett. Ett sådant färgband kallas ett *spektrum*. Newton lät sedan färgerna gå genom ett andra prisma, vänt åt andra hållet, och då blev ljuset vitt igen. Slutsatsen var att solens vita ljus inte är en egen färg. Det är en blandning av ljus med alla våglängder, som vi tillsammans uppfattar som vitt.' },
        // [BILD C1: prismat delar upp vitt ljus, i numrerade steg: 1 en smal stråle vitt ljus går mot prismats ena sida · 2 vid första ytan bryts ljuset mot normalen, och färgerna bryts lite olika mycket · 3 vid andra ytan bryts ljuset igen, och färgerna skiljs åt mer · 4 på skärmen syns ett spektrum, rött överst och violett nederst. Strålarna i prismat och efter ritas i sina spektralfärger (bildtexten säger det)]
        { id: 'bild-c1', typ: 'figur', namn: 'ljus', lage: 'prisma-steg', bildtext: 'Violett ljus bryts mest och rött minst. Strålarna i prismat och efter det är ritade i sina färger.' },
        { typ: 'rubrik', text: 'Färgerna bryts olika mycket' },
        { typ: 'text', text: 'Prismat delar upp ljuset för att färgerna bryts olika mycket. I texten om brytning såg du att ljuset bryts för att det går långsammare i glas än i luft. Men i glas går inte alla färger lika långsamt. Violett ljus saktar in lite mer än rött, och därför bryts violett mest och rött minst. Att olika färger bryts olika mycket kallas *dispersion*. Det är också därför en enkel lins har färgfel, som du läste om i texten om linser, och därför en slipad diamant blixtrar i regnbågens alla färger.' },
        { typ: 'rubrik', text: 'Ljusets färg och våglängd' },
        { typ: 'text', text: 'Ljus är en vågrörelse. Ljus med en bestämd *våglängd*, avståndet mellan två vågtoppar, uppfattar vi som en bestämd färg i spektrumet. Våglängderna för synligt ljus är mycket korta och mäts i nanometer, nm. En nanometer är en miljondels millimeter. Violett ljus har våglängden omkring 400 nm, blått omkring 450 nm, grönt omkring 530 nm, gult omkring 580 nm och rött omkring 700 nm. Synligt ljus ligger alltså ungefär mellan 380 och 750 nm.' },
        // [BILD C2: det synliga spektrumet som ett färgband från violett till rött, strukturfigur: våglängdsaxel under bandet med 400, 500, 600 och 700 nm, och namnen violett, blått, grönt, gult, orange, rött där de ligger. Ovanför bandet en våg som har kort våglängd vid violett och lång vid rött]
        { id: 'bild-c2', typ: 'figur', namn: 'ljus', lage: 'synligt-band', bildtext: 'Violett ljus har kortast våglängd, ungefär 380 nm, och rött längst, ungefär 750 nm.' },
        { typ: 'text', text: 'Det liknar ljud. Kort våglängd betyder hög frekvens. Precis som en hög ton har högre frekvens än en låg ton, har violett ljus högre frekvens än rött ljus.' },
        { typ: 'rubrik', text: 'Många tror att spektrumet har sju färger' },
        { typ: 'text', text: 'Det står ofta att regnbågen har sju färger: rött, orange, gult, grönt, blått, indigo och violett. Men spektrumet har inga gränser. Spektrumet är sammanhängande, och färgerna glider över i varandra utan några tydliga gränser. Det var Newton som delade in det i sju, kanske för att det skulle passa med de sju tonerna i en skala. Andra kulturer har delat in regnbågen i fem eller sex färger.' }
      ]
    },
    {
      id: 'regnbagen', titel: 'Regnbågen',
      block: [
        { typ: 'rubrik', text: 'Varje regndroppe fungerar som ett prisma' },
        { typ: 'text', text: 'En regnbåge syns när solen skiner bakom dig och det regnar framför dig. Solljuset går in i en regndroppe och bryts. Inne i droppen reflekteras ljuset mot droppens baksida, och när det går ut igen bryts det en gång till. Precis som i prismat bryts färgerna olika mycket, så att de kommer ut åt lite olika håll. Ljuset kommer tillbaka ungefär åt det håll det kom ifrån, så att du ser regnbågen 40 till 42 grader från punkten rakt motsatt solen.' },
        // [BILD C3: regnbågen i numrerade steg: 1 solljus kommer in bakifrån över betraktarens huvud · 2 i en regndroppe (förstorad) bryts ljuset när det går in, och färgerna skiljs åt · 3 ljuset reflekteras mot droppens baksida · 4 ljuset bryts igen när det går ut · 5 vinklarna mäts vid betraktarens öga från riktningen rakt motsatt solen (skuggan av huvudet): rött ca 42°, violett ca 40° · 6 rött ljus når ögat från högre upp belägna droppar, violett från lägre, och regnbågen syns med rött ytterst och violett innerst. Schematisk sidovy, inte i skala. Strålarna efter droppen i sina spektralfärger (bildtexten säger det)]
        { id: 'bild-c3', typ: 'figur', namn: 'ljus', lage: 'regnbage', bildtext: 'Rött ljus når ögat från droppar ungefär 42° från punkten mitt emot solen, violett från droppar ungefär 40° därifrån. Strålarna efter droppen är ritade i sina färger, och i den förstorade droppen är skillnaden mellan färgerna överdriven.' },
        { typ: 'rubrik', text: 'Därför är regnbågen rund' },
        { typ: 'text', text: 'Varje droppe skickar alla färger, men åt olika håll. En viss droppe bidrar därför huvudsakligen med en färg till den regnbåge du ser. Du ser rött från alla droppar som ligger 42 grader från punkten rakt motsatt solen, och violett från dem som ligger 40 grader därifrån. Alla punkter som ligger 42 grader från en punkt bildar en cirkel. Därför är regnbågen en cirkelbåge, och den nedre delen skyms av marken. Från ett flygplan kan man ibland se hela cirkeln. Det betyder också att regnbågen inte finns på ett bestämt ställe. Varje person ser sin egen regnbåge, och om du går närmare flyttar den sig med dig.' }
      ]
    },
    {
      id: 'foremalens-farg', titel: 'Föremålens färg',
      block: [
        { typ: 'rubrik', text: 'Ett föremål har den färg det reflekterar' },
        { typ: 'text', text: 'När vitt ljus träffar ett rött äpple absorberar skalet det mesta av ljuset, men det reflekterar framför allt det röda. Det är det röda ljuset som når ditt öga, och därför ser äpplet rött ut. Ett grönt löv absorberar mycket rött och blått ljus och reflekterar grönt. En vit yta reflekterar en stor del av ljuset i alla färger. En grå yta reflekterar också alla färger, men mindre av dem. En svart yta absorberar nästan allt ljus. Bokstäverna på den här sidan ser du egentligen för att de skickar mycket lite ljus, medan ytan runt dem skickar mycket.' },
        { typ: 'rubrik', text: 'Färgen beror på ljuset' },
        { typ: 'text', text: 'Eftersom ett föremål bara kan reflektera ljus som träffar det, beror färgen också på belysningen. Belys en röd tröja med blått ljus, och den ser nästan svart ut. Det finns inget rött ljus att reflektera, och det blå ljuset absorberas. Gamla gatlampor med natriumljus lyser bara gult. Under dem ser alla bilar gula, grå eller svarta ut, och det är nästan omöjligt att se vilken färg de har.' },
        // [BILD C4: en röd yta i vitt och i blått ljus sida vid sida, strukturfigur: vänster – vitt ljus (stråle i spektralfärger) mot den röda ytan, bara en röd stråle reflekteras mot ögat, namn "vitt ljus: ytan ser röd ut" · höger – blått ljus mot samma yta, inget ljus reflekteras, namn "blått ljus: ytan ser svart ut"]
        { id: 'bild-c4', typ: 'figur', namn: 'ljus', lage: 'rod-yta', bildtext: 'En röd yta reflekterar rött ljus och tar upp de andra färgerna. I blått ljus finns inget rött att reflektera, och ytan ser svart ut.' },
        { typ: 'rubrik', text: 'Ett filter släpper främst igenom vissa färger' },
        { typ: 'text', text: 'Ett rött färgfilter, till exempel ett rött plastglas, släpper främst igenom rött ljus och absorberar de flesta andra färger. Håller du ett rött filter i vägen för ett spektrum finns i stort sett bara den röda delen kvar. Håller du ett grönt filter bakom det röda kommer mycket lite eller inget ljus igenom. Filter används i scenbelysning, i fotografi och, som du såg i texten om optiska instrument, framför pixlarna i en kamera.' },
        // [BILD C5: rött filter i spektrumet, strukturfigur: vitt ljus går in i ett prisma, spektrumet sprids ut, en röd skiva står i vägen och bara den röda delen når skärmen bakom. Strålarna i sina spektralfärger]
        { id: 'bild-c5', typ: 'figur', namn: 'ljus', lage: 'rott-filter', bildtext: 'Ett rött filter släpper främst igenom rött ljus. De andra färgerna tas upp av filtret.' },
        { typ: 'rubrik', text: 'Mörka färger blir varmare i solen' },
        { typ: 'text', text: 'När ljus absorberas blir ljusets energi oftast värme. En svart tröja absorberar nästan allt solljus och blir därför vanligtvis varmare än en vit, som reflekterar det mesta. Därför är det skönare med ljusa kläder en varm sommardag, och därför lägger man ett blankt skydd i vindrutan på en parkerad bil. Svart asfalt blir mycket varm i solen och värmer luften ovanför. Den varma luften stiger, och segelflygplan använder de uppåtgående luftströmmarna för att flyga längre.' }
      ]
    },
    {
      id: 'fargblandning', titel: 'Färgblandning',
      block: [
        { typ: 'rubrik', text: 'Ljusets färger blandas till vitt' },
        { typ: 'text', text: 'Riktar man tre strålkastare med rött, grönt och blått ljus mot samma vita vägg blir det vitt där alla tre lyser, om de lyser lagom starkt. Där bara rött och grönt lyser blir det gult. Rött och blått ger en rosalila färg som kallas *magenta*, och grönt och blått ger en ljusblå färg som kallas *cyan*. Varje gång en färg läggs till kommer mer ljus till ögat. Det kallas *additiv färgblandning*. Att det fungerar beror på att ögat har tre sorters tappar, som förenklat kallas röd-, grön- och blåkänsliga. Gult ljus och en blandning av rött och grönt ljus ger så lika signaler från tapparna att vi ser samma färg. Magenta finns däremot inte alls i spektrumet. Den färgen skapar hjärnan när de röd- och blåkänsliga tapparna får ljus men inte de grönkänsliga. Det visar också att vitt ljus inte behöver innehålla alla färger.' },
        { typ: 'text', text: 'En mobilskärm använder detta. Varje bildpunkt består av små delpixlar i rött, grönt och blått. Genom att lysa olika starkt kan de visa väldigt många färger. Titta med ett förstoringsglas på en vit del av skärmen, så ser du de tre färgerna bredvid varandra.' },
        { typ: 'rubrik', text: 'Målarfärger blandas åt andra hållet' },
        { typ: 'text', text: 'Blandar du målarfärger blir det i stället ofta mörkare för varje färg du lägger till. En målarfärg fungerar som ett filter: den absorberar vissa färger ur ljuset och reflekterar resten. Gul färg absorberar framför allt blått, och cyan absorberar framför allt rött. Blandar du dem är det bara grönt som ingen av dem absorberar, och blandningen blir grön. Varje färg tar bort något ur ljuset, och blandar du cyan, magenta och gult blir det nästan svart. Det kallas *subtraktiv färgblandning*. En skrivare använder därför cyan, magenta och gult, och dessutom svart.' },
        // [BILD C6: additiv och subtraktiv färgblandning sida vid sida, strukturfigur: vänster – tre överlappande cirklar av ljus i rött, grönt och blått på svart bakgrund, överlappen gult, cyan, magenta och vitt i mitten, namn "ljus: additiv" · höger – tre överlappande cirklar av färg i cyan, magenta och gult på vit bakgrund, överlappen blått, rött, grönt och nästan svart i mitten, namn "målarfärg: subtraktiv"]
        { id: 'bild-c6', typ: 'figur', namn: 'ljus', lage: 'fargblandning', bildtext: 'Ljus blandas additivt: alla tre färgerna tillsammans ger vitt. Målarfärg blandas subtraktivt: alla tre tillsammans ger nästan svart.' },
        { typ: 'rubrik', text: 'Färgade skuggor' },
        { typ: 'text', text: 'Ställ en röd, en grön och en blå lampa bredvid varandra och lys mot en vit vägg. Där alla tre når fram blir väggen vit. Håll sedan upp en hand framför lamporna. Handen kastar tre skuggor, en från varje lampa. I skuggan från den röda lampan lyser bara den gröna och den blå, så den skuggan blir cyan. På samma sätt blir skuggan från den gröna lampan magenta och skuggan från den blå lampan gul. Där två skuggor överlappar lyser bara en lampa.' },
        // [BILD C7: färgade skuggor i numrerade steg, sett uppifrån: 1 en röd, en grön och en blå lampa bredvid varandra lyser mot en vit vägg, där alla tre når blir väggen vit · 2 en hand står framför lamporna · 3 handen skymmer en lampa i taget på tre olika ställen på väggen · 4 skuggan från den röda lampan blir cyan, från den gröna magenta och från den blå gul]
        { id: 'bild-c7', typ: 'figur', namn: 'ljus', lage: 'fargade-skuggor', bildtext: 'Där en lampa skyms når ljuset från de två andra väggen: utan rött blir skuggan cyan, utan grönt magenta och utan blått gul.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Solljus är en blandning av alla färger, som vi ser som vitt. Ett prisma delar upp det i ett spektrum.',
          'Färgerna bryts olika mycket, eftersom de går olika fort i glas och vatten. Det kallas dispersion. Violett bryts mest och rött minst.',
          'Ljus med en viss våglängd ser vi som en viss färg. Synligt ljus har våglängder från ungefär 380 nm (violett) till 750 nm (rött). Kort våglängd betyder hög frekvens.',
          'Spektrumet har inga gränser. Indelningen i sju färger kommer från Newton.',
          'En regnbåge uppstår när solljus bryts och reflekteras i regndroppar. Den är rund eftersom varje färg kommer från droppar i en bestämd vinkel, ungefär 42 grader för rött.',
          'Ett föremål ser ut att ha den färg det reflekterar. Det kan bara reflektera färger som finns i ljuset som träffar det.',
          'Mörka ytor absorberar mer ljus och blir oftast varmare.',
          'Rött, grönt och blått ljus blandas till vitt (additiv färgblandning). Målarfärger tar bort ljus och blir mörkare när de blandas (subtraktiv färgblandning).'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
