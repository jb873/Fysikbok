/* Avsnittssida V. Repetition: universum, text A: Universums uppbyggnad – nivån standard (📘).
 * Arbetsorder 41 (2026-11-26): kallor/kap3/V-A-Repetition-Universums-uppbyggnad-alla-nivaer-v5.md (# 📘 STANDARD), införd ordagrant i
 * strömformatet av verktyg/kap3-omvandlare.js --text una: ## = avsnitt, ### = rubrik, ett stycke = ett textblock,
 * "Det här lär du dig:" = liten rubrik utan kolon. Tilläggen enligt kapitlets norm: rutan "Så bläddrar du" sist i
 * Inledningen och länkblocket sist i det sista numrerade avsnittet och i Sammanfattningen (ingen ruta "Vill du gå
 * vidare?": ordern). [BILD …] står som kommentar, med figuren efter (kap3-figurer-una.js).
 */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Repetition: universums uppbyggnad' },
        { typ: 'text', text: 'Du har redan arbetat med universum. Den här repetitionen samlar det viktigaste om hur universum är uppbyggt: galaxerna, hur allt började, hur stjärnor föds, lever och dör, om det kan finnas liv på andra planeter och hur man mäter de enorma avstånden i rymden.' },
        { typ: 'underrubrik', text: 'Det här repeterar du' },
        { typ: 'punkter', punkter: [
          '*galax*, *Vintergatan|Vintergatan* och *nebulosa*',
          '*Big Bang|big bang*, från universums början till de första stjärnorna',
          'en stjärnas livscykel, från *nebulosa* till *vit dvärg*, *neutronstjärna* eller *svart hål*',
          '*exoplanet* och möjligheten till liv på andra planeter',
          'avstånd i *ljussekund|ljussekund*, *ljusminut|ljusminut* och *ljusår*'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'universum', titel: 'Universum',
      block: [
        { typ: 'rubrik', text: 'Universum är allt som finns' },
        { typ: 'text', text: 'Universum är allt som finns: rummet, tiden, all materia och all energi. Det är ungefär 13,8 miljarder år gammalt. Stjärnorna i universum är samlade i jättelika grupper som kallas *galaxer|galax*. En galax kan innehålla hundratals miljarder stjärnor. Galaxerna är i sin tur samlade i grupper och hopar. I den del av universum som vi kan se finns minst hundratals miljarder galaxer.' },
        // [BILD A1: från jorden till universum, strukturfigur i fem rader under varandra, varje rad med en enkel ritning och ett namn: jorden · solsystemet (solen och planeterna) · Vintergatan (en spiralgalax, solens läge markerat) · Lokala gruppen (Vintergatan, Andromedagalaxen och mindre galaxer) · det observerbara universum (många galaxhopar). Till höger om varje rad en storleksuppgift: 12 700 km · ca 4 ljustimmar från solen till Neptunus · ca 100 000 ljusår · ca 10 miljoner ljusår · ca 93 miljarder ljusår]
        { id: 'bild-a1', typ: 'figur', namn: 'universum', lage: 'skalor', bildtext: 'Varje rad är mycket större än raden ovanför. Ritningarna är inte i skala.' },
        { typ: 'rubrik', text: 'Vintergatan är vår galax' },
        { typ: 'text', text: 'Solen är en av 100–400 miljarder stjärnor i vår galax, *Vintergatan|Vintergatan*. Vintergatan är en spiralgalax med en avlång mitt, en så kallad stavspiralgalax. Den är ungefär 100 000 ljusår i diameter, men den tunna skivan där de flesta stjärnorna finns är bara ungefär 1 000 ljusår tjock. Solen ligger i en mindre spiralarm, Orionarmen, ungefär 26 000 ljusår från mitten. På en mörk natt ser du Vintergatan som ett ljust band över himlen. Det är skivan du ser från insidan. I mitten av Vintergatan finns ett svart hål med en massa som fyra miljoner solar. Närmaste stora granne är Andromedagalaxen, 2,5 miljoner ljusår bort.' },
        { typ: 'rubrik', text: 'Nebulosor är moln av gas och stoft' },
        { typ: 'text', text: 'Mellan stjärnorna finns stora moln av gas och stoft, *nebulosor|nebulosa*. I en del nebulosor föds nya stjärnor, till exempel i Orionnebulosan. Andra är rester efter stjärnor som har dött.' },
        { typ: 'rubrik', text: 'Det mesta i universum kan vi inte se' },
        { typ: 'text', text: 'Vanlig materia, den som bygger upp stjärnor, planeter, gasmoln och våra egna kroppar, är bara ungefär 5 procent av universums innehåll av materia och energi. Ungefär 27 procent är *mörk materia*. Den syns inte, men den drar i allt annat med sin gravitation. Resten, ungefär 68 procent, kallas *mörk energi*. Det är namnet på det som får universum att utvidgas allt snabbare. Vad mörk materia och mörk energi egentligen är vet ingen än.' }
      ]
    },
    {
      id: 'big-bang', titel: 'Big Bang',
      block: [
        { typ: 'rubrik', text: 'Universum började för 13,8 miljarder år sedan' },
        { typ: 'text', text: 'För ungefär 13,8 miljarder år sedan var universum extremt varmt och tätt. Sedan dess har universum utvidgats och svalnat. Det kallas *Big Bang|big bang*. Så här gick det till fram till de första stjärnorna:' },
        // [BILD A2: Big Bang till de första stjärnorna i numrerade steg längs en tidslinje från vänster till höger ("börja här"): 1 för 13,8 miljarder år sedan: universum är extremt varmt och tätt och börjar utvidgas · 2 första sekunden: protoner och neutroner bildas · 3 efter några minuter: protoner och neutroner bildar heliumkärnor; vätekärnorna är ensamma protoner · 4 efter ca 380 000 år: de första atomerna bildas och ljuset kan färdas fritt · 5 den mörka tiden: gravitationen drar ihop gasen till moln · 6 efter ca 100–200 miljoner år: de första stjärnorna tros tändas · 7 under den första miljarden år: de första galaxerna bildas. Tidslinjen är inte i skala]
        { id: 'bild-a2', typ: 'figur', namn: 'universum', lage: 'big-bang', bildtext: 'Från Big Bang till de första galaxerna. Tidslinjen är inte i skala.' },
        { typ: 'text', text: 'Under den första sekunden bildades protoner och neutroner. Under de första minuterna slogs protoner och neutroner ihop till heliumkärnor. Vätekärnor behövde inte bildas, för en vätekärna är bara en ensam proton. Nästan alla atomkärnor var nu vätekärnor eller heliumkärnor. Efter ungefär 380 000 år hade universum svalnat till omkring 3 000 kelvin, ungefär 2 700 °C. Då kunde atomkärnorna fånga in elektroner, och de första atomerna bildades. Samtidigt kunde ljuset för första gången färdas fritt. Sedan följde en lång mörk tid utan stjärnor, medan gravitationen långsamt drog ihop gasen till tätare moln. Efter 100–200 miljoner år tros molnen ha blivit så täta och varma att de första stjärnorna tändes, och under den första miljarden år bildades de första galaxerna.' },
        { typ: 'rubrik', text: 'Många tror att Big Bang var en explosion' },
        { typ: 'text', text: 'Namnet Big Bang, "den stora smällen", får det att låta som en explosion som slungade ut materia från en punkt. Men det var inte så. Det är rummet självt som utvidgas, överallt samtidigt. Därför har universum ingen mittpunkt. Tänk dig prickar på en ballong som blåses upp. Alla prickar kommer längre från varandra, men ingen av dem är i mitten. Det är bara ballongens yta som motsvarar universum. Luften inuti och rummet utanför finns inte med i modellen. Utvidgningen blir tydlig över mycket stora avstånd. System som hålls ihop av gravitationen, som solsystemet och Vintergatan, utvidgas inte.' },
        // [BILD A3: ballongmodellen i numrerade steg: 1 en ballong med prickar (galaxer) och avståndet mellan två prickar utmärkt · 2 ballongen blåses upp och alla avstånd blir större · 3 från vilken prick som helst ser det ut som om alla andra flyttar sig bort, och de som är längst bort flyttar sig snabbast. Text vid figuren: bara ballongens yta motsvarar universum]
        { id: 'bild-a3', typ: 'figur', namn: 'universum', lage: 'ballong', bildtext: 'Bara ballongens yta motsvarar universum. När ballongen blåses upp blir alla avstånd större.' },
        { typ: 'rubrik', text: 'Tre observationer som stöder Big Bang' },
        { typ: 'text', text: 'Forskarna har tre starka observationer som stöder att universum började så här. Den första är att galaxerna i genomsnitt rör sig bort från varandra. Det syns på att ljuset från dem är förskjutet mot längre våglängder, mot det röda. Det kallas *rödförskjutning*. År 1929 visade Edwin Hubble att ju längre bort en galax är, desto snabbare rör den sig i genomsnitt bort från oss. Den andra är att strålningen från tiden när de första atomerna bildades fortfarande finns kvar överallt i rymden. Den har dragits ut av utvidgningen och är i dag mest mikrovågor. Det kallas *den kosmiska bakgrundsstrålningen*. Den tredje är att mängden väte och helium i universum stämmer väl med beräkningarna av Big Bang.' }
      ]
    },
    {
      id: 'stjarnans-liv', titel: 'En stjärnas liv',
      block: [
        { typ: 'rubrik', text: 'Stjärnor föds i nebulosor' },
        { typ: 'text', text: 'En stjärna föds i en nebulosa. Gravitationen drar ihop gasen i de tätaste delarna av molnet till klumpar. Ibland sätts det igång av en störning, till exempel tryckvågen från en exploderande stjärna. En klump som växer drar till sig ännu mer gas, och i mitten blir trycket och temperaturen allt högre. Klumpen kallas nu en *protostjärna*. Vid ungefär tio miljoner °C startar *fusion*: vätekärnor slås ihop till heliumkärnor. Då tänds stjärnan. Av resterna runt den nya stjärnan kan planeter bildas.' },
        { typ: 'rubrik', text: 'Fusionen håller stjärnan lysande' },
        { typ: 'text', text: 'I en stjärna slås fyra vätekärnor, genom flera steg, ihop till en heliumkärna. Lite av massan blir då energi, som strålar ut som ljus och värme. Solen gör om ungefär fyra miljoner ton massa till energi varje sekund. Under största delen av sitt liv är en stjärna stabil. Gravitationen drar gasen inåt, och trycket från den heta gasen trycker utåt. När krafterna är i balans behåller stjärnan ungefär samma storlek. Solen har lyst i 4,6 miljarder år och har bränsle för ungefär fem miljarder år till.' },
        { typ: 'rubrik', text: 'Färgen visar temperaturen' },
        { typ: 'text', text: 'Stjärnor har olika färg. Färgen visar hur varm ytan är. Röda stjärnor är svalast, ungefär 3 000 °C. Gula stjärnor som solen har omkring 5 500 °C, fast solens ljus egentligen är nästan vitt, vita omkring 10 000 °C, och blå stjärnor är hetast, över 20 000 °C.' }
      ]
    },
    {
      id: 'stjarnans-dod', titel: 'En stjärnas död',
      block: [
        { typ: 'rubrik', text: 'Massan avgör hur stjärnan dör' },
        { typ: 'text', text: 'Massan avgör både hur länge en stjärna lever och hur den dör. En tung stjärna har mer bränsle, men den förbrukar det mycket snabbare. Ju större massa en stjärna har, desto kortare blir därför dess liv. De minsta stjärnorna, röda dvärgar, hushållar med vätet och kan lysa i tusentals miljarder år. Solen lyser stabilt i ungefär tio miljarder år. En stjärna med många gånger solens massa förbrukar sitt bränsle på några miljoner år. Stjärnor som solen och tunga stjärnor slutar på olika sätt:' },
        // [BILD A4: en stjärnas livscykel i numrerade steg, med en gemensam början och två vägar ("börja här"): 1 nebulosa · 2 gravitationen drar ihop gasen, fusionen startar och stjärnan tänds · 3 stjärnan lyser stabilt, solen i ca 10 miljarder år, en tung stjärna bara några miljoner år. Övre vägen, stjärnor som solen: 4a vätet tar slut i kärnan, kärnan dras ihop och blir varmare, de yttre delarna sväller till en röd jätte och helium slås ihop till kol och syre · 5a de yttre lagren blåses av som en planetarisk nebulosa · 6a kvar blir en vit dvärg, ungefär stor som jorden. Nedre vägen, stjärnor med mer än ca 8 gånger solens massa: 4b röd superjätte, fusionen bygger allt tyngre ämnen ända till järn · 5b kärnan störtar ihop och stjärnan exploderar ofta som en supernova · 6b kvar blir en neutronstjärna eller ett svart hål. Storlekarna är inte i skala]
        { id: 'bild-a4', typ: 'figur', namn: 'universum', lage: 'livscykel', bildtext: 'Massan avgör hur en stjärna dör. Storlekarna är inte i skala.' },
        { typ: 'text', text: 'När vätet i kärnan tar slut i en stjärna som solen dras kärnan ihop och blir varmare. Samtidigt sväller de yttre delarna, och stjärnan blir en *röd jätte*. Till slut blir kärnan så het att helium kan slås ihop till kol och syre. Sedan blåser stjärnan av sina yttre lager som ett glödande gasskal, en planetarisk nebulosa. Kvar blir kärnan, en *vit dvärg* ungefär lika stor som jorden, som sakta svalnar. Det blir ingen explosion.' },
        { typ: 'text', text: 'En stjärna med mer än ungefär åtta gånger solens massa kan i stället utvecklas till en röd superjätte. I den bygger fusionen allt tyngre ämnen, ända till järn. När järnkärnor slås ihop krävs energi i stället för att energi frigörs, så när kärnan har blivit järn tar fusionen slut. Då störtar kärnan ihop på en bråkdel av en sekund, och stjärnan exploderar ofta som en *supernova*. Vissa tunga stjärnor kan i stället störta ihop till ett svart hål utan en stor explosion. Kvar blir en *neutronstjärna|neutronstjärna*, bara ungefär 20 km bred men så tät att en sockerbit av den skulle ha en massa på hundratals miljoner ton, eller ett *svart hål*.' },
        { typ: 'rubrik', text: 'Vi är gjorda av stjärnstoft' },
        { typ: 'text', text: 'De flesta grundämnen tyngre än helium, som kolet i din kropp och syret du andas, har bildats i stjärnor. Många av de tyngsta grundämnena bildas vid supernovor och när neutronstjärnor krockar. När stjärnor dör sprids ämnena ut i rymden och blir en del av nya nebulosor, där nya stjärnor och planeter föds. Därför brukar man säga att vi är gjorda av stjärnstoft.' }
      ]
    },
    {
      id: 'svarta-hal', titel: 'Svarta hål',
      block: [
        { typ: 'rubrik', text: 'Inte ens ljus kommer ut' },
        { typ: 'text', text: 'Ett *svart hål* har så stark gravitation att inte ens ljus kan komma ut från det. Gränsen runt det svarta hålet, där ingenting längre kan komma ut, kallas *händelsehorisont|händelsehorisonten*. Små svarta hål bildas när tunga stjärnor dör. De har en massa som några till tiotals solar. Mitt i de flesta stora galaxer finns ett supermassivt svart hål med en massa som miljontals eller miljardtals solar.' },
        { typ: 'rubrik', text: 'Många tror att svarta hål suger in allt' },
        { typ: 'text', text: 'Ett svart hål är ingen dammsugare som drar in allt i rymden. På avstånd drar det precis som vilken annan himlakropp som helst med samma massa. Om solen skulle bytas ut mot ett svart hål med samma massa skulle jorden fortsätta i sin bana som förut. Det skulle bara bli mörkt och kallt.' }
      ]
    },
    {
      id: 'exoplaneter', titel: 'Liv på andra planeter',
      block: [
        { typ: 'rubrik', text: 'Exoplaneter kretsar kring andra stjärnor' },
        { typ: 'text', text: 'En *exoplanet* är en planet som kretsar kring en annan stjärna än solen. Den första exoplaneten kring en stjärna som liknar solen hittades 1995, och år 2026 kände man till över 6 000. De flesta hittas med *passagemetoden*:' },
        { typ: 'text', text: 'Metoden fungerar bara om planetens bana ligger så att planeten passerar framför stjärnan sett från jorden. Varje gång den gör det blir stjärnan en aning mörkare. Hur mycket ljuset minskar visar hur stor planeten är jämfört med stjärnan, och hur ofta det händer visar hur lång tid ett varv tar.' },
        // [BILD A5: passagemetoden i numrerade steg, med stjärnan och planeten överst och ett diagram över stjärnans ljus under: 1 planeten är bredvid stjärnan och stjärnans ljusstyrka är oförändrad · 2 planeten passerar framför stjärnan och skymmer en liten del av ljuset, så kurvan går ned lite · 3 planeten har passerat och ljuset är som förut · 4 samma dipp kommer igen varje gång planeten har gått ett varv; diagrammet visar minst tre lika dippar med lika långt mellan. Ett öga till vänster om figuren visar att vi tittar från sidan, i planetbanans plan. Diagrammets axlar: tid (vågrätt), stjärnans ljus (lodrätt)]
        { id: 'bild-a5', typ: 'figur', namn: 'universum', lage: 'passage', bildtext: 'När planeten passerar framför stjärnan blir ljuset lite svagare, och dippen kommer igen varje varv. Storlekarna är inte i skala.' },
        { typ: 'rubrik', text: 'Vad behövs för liv?' },
        { typ: 'text', text: 'Allt liv vi känner till behöver flytande vatten, en energikälla och ämnen att bygga med, som kol. Därför letar forskarna efter planeter i stjärnans *beboeliga zon*. Det är området där temperaturen skulle kunna tillåta flytande vatten på en planets yta, om planeten också har en lämplig atmosfär. Att en planet ligger i den beboeliga zonen betyder alltså inte att den har vatten. En atmosfär skyddar mot strålning och jämnar ut temperaturen, men liv skulle också kunna finnas i vatten under ett skyddande istäcke. Även i vårt eget solsystem kan det finnas platser för liv. Mars hade flytande vatten för länge sedan, och under isen på Jupiters måne Europa och Saturnus måne Enceladus finns hav.' },
        { typ: 'rubrik', text: 'Finns det liv någon annanstans?' },
        { typ: 'text', text: 'Forskarna uppskattar att det kan finnas miljarder planeter i beboeliga zoner bara i Vintergatan, och många tror därför att liv borde finnas på fler ställen. Men ännu har ingen hittat något bevis, varken för enkla livsformer eller för radiosignaler från andra civilisationer. James Webb-teleskopet kan undersöka exoplaneternas atmosfärer och leta efter ämnen som syre och metan. De kan vara tecken på liv, men de kan också bildas utan liv, så de är inga bevis. Avstånden gör besök nästan omöjliga, och även samtal tar lång tid. Om vi skickar en radiosignal till en planet 100 ljusår bort tar det minst 200 år innan vi kan få ett svar.' }
      ]
    },
    {
      id: 'avstand', titel: 'Avstånd i rymden',
      block: [
        { typ: 'rubrik', text: 'Avstånd mäts i hur långt ljuset hinner' },
        { typ: 'text', text: 'Avstånden i rymden är så stora att kilometer blir opraktiskt. I stället anger man hur lång tid ljuset behöver för att färdas sträckan. Ljuset färdas ungefär 300 000 km varje sekund i vakuum.' },
        { typ: 'text', text: 'En *ljussekund* är den sträcka ljuset färdas på en sekund, 300 000 km. Månen ligger ungefär 1,3 ljussekunder bort. En *ljusminut* är 60 gånger längre, 18 miljoner km. Solen ligger ungefär 8,3 ljusminuter bort, alltså 150 miljoner km.' },
        // [BILD A6: tabell, strukturfigur. Kolumner: enhet · så långt hinner ljuset · exempel. Rader: ljussekund – 300 000 km – månen ca 1,3 ljussekunder bort · ljusminut – 18 miljoner km – solen ca 8,3 ljusminuter bort · ljusår – ca 9 460 miljarder km – närmaste stjärnan, Proxima Centauri, 4,2 ljusår bort; Andromedagalaxen 2,5 miljoner ljusår bort]
        { id: 'bild-a6', typ: 'tabell', rubriker: ['Enhet', 'Så långt hinner ljuset', 'Exempel'], rader: [['Ljussekund', '300 000 km', 'månen ca 1,3 ljussekunder bort'], ['Ljusminut', '18 miljoner km', 'solen ca 8,3 ljusminuter bort'], ['Ljusår', 'ca 9 460 miljarder km', 'närmaste stjärnan, Proxima Centauri, 4,2 ljusår bort; Andromedagalaxen 2,5 miljoner ljusår bort']] },
        { typ: 'exempel', rubrik: 'Avståndet till solen', stycken: [
          ['Ljuset från solen behöver ungefär 500 sekunder för att nå jorden. Hur långt bort är solen?'],
          ['Givet: v = 300 000 km/s, t = 500 s. Sökt: sträckan s.'],
          ['Lösning:',
           's = v · t = 300 000 km/s · 500 s = 150 000 000 km',
           'Svar: Solen är ungefär 150 miljoner km bort.']
        ] },
        { typ: 'text', text: ' Ett *ljusår* är den sträcka ljuset färdas på ett år, ungefär 9 460 miljarder km. Den närmaste stjärnan efter solen, Proxima Centauri, ligger 4,2 ljusår bort.' },
        { typ: 'rubrik', text: 'Många tror att ljusår är en tid' },
        { typ: 'text', text: 'Ordet ljusår innehåller ordet år, men ett ljusår är ett avstånd, inte en tid. Däremot säger avståndet något om tid. Ljuset från en stjärna som ligger 100 ljusår bort har varit på väg i 100 år. När du tittar ut i rymden ser du alltså bakåt i tiden. Andromedagalaxen ser du som den såg ut för 2,5 miljoner år sedan.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Universum är allt som finns och är ungefär 13,8 miljarder år gammalt. Stjärnorna är samlade i galaxer.',
          'Vintergatan är vår galax, en stavspiralgalax med en tunn skiva och 100–400 miljarder stjärnor. Solen ligger i en spiralarm.',
          'Bara ungefär 5 procent av universum är vanlig materia. Resten är mörk materia och mörk energi.',
          'Big Bang var ingen explosion. Rummet självt började utvidgas, överallt samtidigt.',
          'Efter Big Bang bildades först protoner och neutroner, sedan heliumkärnor, efter 380 000 år atomer, och efter 100–200 miljoner år tros de första stjärnorna ha tänts.',
          'Tre observationer stöder Big Bang: galaxernas rödförskjutning, den kosmiska bakgrundsstrålningen och mängden väte och helium.',
          'En stjärna föds i en nebulosa när gravitationen drar ihop gasen till en protostjärna och fusionen startar. Den lyser stabilt så länge gravitationen och trycket är i balans.',
          'Ju större massa en stjärna har, desto kortare lever den.',
          'En stjärna som solen blir en röd jätte och sedan en vit dvärg. En tung stjärna exploderar ofta som en supernova och blir en neutronstjärna eller ett svart hål.',
          'Från ett svart hål kommer inte ens ljus ut, men på avstånd drar det som vilken himlakropp som helst med samma massa.',
          'En exoplanet kretsar kring en annan stjärna. Liv som vi känner det behöver flytande vatten, och inget liv utanför jorden har hittats än.',
          'En ljussekund är 300 000 km, en ljusminut 18 miljoner km och ett ljusår ungefär 9 460 miljarder km. Ett ljusår är ett avstånd, inte en tid.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
