/* Avsnittssida IV. Ljus vi ser och ljus vi inte ser, text B: Optiska instrument – nivån standard (📘).
 * Arbetsorder 40 (2026-11-26): kallor/kap2/Kap2-IV-B-Optiska-instrument-alla-nivaer-v2.md (# 📘 STANDARD), införd ordagrant i
 * strömformatet av verktyg/kap3-omvandlare.js --text 2ivb: ## = avsnitt, ### = rubrik, ett stycke = ett textblock,
 * "Det här lär du dig:" = liten rubrik utan kolon. Tilläggen enligt kapitlets norm: rutan "Så bläddrar du" sist i
 * Inledningen och länkblocket sist i det sista numrerade avsnittet och i Sammanfattningen (ingen ruta "Vill du gå
 * vidare?": ordern). [BILD …] står som kommentar, med figuren efter (kap2-figurer-ivb.js).
 */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Linser som förlänger våra ögon' },
        { typ: 'text', text: 'Med blotta ögat kan du inte se en bakterie eller månarna runt Jupiter. Det första är för litet och det andra för långt bort. Men med rätt kombination av linser och speglar går det. Optiska instrument som luppen, mikroskopet, kikaren, teleskopet och kameran har förändrat vad människor vet om världen, från cellerna i vår kropp till galaxer miljarder ljusår bort. I den här texten får du se hur de fungerar, och du kommer att känna igen nästan allt från texterna om linser och om ögat.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'varför du inte kan se små saker skarpt hur nära du än håller dem',
          'hur en *lupp* och ett *mikroskop* förstorar',
          'hur *kikare* och *teleskop* gör det som är långt bort större',
          'vad *objektiv* och *okular* är',
          'hur en *kamera* fungerar, och hur den liknar ögat'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'att-se-smatt', titel: 'Att se det lilla',
      block: [
        { typ: 'rubrik', text: 'Ögat kan inte ställa in skärpan hur nära som helst' },
        { typ: 'text', text: 'För att se detaljer på en liten sak håller du den nära ögat, eftersom den då blir större på näthinnan. Men det finns en gräns. Ögats lins kan bara bli så rund, och kommer saken för nära blir den suddig. Det kortaste avstånd där ögat kan se skarpt kallas *närpunkten*. Hos barn och unga ligger den ofta bara 10 centimeter från ögat, men med åldern flyttas den längre bort, vilket är just det som händer vid ålderssynthet. När man jämför hur mycket optiska instrument förstorar använder man därför ett bestämt jämförelseavstånd, 25 centimeter.' },
        { typ: 'rubrik', text: 'Luppen låter dig komma närmare' },
        { typ: 'text', text: 'En *lupp*, eller ett förstoringsglas, är en konvex lins med kort brännvidd. I texten om linser såg du att ett föremål innanför brännpunkten ger en förstorad, rättvänd skenbild. Luppen bryter ljuset så att ögat kan se föremålet skarpt fast det är närmare än närpunkten. Föremålet tar då upp en mycket större del av synfältet, och därför ser du fler detaljer. Ju kortare brännvidd luppen har, desto mer förstorar den. En vanlig lupp förstorar ungefär 3 till 10 gånger.' },
        // [BILD B1: varför luppen hjälper, jämförelse sida vid sida, strukturfigur: vänster – ett frimärke 25 cm från ögat, strålarna från frimärkets kanter bildar en liten vinkel vid ögat, namn "utan lupp, på 25 cm" · höger – samma frimärke några cm från ögat bakom en lupp, strålarna bildar en mycket större vinkel, namn "med lupp: större vinkel, fler detaljer". Brytningen ritas förenklat i linsens mitt]
        { id: 'bild-b1', typ: 'figur', namn: 'ljus', lage: 'lupp-vinkel', bildtext: 'Med luppen kan frimärket vara mycket närmare ögat. Vinkeln blir större, och bilden på näthinnan blir större. Brytningen är ritad förenklat i linsens mitt.' }
      ]
    },
    {
      id: 'mikroskopet', titel: 'Mikroskopet',
      block: [
        { typ: 'rubrik', text: 'Två linser förstorar två gånger' },
        { typ: 'text', text: 'Ett *mikroskop* har två konvexa linser, eller två system av linser. Den som är närmast föremålet kallas *objektiv*. Den du tittar i kallas *okular*. Objektivet har mycket kort brännvidd. Föremålet placeras strax utanför objektivets brännpunkt, och då blir det, som du såg i texten om linser, en stor verklig bild en bit upp i mikroskopets rör. Den bilden är upp och ned. Okularet fungerar sedan som en lupp: du tittar på den första bilden genom okularet och ser den förstorad en gång till.' },
        // [BILD B2: mikroskopet i numrerade steg: 1 en lampa underifrån lyser genom ett tunt preparat · 2 objektivet med kort brännvidd gör en stor, upp och nedvänd verklig bild uppe i röret, i eller strax innanför okularets brännpunkt · 3 okularet fungerar som en lupp och förstorar den bilden · 4 ögat ser en mycket stor skenbild (streckade förlängningar). Objektiv, okular och den första bilden namngivna. Brytningen ritas förenklat i linsens mitt]
        { id: 'bild-b2', typ: 'figur', namn: 'ljus', lage: 'mikroskop', bildtext: 'Objektivet gör en förstorad bild som är upp och ned, och okularet förstorar den bilden en gång till. Brytningen är ritad förenklat i linsens mitt.' },
        { typ: 'text', text: 'Förstoringen står ofta på linserna. Ett objektiv märkt 40× och ett okular märkt 10× förstorar tillsammans 40 · 10 = 400 gånger. Ett vanligt skolmikroskop kan förstora upp till omkring 400 gånger, och de bästa ljusmikroskopen omkring 1 000 till 1 500 gånger. Eftersom bilden är upp och ned rör sig bilden av preparatet åt motsatt håll när du flyttar preparatet, och det är något man får vänja sig vid.' },
        { typ: 'rubrik', text: 'Mikroskopet öppnade en ny värld' },
        { typ: 'text', text: 'Omkring år 1600 började glasslipare i Nederländerna bygga mikroskop med två linser. År 1665 gav engelsmannen Robert Hooke ut en bok med teckningar av det han hade sett, bland annat de små rummen i en bit kork, som han kallade celler. Ungefär tio år senare såg holländaren Antoni van Leeuwenhoek bakterier och andra små levande varelser i en vattendroppe. Hans mikroskop hade bara en enda liten lins, nästan en glaskula, men han slipade den så bra att den förstorade över 200 gånger. Med mikroskopet kunde man senare förstå att sjukdomar kan orsakas av bakterier.' }
      ]
    },
    {
      id: 'kikare-och-teleskop', titel: 'Kikare och teleskop',
      block: [
        { typ: 'rubrik', text: 'Objektivet gör en bild som okularet förstorar' },
        { typ: 'text', text: 'En *kikare* och ett *teleskop* med två konvexa linser fungerar enligt samma grundprincip som ett mikroskop: objektivet gör en verklig bild, och okularet förstorar den. Skillnaden är att föremålet är långt bort, så ljuset från det kommer nästan parallellt. Objektivet har lång brännvidd och samlar ljuset till en liten verklig bild nära sin brännpunkt. Okularet har kort brännvidd och fungerar som en lupp som förstorar den bilden. Ju längre brännvidd objektivet har jämfört med okularet, desto mer förstorar kikaren.' },
        // [BILD B3: kikare med två konvexa linser i numrerade steg: 1 ljus från ett avlägset träd kommer in som två knippen med nästan parallella strålar, ett från toppen och ett från foten, från lite olika riktningar · 2 objektivet med lång brännvidd samlar varje knippe i var sin punkt, så att det blir en liten, upp och nedvänd bild nära sin brännpunkt F · 3 okularet med kort brännvidd står så att den bilden ligger i eller strax innanför dess brännpunkt · 4 ögat ser bilden förstorad. Objektiv, okular, F och bilden namngivna. Brytningen ritas förenklat i linsens mitt]
        { id: 'bild-b3', typ: 'figur', namn: 'ljus', lage: 'kikare', bildtext: 'Objektivet samlar ljuset till en liten bild som är upp och ned, och okularet förstorar den som en lupp. Brytningen är ritad förenklat i linsens mitt.' },
        { typ: 'text', text: 'Ett objektiv som är stort samlar dessutom mer ljus än ögats lilla pupill. Därför syns stjärnor i en kikare som är för svaga för blotta ögat. Av samma skäl får du aldrig titta på solen genom en kikare eller ett teleskop utan ett särskilt solfilter som är gjort för instrumentet. Det samlade solljuset kan ge bestående skador på ögat på ett ögonblick.' },
        { typ: 'rubrik', text: 'Galilei vände kikaren mot himlen' },
        { typ: 'text', text: 'De första kända kikarna dök upp i Nederländerna år 1608. Året efter byggde den italienske forskaren Galileo Galilei en egen och riktade den mot himlen. Han gjorde flera viktiga upptäckter. Han såg berg på månen, att Vintergatan består av mängder av stjärnor och fyra månar som kretsade runt Jupiter. Månarna visade att inte allt i rymden kretsar runt jorden, och det blev ett viktigt stöd för att jorden går runt solen. Galileis kikare hade ett konvext objektiv och ett konkavt okular, så bilden blev rättvänd. Några år senare beskrev den tyske astronomen Johannes Kepler kikaren med två konvexa linser. Den ger en upp och nedvänd bild, men den ger ett större synfält och passar bättre för stor förstoring.' },
        { typ: 'rubrik', text: 'Prismor vänder bilden i en vanlig kikare' },
        { typ: 'text', text: 'För stjärnor gör det inget att bilden är upp och ned, men för fåglar och båtar är det opraktiskt. I en vanlig fältkikare går ljuset därför genom två glasprismor mellan objektivet och okularet. Ljuset totalreflekteras flera gånger i prismorna, som du läste om i texten om brytning, och bilden vänds rätt. Prismorna gör också att ljusets väg blir längre, så att kikaren kan vara kortare. Det är därför en sådan kikare har sin typiska krokiga form. Många moderna kikare har i stället prismor som är byggda så att kikaren blir rak.' },
        // [BILD B4: prismakikaren, strukturfigur: ena halvan av en fältkikare i genomskärning med objektiv, två prismor och okular. Ljusets väg som en linje som totalreflekteras fyra gånger i prismorna. Namn: objektiv, prismor, okular]
        { id: 'bild-b4', typ: 'figur', namn: 'ljus', lage: 'prismakikare', bildtext: 'I prismorna totalreflekteras ljuset fyra gånger. Prismorna är ritade i samma plan, förenklat.' },
        { typ: 'rubrik', text: 'Stora teleskop använder speglar' },
        { typ: 'text', text: 'Stora teleskop har ofta en konkav spegel i stället för en objektivlins. Spegeln samlar ljuset i sin brännpunkt, precis som du såg i texten om speglar. En spegel har flera fördelar. Den ger inte de färgfel som uppstår när olika färger bryts olika mycket i en lins, eftersom ljuset inte går genom glas. Den kan också göras mycket större än en lins, eftersom den kan stödjas bakifrån så att den inte lika lätt ändrar form av sin egen tyngd. Isaac Newton byggde det första användbara spegelteleskopet år 1668. Hans lösning var en liten plan spegel som skickar ljuset ut till okularet på sidan av röret.' },
        // [BILD B5: Newtons spegelteleskop i numrerade steg: 1 parallellt ljus från en stjärna kommer in i röret · 2 den konkava spegeln längst ned reflekterar ljuset mot sin brännpunkt · 3 innan brännpunkten träffar ljuset en liten plan spegel som lutar 45° · 4 ljuset går ut till okularet på sidan av röret och vidare till ögat]
        { id: 'bild-b5', typ: 'figur', namn: 'ljus', lage: 'spegelteleskop', bildtext: 'Den konkava spegeln samlar ljuset, och en liten plan spegel för ut det genom rörets sida till okularet.' }
      ]
    },
    {
      id: 'kameran', titel: 'Kameran',
      block: [
        { typ: 'rubrik', text: 'En kamera är en hålkamera med lins' },
        { typ: 'text', text: 'En *kamera* fungerar som hålkameran med lins från texten om linser. Längst fram sitter *objektivet*, en eller flera linser som gör en verklig, upp och nedvänd bild längst bak i kameran. Där sitter en *bildsensor* med miljontals små ljuskänsliga punkter, *pixlar|pixel*. Varje pixel mäter hur mycket ljus som träffar den, och kameran gör om mätningarna till en bildfil. Små färgfilter framför pixlarna gör att kameran också kan registrera ljusets färg. I äldre kameror satt en ljuskänslig film där sensorn sitter i dag.' },
        // [BILD B6: kameran i genomskärning, strukturfigur: objektiv, bländare, slutare, bildsensor, och strålar från ett träd som korsar varandra och bildar en upp och nedvänd bild på sensorn. Namn: objektiv, bländare, slutare, bildsensor]
        { id: 'bild-b6', typ: 'figur', namn: 'ljus', lage: 'kamera', bildtext: 'Objektivet gör en bild som är upp och ned på bildsensorn. Bländaren avgör hur mycket ljus som kommer in, och slutaren hur länge.' },
        { typ: 'rubrik', text: 'Bländaren och slutaren styr ljuset' },
        { typ: 'text', text: 'Mellan linserna sitter en *bländare*, en öppning som kan göras större eller mindre, precis som ögats pupill. *Slutaren|slutaren* bestämmer hur länge ljuset får träffa sensorn. Den tiden kallas exponeringstid. En snabb rörelse, som en fotboll som sparkas, kräver kort exponeringstid för att inte bli suddig. I mörker behöver kameran mer ljus, och då öppnas bländaren mer eller exponeringstiden blir längre.' },
        { typ: 'rubrik', text: 'Många tror att man ställer in skärpan genom att zooma' },
        { typ: 'text', text: 'En lins ger en skarp bild bara på ett bestämt avstånd bakom sig, och det avståndet beror på hur långt bort motivet är. För att ställa in skärpan flyttar kameran därför objektivet, eller några av linserna inuti det, lite fram eller tillbaka, så att bilden hamnar precis på sensorn. Även i mobilen flyttas en liten lins med en pytteliten motor när du trycker på skärmen för att fokusera. Att zooma är något annat. Vid optisk zoom ändras objektivets brännvidd, så att motivet blir större eller mindre i bilden. Mobiler har ofta flera kameror med olika brännvidd i stället, en för vidvinkel, en vanlig och en som zoomar in. Vid digital zoom klipper kameran bara ut en del av bilden och förstorar den. Då kommer inga nya detaljer fram.' },
        { typ: 'rubrik', text: 'Kameran och ögat' },
        { typ: 'text', text: 'Kameran och ögat löser samma uppgift på nästan samma sätt.' },
        // [BILD B7: tabell, strukturfigur. Kolumner: del · kameran · ögat. Rader: bryter ljuset – objektivet – hornhinnan och linsen · släpper in lagom mycket ljus – bländaren – pupillen · tar emot bilden – bildsensorn – näthinnan · ställer in skärpan – flyttar linsen – ändrar linsens form · bilden är – upp och ned – upp och ned. Samma tabellstil som tidigare tabeller i kapitel 2]
        { id: 'bild-b7', typ: 'tabell', rubriker: ['Del', 'Kameran', 'Ögat'], rader: [['Bryter ljuset', 'objektivet', 'hornhinnan och linsen'], ['Släpper in lagom mycket ljus', 'bländaren', 'pupillen'], ['Tar emot bilden', 'bildsensorn', 'näthinnan'], ['Ställer in skärpan', 'flyttar linsen', 'ändrar linsens form'], ['Bilden är', 'upp och ned', 'upp och ned']] },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Det kortaste avstånd där ögat ser skarpt kallas närpunkten. Den flyttas längre bort med åldern. En lupp är en konvex lins med kort brännvidd som låter dig se en sak skarpt närmare än så.',
          'Ett mikroskop har ett objektiv med kort brännvidd som gör en förstorad verklig bild, och ett okular som förstorar den en gång till. Förstoringarna multipliceras.',
          'En kikare eller ett teleskop har ett objektiv med lång brännvidd som gör en liten bild av något långt bort, och ett okular som förstorar den.',
          'Galilei såg Jupiters månar med en kikare år 1610. I en vanlig fältkikare vänder prismor bilden rätt.',
          'Stora teleskop använder en konkav spegel i stället för en lins.',
          'En kamera har objektiv, bländare, slutare och bildsensor. Skärpan ställs in genom att objektivet flyttas. Att zooma är att ändra brännvidden.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
