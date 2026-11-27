/* Avsnittssida IV. Ljus vi ser och ljus vi inte ser, text D: Det elektromagnetiska spektrumet – nivån enkel (📗).
 * Arbetsorder 40 (2026-11-26): kallor/kap2/Kap2-IV-D-Elektromagnetiska-spektrumet-alla-nivaer-v3.md (# 📗 ENKEL), införd ordagrant i
 * strömformatet av verktyg/kap3-omvandlare.js --text 2ivd: ## = avsnitt, ### = rubrik, ett stycke = ett textblock,
 * "Det här lär du dig:" = liten rubrik utan kolon. Tilläggen enligt kapitlets norm: rutan "Så bläddrar du" sist i
 * Inledningen och länkblocket sist i det sista numrerade avsnittet och i Sammanfattningen (ingen ruta "Vill du gå
 * vidare?": ordern). [BILD …] står som kommentar, med figuren efter (kap2-figurer-ivd.js).
 */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det mesta ljuset ser vi inte' },
        { typ: 'text', text: 'Det ljus du ser är bara en liten del av något mycket större.' },
        { typ: 'text', text: 'Din mobil skickar ut vågor av samma slag när du ringer. En mikrovågsugn värmer maten med samma slags vågor. Tandläkaren tar bilder av dina tänder med dem. Allt detta kallas *elektromagnetisk strålning*. Skillnaden mellan sorterna är våglängden och frekvensen.' },
        { typ: 'text', text: 'I den här texten får du lära känna hela familjen. Den går från radiovågor som är flera meter långa till gammastrålning med våglängder som är mindre än en atom. Du får också veta vilka sorter som kan vara farliga, och varför.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'att synligt ljus är en liten del av det *elektromagnetiska spektrumet*',
          'att kort våglängd betyder hög frekvens och mer energi i varje litet paket. Paketen kallas *fotoner|foton*',
          'vad *infraröd* och *ultraviolett* strålning, röntgen, gamma, mikrovågor och radiovågor används till',
          'skillnaden mellan *joniserande* och icke-joniserande strålning',
          'vad som gör *laserljus* speciellt'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'ett-stort-spektrum', titel: 'Ett stort spektrum',
      block: [
        { typ: 'rubrik', text: 'Samma slags vågor med olika våglängd' },
        { typ: 'text', text: 'Synligt ljus är en elektromagnetisk vågrörelse. Men det finns också elektromagnetiska vågor som vi inte kan se. En del har längre våglängd än synligt ljus. En del har kortare våglängd.' },
        { typ: 'text', text: 'Alla de här vågorna har mycket gemensamt:' },
        { typ: 'punkter', punkter: [
          'De är samma sorts strålning.',
          'De går alla med ljusets hastighet, 300 000 km/s i tomrum.',
          'De kan alla gå genom den tomma rymden.',
          'Det som skiljer dem åt är våglängden och frekvensen. Ju kortare våglängden är, desto högre är frekvensen.'
        ] },
        { typ: 'text', text: 'Om man ordnar dem efter våglängd får man det *elektromagnetiska spektrumet*.' },
        { typ: 'text', text: 'Med längre våglängd än synligt ljus kommer först *infraröd strålning*, sedan *mikrovågor* och sist *radiovågor*. Med kortare våglängd än synligt ljus kommer först *ultraviolett strålning*, sedan *röntgenstrålning* och sist *gammastrålning*.' },
        { typ: 'text', text: 'Det finns inga skarpa gränser mellan sorterna. Spektrumet är sammanhängande, precis som färgerna i regnbågen.' },
        // [BILD D1: det elektromagnetiska spektrumet, strukturfigur: en vågräta axel med våglängd på logaritmisk skala från 0,000 000 000 001 m (gamma) till 1 000 m (radio), med en våg ovanför som har kort våglängd till vänster och lång till höger. Områdena utmärkta: gammastrålning, röntgenstrålning, ultraviolett, synligt ljus (smalt, i spektralfärger, 380–750 nm), infrarött, mikrovågor, radiovågor. Under varje område ett exempel med ord: strålbehandling · röntgenbild · solbränna · ögat · värmekamera · mikrovågsugn och wifi · radio. Ovanför pilarna "högre frekvens" och "mer energi per foton" mot vänster]
        { id: 'bild-d1', typ: 'figur', namn: 'ljus', lage: 'em-spektrum', bildtext: 'Synligt ljus är bara en smal del av spektrumet. Våglängden står på en logaritmisk skala, där varje steg åt höger är tio gånger längre.' },
        { typ: 'rubrik', text: 'Kort våglängd ger mycket energi per foton' },
        { typ: 'text', text: 'Elektromagnetisk strålning för med sig energi. Energin kommer i små paket. Paketen kallas *fotoner|foton*.' },
        { typ: 'punkter', punkter: [
          'Ju kortare våglängden är, och ju högre frekvensen är, desto mer energi har varje foton.',
          'En foton av blått ljus har mer energi än en foton av rött ljus.',
          'En foton av ultraviolett strålning har ännu mer energi.',
          'En foton av röntgen- eller gammastrålning har tusentals gånger mer.'
        ] },
        { typ: 'text', text: 'Kom ihåg: kort våglängd, hög frekvens, mycket energi per foton.' },
        { typ: 'text', text: 'Energin i varje foton avgör om strålningen kan slå loss elektroner från atomer. Men hur mycket skada strålningen gör beror också på hur mycket strålning kroppen får och hur länge. Det läser du mer om längre fram i texten.' },
        // [BILD D2: energi per foton, jämförelse, strukturfigur: överst en lång våg (radiovåg eller infrarött) och en liten energistapel, namn "lång våglängd, låg frekvens: lite energi per foton" · nederst en kort, tät våg (ultraviolett eller röntgen) och en stor energistapel, namn "kort våglängd, hög frekvens: mycket energi per foton". Vågorna har samma amplitud. Neutral färg]
        { id: 'bild-d2', typ: 'figur', namn: 'ljus', lage: 'foton-energi', bildtext: 'Ju kortare våglängden är, desto högre är frekvensen och desto mer energi har varje foton.' }
      ]
    },
    {
      id: 'infrarott', titel: 'Infraröd strålning',
      block: [
        { typ: 'rubrik', text: 'Herschel hittade strålning bortom det röda' },
        { typ: 'text', text: 'År 1800 ville astronomen William Herschel ta reda på vilken färg i solljuset som värmer mest. Så här gjorde han:' },
        { typ: 'punkter', punkter: [
          'Han lät solljus gå genom ett prisma. Då blev det ett spektrum på bordet.',
          'Han lade termometrar i de olika färgerna. En termometer lade han i skuggan bredvid, för att kunna jämföra.',
          'Temperaturen steg mer ju närmare det röda han kom.',
          'Sedan lade han en termometer strax utanför det röda. Där syntes inget ljus alls.',
          'Där steg temperaturen allra mest.'
        ] },
        { typ: 'text', text: 'Det fanns alltså en strålning där som ögat inte kunde se. Den fick namnet *infraröd strålning*. Det betyder "under rött". Man förkortar det ofta IR.' },
        // [BILD D3: Herschels försök i numrerade steg: 1 solljus går genom ett prisma och bildar ett spektrum på ett bord · 2 termometrar läggs i det blå, gula och röda ljuset · 3 en termometer läggs strax utanför det röda, där inget ljus syns, och en kontrolltermometer i skuggan vid sidan av · 4 termometern utanför det röda visar högst temperatur, högre än kontrolltermometern – där finns osynlig infraröd strålning]
        { id: 'bild-d3', typ: 'figur', namn: 'ljus', lage: 'herschel', bildtext: 'Termometern utanför det röda visade högst temperatur. Där fanns strålning som inte syns, infraröd strålning.' },
        { typ: 'rubrik', text: 'Allt varmt skickar ut infraröd strålning' },
        { typ: 'text', text: 'Infraröd strålning kallas ofta värmestrålning. Allt skickar ut den. Även du gör det. Ju varmare något är, desto mer strålar det. Om något blir mycket varmt skickar det också ut strålning med kortare våglängd. En järnbit som värms upp tillräckligt börjar glöda rött. Då skickar den ut synligt ljus också.' },
        { typ: 'text', text: 'En *värmekamera* kan se infraröd strålning. Den kan se människor och djur i mörker, eftersom de är varmare än det som finns runt omkring. Räddningstjänsten använder värmekameror för att hitta människor i rök. Husägare använder dem för att se var värmen läcker ut ur huset.' },
        { typ: 'text', text: 'Sitter du vid en brasa känner du värmen i ansiktet. Det är den infraröda strålningen du känner. Du känner den långt innan luften runt dig har blivit varm.' },
        { typ: 'rubrik', text: 'Fjärrkontrollen lyser osynligt' },
        { typ: 'text', text: 'En fjärrkontroll till en tv skickar signaler med infraröd strålning. Du kan inte se den med ögat. Men mobilens kamera kan ofta se den. Prova så här:' },
        { typ: 'punkter', punkter: [
          'Starta kameran i mobilen.',
          'Rikta fjärrkontrollen mot kameran.',
          'Tryck på en knapp på fjärrkontrollen.',
          'Titta på mobilens skärm. Där syns en lampa som blinkar.'
        ] },
        { typ: 'text', text: 'Syns ingenting? Prova mobilens andra kamera. Många kameror har ett filter som stoppar infraröd strålning.' }
      ]
    },
    {
      id: 'ultraviolett', titel: 'Ultraviolett strålning',
      block: [
        { typ: 'rubrik', text: 'Osynlig strålning bortom det violetta' },
        { typ: 'text', text: 'Året efter Herschels upptäckt, år 1801, hittade den tyske forskaren Johann Wilhelm Ritter strålning också på andra sidan av spektrumet, bortom det violetta. Den kallas *ultraviolett strålning*. Det betyder "bortom violett". Man förkortar det UV.' },
        { typ: 'text', text: 'UV-strålning har kortare våglängd än synligt ljus. Den har mer energi i varje foton. Den gör huden brun. Men för mycket UV-strålning ger solbränna. På sikt kan den ge hudcancer och skada ögonen.' },
        { typ: 'text', text: 'UV-strålning delas in i tre sorter efter våglängd. UVA har längst våglängd. UVB har kortare våglängd och ger mest solbränna. Både UVA och UVB kan ge hudcancer. UVC har kortast våglängd. Den stoppas av atmosfären och når inte marken. Beteckningarna UVA och UVB står ofta på solkräm och solglasögon.' },
        { typ: 'text', text: 'I väderprognosen anges ibland UV-index. Det visar hur lätt solens UV-strålning kan skada huden just då. När UV-index är högt ska du skydda dig med kläder, solkräm och solglasögon med UV-skydd.' },
        { typ: 'text', text: 'Mycket av solens UV-strålning stoppas högt uppe i atmosfären. Där finns *ozonskiktet*. Utan ozonskiktet skulle det knappast kunna finnas liv på land.' },
        { typ: 'rubrik', text: 'Fluorescens: UV blir synligt ljus' },
        { typ: 'text', text: 'Vissa ämnen kan göra om UV-strålning till synligt ljus. Det kallas *fluorescens*. Så här går det till:' },
        { typ: 'punkter', punkter: [
          'Osynlig UV-strålning träffar ämnet.',
          'Ämnet tar upp UV-strålningen.',
          'Ämnet skickar genast ut synligt ljus i stället.',
          'Ögat ser ämnet lysa.'
        ] },
        // [BILD D4: fluorescens i numrerade steg: 1 osynlig UV-strålning (kort våg, streckad) träffar en vit tröja · 2 ämnena i tyget tar upp UV-strålningen · 3 tyget skickar ut synligt blått ljus (längre våg) · 4 ögat ser tröjan lysa]
        { id: 'bild-d4', typ: 'figur', namn: 'ljus', lage: 'fluorescens', bildtext: 'Ett fluorescerande ämne tar upp UV-strålning och skickar ut ljus med längre våglängd, som syns.' },
        { typ: 'text', text: 'Ljuset som ämnet skickar ut har längre våglängd än UV-strålningen. Varje foton har mindre energi.' },
        { typ: 'text', text: 'Därför lyser många vita tröjor och tänder blåvitt i UV-ljus på en disco. Tvättmedel innehåller ämnen som fluorescerar. De får tvätten att se vitare ut i solljus. På sedlar finns mönster som bara syns i UV-ljus. Det gör det lättare att upptäcka falska sedlar.' }
      ]
    },
    {
      id: 'rontgen-och-gamma', titel: 'Röntgen och gamma',
      block: [
        { typ: 'rubrik', text: 'Röntgenstrålning går igenom kroppen' },
        { typ: 'text', text: 'År 1895 upptäckte den tyske fysikern Wilhelm Röntgen en okänd strålning. Den kunde gå igenom papper, trä och kött. Kort efter tog han en bild av sin frus hand. På bilden syntes skelettet och vigselringen. Strålningen fick hans namn.' },
        { typ: 'text', text: 'Röntgenstrålning har mycket kort våglängd. Varje foton har mycket energi. Så här blir en röntgenbild:' },
        { typ: 'punkter', punkter: [
          'Ett röntgenrör skickar strålning mot till exempel en hand.',
          'I den mjuka vävnaden går det mesta av strålningen igenom.',
          'I benen stoppas mer av strålningen.',
          'Bakom handen finns en detektor. Den mäter hur mycket strålning som har kommit igenom.',
          'En dator gör om mätningen till en bild. Benen blir ljusa och den mjuka vävnaden mörk.'
        ] },
        // [BILD D5: röntgenbild i numrerade steg: 1 ett röntgenrör skickar strålning mot en hand · 2 i mjuk vävnad går det mesta av strålningen igenom · 3 i benen stoppas mer av strålningen · 4 detektorn bakom handen mäter hur mycket strålning som kommit igenom · 5 en dator gör om mätningen till en bild där benen är ljusa och den mjuka vävnaden mörk]
        { id: 'bild-d5', typ: 'figur', namn: 'ljus', lage: 'rontgen', bildtext: 'Benen stoppar mer av röntgenstrålningen än den mjuka vävnaden, så de blir ljusa på bilden.' },
        { typ: 'text', text: 'Sjukvården använder röntgen för att se benbrott, tänder och lungor. Röntgenstrålning kan skada celler. Därför använder sjukvården så lite strålning som möjligt. Strålningen riktas bara mot den del av kroppen som ska undersökas.' },
        { typ: 'rubrik', text: 'Gammastrålning har mest energi' },
        { typ: 'text', text: 'Gammastrålning har oftast den kortaste våglängden. Varje foton har då mest energi av all elektromagnetisk strålning. Ibland kan röntgenstrålning och gammastrålning ha samma våglängd. Det som skiljer dem åt är hur de bildas.' },
        { typ: 'text', text: 'Gammastrålning bildas när atomkärnor i radioaktiva ämnen sönderfaller. Den kommer också från händelser långt ute i rymden.' },
        { typ: 'text', text: 'Gammastrålning används inom sjukvården för att döda cancerceller. Det kallas strålbehandling. Den används också för att göra sjukvårdsutrustning fri från bakterier. Mer om var gammastrålning kommer ifrån läser du i kapitlet om kärnfysik.' }
      ]
    },
    {
      id: 'mikrovagor-och-radiovagor', titel: 'Mikrovågor och radiovågor',
      block: [
        { typ: 'rubrik', text: 'Mikrovågor värmer mat och bär wifi' },
        { typ: 'text', text: '*Mikrovågor|mikrovågor* har våglängder från ungefär en millimeter till en meter.' },
        { typ: 'text', text: 'En mikrovågsugn använder vågor som är ungefär 12 centimeter långa. Vågorna får vattenmolekylerna i maten att vrida sig fram och tillbaka. På så sätt tar maten upp vågornas energi och blir varm.' },
        { typ: 'text', text: 'Wifi, Bluetooth och mobiltelefoner använder också mikrovågor. Deras våglängder är från några centimeter upp till några decimeter. Radar, som används för att se flygplan och båtar, använder också mikrovågor.' },
        { typ: 'rubrik', text: 'Radiovågor bär ljud och bild långt' },
        { typ: 'text', text: '*Radiovågor|radiovågor* har de längsta våglängderna. De är från ungefär en meter till flera kilometer långa.' },
        { typ: 'text', text: 'Radiovågor används för radio och tv. De används också för att prata med båtar och flygplan, och för att skicka signaler till rymdsonder långt ute i solsystemet.' },
        { typ: 'text', text: 'Egentligen räknas mikrovågor som de kortaste radiovågorna. Men i spektrumet brukar de visas som ett eget område. Därför kallas mobilens strålning ibland mikrovågor och ibland radiovågor.' }
      ]
    },
    {
      id: 'joniserande', titel: 'Joniserande strålning',
      block: [
        { typ: 'rubrik', text: 'Joniserande strålning kan slå loss elektroner' },
        { typ: 'text', text: 'Strålning med mycket energi i varje foton kan slita loss elektroner från atomer. Då blir atomerna joner. Sådan strålning kallas *joniserande strålning*. Den kan skada arvsmassan i cellerna. På sikt kan det ge cancer.' },
        { typ: 'text', text: 'Det här är joniserande strålning:' },
        { typ: 'punkter', punkter: [
          'den mest kortvågiga delen av UV-strålningen',
          'röntgenstrålning',
          'gammastrålning'
        ] },
        { typ: 'text', text: 'Synligt ljus, infraröd strålning, mikrovågor och radiovågor är inte joniserande. Varje foton har för lite energi för att slå loss elektroner.' },
        // [BILD D6: var gränsen går, strukturfigur: samma spektrumaxel som i D1 i förenklad form, med en lodrät streckad linje i den kortvågiga delen av UV, märkt "ungefärlig gräns". Till vänster "joniserande: kortvågig UV, röntgen, gamma". Till höger "icke-joniserande: det mesta av UV, synligt ljus, infrarött, mikrovågor, radiovågor". Neutral färg]
        { id: 'bild-d6', typ: 'figur', namn: 'ljus', lage: 'jonisering-grans', bildtext: 'Gränsen mellan joniserande och icke-joniserande strålning går i den kortvågiga delen av UV, och den är inte skarp.' },
        { typ: 'rubrik', text: 'Icke-joniserande strålning kan också skada' },
        { typ: 'text', text: 'Att strålning inte är joniserande betyder inte att den alltid är ofarlig. Mycket stark infraröd strålning kan ge brännskador. Det kan också mycket starka mikrovågor. Starkt ljus från solen eller en laser kan skada ögat. Vanlig UV-strålning från solen är inte joniserande. Men den kan ändå skada arvsmassan i hudcellerna. Det är därför du kan få hudcancer av för mycket sol.' },
        { typ: 'text', text: 'Hur farlig strålning är beror alltså på tre saker: vilken sorts strålning det är, hur stark den är och hur länge kroppen utsätts för den.' },
        { typ: 'rubrik', text: 'Många tror att all strålning är farlig' },
        { typ: 'text', text: 'Ordet strålning låter farligt. Men synligt ljus är också strålning. Värmen från ett element är också strålning. Det som avgör är vilken sorts strålning det är och hur stark den är.' },
        { typ: 'text', text: 'Mobiltelefoner skickar ut svaga mikrovågor. De går in i kroppen, men de är inte joniserande. I Sverige finns en myndighet som heter Strålsäkerhetsmyndigheten. Den följer forskningen. Myndigheten bedömer att det inte finns några belägg för att mobiltelefoner skadar hälsan vid normal användning. Den enda säkra effekten är en mycket liten uppvärmning. Forskningen fortsätter. Myndigheten råder ändå till handsfree vid långa samtal.' },
        { typ: 'text', text: 'När du läser om strålning på nätet kan du ställa tre frågor:' },
        { typ: 'punkter', punkter: [
          'Vilken sorts strålning gäller det?',
          'Hur stark är strålningen?',
          'Vem står bakom uppgifterna?'
        ] }
      ]
    },
    {
      id: 'laser', titel: 'Laser',
      block: [
        { typ: 'rubrik', text: 'Laserljus är ordnat ljus' },
        { typ: 'text', text: 'Ljuset från en vanlig lampa innehåller många olika våglängder. Det går åt alla håll. Ljuset från en *laser* är annorlunda:' },
        { typ: 'punkter', punkter: [
          'Det har nästan bara en enda våglängd.',
          'Alla vågorna svänger i takt.',
          'Det går i en smal stråle som sprids mycket lite.'
        ] },
        // [BILD D7: tre sorters ljus som vågor sida vid sida, strukturfigur: vänster – vitt ljus: vågor med olika våglängd åt olika håll och i otakt · mitten – ljus av en färg: vågor med samma våglängd men i otakt · höger – laserljus: vågor med samma våglängd, samma riktning och i takt. Namn: vitt ljus, enfärgat ljus, laserljus]
        { id: 'bild-d7', typ: 'figur', namn: 'ljus', lage: 'laser-vagor', bildtext: 'I laserljus har vågorna samma våglängd, går åt samma håll och svänger i takt.' },
        { typ: 'text', text: 'Därför kan en laserstråle samla mycket energi på en liten punkt. Den kan också nå väldigt långt. Lasern uppfanns år 1960. I dag används den för att läsa streckkoder i affären, skicka information i optiska fibrer, mäta avstånd, operera ögon och skära metall.' },
        { typ: 'rubrik', text: 'Laserljus kan skada ögat' },
        { typ: 'text', text: 'Laserljuset är så samlat att det kan skada näthinnan om det träffar ögat. Det gäller även ljuset från en liten laserpekare. Det gäller också laserljus som studsar mot en spegel eller en blank yta. Rikta därför aldrig en laser mot någons ögon. Rikta den aldrig mot ett flygplan eller en bil. Kraftiga laserpekare kräver tillstånd i Sverige.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Synligt ljus är en liten del av det elektromagnetiska spektrumet.',
          'Alla sorter går med ljusets hastighet. De skiljer sig i våglängd och frekvens.',
          'Från lång till kort våglängd: radiovågor, mikrovågor, infrarött, synligt ljus, ultraviolett, röntgen, gamma.',
          'Strålningen kommer i små energipaket som kallas fotoner. Kortare våglängd betyder högre frekvens och mer energi per foton.',
          'Infraröd strålning är värmestrålning. Allt varmt skickar ut den.',
          'Ultraviolett strålning ger solbränna och kan ge hudcancer. Den delas in i UVA, UVB och UVC. Ozonskiktet stoppar mycket av den.',
          'Röntgenstrålning går genom mjuk vävnad men stoppas mer av ben.',
          'Gammastrålning har oftast mest energi per foton.',
          'Mikrovågor används i mikrovågsugnar, wifi och mobiler. Radiovågor används för radio och tv.',
          'Kortvågig UV, röntgen och gamma är joniserande elektromagnetisk strålning. De kan skada arvsmassan.',
          'Annan strålning kan också skada, till exempel ge brännskador eller solbränna.',
          'Laserljus har nästan bara en våglängd, är i takt och går i en smal stråle. Det kan skada ögat.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
