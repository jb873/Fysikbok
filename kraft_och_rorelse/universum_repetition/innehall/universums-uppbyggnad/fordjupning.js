/* Avsnittssida V. Repetition: universum, text A: Universums uppbyggnad – nivån fordjupning (📕).
 * Arbetsorder 41 (2026-11-26): kallor/kap3/V-A-Repetition-Universums-uppbyggnad-alla-nivaer-v5.md (# 📕 FÖRDJUPNING), införd ordagrant i
 * strömformatet av verktyg/kap3-omvandlare.js --text una: ## = avsnitt, ### = rubrik, ett stycke = ett textblock,
 * "Det här lär du dig:" = liten rubrik utan kolon. Tilläggen enligt kapitlets norm: rutan "Så bläddrar du" sist i
 * Inledningen och länkblocket sist i det sista numrerade avsnittet och i Sammanfattningen (ingen ruta "Vill du gå
 * vidare?": ordern). [BILD …] står som kommentar, med figuren efter (kap3-figurer-una.js).
 */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Krafterna styr universum' },
        { typ: 'text', text: 'Samma lagar för kraft och rörelse som gäller för en boll på skolgården gäller i hela universum. I den här fördjupningen använder du det du kan om resulterande kraft, cirkelrörelse och kraft och motkraft för att förstå varför stjärnor lyser stabilt i miljarder år, hur man vet att det finns mörk materia och hur man kan hitta planeter man inte ser.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'varför en stjärna är en balans mellan två krafter, och vad som händer när balansen bryts',
          'hur krafterna i en galax avslöjar att det finns *mörk materia*',
          'hur kraft och motkraft gör att man kan hitta en planet genom att stjärnan vickar'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'stjarnan-i-balans', titel: 'Stjärnan i balans',
      block: [
        { typ: 'rubrik', text: 'Två krafter som tar ut varandra' },
        { typ: 'text', text: 'Tänk dig en liten bit gas någonstans inne i en stjärna. Gravitationen drar den inåt, mot stjärnans mitt. Gasen runt omkring trycker på den från alla håll. Men trycket är högre närmare mitten än längre ut, så gasen innanför trycker hårdare utåt än gasen utanför trycker inåt. Tryckskillnaden ger en resulterande tryckkraft utåt. I en stabil stjärna är gravitationen och tryckkraften lika stora och motriktade. Den resulterande kraften är noll, och då ändras inte gasens rörelse. Stjärnan varken krymper eller växer. Det är samma sak som när du står still på golvet: tyngdkraften drar dig nedåt, golvet trycker dig uppåt lika mycket, och du står kvar. Den här balansen kallas *hydrostatisk jämvikt*.' },
        // [BILD A7: krafterna i en stjärna, strukturfigur: en stjärna i genomskärning med en liten bit gas markerad halvvägs ut. På gasbiten två lika långa kraftpilar i guld: en inåt mot mitten, namn "gravitationen", och en utåt, namn "resulterande tryckkraft". Under: "resulterande kraft = 0". Bredvid, i en egen ruta, gasbiten förstorad: tryckpilar från gasen innanför (större) och från gasen utanför (mindre), namn "trycket är högre inåt", och en guldpil "resulterande tryckkraft utåt". Rutorna åtskilda så att de enskilda tryckpilarna inte blandas ihop med den resulterande kraften]
        { id: 'bild-a7', typ: 'figur', namn: 'universum', lage: 'stjarna-balans', bildtext: 'Gravitationen inåt och den resulterande tryckkraften utåt är lika stora, så gasen i stjärnan är i jämvikt. Gasbiten är förstorad i den högra rutan.' },
        { typ: 'rubrik', text: 'Fusionen håller trycket uppe' },
        { typ: 'text', text: 'Trycket kommer av att gasen är het, och värmen kommer från fusionen i kärnan. Energin som fusionen ger ersätter hela tiden det som strålar ut från ytan. Om fusionen skulle bli lite starkare, blir gasen varmare och trycket större. Stjärnan sväller lite, kärnan svalnar och fusionen saktar in. Blir fusionen svagare krymper stjärnan lite, kärnan blir varmare och fusionen går fortare igen. Stjärnan reglerar sig själv, ungefär som en termostat.' },
        { typ: 'rubrik', text: 'När bränslet tar slut vinner gravitationen' },
        { typ: 'text', text: 'När bränslet i kärnan tar slut kan trycket inte längre hållas uppe. Då är krafterna inte längre i balans, och den resulterande kraften pekar inåt. Kärnan dras ihop och blir hetare. I en stjärna som solen sväller samtidigt de yttre lagren, och stjärnan blir en röd jätte. Till slut blir kärnan så het att helium börjar slås ihop till kol och syre, och en ny balans uppstår för en tid. I en tung stjärna, där kärnan till slut blir järn, finns ingen fusion kvar som kan rädda den. Gravitationen vinner helt, och kärnan störtar ihop på en bråkdel av en sekund. Det är början på en supernova.' }
      ]
    },
    {
      id: 'osynlig-massa', titel: 'Krafter som avslöjar osynlig massa',
      block: [
        { typ: 'rubrik', text: 'Det som går i cirkel behöver en kraft mot mitten' },
        { typ: 'text', text: 'En boll som du svänger runt i ett snöre går i en cirkel bara så länge snöret drar den inåt. Släpper du snöret fortsätter bollen rakt fram, enligt tröghetslagen. På samma sätt behöver en stjärna som går runt i en galax en kraft som hela tiden drar den mot galaxens mitt. Den kraften är gravitationen från galaxens massa, framför allt den som finns närmare mitten än stjärnan. Vid samma avstånd från galaxens mitt gäller att ju snabbare stjärnan går, desto större kraft behövs för att hålla den kvar i banan.' },
        { typ: 'rubrik', text: 'Galaxerna snurrar för fort' },
        { typ: 'text', text: 'I solsystemet går de yttre planeterna långsammare än de inre, eftersom solens dragningskraft blir svagare längre ut. Merkurius rör sig nästan nio gånger så snabbt som Neptunus. Forskarna väntade sig samma sak i galaxerna, där det mesta av stjärnorna och gasen syns nära mitten. Men på 1970-talet mätte den amerikanska astronomen Vera Rubin hur fort stjärnorna i andra galaxer rör sig, och de yttre stjärnorna rörde sig ungefär lika fort som de inre. Det betyder att kraften mot mitten är mycket större än den vanliga materian kan ge. Galaxen måste innehålla mycket mer massa än den vanliga materian. Redan år 1933 hade den schweiziske astronomen Fritz Zwicky gjort en annan observation som pekade åt samma håll: galaxerna i en galaxhop rörde sig så fort att hopen borde ha flugit isär. Båda observationerna stöder att det finns osynlig massa. Den osynliga massan kallas *mörk materia*.' },
        // [BILD A8: hur fort stjärnorna i en galax rör sig, diagram: vågräta axeln avstånd från galaxens mitt, lodräta axeln fart. Två kurvor: en streckad som stiger och sedan sjunker långt ut, namn "förväntat utifrån den vanliga materian", och en heldragen som stiger och sedan ligger kvar på samma höjd, namn "uppmätt". Skillnaden mellan kurvorna markerad, namn "mörk materia behövs"]
        { id: 'bild-a8', typ: 'figur', namn: 'universum', lage: 'rotationskurva', bildtext: 'Stjärnorna långt ut i galaxen rör sig lika fort som de nära mitten. Då behövs mer massa än den vanliga materian.' }
      ]
    },
    {
      id: 'kraft-och-motkraft', titel: 'Kraft och motkraft hittar planeter',
      block: [
        { typ: 'rubrik', text: 'Planeten drar också i stjärnan' },
        { typ: 'text', text: 'När en stjärna drar i en planet med sin gravitation drar planeten lika mycket tillbaka i stjärnan. Det är kraft och motkraft. Krafterna är lika stora, men stjärnan har mycket större massa och är därför mycket trögare. Samma kraft ändrar stjärnans rörelse mycket mindre än planetens. Båda kretsar i själva verket runt en gemensam punkt, deras gemensamma tyngdpunkt, som ligger nära stjärnans mitt. Därför vickar stjärnan lite fram och tillbaka i takt med att planeten går runt. Jupiter får på samma sätt solen att vicka.' },
        // [BILD A9: stjärnan vickar, strukturfigur sedd uppifrån: en stjärna och en planet på var sin sida om ett kryss, namn "gemensam tyngdpunkt". Planetens stora bana och stjärnans lilla bana runt krysset. Två lika långa kraftpilar i guld, var och en med sin början på det föremål som påverkas: en på stjärnan riktad mot planeten (planetens drag i stjärnan) och en på planeten riktad mot stjärnan (stjärnans drag i planeten), namn "kraft" och "motkraft". Text vid figuren: krafterna verkar på olika föremål och tar inte ut varandra. Stjärnans bana är förstorad för att synas]
        { id: 'bild-a9', typ: 'figur', namn: 'universum', lage: 'vickar', bildtext: 'Krafterna verkar på olika föremål och tar inte ut varandra. Stjärnans bana är förstorad för att synas.' },
        { typ: 'rubrik', text: 'Dopplereffekten avslöjar vickningen' },
        { typ: 'text', text: 'Vickningen är för liten för att synas direkt, men den syns i stjärnans ljus. När stjärnan rör sig mot oss trycks ljusvågorna ihop och ljuset blir lite blåare. När den rör sig bort dras de ut och ljuset blir lite rödare. Det är samma *dopplereffekt|dopplereffekt* som gör att en ambulans låter ljusare när den kommer mot dig och mörkare när den åker bort. Genom att mäta hur spektrallinjerna i stjärnans ljus flyttar sig fram och tillbaka kan forskarna bestämma hur lång tid ett varv tar och uppskatta hur stor massa planeten minst har. Metoden kallas *radialhastighetsmetoden*. Den mäter bara den del av rörelsen som går mot oss eller bort från oss. Ser vi planetbanan rakt uppifrån märks ingen vickning alls, och lutar banan blir den mindre. Därför ger metoden planetens minsta möjliga massa. Det var på det sättet den första exoplaneten kring en sollik stjärna, 51 Pegasi b, hittades år 1995.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'I en stabil stjärna är gravitationen inåt och tryckkraften utåt lika stora. Tryckkraften kommer av att trycket är högre närmare mitten. Den resulterande kraften är noll, hydrostatisk jämvikt.',
          'Fusionen håller trycket uppe. När bränslet tar slut vinner gravitationen och kärnan dras ihop. I en tung stjärna slutar det ofta med en supernova.',
          'En stjärna som går runt i en galax behöver en kraft mot mitten. Den kraften är gravitationen från galaxens massa.',
          'Stjärnorna långt ut i galaxerna rör sig lika fort som de nära mitten. Därför måste det finnas mycket mer massa än den vi ser, mörk materia.',
          'En planet drar i sin stjärna lika mycket som stjärnan drar i planeten. Stjärnan är mycket trögare men vickar ändå lite.',
          'Vickningen syns som en dopplereffekt i stjärnans ljus, radialhastighetsmetoden. Så hittades den första exoplaneten kring en sollik stjärna 1995.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
