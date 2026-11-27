/* Avsnittssida IV. Ljus vi ser och ljus vi inte ser, text A: Ögat och synen – nivån enkel (📗).
 * Arbetsorder 40 (2026-11-26): kallor/kap2/Kap2-IV-A-Ogat-och-synen-alla-nivaer-v2.md (# 📗 ENKEL), införd ordagrant i
 * strömformatet av verktyg/kap3-omvandlare.js --text 2iva: ## = avsnitt, ### = rubrik, ett stycke = ett textblock,
 * "Det här lär du dig:" = liten rubrik utan kolon. Tilläggen enligt kapitlets norm: rutan "Så bläddrar du" sist i
 * Inledningen och länkblocket sist i det sista numrerade avsnittet och i Sammanfattningen (ingen ruta "Vill du gå
 * vidare?": ordern). [BILD …] står som kommentar, med figuren efter (kap2-figurer-iva.js).
 */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Ögat är en kamera som ställer in sig själv' },
        { typ: 'text', text: 'Hela tiden när du är vaken kommer ljus in i dina ögon. Ögonen gör om ljuset till signaler. Signalerna går till hjärnan. Hjärnan gör om dem till en bild av världen omkring dig.' },
        { typ: 'text', text: 'Ögat fungerar på många sätt som en kamera. Det har linser som bryter ljuset. Det har en öppning som blir större eller mindre efter hur ljust det är. Och längst bak finns en yta där bilden bildas.' },
        { typ: 'text', text: 'Men det finns en stor skillnad. Ögat ställer in sig själv. Det ställer in skärpan och mängden ljus hela tiden, utan att du märker det.' },
        { typ: 'text', text: 'I texten om linser lärde du dig hur en lins gör en bild. Nu ska du använda det för att förstå ögat. Du får också veta vad som händer när ögat inte ser skarpt.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vilka delar ögat har, och vad de gör',
          'att *hornhinnan|hornhinna* bryter ljuset mest',
          'varför bilden längst bak i ögat är upp och ned',
          'hur ögat ställer in skärpan och mängden ljus',
          'vad *närsynthet*, *översynthet* och *ålderssynthet* är, och hur man rättar dem'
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
        { typ: 'text', text: 'Ögat är ett litet klot. Det är ungefär 2,4 centimeter tvärs över. Ljuset går genom flera delar på sin väg in i ögat:' },
        { typ: 'punkter', punkter: [
          'Först går ljuset genom *hornhinnan|hornhinna*. Det är ett genomskinligt fönster längst fram på ögat. Det buktar mycket.',
          'Sedan kommer *regnbågshinnan|regnbågshinna*. Det är den färgade ringen i ögat. Den avgör om du har blå, gröna eller bruna ögon.',
          'Mitt i regnbågshinnan finns ett hål. Det kallas *pupillen|pupill*. Pupillen ser svart ut. Det beror på att nästan inget ljus som går in kommer ut igen.',
          'Bakom pupillen sitter *linsen|lins*.',
          'Resten av ögat är fyllt med en genomskinlig gelé. Den kallas *glaskroppen|glaskropp*.',
          'Längst bak finns *näthinnan|näthinna*. Där träffar ljuset celler som känner av ljus.',
          'Från näthinnan går *synnerven|synnerv* till hjärnan.'
        ] },
        // [BILD A1: ögat i genomskärning sett från sidan, strukturfigur med namn: hornhinna, regnbågshinna, pupill, lins, linsens trådar, muskeln runt linsen, glaskropp, näthinna, gula fläcken, blinda fläcken, synnerv]
        { id: 'bild-a1', typ: 'figur', namn: 'ljus', lage: 'ogat-delar', bildtext: 'Ögat i genomskärning. Gula fläcken ligger mitt emot linsen, och blinda fläcken där synnerven går ut.' },
        { typ: 'rubrik', text: 'Många tror att det är linsen som bryter mest' },
        { typ: 'text', text: 'Det låter logiskt att linsen gör det mesta av jobbet i ögat. Men så är det inte. Det mesta av brytningen sker redan i hornhinnan. Hornhinnan står för ungefär två tredjedelar.' },
        { typ: 'text', text: 'Varför då? Ljuset går från luft in i hornhinnan. Luft och hornhinna är väldigt olika optiskt täta. Därför bryts ljuset mycket där.' },
        { typ: 'text', text: 'Inne i ögat är det annorlunda. Linsen är omgiven av vätska och gelé. De är nästan lika optiskt täta som linsen. Därför bryts ljuset mindre i linsen. Linsens uppgift är att finjustera.' },
        { typ: 'text', text: 'Det här kan du märka själv. Öppna ögonen under vatten när du simmar utan simglasögon. Allt blir suddigt. Då ligger vatten mot hornhinnan i stället för luft. Vatten och hornhinna är nästan lika optiskt täta. Därför bryter hornhinnan nästan inte alls.' },
        { typ: 'text', text: 'Med simglasögon finns det luft framför ögat igen. Då bryter hornhinnan ljuset som vanligt, och du ser skarpt.' },
        // [BILD A7: hornhinnan i luft och i vatten sida vid sida, strukturfigur: vänster – parallella strålar bryts kraftigt i hornhinnan och möts på näthinnan, namn "i luft: skarpt" · mitten – samma öga under vatten, strålarna bryts knappt i hornhinnan och skulle mötas långt bakom näthinnan (streckade förlängningar), namn "under vatten: suddigt" · höger – simglasögon med luft framför ögat, strålarna möts på näthinnan igen, namn "med simglasögon: skarpt"]
        { id: 'bild-a7', typ: 'figur', namn: 'ljus', lage: 'hornhinnan-vatten', bildtext: 'Under vatten bryter hornhinnan nästan inte alls, eftersom vattnet och hornhinnan har nästan samma optiska täthet.' }
      ]
    },
    {
      id: 'bilden-pa-nathinnan', titel: 'Bilden på näthinnan',
      block: [
        { typ: 'rubrik', text: 'Ögat gör en bild som är upp och ned' },
        { typ: 'text', text: 'Hornhinnan och linsen fungerar tillsammans som en konvex lins. Kommer du ihåg texten om linser? En konvex lins gör en bild som är upp och ned, om saken står längre bort än brännpunkten. Precis det händer i ögat. Så här går det till:' },
        { typ: 'punkter', punkter: [
          'Ljus från toppen och foten av ett träd går mot ögat.',
          'Hornhinnan och linsen bryter strålarna.',
          'Strålarna korsar varandra inne i ögat.',
          'Ljuset från trädets topp hamnar längst ned på näthinnan. Ljuset från trädets fot hamnar högst upp.',
          'På näthinnan blir det en liten bild av trädet. Bilden är upp och ned.',
          'Synnerven skickar signaler till hjärnan.'
        ] },
        // [BILD A2: hur bilden bildas i ögat i numrerade steg: 1 ljus från toppen och foten av ett träd går mot ögat · 2 hornhinnan och linsen bryter strålarna · 3 strålarna korsar varandra inne i ögat · 4 på näthinnan bildas en liten bild av trädet, upp och ned · 5 synnerven skickar signalerna till hjärnan (ritas som signaler längs synnerven, inte som en bild som vänds). Flera strålar från toppen respektive foten samlas i var sin punkt på näthinnan]
        { id: 'bild-a2', typ: 'figur', namn: 'ljus', lage: 'ogat-bild', bildtext: 'Strålarna från trädets topp och fot korsar varandra i ögat, så bilden på näthinnan blir upp och ned. Hjärnan tolkar signalerna så att vi upplever världen rättvänd.' },
        { typ: 'text', text: 'Bilden på näthinnan är väldigt liten. Ett träd som är tio meter högt och står tjugo meter bort blir en bild som är ungefär en centimeter.' },
        { typ: 'text', text: 'Men varför ser vi då inte världen upp och ned? Det beror på hjärnan. Det finns ingen bild inne i hjärnan som behöver vändas. Hjärnan tolkar signalerna från näthinnan. Den har lärt sig att det som träffar den nedre delen av näthinnan är uppe i världen.' },
        { typ: 'text', text: 'Vi ser alltså inte bara med ögonen. Ögat tar emot ljuset. Men det är hjärnan som gör det vi upplever som en bild.' }
      ]
    },
    {
      id: 'skarpt-och-ljust', titel: 'Skarpt och lagom ljust',
      block: [
        { typ: 'rubrik', text: 'Linsen ändrar form för att ställa in skärpan' },
        { typ: 'text', text: 'En kamera gör bilden skarp genom att flytta linsen fram eller tillbaka. Ögat gör på ett annat sätt. I ögat ändrar linsen form.' },
        { typ: 'text', text: 'Linsen är mjuk och elastisk. Den hålls på plats av tunna trådar. Trådarna sitter fast i en muskel som är formad som en ring runt linsen.' },
        { typ: 'punkter', punkter: [
          'När du tittar på något långt bort är muskeln avslappnad. Då är trådarna spända. De drar ut linsen, så att den blir tunn och platt.',
          'När du tittar på något nära drar muskeln ihop sig. Då slaknar trådarna. Linsen är elastisk och blir rundare. En rundare lins bryter ljuset mer.',
          'På så sätt kan ögat ställa in skärpan på olika avstånd.'
        ] },
        { typ: 'text', text: 'Det här kallas *ackommodation*.' },
        // [BILD A3: linsen för långt och nära sida vid sida, strukturfigur: vänster – strålar från ett avlägset föremål, tunn lins, bilden på näthinnan, namn "långt bort: linsen tunn" · höger – strålar från ett nära föremål sprider sig mer, rund lins, bilden ändå på näthinnan, namn "nära: linsen rundare". Muskeln och linsens tunna trådar markerade i båda: avslappnad muskel och spända trådar för långt bort, sammandragen muskel och slaka trådar för nära]
        { id: 'bild-a3', typ: 'figur', namn: 'ljus', lage: 'ackommodation', bildtext: 'När du tittar på något nära drar muskeln ihop sig, trådarna slaknar, och linsen blir rundare och bryter mer.' },
        { typ: 'text', text: 'När du läser länge arbetar muskeln hela tiden. Därför kan ögonen bli trötta. Då hjälper det att ibland titta ut genom fönstret, på något långt bort. Då får muskeln vila.' },
        { typ: 'rubrik', text: 'Pupillen släpper in lagom mycket ljus' },
        { typ: 'text', text: 'Pupillen fungerar som bländaren i en kamera. Den bestämmer hur mycket ljus som kommer in.' },
        { typ: 'punkter', punkter: [
          'I starkt ljus drar regnbågshinnan ihop sig. Pupillen blir liten, bara ett par millimeter. Då kommer mindre ljus in till näthinnan.',
          'I mörker blir pupillen stor, upp till ungefär åtta millimeter. Då kommer mer ljus in.'
        ] },
        { typ: 'text', text: 'Det här händer av sig självt. Du har säkert gått från ett mörkt rum ut i solen. Då bländas du en stund. Pupillerna behöver en kort stund för att dra ihop sig, och näthinnan behöver också vänja sig vid det starka ljuset.' },
        { typ: 'text', text: 'Men pupillen kan inte skydda ögat mot mycket starkt ljus. Titta därför aldrig direkt på solen, inte ens en kort stund.' },
        // [BILD A4: pupillen i starkt och svagt ljus sida vid sida, strukturfigur: ett öga sett framifrån med liten pupill, namn "starkt ljus", och med stor pupill, namn "svagt ljus"]
        { id: 'bild-a4', typ: 'figur', namn: 'ljus', lage: 'pupillen', bildtext: 'Pupillen är liten i starkt ljus och stor i svagt ljus.' }
      ]
    },
    {
      id: 'nathinnans-celler', titel: 'Näthinnans celler',
      block: [
        { typ: 'rubrik', text: 'Stavar ser i svagt ljus och tappar ser färg' },
        { typ: 'text', text: 'Näthinnan har två sorters celler som känner av ljus.' },
        { typ: 'text', text: '*Stavar|stav* finns det väldigt många av, ungefär 120 miljoner. De är mycket känsliga för ljus. De gör att du kan se när det är nästan mörkt. Men stavarna kan inte skilja på färger.' },
        { typ: 'text', text: '*Tappar|tapp* finns det färre av, ungefär 6 miljoner. De behöver mer ljus. Men de ger dig färgerna och de skarpa detaljerna.' },
        { typ: 'text', text: 'Det är därför du nästan inte ser några färger en mörk kväll. När det är riktigt mörkt är det framför allt stavarna som arbetar. Allt ser grått ut.' },
        { typ: 'text', text: 'När stavarna och tapparna träffas av ljus uppstår signaler. Signalerna bearbetas först av nervceller i näthinnan. Sedan skickas de genom synnerven till hjärnan.' },
        { typ: 'rubrik', text: 'Gula fläcken ser skarpast' },
        { typ: 'text', text: 'Mitt på näthinnan, rakt bakom linsen, finns ett litet område. Det kallas *gula fläcken*. I mitten av gula fläcken sitter tapparna väldigt tätt. Där ser du skarpast.' },
        { typ: 'text', text: 'Det är därför du vrider blicken mot det du vill se tydligt. Ordet du läser just nu hamnar på gula fläcken. Titta på det här ordet. Försök läsa orden några rader längre ned utan att flytta blicken. Det går inte. De är suddiga, fast de finns framför dig.' },
        { typ: 'rubrik', text: 'I blinda fläcken ser du ingenting' },
        { typ: 'text', text: 'Synnerven lämnar ögat på ett ställe längst bak. Där finns inga celler som känner av ljus. Det stället kallas *blinda fläcken*. Där ser du ingenting alls.' },
        { typ: 'text', text: 'Du märker inte blinda fläcken i vanliga fall. Hjärnan fyller i hålet med det som finns runt omkring. Dessutom ser det andra ögat det som det första ögat missar. Men du kan hitta din blinda fläck. Så här gör du:' },
        { typ: 'punkter', punkter: [
          'Blunda med vänster öga.',
          'Titta på krysset i bilden med höger öga.',
          'För långsamt boken eller skärmen närmare ansiktet. Fortsätt titta på krysset.',
          'På ett visst avstånd försvinner pricken. Då hamnar den på din blinda fläck.'
        ] },
        // [BILD A5: test för blinda fläcken, strukturfigur: ett kryss till vänster och en svart prick ungefär 8 cm till höger på vit bakgrund. Under: "Blunda med vänster öga. Börja med ögat ungefär en halv meter från skärmen. Titta på krysset med höger öga och för långsamt skärmen närmare. På ett visst avstånd försvinner pricken." Avståndet mellan kryss och prick ska vara ca 8 cm på skärmen; om skärmen är för liten, ange det i bildtexten]
        { id: 'bild-a5', typ: 'figur', namn: 'ljus', lage: 'blinda-flacken', bildtext: 'På en Chromebook är det ungefär 8 cm mellan krysset och pricken. På en mindre skärm blir avståndet kortare, och då försvinner pricken när ögat är närmare skärmen.' }
      ]
    },
    {
      id: 'synfel', titel: 'Synfel',
      block: [
        { typ: 'rubrik', text: 'Närsynt: bilden hamnar framför näthinnan' },
        { typ: 'text', text: 'Den som är *närsynt* ser bra på nära håll. Men det som är långt bort ser suddigt ut. Så här går det till:' },
        { typ: 'punkter', punkter: [
          'Oftast är ögat lite för långt.',
          'Hornhinnan och linsen bryter ljuset från något långt bort.',
          'Strålarna möts innan de når näthinnan. De möts framför den.',
          'När strålarna sedan når näthinnan har de redan börjat sprida sig igen. Bilden blir suddig.'
        ] },
        { typ: 'text', text: 'Man rättar det med glasögon som har konkava linser. Kommer du ihåg att en konkav lins sprider ljuset? Linsen sprider ljuset lite innan det kommer in i ögat. Då möts strålarna längre bak, precis på näthinnan.' },
        { typ: 'text', text: 'Närsynthet är vanligt bland unga. Det har blivit vanligare i hela världen. Forskning visar att barn och unga som är mycket utomhus i dagsljus löper mindre risk att bli närsynta.' },
        { typ: 'rubrik', text: 'Översynt: bilden hamnar bakom näthinnan' },
        { typ: 'text', text: 'Den som är *översynt* har oftast ett öga som är lite för kort. Så här går det till:' },
        { typ: 'punkter', punkter: [
          'Hornhinnan och linsen bryter ljuset.',
          'Om linsen inte ställer in sig är ögat så kort att strålarna når näthinnan innan de har hunnit mötas.',
          'Bilden blir suddig, särskilt när man tittar på något nära.'
        ] },
        { typ: 'text', text: 'En ung person som är översynt kan ofta se ganska bra ändå. Linsen arbetar extra mycket och blir rundare. Men det gör att ögonen blir trötta.' },
        { typ: 'text', text: 'Man rättar översynthet med glasögon som har konvexa linser. En konvex lins samlar ljuset lite innan det kommer in i ögat. Då möts strålarna tidigare, precis på näthinnan.' },
        // [BILD A6: synfel i fyra ögon, strukturfigur i ett rutnät två gånger två. Övre raden: närsynt öga (lite långt) – parallella strålar möts framför näthinnan · samma öga med en konkav lins framför – strålarna möts på näthinnan. Nedre raden: översynt öga (lite kort) – strålarna skulle mötas bakom näthinnan (streckat) · samma öga med en konvex lins framför – strålarna möts på näthinnan. Namn: närsynt, översynt, konkav lins, konvex lins]
        { id: 'bild-a6', typ: 'figur', namn: 'ljus', lage: 'synfel-fyra', bildtext: 'Ett närsynt öga är lite för långt och rättas med en konkav lins. Ett översynt öga är lite för kort och rättas med en konvex lins.' },
        { typ: 'rubrik', text: 'Många tror att översynthet kommer med åldern' },
        { typ: 'text', text: 'Många tror att man blir översynt när man blir äldre. Men det som kommer med åldern är något annat. Det kallas *ålderssynthet*.' },
        { typ: 'text', text: 'Med åren blir linsen stelare. Den kan inte längre bli tillräckligt rund. Då kan ögat inte ställa in skärpan på nära håll. Omkring 45 års ålder brukar det bli svårt att läsa liten text. Man håller boken eller mobilen längre och längre bort.' },
        { typ: 'text', text: 'Läsglasögon med konvexa linser hjälper. Ålderssynthet drabbar alla till slut. Det gäller också den som har varit närsynt eller översynt hela livet.' },
        { typ: 'rubrik', text: 'Glasögon, kontaktlinser och laser' },
        { typ: 'text', text: 'Synfel kan rättas med glasögon. De kan också rättas med kontaktlinser. Kontaktlinser är tunna linser som ligger direkt på hornhinnan.' },
        { typ: 'text', text: 'Hur stark en lins är anges i dioptrier. Det står ett minustecken för konkava linser. De används av den som är närsynt. Det står ett plustecken för konvexa linser. De används av den som är översynt eller ålderssynt.' },
        { typ: 'text', text: 'Vissa synfel kan också rättas med laser. Med laser formar man om hornhinnan, så att den bryter ljuset precis lagom mycket. Det fungerar just för att hornhinnan gör det mesta av brytningen i ögat. Ålderssynthet går inte att rätta så. Den sitter i linsen.' },
        { typ: 'rubrik', text: 'Astigmatism: ojämn brytning' },
        { typ: 'text', text: 'Hos en del är hornhinnan inte jämnt rund. Den buktar olika mycket åt olika håll. Då bryts ljuset olika mycket i olika riktningar. Bilden kan bli suddig både på nära och långt håll. Det kallas *astigmatism*. Det rättas med glasögon eller kontaktlinser som är formade för att ta ut den ojämna brytningen.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Ljuset går genom hornhinnan, pupillen och linsen. Det bildar en bild på näthinnan.',
          'Synnerven leder signalerna från näthinnan till hjärnan.',
          'Hornhinnan bryter ljuset mest. Linsen finjusterar.',
          'Under vatten utan simglasögon bryter hornhinnan nästan inte alls. Därför blir allt suddigt.',
          'Bilden på näthinnan är upp och ned. Ändå upplever vi världen rättvänd, eftersom hjärnan tolkar signalerna.',
          'Linsen ändrar form för att ställa in skärpan. Den är tunn för långt bort och rundare för nära. Det kallas ackommodation.',
          'Pupillen blir liten i starkt ljus och stor i mörker.',
          'Stavarna ser i svagt ljus. Tapparna ser färger och detaljer.',
          'Gula fläcken ser skarpast. Blinda fläcken ser ingenting.',
          'Närsynt: bilden hamnar framför näthinnan. Konkava linser hjälper.',
          'Översynt: bilden hamnar bakom näthinnan. Konvexa linser hjälper.',
          'Ålderssynthet kommer med åldern, när linsen blir stelare. Läsglasögon hjälper.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
