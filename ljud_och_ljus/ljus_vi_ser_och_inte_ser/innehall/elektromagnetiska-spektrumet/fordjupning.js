/* Avsnittssida IV. Ljus vi ser och ljus vi inte ser, text D: Det elektromagnetiska spektrumet – nivån fordjupning (📕).
 * Arbetsorder 40 (2026-11-26): kallor/kap2/Kap2-IV-D-Elektromagnetiska-spektrumet-alla-nivaer-v3.md (# 📕 FÖRDJUPNING), införd ordagrant i
 * strömformatet av verktyg/kap3-omvandlare.js --text 2ivd: ## = avsnitt, ### = rubrik, ett stycke = ett textblock,
 * "Det här lär du dig:" = liten rubrik utan kolon. Tilläggen enligt kapitlets norm: rutan "Så bläddrar du" sist i
 * Inledningen och länkblocket sist i det sista numrerade avsnittet och i Sammanfattningen (ingen ruta "Vill du gå
 * vidare?": ordern). [BILD …] står som kommentar, med figuren efter (kap2-figurer-ivd.js).
 */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Vad är ljus egentligen?' },
        { typ: 'text', text: 'I hela kapitlet har ljus beskrivits ibland som strålar, ibland som vågor och ibland som små paket, fotoner. Det kan verka rörigt, men det speglar en av fysikens största frågor. Forskare har grälat om svaret i flera hundra år, och svaret blev oväntat. Här får du följa diskussionen, se varför det är energin i varje foton som avgör om strålning kan skada, och hur solens strålning blir till elektricitet och till mat.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad *interferens* är och varför ljus beskrivs både som vågor och som partiklar',
          'vad den *fotoelektriska effekten* är',
          'hur en fotons energi hänger ihop med frekvensen',
          'varför UV-strålning ger solbränna men radiovågor inte gör det',
          'hur solceller och växter tar vara på strålningsenergi'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'vag-eller-partikel', titel: 'Våg eller partikel?',
      block: [
        { typ: 'rubrik', text: 'Newton mot Huygens' },
        { typ: 'text', text: 'På 1600-talet hade Isaac Newton och den holländske fysikern Christiaan Huygens olika svar på frågan om vad ljus är. Newton menade att ljus består av små partiklar som skjuts ut från ljuskällan. Det förklarade bra varför ljus går rakt fram och ger skarpa skuggor. Huygens menade att ljus är vågor, och han kunde förklara brytning med det. Eftersom Newton var så berömd fick hans partikelteori flest anhängare i över hundra år.' },
        { typ: 'rubrik', text: 'Young visade att ljus är vågor' },
        { typ: 'text', text: 'I början av 1800-talet gjorde den engelske läkaren och fysikern Thomas Young ett avgörande försök. Han lät ljus gå genom två smala springor bredvid varandra mot en skärm. Om ljus vore partiklar borde det bli två ljusa streck på skärmen. I stället blev det ett mönster med många ljusa och mörka band. Mönstret visar att ljuset har vågegenskaper: där topparna från de två springorna möts förstärker de varandra, och där en topp möter en dal tar de ut varandra. Det kallas *interferens*, och samma sak händer med vattenvågor och ljudvågor. Efter Youngs försök var de flesta övertygade om att ljus är vågor.' },
        // [BILD D8: Youngs dubbelspaltförsök, strukturfigur sedd uppifrån: ljus av en färg kommer från vänster mot en skiva med två smala springor. Från varje springa sprids halvcirkelformade vågor, som överlappar. På skärmen till höger ett mönster med flera ljusa och mörka band. Namn: två springor, ljusa band där vågorna förstärker varandra, mörka band där de tar ut varandra]
        { id: 'bild-d8', typ: 'figur', namn: 'ljus', lage: 'dubbelspalt', bildtext: 'Där vågorna från de två springorna förstärker varandra blir det ljust, och där de tar ut varandra blir det mörkt.' },
        { typ: 'rubrik', text: 'Einstein visade att ljus också beter sig som partiklar' },
        { typ: 'text', text: 'Men vågmodellen kunde inte förklara allt. När ljus träffar en metallyta kan det slå loss elektroner. Det kallas den *fotoelektriska effekten*. Det konstiga var att rött ljus inte kunde slå loss några elektroner alls från vissa metaller, hur starkt det än var, medan svagt ultraviolett ljus genast gjorde det. År 1905 förklarade Albert Einstein varför. Ljuset kommer i paket, fotoner, och varje elektron slås loss av en enda foton. En foton av rött ljus har för lite energi, och det hjälper inte att skicka fler. En foton av UV-ljus har tillräckligt. För den förklaringen fick Einstein Nobelpriset i fysik år 1921.' },
        // [BILD D9: den fotoelektriska effekten, jämförelse sida vid sida, strukturfigur: vänster – många fotoner av rött ljus träffar en metallplatta, inga elektroner lossnar, namn "rött ljus: för lite energi per foton" · höger – några få fotoner av UV-ljus träffar samma platta, elektroner flyger ut, namn "UV-ljus: tillräckligt med energi per foton"]
        { id: 'bild-d9', typ: 'figur', namn: 'ljus', lage: 'fotoeffekt', bildtext: 'Det är energin i varje foton som avgör om elektroner lossnar, inte hur många fotoner som träffar.' },
        { typ: 'rubrik', text: 'Både och' },
        { typ: 'text', text: 'I dag vet man att ljus beter sig som vågor när det sprids och går genom springor, och som partiklar när det träffar och påverkar enskilda atomer. Det är inte antingen eller, och det kallas *våg-partikeldualitet*. Interferensmönstret i Youngs försök byggs till och med upp när fotonerna skickas genom springorna en och en. Det är en egenskap hos ljuset som inte liknar något i vår vardag, och den beskrivs av den del av fysiken som kallas kvantfysik.' }
      ]
    },
    {
      id: 'energi-per-foton', titel: 'Energin per foton',
      block: [
        { typ: 'rubrik', text: 'Energin per foton ökar med frekvensen' },
        { typ: 'text', text: 'Sambandet mellan en fotons energi och strålningens frekvens kan skrivas som en formel.' },
        { typ: 'formel', uttryck: 'E = h · f' },
        { typ: 'text', text: 'E är fotonens energi och f är frekvensen. h är ett tal som alltid är lika stort och kallas Plancks konstant. Formeln visar att om frekvensen fördubblas, fördubblas också energin i varje foton. Violett ljus har ungefär dubbelt så hög frekvens som rött ljus, så en foton av violett ljus har ungefär dubbelt så mycket energi.' },
        { typ: 'rubrik', text: 'Varför UV ger solbränna men inte radiovågor' },
        { typ: 'text', text: 'En radiosändare kan skicka ut mycket mer energi totalt än solens UV-strålning träffar dig med på en strand. Ändå ger radiovågorna ingen solbränna. Förklaringen är densamma som för den fotoelektriska effekten. Varje foton påverkar bara en molekyl åt gången. En foton av UV-strålning har tillräckligt med energi för att ändra en molekyl i hudcellernas arvsmassa. En foton av radiovågor har en miljon till en miljard gånger mindre energi, och ingen enskild radiofoton kan göra den skadan. Antalet fotoner spelar ändå roll, men på ett annat sätt. Många radiofotoner som tas upp tillsammans överför energi till vävnaden och värmer den, och vid mycket stark strålning kan det ge brännskador. Energin per foton avgör alltså vilken sorts skada strålningen kan göra. Hur mycket strålning som tas upp avgör hur stor skadan blir.' }
      ]
    },
    {
      id: 'stralningsenergi', titel: 'Strålningsenergi',
      block: [
        { typ: 'rubrik', text: 'Solceller gör ljus till elektricitet' },
        { typ: 'text', text: 'Solceller bygger på en närbesläktad effekt, den *fotovoltaiska effekten*. När fotoner från solen tas upp i solcellen får elektroner i materialet tillräckligt med energi för att bli rörliga. Solcellen är byggd så att elektronerna drivs åt ett håll, och kopplar man in en sluten krets går det en elektrisk ström. Solens strålningsenergi blir då elektrisk energi. Hur det fungerar mer i detalj läser du om i kapitlet om elektricitet.' },
        { typ: 'rubrik', text: 'Växterna gör ljus till mat' },
        { typ: 'text', text: 'Växter tar vara på strålningsenergin på ett annat sätt. I bladens gröna färgämne, klorofyll, tas fotoner av rött och blått ljus upp. Energin används för att bygga ihop koldioxid och vatten till druvsocker, och samtidigt bildas syre. Det kallas *fotosyntes*. Strålningsenergin blir då kemisk energi som lagras i växten. När du äter ett äpple eller en potatis använder du alltså energi som en gång kom från solen som strålning. Fotosyntesen förklarar också varför bladen är gröna: det gröna ljuset tas upp sämre, och mer av det reflekteras.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Newton trodde att ljus var partiklar, Huygens att det var vågor. Youngs försök med två springor i början av 1800-talet visade interferens, alltså att ljus har vågegenskaper.',
          'Den fotoelektriska effekten visade att ljus också beter sig som partiklar, fotoner. Rött ljus kan inte slå loss elektroner från vissa metaller hur starkt det än är, men UV-ljus kan. Einstein förklarade det 1905.',
          'Ljus beter sig både som vågor och som partiklar. Det kallas våg-partikeldualitet och beskrivs av kvantfysiken.',
          'En fotons energi är E = h · f. Dubbla frekvensen ger dubbla energin per foton.',
          'Energin per foton avgör vilken sorts skada strålningen kan göra, till exempel jonisation. Mängden strålning som tas upp avgör hur stor skadan blir, till exempel hur mycket vävnaden värms.',
          'I solceller blir strålningsenergi elektrisk energi genom den fotovoltaiska effekten. I fotosyntesen blir den kemisk energi.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
