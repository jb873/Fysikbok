/* Avsnittssida IV. Ljus vi ser och ljus vi inte ser, text B: Optiska instrument – nivån enkel (📗).
 * Arbetsorder 40 (2026-11-26): kallor/kap2/Kap2-IV-B-Optiska-instrument-alla-nivaer-v2.md (# 📗 ENKEL), införd ordagrant i
 * strömformatet av verktyg/kap3-omvandlare.js --text 2ivb: ## = avsnitt, ### = rubrik, ett stycke = ett textblock,
 * "Det här lär du dig:" = liten rubrik utan kolon. Tilläggen enligt kapitlets norm: rutan "Så bläddrar du" sist i
 * Inledningen och länkblocket sist i det sista numrerade avsnittet och i Sammanfattningen (ingen ruta "Vill du gå
 * vidare?": ordern). [BILD …] står som kommentar, med figuren efter (kap2-figurer-ivb.js).
 */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Linser som förlänger våra ögon' },
        { typ: 'text', text: 'Med bara dina ögon kan du inte se en bakterie. Den är för liten. Du kan inte heller se månarna runt planeten Jupiter. De är för långt bort.' },
        { typ: 'text', text: 'Men med linser och speglar går det. En lupp, ett mikroskop, en kikare, ett teleskop och en kamera kallas optiska instrument. De har gjort att människor vet mycket mer om världen. Vi kan se cellerna i vår kropp. Vi kan se galaxer som är miljarder ljusår bort.' },
        { typ: 'text', text: 'I den här texten får du se hur instrumenten fungerar. Du kommer att känna igen nästan allt från texterna om linser och om ögat.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'varför du inte kan se små saker skarpt, hur nära du än håller dem',
          'hur en *lupp* och ett *mikroskop* gör saker större',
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
        { typ: 'text', text: 'Vill du se detaljer på en liten sak håller du den nära ögat. Då blir den större på näthinnan. Men det finns en gräns.' },
        { typ: 'text', text: 'Kommer du ihåg hur ögat ställer in skärpan? Linsen blir rundare när du tittar på något nära. Men linsen kan bara bli så rund. Om saken kommer för nära blir den suddig. Det kortaste avstånd där du kan se skarpt kallas *närpunkten*.' },
        { typ: 'text', text: 'Barn och unga kan ofta se skarpt så nära som 10 centimeter. Äldre personer har närpunkten längre bort. Det är just det som händer vid ålderssynthet. När man jämför hur mycket olika instrument förstorar använder man därför alltid samma avstånd, 25 centimeter.' },
        { typ: 'rubrik', text: 'Luppen låter dig komma närmare' },
        { typ: 'text', text: 'En *lupp* kallas också förstoringsglas. Det är en konvex lins med kort brännvidd. Så här hjälper den dig:' },
        { typ: 'punkter', punkter: [
          'Du håller luppen nära ögat och saken nära luppen.',
          'Saken står innanför luppens brännpunkt.',
          'Luppen bryter ljuset så att ögat kan se saken skarpt, fast den är närmare än närpunkten.',
          'Saken tar då upp en mycket större del av det du ser.',
          'Därför ser du fler detaljer.'
        ] },
        // [BILD B1: varför luppen hjälper, jämförelse sida vid sida, strukturfigur: vänster – ett frimärke 25 cm från ögat, strålarna från frimärkets kanter bildar en liten vinkel vid ögat, namn "utan lupp, på 25 cm" · höger – samma frimärke några cm från ögat bakom en lupp, strålarna bildar en mycket större vinkel, namn "med lupp: större vinkel, fler detaljer". Brytningen ritas förenklat i linsens mitt]
        { id: 'bild-b1', typ: 'figur', namn: 'ljus', lage: 'lupp-vinkel', bildtext: 'Med luppen kan frimärket vara mycket närmare ögat. Vinkeln blir större, och bilden på näthinnan blir större. Brytningen är ritad förenklat i linsens mitt.' },
        { typ: 'text', text: 'Ju kortare brännvidd luppen har, desto mer förstorar den. En vanlig lupp gör saker 3 till 10 gånger större.' }
      ]
    },
    {
      id: 'mikroskopet', titel: 'Mikroskopet',
      block: [
        { typ: 'rubrik', text: 'Två linser förstorar två gånger' },
        { typ: 'text', text: 'Ett *mikroskop* har två konvexa linser. Ofta är varje lins egentligen flera linser tillsammans.' },
        { typ: 'punkter', punkter: [
          'Linsen som är närmast saken du tittar på kallas *objektiv*.',
          'Linsen som du tittar i kallas *okular*.'
        ] },
        { typ: 'text', text: 'Så här förstorar mikroskopet:' },
        { typ: 'punkter', punkter: [
          'En lampa lyser underifrån genom en tunn bit av det du vill titta på.',
          'Objektivet har väldigt kort brännvidd. Saken står strax utanför objektivets brännpunkt.',
          'Då gör objektivet en stor bild en bit upp i mikroskopets rör. Bilden är upp och ned. Det är samma sak som du lärde dig i texten om linser.',
          'Okularet fungerar som en lupp. Du tittar på den första bilden genom okularet.',
          'Bilden förstoras en gång till.'
        ] },
        // [BILD B2: mikroskopet i numrerade steg: 1 en lampa underifrån lyser genom ett tunt preparat · 2 objektivet med kort brännvidd gör en stor, upp och nedvänd verklig bild uppe i röret, i eller strax innanför okularets brännpunkt · 3 okularet fungerar som en lupp och förstorar den bilden · 4 ögat ser en mycket stor skenbild (streckade förlängningar). Objektiv, okular och den första bilden namngivna. Brytningen ritas förenklat i linsens mitt]
        { id: 'bild-b2', typ: 'figur', namn: 'ljus', lage: 'mikroskop', bildtext: 'Objektivet gör en förstorad bild som är upp och ned, och okularet förstorar den bilden en gång till. Brytningen är ritad förenklat i linsens mitt.' },
        { typ: 'text', text: 'Ofta står det på linserna hur mycket de förstorar. Ett objektiv kan vara märkt 40×. Ett okular kan vara märkt 10×. Tillsammans förstorar de 40 · 10 = 400 gånger. Ett skolmikroskop kan förstora upp till ungefär 400 gånger. De bästa mikroskopen med vanligt ljus förstorar ungefär 1 000 till 1 500 gånger.' },
        { typ: 'text', text: 'Bilden i mikroskopet är upp och ned. Därför rör sig bilden åt motsatt håll när du flyttar saken. Det får man vänja sig vid.' },
        { typ: 'rubrik', text: 'Mikroskopet öppnade en ny värld' },
        { typ: 'text', text: 'De första mikroskopen med två linser byggdes i Nederländerna, omkring år 1600.' },
        { typ: 'text', text: 'År 1665 gav engelsmannen Robert Hooke ut en bok med teckningar av det han hade sett i sitt mikroskop. Han hade bland annat tittat på en bit kork. Han såg små rum i korken och kallade dem celler.' },
        { typ: 'text', text: 'Ungefär tio år senare tittade holländaren Antoni van Leeuwenhoek på en droppe vatten. Han såg bakterier och andra små levande varelser. Hans mikroskop hade bara en enda liten lins, nästan som en kula av glas. Men han slipade den så bra att den förstorade över 200 gånger.' },
        { typ: 'text', text: 'Tack vare mikroskopet kunde man så småningom förstå att sjukdomar kan orsakas av bakterier.' }
      ]
    },
    {
      id: 'kikare-och-teleskop', titel: 'Kikare och teleskop',
      block: [
        { typ: 'rubrik', text: 'Objektivet gör en bild som okularet förstorar' },
        { typ: 'text', text: 'En *kikare* och ett *teleskop* fungerar nästan som ett mikroskop. Skillnaden är att saken du tittar på är långt bort. Så här fungerar en enkel kikare med två konvexa linser:' },
        { typ: 'punkter', punkter: [
          'Ljuset från något långt bort kommer nästan parallellt.',
          'Objektivet har lång brännvidd. Det samlar ljuset till en liten bild nära sin brännpunkt. Bilden är upp och ned.',
          'Okularet har kort brännvidd. Det fungerar som en lupp.',
          'Du tittar på den lilla bilden genom okularet och ser den förstorad.'
        ] },
        // [BILD B3: kikare med två konvexa linser i numrerade steg: 1 ljus från ett avlägset träd kommer in som två knippen med nästan parallella strålar, ett från toppen och ett från foten, från lite olika riktningar · 2 objektivet med lång brännvidd samlar varje knippe i var sin punkt, så att det blir en liten, upp och nedvänd bild nära sin brännpunkt F · 3 okularet med kort brännvidd står så att den bilden ligger i eller strax innanför dess brännpunkt · 4 ögat ser bilden förstorad. Objektiv, okular, F och bilden namngivna. Brytningen ritas förenklat i linsens mitt]
        { id: 'bild-b3', typ: 'figur', namn: 'ljus', lage: 'kikare', bildtext: 'Objektivet samlar ljuset till en liten bild som är upp och ned, och okularet förstorar den som en lupp. Brytningen är ritad förenklat i linsens mitt.' },
        { typ: 'text', text: 'Ju längre brännvidd objektivet har jämfört med okularet, desto mer förstorar kikaren.' },
        { typ: 'text', text: 'Ett stort objektiv samlar dessutom mycket mer ljus än pupillen i ditt öga. Därför kan du se stjärnor i en kikare som är för svaga för att synas med bara ögonen.' },
        { typ: 'text', text: 'Det betyder också att du aldrig får titta på solen genom en kikare eller ett teleskop, om det inte har ett särskilt solfilter. Kikaren samlar så mycket solljus att ögat kan skadas för alltid på ett ögonblick.' },
        { typ: 'rubrik', text: 'Galilei vände kikaren mot himlen' },
        { typ: 'text', text: 'De första kända kikarna dök upp i Nederländerna år 1608. Året efter byggde den italienske forskaren Galileo Galilei en egen kikare. Han riktade den mot himlen. Han gjorde flera viktiga upptäckter. Han såg:' },
        { typ: 'punkter', punkter: [
          'berg på månen',
          'att Vintergatan består av massor av stjärnor',
          'fyra månar som kretsade runt planeten Jupiter'
        ] },
        { typ: 'text', text: 'Jupiters månar var en viktig upptäckt. De visade att allt i rymden inte kretsar runt jorden. Det blev ett stöd för att jorden går runt solen, och inte tvärtom.' },
        { typ: 'text', text: 'Galileis kikare hade ett konvext objektiv och ett konkavt okular. Därför blev bilden rättvänd. Några år senare beskrev den tyske astronomen Johannes Kepler en kikare med två konvexa linser. Den ger en bild som är upp och ned. Men man ser en större del av himlen, och den passar bättre när man vill förstora mycket.' },
        { typ: 'rubrik', text: 'Prismor vänder bilden i en vanlig kikare' },
        { typ: 'text', text: 'När man tittar på stjärnor gör det inget att bilden är upp och ned. Men när man tittar på fåglar eller båtar blir det konstigt. Därför har en vanlig kikare två prismor av glas mellan objektivet och okularet.' },
        { typ: 'text', text: 'Ljuset studsar flera gånger inne i prismorna. Det är totalreflektion, som du läste om i texten om brytning. När ljuset har studsat i prismorna är bilden vänd rätt.' },
        { typ: 'text', text: 'Prismorna gör också att ljusets väg blir längre inne i kikaren. Då kan kikaren vara kortare. Det är därför många kikare har sin krokiga form. En del moderna kikare har andra prismor och är raka.' },
        // [BILD B4: prismakikaren, strukturfigur: ena halvan av en fältkikare i genomskärning med objektiv, två prismor och okular. Ljusets väg som en linje som totalreflekteras fyra gånger i prismorna. Namn: objektiv, prismor, okular]
        { id: 'bild-b4', typ: 'figur', namn: 'ljus', lage: 'prismakikare', bildtext: 'I prismorna totalreflekteras ljuset fyra gånger. Prismorna är ritade i samma plan, förenklat.' },
        { typ: 'rubrik', text: 'Stora teleskop använder speglar' },
        { typ: 'text', text: 'Stora teleskop har ofta en spegel i stället för en stor lins. Spegeln är konkav. Den samlar ljuset i sin brännpunkt. Det känner du igen från texten om speglar.' },
        { typ: 'text', text: 'En spegel är bättre än en lins i stora teleskop:' },
        { typ: 'punkter', punkter: [
          'Ljuset går inte genom glas. Därför blir det inte de färgfel som en lins ger.',
          'En spegel kan göras mycket större än en lins. Den kan stödjas bakifrån, så att den inte så lätt böjer sig av sin egen tyngd.'
        ] },
        { typ: 'text', text: 'Isaac Newton byggde det första spegelteleskopet som fungerade bra, år 1668. Så här går ljuset i det:' },
        { typ: 'punkter', punkter: [
          'Ljus från en stjärna kommer in i röret.',
          'Den konkava spegeln längst ned reflekterar ljuset mot sin brännpunkt.',
          'Innan ljuset når brännpunkten träffar det en liten plan spegel som lutar.',
          'Den lilla spegeln skickar ut ljuset till okularet på sidan av röret.'
        ] },
        // [BILD B5: Newtons spegelteleskop i numrerade steg: 1 parallellt ljus från en stjärna kommer in i röret · 2 den konkava spegeln längst ned reflekterar ljuset mot sin brännpunkt · 3 innan brännpunkten träffar ljuset en liten plan spegel som lutar 45° · 4 ljuset går ut till okularet på sidan av röret och vidare till ögat]
        { id: 'bild-b5', typ: 'figur', namn: 'ljus', lage: 'spegelteleskop', bildtext: 'Den konkava spegeln samlar ljuset, och en liten plan spegel för ut det genom rörets sida till okularet.' }
      ]
    },
    {
      id: 'kameran', titel: 'Kameran',
      block: [
        { typ: 'rubrik', text: 'En kamera är en hålkamera med lins' },
        { typ: 'text', text: 'Kommer du ihåg hålkameran med lins från texten om linser? En *kamera* fungerar precis så.' },
        { typ: 'punkter', punkter: [
          'Längst fram sitter *objektivet*. Det är en eller flera linser.',
          'Objektivet gör en bild längst bak i kameran. Bilden är upp och ned.',
          'Längst bak sitter en *bildsensor*. Den har miljontals små punkter som känner av ljus. Punkterna kallas *pixlar|pixel*.',
          'Varje pixel mäter hur mycket ljus som träffar den. Små färgfilter framför pixlarna gör att kameran också får med färgerna.',
          'Kameran gör om alla mätningar till en bild.'
        ] },
        { typ: 'text', text: 'I äldre kameror satt det en film som var känslig för ljus, där sensorn sitter i dag.' },
        // [BILD B6: kameran i genomskärning, strukturfigur: objektiv, bländare, slutare, bildsensor, och strålar från ett träd som korsar varandra och bildar en upp och nedvänd bild på sensorn. Namn: objektiv, bländare, slutare, bildsensor]
        { id: 'bild-b6', typ: 'figur', namn: 'ljus', lage: 'kamera', bildtext: 'Objektivet gör en bild som är upp och ned på bildsensorn. Bländaren avgör hur mycket ljus som kommer in, och slutaren hur länge.' },
        { typ: 'rubrik', text: 'Bländaren och slutaren styr ljuset' },
        { typ: 'text', text: 'I kameran finns en *bländare*. Det är en öppning som kan bli större eller mindre. Den fungerar precis som pupillen i ögat. Den bestämmer hur mycket ljus som kommer in.' },
        { typ: 'text', text: 'I kameran finns också en *slutare*. Den bestämmer hur länge ljuset får träffa sensorn. Den tiden kallas exponeringstid.' },
        { typ: 'text', text: 'Om du vill fota något som rör sig snabbt, till exempel en fotboll som sparkas, behövs en kort exponeringstid. Annars blir bollen suddig. När det är mörkt behöver kameran mer ljus. Då öppnar den bländaren mer, eller så blir exponeringstiden längre.' },
        { typ: 'rubrik', text: 'Många tror att man ställer in skärpan genom att zooma' },
        { typ: 'text', text: 'En lins ger en skarp bild bara på ett bestämt avstånd bakom sig. Det avståndet beror på hur långt bort det du fotar är. Därför ställer kameran in skärpan så här:' },
        { typ: 'punkter', punkter: [
          'Kameran flyttar objektivet, eller några av linserna inuti det, lite fram eller tillbaka.',
          'När bilden hamnar precis på sensorn blir den skarp.',
          'Även i din mobil flyttas en liten lins med en pytteliten motor, när du trycker på skärmen för att fokusera.'
        ] },
        { typ: 'text', text: 'Att zooma är något annat. Vid optisk zoom ändras objektivets brännvidd. Då blir det du fotar större eller mindre i bilden. Många mobiler har flera kameror med olika brännvidd i stället. En visar mycket av omgivningen, en är vanlig och en zoomar in.' },
        { typ: 'text', text: 'Vid digital zoom klipper kameran bara ut en del av bilden och gör den större. Då kommer inga nya detaljer fram. Bilden blir bara större och suddigare.' },
        { typ: 'rubrik', text: 'Kameran och ögat' },
        { typ: 'text', text: 'Kameran och ögat gör samma sak på nästan samma sätt. Det ser du i tabellen.' },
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
          'Det kortaste avstånd där ögat ser skarpt kallas närpunkten.',
          'En lupp är en konvex lins med kort brännvidd. Den låter dig se en sak skarpt närmare än närpunkten.',
          'Ett mikroskop har ett objektiv och ett okular. Objektivet gör en stor bild. Okularet förstorar den en gång till.',
          'En kikare och ett teleskop har ett objektiv med lång brännvidd och ett okular med kort brännvidd.',
          'Galilei såg Jupiters månar med en kikare. Det visade att allt inte kretsar runt jorden.',
          'I en vanlig kikare vänder prismor bilden rätt.',
          'Stora teleskop använder en konkav spegel i stället för en lins.',
          'En kamera har objektiv, bländare, slutare och bildsensor.',
          'Kameran ställer in skärpan genom att flytta objektivet. Att zooma betyder att ändra brännvidden.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
