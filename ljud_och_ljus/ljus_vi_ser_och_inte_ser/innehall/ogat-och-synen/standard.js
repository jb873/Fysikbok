/* Avsnittssida IV. Ljus vi ser och ljus vi inte ser, text A: Ögat och synen – nivån standard (📘).
 * Arbetsorder 40 (2026-11-26): kallor/kap2/Kap2-IV-A-Ogat-och-synen-alla-nivaer-v2.md (# 📘 STANDARD), införd ordagrant i
 * strömformatet av verktyg/kap3-omvandlare.js --text 2iva: ## = avsnitt, ### = rubrik, ett stycke = ett textblock,
 * "Det här lär du dig:" = liten rubrik utan kolon. Tilläggen enligt kapitlets norm: rutan "Så bläddrar du" sist i
 * Inledningen och länkblocket sist i det sista numrerade avsnittet och i Sammanfattningen (ingen ruta "Vill du gå
 * vidare?": ordern). [BILD …] står som kommentar, med figuren efter (kap2-figurer-iva.js).
 */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Ögat är en kamera som ställer in sig själv' },
        { typ: 'text', text: 'Varje sekund du är vaken kommer ljus in i dina ögon, och ögonen gör om det till signaler som hjärnan tolkar som en bild av världen. Ögat fungerar på många sätt som en kamera. Det har linser som bryter ljuset, en öppning som ändrar storlek efter ljuset och en yta längst bak där bilden bildas. Men ögat ställer in skärpan och ljusmängden själv, hela tiden och utan att du märker det. I den här texten får du använda det du har lärt dig om linser för att förstå hur ögat fungerar, och vad som händer när det inte gör det.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vilka delar ögat har och vad de gör',
          'att *hornhinnan|hornhinna* bryter ljuset mest',
          'varför bilden på *näthinnan|näthinna* är upp och ned',
          'hur ögat ställer in skärpan och ljusmängden',
          'vad *närsynthet*, *översynthet* och *ålderssynthet* är och hur de rättas'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'ogats-delar', titel: 'Ögats delar',
      block: [
        { typ: 'rubrik', text: 'Ljuset går genom flera genomskinliga delar' },
        { typ: 'text', text: 'Ögat är ett klot, ungefär 2,4 centimeter i diameter. Ljuset som kommer in går först genom *hornhinnan|hornhinna*, ett genomskinligt och kraftigt buktat fönster längst fram. Bakom den finns *regnbågshinnan|regnbågshinna*, den färgade ringen som avgör om du har blå, gröna eller bruna ögon. Hålet mitt i den är *pupillen|pupill*. Pupillen ser svart ut, eftersom nästan inget ljus som går in kommer ut igen. Bakom pupillen sitter *linsen|lins*, och resten av ögat är fyllt av en genomskinlig gelé, *glaskroppen|glaskropp*. Längst bak finns *näthinnan|näthinna*, där ljuset träffar celler som känner av ljus. Från näthinnan går *synnerven|synnerv* till hjärnan.' },
        // [BILD A1: ögat i genomskärning sett från sidan, strukturfigur med namn: hornhinna, regnbågshinna, pupill, lins, linsens trådar, muskeln runt linsen, glaskropp, näthinna, gula fläcken, blinda fläcken, synnerv]
        { id: 'bild-a1', typ: 'figur', namn: 'ljus', lage: 'ogat-delar', bildtext: 'Ögat i genomskärning. Gula fläcken ligger mitt emot linsen, och blinda fläcken där synnerven går ut.' },
        { typ: 'rubrik', text: 'Många tror att det är linsen som bryter mest' },
        { typ: 'text', text: 'Det låter naturligt att det är linsen som gör jobbet i ögat. Men det mesta av brytningen sker redan i hornhinnan, ungefär två tredjedelar. Det beror på att ljuset går från luft in i hornhinnan, och skillnaden i optisk täthet mellan luft och hornhinna är stor. Inne i ögat är linsen omgiven av vätska och gelé med nästan samma optiska täthet som linsen själv, så där bryts ljuset mindre. Linsens uppgift är att finjustera.' },
        { typ: 'text', text: 'Det kan du märka själv när du simmar under vatten utan simglasögon. Då ligger vatten mot hornhinnan i stället för luft. Vattnet och hornhinnan har nästan samma optiska täthet, så hornhinnan bryter nästan inte alls, och allt blir suddigt. Med simglasögon finns det luft framför ögat igen, och du ser skarpt.' },
        // [BILD A7: hornhinnan i luft och i vatten sida vid sida, strukturfigur: vänster – parallella strålar bryts kraftigt i hornhinnan och möts på näthinnan, namn "i luft: skarpt" · mitten – samma öga under vatten, strålarna bryts knappt i hornhinnan och skulle mötas långt bakom näthinnan (streckade förlängningar), namn "under vatten: suddigt" · höger – simglasögon med luft framför ögat, strålarna möts på näthinnan igen, namn "med simglasögon: skarpt"]
        { id: 'bild-a7', typ: 'figur', namn: 'ljus', lage: 'hornhinnan-vatten', bildtext: 'Under vatten bryter hornhinnan nästan inte alls, eftersom vattnet och hornhinnan har nästan samma optiska täthet.' }
      ]
    },
    {
      id: 'bilden-pa-nathinnan', titel: 'Bilden på näthinnan',
      block: [
        { typ: 'rubrik', text: 'Ögat gör en verklig bild som är upp och ned' },
        { typ: 'text', text: 'Hornhinnan och linsen fungerar tillsammans som en konvex lins. I texten om linser såg du att en konvex lins ger en verklig bild som är upp och ned när föremålet står längre bort än brännpunkten. Precis det händer i ögat. Ljuset från toppen av ett träd bryts och hamnar längst ned på näthinnan, och ljuset från trädets fot hamnar högst upp. Bilden på näthinnan är alltså upp och ned, vänd höger mot vänster och mycket liten. Ett träd som är tio meter högt och tjugo meter bort blir en bild på ungefär en centimeter.' },
        // [BILD A2: hur bilden bildas i ögat i numrerade steg: 1 ljus från toppen och foten av ett träd går mot ögat · 2 hornhinnan och linsen bryter strålarna · 3 strålarna korsar varandra inne i ögat · 4 på näthinnan bildas en liten bild av trädet, upp och ned · 5 synnerven skickar signalerna till hjärnan (ritas som signaler längs synnerven, inte som en bild som vänds). Flera strålar från toppen respektive foten samlas i var sin punkt på näthinnan]
        { id: 'bild-a2', typ: 'figur', namn: 'ljus', lage: 'ogat-bild', bildtext: 'Strålarna från trädets topp och fot korsar varandra i ögat, så bilden på näthinnan blir upp och ned. Hjärnan tolkar signalerna så att vi upplever världen rättvänd.' },
        { typ: 'text', text: 'Ändå upplever vi världen som rättvänd. Det finns ingen bild inne i hjärnan som behöver vändas. Hjärnan tolkar signalerna från näthinnan tillsammans med annan information, till exempel om hur kroppen står, och har lärt sig att det som träffar näthinnans nedre del är uppe i världen. Vi ser alltså inte med ögonen ensamma. Ögat tar emot ljuset, men det är hjärnan som skapar det vi upplever som en bild.' }
      ]
    },
    {
      id: 'skarpt-och-ljust', titel: 'Skarpt och lagom ljust',
      block: [
        { typ: 'rubrik', text: 'Linsen ändrar form för att ställa in skärpan' },
        { typ: 'text', text: 'En kamera ställer in skärpan genom att flytta linsen fram eller tillbaka. Ögat gör på ett annat sätt: linsen ändrar form. Den är mjuk och elastisk och hålls på plats av tunna trådar som är fästa i en ringformad muskel runt linsen. När du tittar på något långt bort är muskeln avslappnad. Då är trådarna spända och drar ut linsen, så att den blir tunn och platt. När du tittar på något nära drar muskeln ihop sig. Då slaknar trådarna, och den elastiska linsen blir rundare och bryter ljuset mer. Då hamnar bilden av det nära föremålet ändå på näthinnan. Det kallas *ackommodation*. Om du läser länge kan ögonen bli trötta, eftersom muskeln hela tiden arbetar. Då hjälper det att ibland titta ut genom fönstret, långt bort.' },
        // [BILD A3: linsen för långt och nära sida vid sida, strukturfigur: vänster – strålar från ett avlägset föremål, tunn lins, bilden på näthinnan, namn "långt bort: linsen tunn" · höger – strålar från ett nära föremål sprider sig mer, rund lins, bilden ändå på näthinnan, namn "nära: linsen rundare". Muskeln och linsens tunna trådar markerade i båda: avslappnad muskel och spända trådar för långt bort, sammandragen muskel och slaka trådar för nära]
        { id: 'bild-a3', typ: 'figur', namn: 'ljus', lage: 'ackommodation', bildtext: 'När du tittar på något nära drar muskeln ihop sig, trådarna slaknar, och linsen blir rundare och bryter mer.' },
        { typ: 'rubrik', text: 'Pupillen släpper in lagom mycket ljus' },
        { typ: 'text', text: 'Pupillen fungerar som kamerans bländare. I starkt ljus drar regnbågshinnan ihop sig, och pupillen blir liten, bara ett par millimeter. Då minskar mängden ljus som når näthinnan, och bilden blir skarpare. Men pupillen kan inte skydda ögat mot mycket starkt ljus. Därför ska man aldrig titta direkt på solen, inte ens en kort stund. I mörker blir pupillen stor, upp till ungefär åtta millimeter, så att mer ljus kommer in. Ändringen sker av sig själv. Gå från ett mörkt rum ut i solen så känner du hur det bländar en stund innan pupillerna hunnit dra ihop sig.' },
        // [BILD A4: pupillen i starkt och svagt ljus sida vid sida, strukturfigur: ett öga sett framifrån med liten pupill, namn "starkt ljus", och med stor pupill, namn "svagt ljus"]
        { id: 'bild-a4', typ: 'figur', namn: 'ljus', lage: 'pupillen', bildtext: 'Pupillen är liten i starkt ljus och stor i svagt ljus.' }
      ]
    },
    {
      id: 'nathinnans-celler', titel: 'Näthinnans celler',
      block: [
        { typ: 'rubrik', text: 'Stavar ser i svagt ljus och tappar ser färg' },
        { typ: 'text', text: 'Näthinnan har två sorters celler som känner av ljus. *Stavar|stav* finns det omkring 120 miljoner av. De är mycket ljuskänsliga och gör att du kan se i svagt ljus, men de skiljer inte på färger. *Tappar|tapp* finns det ungefär 6 miljoner av. De behöver mer ljus, men de ger färgseende och skarpa detaljer. Därför ser du nästan inga färger en mörk kväll, bara grått. När stavarna och tapparna träffas av ljus uppstår signaler som bearbetas av nervceller i näthinnan. Informationen skickas sedan genom synnerven till hjärnan. Det liknar hörseln, där hårcellerna i snäckan för över signalerna till nervceller.' },
        { typ: 'rubrik', text: 'Gula fläcken ser skarpast' },
        { typ: 'text', text: 'Mitt i näthinnan, rakt bakom linsen, finns ett litet område som kallas *gula fläcken*. I mitten av det sitter tapparna särskilt tätt, och där finns inga stavar. Där ser du skarpast, och därför vrider du blicken mot det du vill se tydligt. Bokstäverna du läser just nu hamnar på gula fläcken. Ordet några rader längre ned ser du bara suddigt, fast det finns framför dig.' },
        { typ: 'rubrik', text: 'I blinda fläcken ser du ingenting' },
        { typ: 'text', text: 'Där synnerven lämnar ögat finns det inga celler som känner av ljus alls. Det kallas *blinda fläcken*. Du märker den inte, eftersom hjärnan fyller i hålet med det som finns runt omkring, och eftersom det andra ögat ser det som det första missar. Men du kan hitta den.' },
        // [BILD A5: test för blinda fläcken, strukturfigur: ett kryss till vänster och en svart prick ungefär 8 cm till höger på vit bakgrund. Under: "Blunda med vänster öga. Börja med ögat ungefär en halv meter från skärmen. Titta på krysset med höger öga och för långsamt skärmen närmare. På ett visst avstånd försvinner pricken." Avståndet mellan kryss och prick ska vara ca 8 cm på skärmen; om skärmen är för liten, ange det i bildtexten]
        { id: 'bild-a5', typ: 'figur', namn: 'ljus', lage: 'blinda-flacken', bildtext: 'På en Chromebook är det ungefär 8 cm mellan krysset och pricken. På en mindre skärm blir avståndet kortare, och då försvinner pricken när ögat är närmare skärmen.' }
      ]
    },
    {
      id: 'synfel', titel: 'Synfel',
      block: [
        { typ: 'rubrik', text: 'Närsynt: bilden hamnar framför näthinnan' },
        { typ: 'text', text: 'Den som är *närsynt* ser bra på nära håll men suddigt på långt håll. Oftast beror det på att ögat är lite för långt. Hornhinnan och linsen bryter ljuset så att strålarna från ett avlägset föremål möts framför näthinnan, och när de når näthinnan har de redan börjat spridas igen. Glasögon med konkava linser sprider ljuset lite innan det kommer in i ögat, så att bilden hamnar längre bak, på näthinnan.' },
        { typ: 'text', text: 'Närsynthet är vanligt bland unga, och det har blivit vanligare i hela världen. Forskning visar att barn och unga som är mycket utomhus i dagsljus löper mindre risk att bli närsynta.' },
        { typ: 'rubrik', text: 'Översynt: bilden hamnar bakom näthinnan' },
        { typ: 'text', text: 'Den som är *översynt* har oftast ett ögonklot som är lite för kort. Om linsen inte ställer in sig når strålarna näthinnan innan de har hunnit mötas, så bilden blir suddig, särskilt på nära håll. Unga översynta kan ofta klara sig genom att linsen arbetar extra, men det tröttar ögonen. Glasögon med konvexa linser samlar ljuset lite innan det kommer in i ögat, så att bilden hamnar på näthinnan.' },
        // [BILD A6: synfel i fyra ögon, strukturfigur i ett rutnät två gånger två. Övre raden: närsynt öga (lite långt) – parallella strålar möts framför näthinnan · samma öga med en konkav lins framför – strålarna möts på näthinnan. Nedre raden: översynt öga (lite kort) – strålarna skulle mötas bakom näthinnan (streckat) · samma öga med en konvex lins framför – strålarna möts på näthinnan. Namn: närsynt, översynt, konkav lins, konvex lins]
        { id: 'bild-a6', typ: 'figur', namn: 'ljus', lage: 'synfel-fyra', bildtext: 'Ett närsynt öga är lite för långt och rättas med en konkav lins. Ett översynt öga är lite för kort och rättas med en konvex lins.' },
        { typ: 'rubrik', text: 'Många tror att översynthet kommer med åldern' },
        { typ: 'text', text: 'Det som kommer med åldern är något annat, *ålderssynthet*. Linsen blir stelare med åren och kan inte längre bli tillräckligt rund för att ställa in skärpan på nära håll. Omkring 45 års ålder brukar det bli svårt att läsa liten text utan att hålla den långt bort. Läsglasögon med konvexa linser hjälper. Ålderssynthet drabbar alla till slut, även den som har varit närsynt eller översynt.' },
        { typ: 'rubrik', text: 'Glasögon, kontaktlinser och laser' },
        { typ: 'text', text: 'Synfel rättas med glasögon eller med kontaktlinser, som ligger direkt på hornhinnan. Styrkan anges i dioptrier: minus för konkava linser till närsynta och plus för konvexa till översynta och ålderssynta. Vissa synfel kan också rättas med laser. Då formar man om hornhinnan, så att den bryter ljuset precis lagom mycket. Det fungerar just för att hornhinnan står för det mesta av brytningen. Ålderssynthet går däremot inte att rätta på det sättet, eftersom den sitter i linsen.' },
        { typ: 'rubrik', text: 'Astigmatism: ojämn brytning' },
        { typ: 'text', text: 'Hos en del är hornhinnan inte jämnt rund, utan buktar olika mycket åt olika håll. Då bryts ljuset olika mycket i olika riktningar, och bilden kan bli suddig både på nära och långt håll. Det kallas *astigmatism*. Det rättas med glasögon eller kontaktlinser som är formade för att ta ut den ojämna brytningen.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Ljuset går genom hornhinnan, pupillen och linsen och bildar en bild på näthinnan. Synnerven leder signalerna till hjärnan.',
          'Hornhinnan bryter ljuset mest. Linsen finjusterar. Under vatten utan simglasögon bryter hornhinnan nästan inte alls, och allt blir suddigt.',
          'Bilden på näthinnan är upp och ned. Ändå upplever vi världen rättvänd, eftersom hjärnan tolkar signalerna.',
          'Linsen ändrar form för att ställa in skärpan: tunn för långt bort, rundare för nära. Det kallas ackommodation.',
          'Pupillen blir liten i starkt ljus och stor i mörker.',
          'Stavarna ser i svagt ljus, tapparna ser färger och detaljer. Gula fläcken ser skarpast, blinda fläcken ser ingenting.',
          'Närsynt: ögat är oftast för långt, bilden hamnar framför näthinnan, konkava linser hjälper. Översynt: ögat är oftast för kort, bilden hamnar bakom näthinnan, konvexa linser hjälper.',
          'Ålderssynthet kommer med åldern när linsen blir stelare. Läsglasögon hjälper.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
