/* Avsnittssida IV. Ljus vi ser och ljus vi inte ser, text A: Ögat och synen – nivån fordjupning (📕).
 * Arbetsorder 40 (2026-11-26): kallor/kap2/Kap2-IV-A-Ogat-och-synen-alla-nivaer-v2.md (# 📕 FÖRDJUPNING), införd ordagrant i
 * strömformatet av verktyg/kap3-omvandlare.js --text 2iva: ## = avsnitt, ### = rubrik, ett stycke = ett textblock,
 * "Det här lär du dig:" = liten rubrik utan kolon. Tilläggen enligt kapitlets norm: rutan "Så bläddrar du" sist i
 * Inledningen och länkblocket sist i det sista numrerade avsnittet och i Sammanfattningen (ingen ruta "Vill du gå
 * vidare?": ordern). [BILD …] står som kommentar, med figuren efter (kap2-figurer-iva.js).
 */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Hjärnan gör mer än du tror' },
        { typ: 'text', text: 'I Standard lärde du dig hur ögat gör en bild på näthinnan. Men det du upplever som att se är till stor del hjärnans arbete. Hjärnan blandar ihop signaler från tre sorters tappar till tusentals färger, räknar ut avstånd genom att jämföra två bilder och tolkar signalerna så att vi upplever världen rättvänd. Här får du se hur det går till, och hur andra djur ser en värld som är helt annorlunda än vår.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur tre sorters tappar ger färgseendet, och vad färgblindhet är',
          'hur två ögon ger djupseende, och hur 3D-filmer lurar hjärnan',
          'hur några djur ser',
          'vad som hände när en forskare bar en lins som vände världen upp och ned'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'fargseende', titel: 'Färgseendet',
      block: [
        { typ: 'rubrik', text: 'Tre sorters tappar' },
        { typ: 'text', text: 'Det finns tre sorters tappar i näthinnan. De är mest känsliga för korta, medellånga respektive långa våglängder, och brukar förenklat kallas blå-, grön- och rödkänsliga tappar. Deras känslighet överlappar mycket, och de "rödkänsliga" har faktiskt sin topp i gulgrönt, men de reagerar längst ut mot rött. Varje färg du ser är ett mönster av hur starkt de tre sorterna reagerar. Gult ljus får till exempel både de gröna och de röda tapparna att reagera ungefär lika mycket. Hjärnan tolkar det mönstret som gult. Därför kan en skärm visa väldigt många färger med bara röda, gröna och blå punkter: den sätter ihop rätt mönster för tapparna. Det får du veta mer om i texten om färger.' },
        // [BILD A8: de tre tapparnas känslighet, diagram: vågräta axeln våglängd 400–700 nm med färgerna från violett till rött utmärkta under, lodräta axeln känslighet. Tre kurvor med topp vid ungefär 420 nm (blå tappar), 530 nm (gröna tappar) och 560 nm (röda tappar); de gröna och röda kurvorna överlappar mycket. Namn: blåkänsliga, grönkänsliga, rödkänsliga tappar]
        { id: 'bild-a8', typ: 'figur', namn: 'ljus', lage: 'tappar', bildtext: 'De tre sorternas tappar är känsligast för olika våglängder. Kurvorna för de grönkänsliga och de rödkänsliga tapparna överlappar mycket.' },
        { typ: 'rubrik', text: 'Färgblindhet' },
        { typ: 'text', text: 'Bland människor med europeisk härkomst ser ungefär 8 av 100 pojkar och män och ungefär 1 av 200 flickor och kvinnor färger på ett annat sätt än de flesta. I andra delar av världen är andelen ofta något lägre. Det vanligaste är att de röda eller gröna tapparna fungerar annorlunda, så att det blir svårt att skilja rött från grönt. Det kallas rödgrön färgblindhet, eller hellre nedsatt färgseende, för den som har det ser oftast många färger, bara inte samma skillnader. Att det är vanligare hos pojkar beror på att anlagen sitter på X-kromosomen, som pojkar bara har en av. Ett vanligt test är bilder av färgade prickar där en siffra syns för den som har normalt färgseende men inte för den som är rödgrön färgblind.' }
      ]
    },
    {
      id: 'tva-ogon', titel: 'Två ögon',
      block: [
        { typ: 'rubrik', text: 'Djupseende genom att jämföra två bilder' },
        { typ: 'text', text: 'Dina två ögon sitter ungefär sex centimeter isär. Därför ser de världen från lite olika håll, och bilderna på de två näthinnorna är inte exakt likadana. Ju närmare ett föremål är, desto mer skiljer sig bilderna åt. Hjärnan jämför de två bilderna och räknar ut hur långt bort saker är. Det kallas *stereoseende*. Hjärnan kan också bedöma avstånd med bara ett öga, till exempel av hur stora saker ser ut, av perspektivet och av vad som skymmer vad. Två ögon gör framför allt bedömningen på nära håll mer exakt.' },
        // [BILD A9: stereoseende i numrerade steg, sett uppifrån: 1 en penna står framför två ögon · 2 vänster öga ser pennan något från vänster · 3 höger öga ser pennan något från höger · 4 de två bilderna på näthinnorna skiljer sig åt · 5 hjärnan jämför bilderna och upplever avståndet till pennan]
        { id: 'bild-a9', typ: 'figur', namn: 'ljus', lage: 'stereo', bildtext: 'Ögonen ser pennan från lite olika håll, och hjärnan använder skillnaden mellan bilderna för att uppleva avståndet.' },
        { typ: 'text', text: 'Du kan pröva det själv. Håll upp ett finger framför ansiktet och blunda växelvis med vänster och höger öga. Fingret hoppar fram och tillbaka mot bakgrunden. Försök sedan föra ihop två pennspetsar med armarna utsträckta, först med båda ögonen öppna och sedan med ett öga stängt. Med ett öga blir det mycket svårare.' },
        { typ: 'rubrik', text: '3D-filmer lurar hjärnan' },
        { typ: 'text', text: 'En 3D-film visar två bilder samtidigt, en för vänster öga och en för höger, tagna från lite olika håll. Glasögonen ser till att varje öga bara ser sin bild. I bion används ofta polariserat ljus, där glasen bara släpper igenom ljus som svänger åt ett visst håll. Hjärnan jämför bilderna som vanligt och upplever att saker sticker ut ur duken.' }
      ]
    },
    {
      id: 'djurens-ogon', titel: 'Djurens ögon',
      block: [
        { typ: 'rubrik', text: 'Andra djur ser en annan värld' },
        { typ: 'text', text: 'Insekter har *facettögon*. De består av tusentals små ögon med var sin lins, och en trollslända kan ha omkring 30 000. Varje litet öga ser en liten del av omvärlden, och tillsammans blir det en bild som mosaik. Bilden är inte särskilt skarp, men facettögon är mycket bra på att upptäcka rörelser, och det är därför det är så svårt att smyga sig på en fluga.' },
        { typ: 'text', text: 'Katter ser bra i svagt ljus. Pupillen kan bli mycket stor, och bakom näthinnan finns ett lager som reflekterar ljuset tillbaka genom cellerna en gång till, så att mer av ljuset används. Det är det lagret som får kattens ögon att lysa när en billykta träffar dem.' },
        { typ: 'text', text: 'Bin ser inte rött, men de ser ultraviolett ljus, som vi inte kan se. Många blommor har mönster i ultraviolett som visar bina vägen till nektarn. Mönstren är osynliga för oss.' },
        { typ: 'rubrik', text: 'Linsen som vände världen' },
        { typ: 'text', text: 'På 1890-talet bar den amerikanske psykologen George Stratton en lins framför ena ögat som vände allt upp och ned, medan det andra ögat var täckt. Han bar den i flera dagar. I början hade han svårt att röra sig och gripa efter saker. Efter några dagar gick det allt bättre. Försöket visar att hjärnan kan anpassa sin tolkning av det ögat ser och samordningen med kroppens rörelser.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Det finns tre sorters tappar, mest känsliga för korta, medellånga och långa våglängder (förenklat blå-, grön- och rödkänsliga). Alla färger vi ser är mönster av hur starkt de reagerar.',
          'Rödgrön färgblindhet, nedsatt färgseende, finns hos ungefär 8 av 100 män och 1 av 200 kvinnor med europeisk härkomst.',
          'Två ögon ser världen från lite olika håll. Hjärnan jämför bilderna och får djupseende, stereoseende. 3D-filmer visar en bild för varje öga.',
          'Insekter har facettögon som är bra på rörelser, katter ser bra i svagt ljus, och bin ser ultraviolett ljus.',
          'Strattons försök med en lins som vände världen visar att hjärnan kan anpassa sin tolkning av synintrycken.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
