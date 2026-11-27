/* Avsnittssida IV. Ljus vi ser och ljus vi inte ser, text D: Det elektromagnetiska spektrumet – nivån standard (📘).
 * Arbetsorder 40 (2026-11-26): kallor/kap2/Kap2-IV-D-Elektromagnetiska-spektrumet-alla-nivaer-v3.md (# 📘 STANDARD), införd ordagrant i
 * strömformatet av verktyg/kap3-omvandlare.js --text 2ivd: ## = avsnitt, ### = rubrik, ett stycke = ett textblock,
 * "Det här lär du dig:" = liten rubrik utan kolon. Tilläggen enligt kapitlets norm: rutan "Så bläddrar du" sist i
 * Inledningen och länkblocket sist i det sista numrerade avsnittet och i Sammanfattningen (ingen ruta "Vill du gå
 * vidare?": ordern). [BILD …] står som kommentar, med figuren efter (kap2-figurer-ivd.js).
 */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det mesta ljuset ser vi inte' },
        { typ: 'text', text: 'Det ljus du ser är bara en liten del av något mycket större. Mobilen skickar ut vågor av samma slag när du ringer, en mikrovågsugn värmer maten med dem, och tandläkaren tar bilder av dina tänder med dem. Allt detta är *elektromagnetisk strålning*, och skillnaden mellan sorterna är våglängden och frekvensen. I den här texten får du lära känna hela familjen, från radiovågor som är flera meter långa till gammastrålning med våglängder mindre än en atom. Du får också veta vilka sorter som kan vara farliga och varför.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'att synligt ljus är en liten del av det *elektromagnetiska spektrumet*',
          'att kortare våglängd betyder högre frekvens och mer energi i varje ljuspaket, *foton*',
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
        { typ: 'text', text: 'Synligt ljus är en elektromagnetisk vågrörelse. Det finns också elektromagnetiska vågor med längre och kortare våglängd än det vi kan se. Alla är samma sorts strålning, de går alla med ljusets hastighet, 300 000 km/s i vakuum, och de kan alla gå genom tomma rymden. Det som skiljer dem åt är våglängden och därmed frekvensen. Ju kortare våglängden är, desto högre är frekvensen, precis som för ljud. Ordnar man dem efter våglängd får man det *elektromagnetiska spektrumet*.' },
        { typ: 'text', text: 'Med längre våglängd än synligt ljus kommer, i tur och ordning, *infraröd strålning*, *mikrovågor* och *radiovågor*. Med kortare våglängd kommer *ultraviolett strålning*, *röntgenstrålning* och *gammastrålning*. Gränserna mellan sorterna är inte skarpa. Spektrumet är sammanhängande, precis som färgerna i regnbågen.' },
        // [BILD D1: det elektromagnetiska spektrumet, strukturfigur: en vågräta axel med våglängd på logaritmisk skala från 0,000 000 000 001 m (gamma) till 1 000 m (radio), med en våg ovanför som har kort våglängd till vänster och lång till höger. Områdena utmärkta: gammastrålning, röntgenstrålning, ultraviolett, synligt ljus (smalt, i spektralfärger, 380–750 nm), infrarött, mikrovågor, radiovågor. Under varje område ett exempel med ord: strålbehandling · röntgenbild · solbränna · ögat · värmekamera · mikrovågsugn och wifi · radio. Ovanför pilarna "högre frekvens" och "mer energi per foton" mot vänster]
        { id: 'bild-d1', typ: 'figur', namn: 'ljus', lage: 'em-spektrum', bildtext: 'Synligt ljus är bara en smal del av spektrumet. Våglängden står på en logaritmisk skala, där varje steg åt höger är tio gånger längre.' },
        { typ: 'rubrik', text: 'Kort våglängd ger mycket energi per foton' },
        { typ: 'text', text: 'Elektromagnetisk strålning för med sig energi. Den kommer i små paket som kallas *fotoner*. Ju kortare våglängden är och ju högre frekvensen är, desto mer energi har varje foton. Det är frekvensen som avgör energin i varje foton, inte hur stark strålningen är. Minnesregel: kort våglängd, hög frekvens, mycket energi per foton. En foton av blått ljus har mer energi än en av rött ljus, en foton av ultraviolett strålning ännu mer, och en foton av röntgen- eller gammastrålning tusentals gånger mer. Energin i varje foton avgör om strålningen kan slå loss elektroner från atomer. Hur mycket skada strålningen kan göra beror också på hur mycket strålning kroppen tar emot och hur länge. Det läser du mer om längre fram i texten.' },
        // [BILD D2: energi per foton, jämförelse, strukturfigur: överst en lång våg (radiovåg eller infrarött) och en liten energistapel, namn "lång våglängd, låg frekvens: lite energi per foton" · nederst en kort, tät våg (ultraviolett eller röntgen) och en stor energistapel, namn "kort våglängd, hög frekvens: mycket energi per foton". Vågorna har samma amplitud. Neutral färg]
        { id: 'bild-d2', typ: 'figur', namn: 'ljus', lage: 'foton-energi', bildtext: 'Ju kortare våglängden är, desto högre är frekvensen och desto mer energi har varje foton.' }
      ]
    },
    {
      id: 'infrarott', titel: 'Infraröd strålning',
      block: [
        { typ: 'rubrik', text: 'Herschel hittade strålning bortom det röda' },
        { typ: 'text', text: 'År 1800 ville astronomen William Herschel ta reda på vilka färger i solljuset som värmer mest. Han lät solljus gå genom ett prisma och lade termometrar i de olika färgerna. En termometer i skuggan bredvid fick visa rummets temperatur, så att han hade något att jämföra med. Temperaturen steg mer ju närmare det röda han kom. Sedan lade han en termometer strax utanför det röda, där det inte syntes något ljus alls, och där steg temperaturen allra mest. Där fanns alltså en osynlig strålning. Den fick namnet *infraröd strålning*, IR, som betyder "under rött".' },
        // [BILD D3: Herschels försök i numrerade steg: 1 solljus går genom ett prisma och bildar ett spektrum på ett bord · 2 termometrar läggs i det blå, gula och röda ljuset · 3 en termometer läggs strax utanför det röda, där inget ljus syns, och en kontrolltermometer i skuggan vid sidan av · 4 termometern utanför det röda visar högst temperatur, högre än kontrolltermometern – där finns osynlig infraröd strålning]
        { id: 'bild-d3', typ: 'figur', namn: 'ljus', lage: 'herschel', bildtext: 'Termometern utanför det röda visade högst temperatur. Där fanns strålning som inte syns, infraröd strålning.' },
        { typ: 'rubrik', text: 'Allt varmt skickar ut infraröd strålning' },
        { typ: 'text', text: 'Infraröd strålning kallas ofta värmestrålning. Allt skickar ut den, även du. Vid vanliga temperaturer är det nästan bara infraröd strålning. Ju varmare något är, desto mer strålar det och desto större del av strålningen får kortare våglängd. En järnbit som värms tillräckligt börjar därför glöda rött, och då skickar den ut synligt ljus också. Därför kan en *värmekamera* se människor och djur i mörker: de är varmare än omgivningen och lyser i infrarött. Värmekameror används av räddningstjänsten för att hitta människor i rök och av husägare för att se var värmen läcker ut. Sitter du vid en brasa känner du den infraröda strålningen som värme i ansiktet, långt innan luften har blivit varm.' },
        { typ: 'rubrik', text: 'Fjärrkontrollen lyser osynligt' },
        { typ: 'text', text: 'En fjärrkontroll till en tv skickar signaler med infraröd strålning. Du ser den inte med ögat, men mobilkameran kan ofta se den. Rikta fjärrkontrollen mot mobilens kamera och tryck på en knapp. På skärmen syns en lampa som blinkar. Syns inget kan du prova mobilens andra kamera. Många kameror har ett filter som stoppar det mesta av den infraröda strålningen.' }
      ]
    },
    {
      id: 'ultraviolett', titel: 'Ultraviolett strålning',
      block: [
        { typ: 'rubrik', text: 'Osynlig strålning bortom det violetta' },
        { typ: 'text', text: 'Året efter Herschels upptäckt, år 1801, hittade den tyske forskaren Johann Wilhelm Ritter strålning även på andra sidan spektrumet, bortom det violetta. Den kallas *ultraviolett strålning*, UV, som betyder "bortom violett". UV-strålning har kortare våglängd och mer energi per foton än synligt ljus. Den gör huden brun, men för mycket ger solbränna och kan på sikt ge hudcancer och skada ögonen.' },
        { typ: 'text', text: 'UV-strålningen delas in i tre sorter efter våglängd. UVA har längst våglängd och tränger djupast in i huden. UVB har kortare våglängd och ger mest solbränna. Både UVA och UVB kan ge hudcancer. UVC har kortast våglängd men stoppas av atmosfären och når inte marken. UV-index, som anges i väderprognoser, visar hur lätt solens UV-strålning kan skada huden just då. När det är högt skyddar kläder, solkräm och solglasögon med UV-skydd. Mycket av solens UV-strålning stoppas högt uppe i atmosfären av *ozonskiktet*. Utan det skulle livet på land knappast kunna finnas.' },
        { typ: 'rubrik', text: 'Fluorescens: UV blir synligt ljus' },
        { typ: 'text', text: 'Vissa ämnen tar upp UV-strålning och skickar genast ut synligt ljus i stället. Det kallas *fluorescens*. Ljuset som skickas ut har längre våglängd och mindre energi per foton än UV-strålningen som togs upp. Därför lyser många vita tröjor och tänder blåvitt i UV-ljus på en nattklubb. Tvättmedel innehåller ämnen som fluorescerar, så att tvätten ser vitare ut i solljus. På sedlar finns mönster som bara syns i UV-ljus, så att falska sedlar kan upptäckas.' },
        // [BILD D4: fluorescens i numrerade steg: 1 osynlig UV-strålning (kort våg, streckad) träffar en vit tröja · 2 ämnena i tyget tar upp UV-strålningen · 3 tyget skickar ut synligt blått ljus (längre våg) · 4 ögat ser tröjan lysa]
        { id: 'bild-d4', typ: 'figur', namn: 'ljus', lage: 'fluorescens', bildtext: 'Ett fluorescerande ämne tar upp UV-strålning och skickar ut ljus med längre våglängd, som syns.' }
      ]
    },
    {
      id: 'rontgen-och-gamma', titel: 'Röntgen och gamma',
      block: [
        { typ: 'rubrik', text: 'Röntgenstrålning går igenom kroppen' },
        { typ: 'text', text: 'År 1895 upptäckte den tyske fysikern Wilhelm Röntgen en okänd strålning som kunde gå igenom papper, trä och kött. Kort efter tog han en bild av sin hustrus hand där skelettet och vigselringen syntes. Strålningen fick hans namn. Röntgenstrålning har mycket kort våglängd och mycket energi per foton. Den går lätt igenom mjuk vävnad, men stoppas mer av ben och metall. När strålning skickas genom kroppen mot en detektor blir därför benen ljusa i bilden. Sjukvården använder röntgen för att se benbrott, tänder och lungor. Eftersom strålningen kan skada celler använder sjukvården så liten stråldos som möjligt och riktar strålningen bara mot den del av kroppen som ska undersökas.' },
        // [BILD D5: röntgenbild i numrerade steg: 1 ett röntgenrör skickar strålning mot en hand · 2 i mjuk vävnad går det mesta av strålningen igenom · 3 i benen stoppas mer av strålningen · 4 detektorn bakom handen mäter hur mycket strålning som kommit igenom · 5 en dator gör om mätningen till en bild där benen är ljusa och den mjuka vävnaden mörk]
        { id: 'bild-d5', typ: 'figur', namn: 'ljus', lage: 'rontgen', bildtext: 'Benen stoppar mer av röntgenstrålningen än den mjuka vävnaden, så de blir ljusa på bilden.' },
        { typ: 'rubrik', text: 'Gammastrålning har mest energi' },
        { typ: 'text', text: 'Gammastrålning har oftast den kortaste våglängden och mest energi per foton. Röntgen- och gammastrålning kan ändå ha samma våglängd. Skillnaden är hur de bildas. Gammastrålning bildas när atomkärnor i radioaktiva ämnen sönderfaller, och den kommer också från händelser långt ute i rymden. Gammastrålning används för att döda cancerceller i strålbehandling och för att sterilisera sjukvårdsutrustning. Mer om var den kommer ifrån läser du i kapitlet om kärnfysik.' }
      ]
    },
    {
      id: 'mikrovagor-och-radiovagor', titel: 'Mikrovågor och radiovågor',
      block: [
        { typ: 'rubrik', text: 'Mikrovågor värmer mat och bär wifi' },
        { typ: 'text', text: '*Mikrovågor|mikrovågor* har våglängder från ungefär en millimeter till en meter. En mikrovågsugn använder vågor som är omkring 12 centimeter långa. De får vattenmolekylerna i maten att vrida sig fram och tillbaka. Då tar molekylerna upp strålningens energi, och maten blir varm. Wifi, Bluetooth och mobiltelefoner använder också mikrovågor, med våglängder från några centimeter upp till några decimeter, och det gör radar också.' },
        { typ: 'rubrik', text: 'Radiovågor bär ljud och bild långt' },
        { typ: 'text', text: '*Radiovågor|radiovågor* har de längsta våglängderna, från ungefär en meter till flera kilometer. De används för radio och tv, och för att kommunicera med båtar, flygplan och rymdsonder långt ute i solsystemet. Egentligen räknas mikrovågor som de kortaste radiovågorna, men i spektrumet brukar de visas som ett eget område. Därför kallas mobilens strålning ibland mikrovågor och ibland radiovågor.' }
      ]
    },
    {
      id: 'joniserande', titel: 'Joniserande strålning',
      block: [
        { typ: 'rubrik', text: 'Joniserande strålning kan slå loss elektroner' },
        { typ: 'text', text: 'Strålning med mycket energi per foton kan slita loss elektroner från atomer och molekyler, så att de blir joner. Den kallas *joniserande strålning*. Den kan skada arvsmassan i cellerna och på sikt ge cancer. Röntgen och gammastrålning är joniserande, liksom den mest kortvågiga delen av UV-strålningen. Synligt ljus, infraröd strålning, mikrovågor och radiovågor har för lite energi per foton för att jonisera. De kan inte jonisera.' },
        // [BILD D6: var gränsen går, strukturfigur: samma spektrumaxel som i D1 i förenklad form, med en lodrät streckad linje i den kortvågiga delen av UV, märkt "ungefärlig gräns". Till vänster "joniserande: kortvågig UV, röntgen, gamma". Till höger "icke-joniserande: det mesta av UV, synligt ljus, infrarött, mikrovågor, radiovågor". Neutral färg]
        { id: 'bild-d6', typ: 'figur', namn: 'ljus', lage: 'jonisering-grans', bildtext: 'Gränsen mellan joniserande och icke-joniserande strålning går i den kortvågiga delen av UV, och den är inte skarp.' },
        { typ: 'rubrik', text: 'Icke-joniserande strålning kan också skada' },
        { typ: 'text', text: 'Att strålning inte är joniserande betyder inte att den alltid är ofarlig. Mycket stark infraröd strålning och starka mikrovågor kan värma kroppen så mycket att den bränns. Starkt ljus, till exempel från solen eller en laser, kan skada näthinnan. Vanlig UV-strålning från solen är inte joniserande, men den kan ändå skada arvsmassan i hudcellerna genom kemiska reaktioner. Hur farlig strålningen är beror alltså på vilken sort det är, hur stark den är och hur länge kroppen utsätts för den.' },
        { typ: 'rubrik', text: 'Många tror att all strålning är farlig' },
        { typ: 'text', text: 'Ordet strålning låter farligt, men synligt ljus och värmen från ett element är också strålning. Det som avgör är vilken sorts strålning och hur stark den är. Mobiltelefoner skickar ut svaga mikrovågor, som går in i kroppen men inte är joniserande. Strålsäkerhetsmyndigheten, som följer forskningen i Sverige, bedömer att det inte finns några belägg för att mobiltelefoner skadar hälsan vid normal användning. Den enda säkra effekten är en mycket liten uppvärmning. Forskningen fortsätter, och myndigheten råder ändå till handsfree vid långa samtal. När du läser om strålning på nätet är det därför bra att fråga sig vilken sorts strålning det gäller, hur stark den är och vem som står bakom uppgifterna.' }
      ]
    },
    {
      id: 'laser', titel: 'Laser',
      block: [
        { typ: 'rubrik', text: 'Laserljus är ordnat ljus' },
        { typ: 'text', text: 'Ljuset från en lampa innehåller många våglängder och går åt alla håll. Ljuset från en *laser* är annorlunda. Det har nästan bara en våglängd, vågorna svänger i takt med varandra och det går i en smal stråle som sprids mycket lite. Ljus vars vågor svänger i takt kallas *koherent* ljus. Därför kan en laserstråle samla mycket energi på en liten punkt, och den kan nå långt. Lasern uppfanns år 1960 och används i dag för att läsa streckkoder, skicka information i optiska fibrer, mäta avstånd, operera ögon och skära metall.' },
        // [BILD D7: tre sorters ljus som vågor sida vid sida, strukturfigur: vänster – vitt ljus: vågor med olika våglängd åt olika håll och i otakt · mitten – ljus av en färg: vågor med samma våglängd men i otakt · höger – laserljus: vågor med samma våglängd, samma riktning och i takt. Namn: vitt ljus, enfärgat ljus, laserljus]
        { id: 'bild-d7', typ: 'figur', namn: 'ljus', lage: 'laser-vagor', bildtext: 'I laserljus har vågorna samma våglängd, går åt samma håll och svänger i takt.' },
        { typ: 'rubrik', text: 'Laserljus kan skada ögat' },
        { typ: 'text', text: 'Eftersom laserljuset är så samlat kan det skada näthinnan om det träffar ögat, även från en liten laserpekare. Även laserljus som studsar mot en spegel eller en blank yta kan skada ögat. Rikta aldrig en laser mot någons ögon, och aldrig mot ett flygplan eller en bil. Kraftiga laserpekare kräver tillstånd i Sverige.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Synligt ljus är en liten del av det elektromagnetiska spektrumet. Alla sorter går med ljusets hastighet och skiljer sig i våglängd och frekvens.',
          'Från lång till kort våglängd: radiovågor, mikrovågor, infrarött, synligt ljus, ultraviolett, röntgen, gamma.',
          'Strålningen kommer i små energipaket, fotoner. Kortare våglängd betyder högre frekvens och mer energi per foton.',
          'Infraröd strålning är värmestrålning. Allt varmt skickar ut den, och en värmekamera kan se den.',
          'Ultraviolett strålning ger solbränna och kan ge hudcancer. Den delas in i UVA, UVB och UVC. Ozonskiktet stoppar mycket av den. Vissa ämnen fluorescerar i UV-ljus.',
          'Röntgenstrålning går genom mjuk vävnad men stoppas mer av ben. Gammastrålning har oftast mest energi per foton.',
          'Mikrovågor används i mikrovågsugnar, wifi och mobiler. Radiovågor används för radio och tv.',
          'Energin per foton avgör om strålningen kan slå loss elektroner. Kortvågig UV, röntgen och gamma är joniserande elektromagnetisk strålning och kan skada arvsmassan.',
          'Icke-joniserande strålning kan också skada, till exempel genom brännskador eller solbränna. Risken beror på sort, styrka och tid.',
          'Laserljus har nästan bara en våglängd, är i takt och går i en smal stråle. Det kan skada ögat.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
