/* Avsnittssida V. Repetition: universum, text A: Universums uppbyggnad – nivån enkel (📗).
 * Arbetsorder 41 (2026-11-26): kallor/kap3/V-A-Repetition-Universums-uppbyggnad-alla-nivaer-v5.md (# 📗 ENKEL), införd ordagrant i
 * strömformatet av verktyg/kap3-omvandlare.js --text una: ## = avsnitt, ### = rubrik, ett stycke = ett textblock,
 * "Det här lär du dig:" = liten rubrik utan kolon. Tilläggen enligt kapitlets norm: rutan "Så bläddrar du" sist i
 * Inledningen och länkblocket sist i det sista numrerade avsnittet och i Sammanfattningen (ingen ruta "Vill du gå
 * vidare?": ordern). [BILD …] står som kommentar, med figuren efter (kap3-figurer-una.js).
 */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Repetition: universums uppbyggnad' },
        { typ: 'text', text: 'Du har redan arbetat med universum. Den här repetitionen samlar det viktigaste om hur universum är uppbyggt.' },
        { typ: 'text', text: 'Du får repetera vad galaxer är och hur allt började. Du får följa en stjärna från det att den föds tills den dör. Du får fundera på om det kan finnas liv på andra planeter. Och du får lära dig hur man mäter de enorma avstånden i rymden.' },
        { typ: 'underrubrik', text: 'Det här repeterar du' },
        { typ: 'punkter', punkter: [
          '*galax*, *Vintergatan|Vintergatan* och *nebulosa*',
          '*Big Bang|big bang*, från universums början till de första stjärnorna',
          'en stjärnas liv, från *nebulosa* till *vit dvärg*, *neutronstjärna* eller *svart hål*',
          '*exoplanet* och om det kan finnas liv på andra planeter',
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
        { typ: 'text', text: 'Universum är allt som finns. Det är rummet och tiden. Det är alla stjärnor, planeter och gasmoln. Det är också all energi. Universum är ungefär 13,8 miljarder år gammalt.' },
        { typ: 'text', text: 'Stjärnorna i universum är inte utspridda hur som helst. De är samlade i jättelika grupper som kallas *galaxer|galax*. En galax kan innehålla hundratals miljarder stjärnor. Galaxerna är i sin tur samlade i grupper och hopar.' },
        { typ: 'text', text: 'I den del av universum som vi kan se finns minst hundratals miljarder galaxer.' },
        // [BILD A1: från jorden till universum, strukturfigur i fem rader under varandra, varje rad med en enkel ritning och ett namn: jorden · solsystemet (solen och planeterna) · Vintergatan (en spiralgalax, solens läge markerat) · Lokala gruppen (Vintergatan, Andromedagalaxen och mindre galaxer) · det observerbara universum (många galaxhopar). Till höger om varje rad en storleksuppgift: 12 700 km · ca 4 ljustimmar från solen till Neptunus · ca 100 000 ljusår · ca 10 miljoner ljusår · ca 93 miljarder ljusår]
        { id: 'bild-a1', typ: 'figur', namn: 'universum', lage: 'skalor', bildtext: 'Varje rad är mycket större än raden ovanför. Ritningarna är inte i skala.' },
        { typ: 'rubrik', text: 'Vintergatan är vår galax' },
        { typ: 'text', text: 'Solen är en stjärna i en galax som heter *Vintergatan|Vintergatan*. I Vintergatan finns 100–400 miljarder stjärnor.' },
        { typ: 'text', text: 'Vintergatan är platt som en skiva. Den är ungefär 100 000 ljusår bred. Den tunna skivan där de flesta stjärnorna finns är bara ungefär 1 000 ljusår tjock. Stjärnorna ligger i armar som vrider sig som en spiral runt mitten. Därför kallas Vintergatan en spiralgalax. Mitten är lite avlång, och då kallas den en stavspiralgalax.' },
        { typ: 'text', text: 'Solen ligger i en mindre spiralarm som heter Orionarmen. Den ligger ungefär 26 000 ljusår från mitten. På en mörk natt kan du se Vintergatan som ett ljust band över himlen. Det du ser är skivan, sedd inifrån.' },
        { typ: 'text', text: 'I mitten av Vintergatan finns ett svart hål. Det har lika stor massa som fyra miljoner solar. Vintergatans närmaste stora granne är Andromedagalaxen. Den ligger 2,5 miljoner ljusår bort.' },
        { typ: 'rubrik', text: 'Nebulosor är moln av gas och stoft' },
        { typ: 'text', text: 'Mellan stjärnorna finns stora moln av gas och stoft. De kallas *nebulosor|nebulosa*. I en del nebulosor föds nya stjärnor. Orionnebulosan är ett exempel. Andra nebulosor är rester efter stjärnor som har dött.' },
        { typ: 'rubrik', text: 'Det mesta i universum kan vi inte se' },
        { typ: 'text', text: 'Stjärnorna, planeterna, gasmolnen och våra egna kroppar är byggda av vanlig materia. Men vanlig materia är bara ungefär 5 procent av allt som finns i universum.' },
        { typ: 'text', text: 'Ungefär 27 procent är *mörk materia*. Den syns inte. Men den drar i allt annat med sin gravitation, och därför vet man att den finns.' },
        { typ: 'text', text: 'Resten, ungefär 68 procent, kallas *mörk energi*. Det är namnet på det som får universum att utvidgas allt snabbare.' },
        { typ: 'text', text: 'Ingen vet än vad mörk materia och mörk energi egentligen är.' }
      ]
    },
    {
      id: 'big-bang', titel: 'Big Bang',
      block: [
        { typ: 'rubrik', text: 'Universum började för 13,8 miljarder år sedan' },
        { typ: 'text', text: 'För ungefär 13,8 miljarder år sedan var universum extremt varmt och tätt. Sedan dess har universum utvidgats och svalnat. Det kallas *Big Bang|big bang*.' },
        { typ: 'text', text: 'Så här gick det till fram till de första stjärnorna:' },
        { typ: 'punkter', punkter: [
          'För 13,8 miljarder år sedan: universum är extremt varmt och tätt och börjar utvidgas.',
          'Under den första sekunden: protoner och neutroner bildas.',
          'Under de första minuterna: protoner och neutroner slås ihop till heliumkärnor. En vätekärna är bara en ensam proton, så de fanns redan. Nästan alla atomkärnor är nu vätekärnor eller heliumkärnor.',
          'Efter ungefär 380 000 år: universum har svalnat till omkring 3 000 kelvin, ungefär 2 700 °C. Atomkärnorna fångar in elektroner, och de första atomerna bildas. Nu kan ljuset färdas fritt för första gången.',
          'Sedan kommer en lång mörk tid utan stjärnor. Gravitationen drar långsamt ihop gasen till tätare moln.',
          'Efter 100–200 miljoner år: molnen tros ha blivit så täta och varma att de första stjärnorna tänds.',
          'Under den första miljarden år: de första galaxerna bildas.'
        ] },
        // [BILD A2: Big Bang till de första stjärnorna i numrerade steg längs en tidslinje från vänster till höger ("börja här"): 1 för 13,8 miljarder år sedan: universum är extremt varmt och tätt och börjar utvidgas · 2 första sekunden: protoner och neutroner bildas · 3 efter några minuter: protoner och neutroner bildar heliumkärnor; vätekärnorna är ensamma protoner · 4 efter ca 380 000 år: de första atomerna bildas och ljuset kan färdas fritt · 5 den mörka tiden: gravitationen drar ihop gasen till moln · 6 efter ca 100–200 miljoner år: de första stjärnorna tros tändas · 7 under den första miljarden år: de första galaxerna bildas. Tidslinjen är inte i skala]
        { id: 'bild-a2', typ: 'figur', namn: 'universum', lage: 'big-bang', bildtext: 'Från Big Bang till de första galaxerna. Tidslinjen är inte i skala.' },
        { typ: 'rubrik', text: 'Många tror att Big Bang var en explosion' },
        { typ: 'text', text: 'Big Bang betyder "den stora smällen". Namnet får det att låta som en explosion, där saker slungades ut från en punkt. Men det var inte så.' },
        { typ: 'text', text: 'Det är rummet självt som utvidgas. Det händer överallt samtidigt. Därför har universum ingen mittpunkt.' },
        { typ: 'text', text: 'Du kan tänka dig prickar på en ballong:' },
        { typ: 'punkter', punkter: [
          'Måla prickar på en ballong. Prickarna är galaxer.',
          'Blås upp ballongen. Alla prickar kommer längre från varandra.',
          'Titta från vilken prick som helst. Det ser ut som om alla andra prickar flyttar sig bort. De som är längst bort flyttar sig snabbast.'
        ] },
        { typ: 'text', text: 'Ingen av prickarna är i mitten.' },
        { typ: 'text', text: 'I modellen är det bara ballongens yta som är universum. Luften inuti och rummet utanför finns inte med. Utvidgningen blir tydlig över mycket stora avstånd. Solsystemet och Vintergatan hålls ihop av gravitationen. De utvidgas inte.' },
        // [BILD A3: ballongmodellen i numrerade steg: 1 en ballong med prickar (galaxer) och avståndet mellan två prickar utmärkt · 2 ballongen blåses upp och alla avstånd blir större · 3 från vilken prick som helst ser det ut som om alla andra flyttar sig bort, och de som är längst bort flyttar sig snabbast. Text vid figuren: bara ballongens yta motsvarar universum]
        { id: 'bild-a3', typ: 'figur', namn: 'universum', lage: 'ballong', bildtext: 'Bara ballongens yta motsvarar universum. När ballongen blåses upp blir alla avstånd större.' },
        { typ: 'rubrik', text: 'Tre observationer som stöder Big Bang' },
        { typ: 'text', text: 'Forskarna har tre starka observationer som stöder att universum började med Big Bang.' },
        { typ: 'text', text: 'Den första är att galaxerna i genomsnitt rör sig bort från varandra. Det syns på ljuset från galaxerna. Det har längre våglängd än väntat, det är förskjutet mot rött. Det kallas *rödförskjutning*. År 1929 visade Edwin Hubble att ju längre bort en galax är, desto snabbare rör den sig i genomsnitt bort från oss.' },
        { typ: 'text', text: 'Den andra är strålningen från tiden när de första atomerna bildades. Den finns fortfarande kvar överallt i rymden. Den har dragits ut när universum har utvidgats och är i dag mest mikrovågor. Det kallas *den kosmiska bakgrundsstrålningen*.' },
        { typ: 'text', text: 'Den tredje är mängden väte och helium i universum. Den stämmer väl med beräkningarna av Big Bang.' }
      ]
    },
    {
      id: 'stjarnans-liv', titel: 'En stjärnas liv',
      block: [
        { typ: 'rubrik', text: 'Stjärnor föds i nebulosor' },
        { typ: 'text', text: 'En stjärna föds i en nebulosa. Så här går det till:' },
        { typ: 'punkter', punkter: [
          'Gravitationen börjar dra ihop gasen i de tätaste delarna av molnet till klumpar. Ibland sätts det igång av en störning, till exempel tryckvågen från en stjärna som exploderar.',
          'En klump som växer drar till sig ännu mer gas.',
          'I mitten av klumpen blir trycket och temperaturen högre och högre. Klumpen kallas nu en *protostjärna*.',
          'Vid ungefär tio miljoner °C startar *fusion*. Vätekärnor slås ihop till heliumkärnor. Nu har stjärnan tänts.',
          'Av resterna runt den nya stjärnan kan det bildas planeter.'
        ] },
        { typ: 'rubrik', text: 'Fusionen håller stjärnan lysande' },
        { typ: 'text', text: 'Inne i en stjärna slås fyra vätekärnor ihop till en heliumkärna. Det sker i flera steg. Då blir lite av massan till energi. Energin strålar ut som ljus och värme. Solen gör om ungefär fyra miljoner ton massa till energi varje sekund.' },
        { typ: 'text', text: 'Under största delen av sitt liv är en stjärna stabil. Gravitationen drar gasen inåt. Trycket från den heta gasen trycker utåt. När krafterna är i balans behåller stjärnan ungefär samma storlek.' },
        { typ: 'text', text: 'Solen har lyst i 4,6 miljarder år. Den har bränsle för ungefär fem miljarder år till.' },
        { typ: 'rubrik', text: 'Färgen visar temperaturen' },
        { typ: 'text', text: 'Stjärnor har olika färg. Färgen visar hur varm stjärnans yta är:' },
        { typ: 'punkter', punkter: [
          'Röda stjärnor är svalast, ungefär 3 000 °C.',
          'Gula stjärnor, som solen, har ungefär 5 500 °C. Solens ljus är egentligen nästan vitt.',
          'Vita stjärnor har ungefär 10 000 °C.',
          'Blå stjärnor är hetast, över 20 000 °C.'
        ] }
      ]
    },
    {
      id: 'stjarnans-dod', titel: 'En stjärnas död',
      block: [
        { typ: 'rubrik', text: 'Massan avgör hur stjärnan dör' },
        { typ: 'text', text: 'Massan avgör både hur länge en stjärna lever och hur den dör.' },
        { typ: 'text', text: 'En tung stjärna har mer bränsle än en lätt stjärna. Men den gör av med bränslet mycket snabbare. Därför lever en tung stjärna kortare tid:' },
        { typ: 'punkter', punkter: [
          'De minsta stjärnorna kallas röda dvärgar. De kan lysa i tusentals miljarder år.',
          'Solen lyser stabilt i ungefär tio miljarder år.',
          'En stjärna med många gånger solens massa gör av med sitt bränsle på några miljoner år.'
        ] },
        { typ: 'text', text: 'Stjärnor som solen dör på ett sätt. Tunga stjärnor dör på ett annat sätt. Bilden visar de två vägarna.' },
        // [BILD A4: en stjärnas livscykel i numrerade steg, med en gemensam början och två vägar ("börja här"): 1 nebulosa · 2 gravitationen drar ihop gasen, fusionen startar och stjärnan tänds · 3 stjärnan lyser stabilt, solen i ca 10 miljarder år, en tung stjärna bara några miljoner år. Övre vägen, stjärnor som solen: 4a vätet tar slut i kärnan, kärnan dras ihop och blir varmare, de yttre delarna sväller till en röd jätte och helium slås ihop till kol och syre · 5a de yttre lagren blåses av som en planetarisk nebulosa · 6a kvar blir en vit dvärg, ungefär stor som jorden. Nedre vägen, stjärnor med mer än ca 8 gånger solens massa: 4b röd superjätte, fusionen bygger allt tyngre ämnen ända till järn · 5b kärnan störtar ihop och stjärnan exploderar ofta som en supernova · 6b kvar blir en neutronstjärna eller ett svart hål. Storlekarna är inte i skala]
        { id: 'bild-a4', typ: 'figur', namn: 'universum', lage: 'livscykel', bildtext: 'Massan avgör hur en stjärna dör. Storlekarna är inte i skala.' },
        { typ: 'text', text: 'Så här dör en stjärna som solen:' },
        { typ: 'punkter', punkter: [
          'Vätet i stjärnans kärna tar slut.',
          'Kärnan dras ihop och blir varmare.',
          'Stjärnans yttre delar sväller upp. Stjärnan blir en *röd jätte*.',
          'Kärnan blir så het att helium slås ihop till kol och syre.',
          'Stjärnan blåser av sina yttre lager. De blir ett glödande skal av gas, en planetarisk nebulosa.',
          'Kvar blir kärnan. Den kallas en *vit dvärg*. Den är ungefär lika stor som jorden och svalnar sakta.'
        ] },
        { typ: 'text', text: 'Det blir ingen explosion.' },
        { typ: 'text', text: 'Så här dör en stjärna som har mer än ungefär åtta gånger så stor massa som solen:' },
        { typ: 'punkter', punkter: [
          'Stjärnan kan bli en röd superjätte.',
          'Fusionen bygger allt tyngre ämnen, ända till järn.',
          'När järnkärnor slås ihop krävs energi i stället för att energi frigörs. Därför tar fusionen slut när kärnan har blivit järn.',
          'Kärnan störtar ihop på en bråkdel av en sekund.',
          'Stjärnan exploderar ofta. Det kallas en *supernova*. Vissa tunga stjärnor störtar i stället ihop till ett svart hål utan en stor explosion.',
          'Kvar blir en *neutronstjärna|neutronstjärna* eller ett *svart hål*.'
        ] },
        { typ: 'text', text: 'En neutronstjärna är bara ungefär 20 km bred. Men den är så tät att en sockerbit av den skulle ha en massa på hundratals miljoner ton.' },
        { typ: 'rubrik', text: 'Vi är gjorda av stjärnstoft' },
        { typ: 'text', text: 'De flesta grundämnen som är tyngre än helium har bildats inne i stjärnor. Kolet i din kropp har en gång bildats i en stjärna. Det har syret du andas också.' },
        { typ: 'text', text: 'Många av de tyngsta grundämnena bildas när stjärnor exploderar och när neutronstjärnor krockar.' },
        { typ: 'text', text: 'När stjärnor dör sprids ämnena ut i rymden. Där blir de en del av nya nebulosor. Av dem bildas nya stjärnor och planeter. Så börjar kretsloppet om. Därför brukar man säga att vi är gjorda av stjärnstoft.' }
      ]
    },
    {
      id: 'svarta-hal', titel: 'Svarta hål',
      block: [
        { typ: 'rubrik', text: 'Inte ens ljus kommer ut' },
        { typ: 'text', text: 'Ett *svart hål* har så stark gravitation att inte ens ljus kan komma ut. Runt det svarta hålet finns en gräns. Innanför gränsen kan ingenting komma ut. Gränsen kallas *händelsehorisont|händelsehorisonten*.' },
        { typ: 'text', text: 'Det finns små och stora svarta hål. Små svarta hål bildas när tunga stjärnor dör. De har lika stor massa som några eller tiotals solar. Mitt i de flesta stora galaxer finns ett jättestort svart hål. Det har lika stor massa som miljontals eller miljardtals solar.' },
        { typ: 'rubrik', text: 'Många tror att svarta hål suger in allt' },
        { typ: 'text', text: 'Ett svart hål är ingen dammsugare som drar in allt i rymden. På avstånd drar det precis som vilken annan himlakropp som helst med samma massa.' },
        { typ: 'text', text: 'Tänk dig att solen byttes ut mot ett svart hål med samma massa. Då skulle jorden fortsätta i sin bana som förut. Det skulle bara bli mörkt och kallt.' }
      ]
    },
    {
      id: 'exoplaneter', titel: 'Liv på andra planeter',
      block: [
        { typ: 'rubrik', text: 'Exoplaneter kretsar kring andra stjärnor' },
        { typ: 'text', text: 'En *exoplanet* är en planet som kretsar kring en annan stjärna än solen. Den första exoplaneten kring en stjärna som liknar solen hittades år 1995. År 2026 kände man till över 6 000 exoplaneter.' },
        { typ: 'text', text: 'De flesta exoplaneter hittas med *passagemetoden*. Den fungerar bara om planetens bana ligger så att planeten passerar framför stjärnan sett från jorden. Så här fungerar den:' },
        { typ: 'punkter', punkter: [
          'Forskarna mäter hur mycket ljus som kommer från en stjärna.',
          'En planet passerar framför stjärnan. Den skymmer en liten del av ljuset.',
          'Stjärnan ser lite mörkare ut en stund.',
          'Planeten har passerat. Ljuset blir som förut.',
          'Samma sak händer igen varje gång planeten har gått ett varv.'
        ] },
        // [BILD A5: passagemetoden i numrerade steg, med stjärnan och planeten överst och ett diagram över stjärnans ljus under: 1 planeten är bredvid stjärnan och stjärnans ljusstyrka är oförändrad · 2 planeten passerar framför stjärnan och skymmer en liten del av ljuset, så kurvan går ned lite · 3 planeten har passerat och ljuset är som förut · 4 samma dipp kommer igen varje gång planeten har gått ett varv; diagrammet visar minst tre lika dippar med lika långt mellan. Ett öga till vänster om figuren visar att vi tittar från sidan, i planetbanans plan. Diagrammets axlar: tid (vågrätt), stjärnans ljus (lodrätt)]
        { id: 'bild-a5', typ: 'figur', namn: 'universum', lage: 'passage', bildtext: 'När planeten passerar framför stjärnan blir ljuset lite svagare, och dippen kommer igen varje varv. Storlekarna är inte i skala.' },
        { typ: 'text', text: 'Hur mycket mörkare stjärnan blir visar hur stor planeten är jämfört med stjärnan. Hur ofta det händer visar hur lång tid planeten tar på sig för ett varv.' },
        { typ: 'rubrik', text: 'Vad behövs för liv?' },
        { typ: 'text', text: 'Allt liv vi känner till behöver flytande vatten. Det behöver också en energikälla och ämnen att bygga med, till exempel kol.' },
        { typ: 'text', text: 'Därför letar forskarna efter planeter som ligger lagom långt från sin stjärna. Där skulle temperaturen kunna vara lagom för flytande vatten på planetens yta. Det området runt stjärnan kallas den *beboeliga zonen*. Men planeten måste också ha en lämplig atmosfär. Att en planet ligger i den beboeliga zonen betyder alltså inte att den har vatten.' },
        { typ: 'text', text: 'En atmosfär skyddar mot strålning och jämnar ut temperaturen. Men liv skulle också kunna finnas i vatten under ett tjockt lager is.' },
        { typ: 'text', text: 'Det kan finnas platser för liv även i vårt eget solsystem. Mars hade flytande vatten för länge sedan. Jupiter har en måne som heter Europa, och Saturnus har en måne som heter Enceladus. Under isen på de två månarna finns hav.' },
        { typ: 'rubrik', text: 'Finns det liv någon annanstans?' },
        { typ: 'text', text: 'Forskarna uppskattar att det kan finnas miljarder planeter i beboeliga zoner bara i Vintergatan. Därför tror många forskare att det borde finnas liv på fler ställen än jorden.' },
        { typ: 'text', text: 'Men ännu har ingen hittat något bevis. Man har inte hittat enkla livsformer. Man har inte heller hittat radiosignaler från andra civilisationer.' },
        { typ: 'text', text: 'James Webb-teleskopet kan undersöka atmosfären på exoplaneter. Det letar efter ämnen som syre och metan. De kan vara tecken på liv. Men de kan också bildas utan liv, så de är inga bevis.' },
        { typ: 'text', text: 'Avstånden är mycket stora. Därför är det nästan omöjligt att besöka andra världar. Det tar också lång tid att prata med dem. Om vi skickar en radiosignal till en planet 100 ljusår bort, tar det minst 200 år innan vi kan få ett svar.' }
      ]
    },
    {
      id: 'avstand', titel: 'Avstånd i rymden',
      block: [
        { typ: 'rubrik', text: 'Avstånd mäts i hur långt ljuset hinner' },
        { typ: 'text', text: 'Avstånden i rymden är så stora att kilometer blir opraktiskt. Därför anger man hur lång tid ljuset behöver för att färdas sträckan. Ljuset färdas ungefär 300 000 km varje sekund i vakuum.' },
        { typ: 'text', text: 'En *ljussekund* är så långt ljuset hinner på en sekund. Det är 300 000 km. Månen ligger ungefär 1,3 ljussekunder bort.' },
        // [BILD A6: tabell, strukturfigur. Kolumner: enhet · så långt hinner ljuset · exempel. Rader: ljussekund – 300 000 km – månen ca 1,3 ljussekunder bort · ljusminut – 18 miljoner km – solen ca 8,3 ljusminuter bort · ljusår – ca 9 460 miljarder km – närmaste stjärnan, Proxima Centauri, 4,2 ljusår bort; Andromedagalaxen 2,5 miljoner ljusår bort]
        { id: 'bild-a6', typ: 'tabell', rubriker: ['Enhet', 'Så långt hinner ljuset', 'Exempel'], rader: [['Ljussekund', '300 000 km', 'månen ca 1,3 ljussekunder bort'], ['Ljusminut', '18 miljoner km', 'solen ca 8,3 ljusminuter bort'], ['Ljusår', 'ca 9 460 miljarder km', 'närmaste stjärnan, Proxima Centauri, 4,2 ljusår bort; Andromedagalaxen 2,5 miljoner ljusår bort']] },
        { typ: 'text', text: 'En *ljusminut* är så långt ljuset hinner på en minut. Det är 60 gånger längre än en ljussekund, alltså 18 miljoner km. Solen ligger ungefär 8,3 ljusminuter bort. Det är 150 miljoner km.' },
        { typ: 'exempel', rubrik: 'Avståndet till solen', stycken: [
          ['Ljuset från solen behöver ungefär 500 sekunder för att nå jorden. Hur långt bort är solen?'],
          ['Givet: v = 300 000 km/s, t = 500 s. Sökt: sträckan s.'],
          ['Lösning:',
           's = v · t = 300 000 km/s · 500 s = 150 000 000 km',
           'Svar: Solen är ungefär 150 miljoner km bort.']
        ] },
        { typ: 'text', text: 'Ett *ljusår* är så långt ljuset hinner på ett år. Det är ungefär 9 460 miljarder km. Den närmaste stjärnan efter solen heter Proxima Centauri. Den ligger 4,2 ljusår bort.' },
        { typ: 'rubrik', text: 'Många tror att ljusår är en tid' },
        { typ: 'text', text: 'I ordet ljusår finns ordet år. Men ett ljusår är ett avstånd, inte en tid.' },
        { typ: 'text', text: 'Avståndet säger ändå något om tid. Tänk dig en stjärna som ligger 100 ljusår bort. Ljuset från den har varit på väg i 100 år innan det når ditt öga. När du tittar ut i rymden ser du alltså bakåt i tiden. Andromedagalaxen ser du som den såg ut för 2,5 miljoner år sedan.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Universum är allt som finns. Det är ungefär 13,8 miljarder år gammalt.',
          'Stjärnorna är samlade i galaxer. Vintergatan är vår galax.',
          'Vintergatan är en stavspiralgalax med 100–400 miljarder stjärnor. Solen ligger i en spiralarm.',
          'Bara ungefär 5 procent av universum är vanlig materia. Resten är mörk materia och mörk energi.',
          'Big Bang var ingen explosion. Rummet självt började utvidgas, överallt samtidigt.',
          'Efter Big Bang bildades först protoner och neutroner. Sedan bildades heliumkärnor och efter 380 000 år atomer. De första stjärnorna tros ha tänts efter 100–200 miljoner år.',
          'Tre observationer stöder Big Bang: galaxernas rödförskjutning, den kosmiska bakgrundsstrålningen och mängden väte och helium.',
          'En stjärna föds i en nebulosa när gravitationen drar ihop gasen och fusionen startar.',
          'En stjärna är stabil när gravitationen inåt och trycket utåt är i balans.',
          'Ju större massa en stjärna har, desto kortare lever den.',
          'En stjärna som solen blir en röd jätte och sedan en vit dvärg.',
          'En tung stjärna exploderar ofta som en supernova. Den blir en neutronstjärna eller ett svart hål.',
          'Från ett svart hål kommer inte ens ljus ut. På avstånd drar det som andra himlakroppar med samma massa.',
          'En exoplanet kretsar kring en annan stjärna. Liv som vi känner det behöver flytande vatten. I den beboeliga zonen skulle det kunna finnas flytande vatten. Inget liv utanför jorden har hittats än.',
          'En ljussekund är 300 000 km. En ljusminut är 18 miljoner km. Ett ljusår är ungefär 9 460 miljarder km.',
          'Ett ljusår är ett avstånd, inte en tid.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
