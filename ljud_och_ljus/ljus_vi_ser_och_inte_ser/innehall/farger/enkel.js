/* Avsnittssida IV. Ljus vi ser och ljus vi inte ser, text C: Färger – nivån enkel (📗).
 * Arbetsorder 40 (2026-11-26): kallor/kap2/Kap2-IV-C-Farger-alla-nivaer-v3.md (# 📗 ENKEL), införd ordagrant i
 * strömformatet av verktyg/kap3-omvandlare.js --text 2ivc: ## = avsnitt, ### = rubrik, ett stycke = ett textblock,
 * "Det här lär du dig:" = liten rubrik utan kolon. Tilläggen enligt kapitlets norm: rutan "Så bläddrar du" sist i
 * Inledningen och länkblocket sist i det sista numrerade avsnittet och i Sammanfattningen (ingen ruta "Vill du gå
 * vidare?": ordern). [BILD …] står som kommentar, med figuren efter (kap2-figurer-ivc.js).
 */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Färgen finns i ljuset' },
        { typ: 'text', text: 'Ett moget äpple är rött. Gräset är grönt. Himlen är blå. Det verkar som om färgen sitter i sakerna.' },
        { typ: 'text', text: 'Men tänk efter. I ett helt mörkt rum kan du inte se att äpplet är rött. Och om du lyser på äpplet med en blå lampa ser det nästan svart ut. Vilken färg vi ser beror alltså på tre saker tillsammans: ljuset, saken och hur ögat och hjärnan tolkar ljuset.' },
        { typ: 'text', text: 'I den här texten får du veta vad färg är. Du får också veta varför ett prisma och en regnbåge delar upp ljuset i färger, och varför saker har olika färger. Till sist får du se att det blir helt olika när man blandar ljus och när man blandar målarfärg.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'att solljuset är en blandning av alla färger, och att ett prisma delar upp det i ett *spektrum*',
          'att olika färger har olika *våglängd* och bryts olika mycket',
          'hur en *regnbåge* uppstår, och varför den är rund',
          'varför en sak har en viss färg',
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
        { typ: 'text', text: 'År 1666 gjorde den engelske forskaren Isaac Newton ett berömt försök. Så här gick det till:' },
        { typ: 'punkter', punkter: [
          'Newton gjorde sitt rum mörkt.',
          'Han lät en smal stråle solljus komma in genom ett litet hål.',
          'Strålen fick gå genom ett *prisma*. Ett prisma är en trekantig bit glas.',
          'På väggen bakom syntes ingen vit fläck. I stället syntes ett band av färger, från rött till violett.',
          'Ett sådant band av färger kallas ett *spektrum*.'
        ] },
        { typ: 'text', text: 'Sedan lät Newton färgerna gå genom ett prisma till, som var vänt åt andra hållet. Då blev ljuset vitt igen. Slutsatsen var att solens vita ljus inte är en egen färg. Det är en blandning av alla färger. Tillsammans ser vi dem som vitt.' },
        // [BILD C1: prismat delar upp vitt ljus, i numrerade steg: 1 en smal stråle vitt ljus går mot prismats ena sida · 2 vid första ytan bryts ljuset mot normalen, och färgerna bryts lite olika mycket · 3 vid andra ytan bryts ljuset igen, och färgerna skiljs åt mer · 4 på skärmen syns ett spektrum, rött överst och violett nederst. Strålarna i prismat och efter ritas i sina spektralfärger (bildtexten säger det)]
        { id: 'bild-c1', typ: 'figur', namn: 'ljus', lage: 'prisma-steg', bildtext: 'Violett ljus bryts mest och rött minst. Strålarna i prismat och efter det är ritade i sina färger.' },
        { typ: 'rubrik', text: 'Färgerna bryts olika mycket' },
        { typ: 'text', text: 'Varför delar prismat upp ljuset? Det beror på att färgerna bryts olika mycket.' },
        { typ: 'text', text: 'I texten om brytning lärde du dig att ljuset bryts för att det går långsammare i glas än i luft. Men alla färger går inte lika långsamt i glas. Violett ljus saktar in lite mer än rött ljus. Därför bryts violett ljus mest och rött ljus minst.' },
        { typ: 'text', text: 'Samma sak förklarar två saker du har läst om tidigare. En enkel lins ger färgade kanter, så kallade färgfel. Och en slipad diamant blixtrar i regnbågens alla färger.' },
        { typ: 'rubrik', text: 'Ljusets färg och våglängd' },
        { typ: 'text', text: 'Ljus är en vågrörelse. Våglängden är avståndet mellan två toppar på vågen. Ljus med en viss *våglängd* ser vi som en viss färg i spektrumet.' },
        { typ: 'text', text: 'Våglängderna för ljus är väldigt korta. De mäts i nanometer. En nanometer är en miljondels millimeter. Man skriver nm.' },
        { typ: 'punkter', punkter: [
          'Violett ljus har en våglängd på ungefär 400 nm.',
          'Blått ljus har ungefär 450 nm.',
          'Grönt ljus har ungefär 530 nm.',
          'Gult ljus har ungefär 580 nm.',
          'Rött ljus har ungefär 700 nm.'
        ] },
        { typ: 'text', text: 'Det ljus vi kan se har alltså våglängder från ungefär 380 till 750 nm.' },
        // [BILD C2: det synliga spektrumet som ett färgband från violett till rött, strukturfigur: våglängdsaxel under bandet med 400, 500, 600 och 700 nm, och namnen violett, blått, grönt, gult, orange, rött där de ligger. Ovanför bandet en våg som har kort våglängd vid violett och lång vid rött]
        { id: 'bild-c2', typ: 'figur', namn: 'ljus', lage: 'synligt-band', bildtext: 'Violett ljus har kortast våglängd, ungefär 380 nm, och rött längst, ungefär 750 nm.' },
        { typ: 'text', text: 'Det här liknar ljud. Kommer du ihåg att en hög ton har hög frekvens? Kort våglängd betyder hög frekvens. Violett ljus har alltså högre frekvens än rött ljus, precis som en hög ton har högre frekvens än en låg.' },
        { typ: 'rubrik', text: 'Många tror att spektrumet har sju färger' },
        { typ: 'text', text: 'Det står ofta att regnbågen har sju färger: rött, orange, gult, grönt, blått, indigo och violett. Men det stämmer inte riktigt. Färgerna har inga gränser mellan sig. De glider över i varandra, utan tydliga gränser.' },
        { typ: 'text', text: 'Det var Newton som delade in spektrumet i sju färger. Han ville kanske att det skulle passa med de sju tonerna i en skala. I andra kulturer har man delat in regnbågen i fem eller sex färger.' }
      ]
    },
    {
      id: 'regnbagen', titel: 'Regnbågen',
      block: [
        { typ: 'rubrik', text: 'Varje regndroppe fungerar som ett prisma' },
        { typ: 'text', text: 'En regnbåge syns när solen skiner bakom dig och det regnar framför dig. Så här går det till:' },
        { typ: 'punkter', punkter: [
          'Solljus går in i en regndroppe. Då bryts ljuset.',
          'Färgerna bryts olika mycket, precis som i ett prisma.',
          'Inne i droppen studsar ljuset mot droppens baksida.',
          'När ljuset går ut ur droppen bryts det en gång till. Färgerna skiljs åt ännu mer.',
          'Ljuset kommer tillbaka ungefär åt det håll det kom ifrån. Men det kommer 40 till 42 grader snett. Du ser rött ljus ungefär 42 grader och violett ungefär 40 grader från punkten rakt motsatt solen.'
        ] },
        // [BILD C3: regnbågen i numrerade steg: 1 solljus kommer in bakifrån över betraktarens huvud · 2 i en regndroppe (förstorad) bryts ljuset när det går in, och färgerna skiljs åt · 3 ljuset reflekteras mot droppens baksida · 4 ljuset bryts igen när det går ut · 5 vinklarna mäts vid betraktarens öga från riktningen rakt motsatt solen (skuggan av huvudet): rött ca 42°, violett ca 40° · 6 rött ljus når ögat från högre upp belägna droppar, violett från lägre, och regnbågen syns med rött ytterst och violett innerst. Schematisk sidovy, inte i skala. Strålarna efter droppen i sina spektralfärger (bildtexten säger det)]
        { id: 'bild-c3', typ: 'figur', namn: 'ljus', lage: 'regnbage', bildtext: 'Rött ljus når ögat från droppar ungefär 42° från punkten mitt emot solen, violett från droppar ungefär 40° därifrån. Strålarna efter droppen är ritade i sina färger, och i den förstorade droppen är skillnaden mellan färgerna överdriven.' },
        { typ: 'rubrik', text: 'Därför är regnbågen rund' },
        { typ: 'text', text: 'Varje droppe skickar ut alla färger, men åt olika håll. Från en viss droppe kommer därför mest en färg till ditt öga.' },
        { typ: 'punkter', punkter: [
          'Du ser rött ljus från alla droppar som ligger 42 grader från punkten rakt motsatt solen.',
          'Du ser violett ljus från alla droppar som ligger 40 grader därifrån.',
          'Alla punkter som ligger lika långt från en punkt bildar en cirkel.',
          'Därför är regnbågen formad som en cirkel. Den nedre delen av cirkeln skyms av marken.'
        ] },
        { typ: 'text', text: 'Från ett flygplan kan man ibland se hela cirkeln.' },
        { typ: 'text', text: 'Det här betyder också att regnbågen inte finns på ett bestämt ställe. Varje person ser sin egen regnbåge. Om du går mot regnbågen flyttar den sig med dig. Du kan aldrig komma fram till den.' }
      ]
    },
    {
      id: 'foremalens-farg', titel: 'Sakers färg',
      block: [
        { typ: 'rubrik', text: 'En sak har den färg den reflekterar' },
        { typ: 'text', text: 'Vad händer när vitt ljus träffar ett rött äpple?' },
        { typ: 'punkter', punkter: [
          'Solljus innehåller alla färger.',
          'Äpplets skal absorberar det mesta av ljuset.',
          'Men skalet reflekterar framför allt det röda ljuset.',
          'Det är det röda ljuset som når ditt öga.',
          'Därför ser äpplet rött ut.'
        ] },
        { typ: 'text', text: 'På samma sätt absorberar ett grönt löv mycket av det röda och blå ljuset. Lövet reflekterar det gröna. Därför ser lövet grönt ut.' },
        { typ: 'text', text: 'En vit yta reflekterar mycket av ljuset i alla färger. En grå yta reflekterar mindre. En svart yta absorberar nästan allt ljus.' },
        { typ: 'text', text: 'Tänk på bokstäverna du läser just nu. Du ser dem egentligen för att de skickar väldigt lite ljus. Papperet eller skärmen runt dem skickar mycket ljus.' },
        { typ: 'rubrik', text: 'Färgen beror på ljuset' },
        { typ: 'text', text: 'En sak kan bara reflektera ljus som träffar den. Därför beror sakens färg också på vilket ljus den belyses med.' },
        { typ: 'text', text: 'Tänk dig att du lyser på en röd tröja med blått ljus. Tröjan ser nästan svart ut. Det finns inget rött ljus att reflektera. Och det blå ljuset absorberas av tröjan.' },
        // [BILD C4: en röd yta i vitt och i blått ljus sida vid sida, strukturfigur: vänster – vitt ljus (stråle i spektralfärger) mot den röda ytan, bara en röd stråle reflekteras mot ögat, namn "vitt ljus: ytan ser röd ut" · höger – blått ljus mot samma yta, inget ljus reflekteras, namn "blått ljus: ytan ser svart ut"]
        { id: 'bild-c4', typ: 'figur', namn: 'ljus', lage: 'rod-yta', bildtext: 'En röd yta reflekterar rött ljus och tar upp de andra färgerna. I blått ljus finns inget rött att reflektera, och ytan ser svart ut.' },
        { typ: 'text', text: 'Förr fanns det gatlampor som bara lyste gult. Under dem såg alla bilar gula, grå eller svarta ut. Det var nästan omöjligt att se vilken färg en bil hade.' },
        { typ: 'rubrik', text: 'Ett filter släpper främst igenom vissa färger' },
        { typ: 'text', text: 'Ett rött färgfilter kan till exempel vara en bit röd plast. Det släpper främst igenom rött ljus. De flesta andra färger absorberas.' },
        { typ: 'text', text: 'Om du håller ett rött filter i vägen för ett spektrum finns i stort sett bara den röda delen kvar. Om du håller ett grönt filter bakom det röda kommer nästan inget ljus igenom. Det röda filtret har tagit bort allt utom rött, och det gröna filtret tar bort det röda.' },
        // [BILD C5: rött filter i spektrumet, strukturfigur: vitt ljus går in i ett prisma, spektrumet sprids ut, en röd skiva står i vägen och bara den röda delen når skärmen bakom. Strålarna i sina spektralfärger]
        { id: 'bild-c5', typ: 'figur', namn: 'ljus', lage: 'rott-filter', bildtext: 'Ett rött filter släpper främst igenom rött ljus. De andra färgerna tas upp av filtret.' },
        { typ: 'text', text: 'Filter används på teatrar för att ge scenen färgat ljus. De används också i kameror. Kommer du ihåg de små färgfiltren framför pixlarna i kameran?' },
        { typ: 'rubrik', text: 'Mörka färger blir varmare i solen' },
        { typ: 'text', text: 'När ljus absorberas blir energin oftast till värme. En svart tröja absorberar nästan allt solljus. Därför blir den oftast varmare än en vit tröja, som reflekterar det mesta. Det är därför det är skönt med ljusa kläder en varm sommardag.' },
        { typ: 'text', text: 'Av samma skäl lägger man ibland ett blankt skydd i vindrutan på en bil som står parkerad i solen. Skyddet reflekterar ljuset, och bilen blir inte lika varm inuti.' },
        { typ: 'text', text: 'Svart asfalt blir väldigt varm i solen. Den värmer luften ovanför. Den varma luften stiger uppåt. Segelflygplan använder de uppåtgående luftströmmarna för att kunna flyga längre.' }
      ]
    },
    {
      id: 'fargblandning', titel: 'Färgblandning',
      block: [
        { typ: 'rubrik', text: 'Ljusets färger blandas till vitt' },
        { typ: 'text', text: 'Tänk dig tre lampor. En lyser rött, en lyser grönt och en lyser blått. Alla tre lyser på samma vita vägg. Så här blir det:' },
        { typ: 'punkter', punkter: [
          'Där bara rött och grönt ljus lyser blir väggen gul.',
          'Där rött och blått ljus lyser blir väggen rosalila. Den färgen kallas *magenta*.',
          'Där grönt och blått ljus lyser blir väggen ljusblå. Den färgen kallas *cyan*.',
          'Där alla tre lyser blir väggen vit.'
        ] },
        { typ: 'text', text: 'Varje gång du lägger till en färg kommer mer ljus till ögat. Det kallas *additiv färgblandning*.' },
        { typ: 'text', text: 'Varför blir rött och grönt ljus gult? Det beror på ögat. Ögat har tre sorters tappar. De kallas förenklat röd-, grön- och blåkänsliga. Gult ljus och en blandning av rött och grönt ljus ger nästan samma signaler från tapparna. Därför ser vi samma färg.' },
        { typ: 'text', text: 'Din mobilskärm använder det här. Varje liten bildpunkt består av ännu mindre delar, delpixlar, i rött, grönt och blått. De lyser olika starkt. På så sätt kan skärmen visa väldigt många färger. Titta på en vit del av skärmen med ett förstoringsglas. Då ser du de tre färgerna bredvid varandra.' },
        { typ: 'rubrik', text: 'Målarfärger blandas åt andra hållet' },
        { typ: 'text', text: 'När du blandar målarfärger blir det tvärtom. Det blir ofta mörkare för varje färg du lägger till. Varför då?' },
        { typ: 'text', text: 'En målarfärg fungerar som ett filter. Den absorberar vissa färger ur ljuset och reflekterar resten.' },
        { typ: 'punkter', punkter: [
          'Gul målarfärg absorberar framför allt blått ljus.',
          'Cyan målarfärg absorberar framför allt rött ljus.',
          'Blandar du dem absorberas både blått och rött.',
          'Det enda som blir kvar att reflektera är grönt. Därför blir blandningen grön.'
        ] },
        { typ: 'text', text: 'Varje färg du blandar i tar bort något ur ljuset. Om du blandar cyan, magenta och gult blir det nästan svart. Det kallas *subtraktiv färgblandning*.' },
        { typ: 'text', text: 'En skrivare använder därför färgerna cyan, magenta och gult, och dessutom svart.' },
        // [BILD C6: additiv och subtraktiv färgblandning sida vid sida, strukturfigur: vänster – tre överlappande cirklar av ljus i rött, grönt och blått på svart bakgrund, överlappen gult, cyan, magenta och vitt i mitten, namn "ljus: additiv" · höger – tre överlappande cirklar av färg i cyan, magenta och gult på vit bakgrund, överlappen blått, rött, grönt och nästan svart i mitten, namn "målarfärg: subtraktiv"]
        { id: 'bild-c6', typ: 'figur', namn: 'ljus', lage: 'fargblandning', bildtext: 'Ljus blandas additivt: alla tre färgerna tillsammans ger vitt. Målarfärg blandas subtraktivt: alla tre tillsammans ger nästan svart.' },
        { typ: 'rubrik', text: 'Färgade skuggor' },
        { typ: 'text', text: 'Här är ett försök som ser nästan magiskt ut. Så här gör du:' },
        { typ: 'punkter', punkter: [
          'Ställ en röd, en grön och en blå lampa bredvid varandra.',
          'Lys med alla tre mot en vit vägg. Där alla tre lyser blir väggen vit.',
          'Håll upp din hand framför lamporna.',
          'Handen kastar tre skuggor, en från varje lampa.',
          'Skuggan från den röda lampan blir cyan. Där lyser ju bara den gröna och den blå lampan.',
          'Skuggan från den gröna lampan blir magenta. Där lyser den röda och den blå.',
          'Skuggan från den blå lampan blir gul. Där lyser den röda och den gröna.'
        ] },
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
          'Färgerna bryts olika mycket. Violett bryts mest och rött minst.',
          'Ljus med en viss våglängd ser vi som en viss färg. Synligt ljus har våglängder från ungefär 380 till 750 nm.',
          'Spektrumet har inga gränser. Att det har sju färger kommer från Newton.',
          'En regnbåge uppstår när solljus bryts och reflekteras i regndroppar. Solen ska vara bakom dig.',
          'Regnbågen är rund, eftersom varje färg kommer från droppar i en bestämd vinkel.',
          'En sak ser ut att ha den färg den reflekterar.',
          'En sak kan bara reflektera färger som finns i ljuset den belyses med.',
          'Mörka ytor absorberar mer ljus och blir oftast varmare.',
          'Rött, grönt och blått ljus blandas till vitt. Det kallas additiv färgblandning.',
          'Målarfärger blir mörkare när de blandas. Det kallas subtraktiv färgblandning.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
