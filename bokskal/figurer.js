/* Bokmotorns figurer: funktionella figurer, specificerade i data och ritade här som SVG i fysiktemats färger (klasserna
 * fig-* i bok.css). Bara figurer där en riktning eller ett läge bär betydelsen – inga dekorativa symboler.
 *
 * I innehållet:  {typ: 'figur', namn: '<figur>', ...figurens data, bildtext?, beskrivning?}
 * Figurens data avgör vad som ritas; motorn räknar ut lägen och riktningar (hur djupt något flyter, åt vilket håll
 * värmen flödar, hur lång en kraftpil är). beskrivning läses upp av skärmläsare; utan den skriver figuren en själv.
 *
 *   aggregationsformer  exempel?: ['is', 'vatten', 'vattenånga'], overgangar?: true
 *   flyter_sjunker      vatska?: {namn, densitet}, foremal: [{namn, densitet, ca?, stil?}] (1–4), enhet?: 'g/cm³'
 *   varmeflode          foremal?: [{namn, temp}, {namn, temp}], efter?: 'lika varm', slutrad?, enhet?: '°C'
 *   kraftpilar          foremal?: {namn?, form?: 'lada'|'boll'}, underlag?: false,
 *                       krafter: [{namn, riktning: 'upp'|'ner'|'vanster'|'hoger'|grader, storlek?}], enhet?: 'N', resultant?,
 *                       varden?: true, skala?
 *   kraftpar            satt: 'drag'|'knuff', foremal: [{namn}, {namn}], krafter: ['kraften på 1', 'kraften på 2'],
 *                       storlek?, enhet?: 'N', varden?: true
 *   skalmodell         atomer: [{namn, protoner, skal: [2, 8, …], neutroner?, symbol?}] (1–3), overgang?: 'tar upp 2 elektroner',
 *                       rader?: ['protoner'|'neutroner'|'elektroner'|'laddning'|'masstal', …]
 *   rorelsespar         rorelse: 'likformig'|'olikformig'|'accelererande'|'retarderad', prickar?: 6 (4–8), tider?: false
 *   friktion            foremal?: 'Block', underlag?: 'Bord', pilar?: true, ytor?: 'normal'|'grov'|'slat'
 *   lutande_plan        steg?: 3 (1–3) – Galileos tankeexperiment: lika branta, flackare, vågrätt
 *   stoppstracka        rader: [{fart, reaktion, broms}] (1–5), markering?: {varde, text}, enhet?: 'm'
 *   friktion (paneler)  paneler: [{rubrik, foremal, underlag, ytor}] (2–3) – förstoringarna bredvid varandra
 *   fallande_hiss       (inga data) – hissen som står still och hissen som faller fritt (två paneler)
 *   jord_och_mane       massa, tyngd: [jorden, månen], vag: [jorden, månen] – samma person på jorden och på månen (två paneler)
 *   newtons_kanon       (inga data) – jorden, berget, kanonen och tre kulbanor
 *   bildpilar           bild, bredd, hojd (fotots pixlar), utsnitt?: [x, y, b, h], maxhojd?: 0.2–0.45 (standard 0.45),
 *                       prickar?: [[x, y], …] (lägesmarkeringar), stråle?: {fran, till} (riktningen under prickarna),
 *                       pilar: [{namn, fran: [x, y], till: [x, y], etikett?: [x, y]}], lika?: [[0, 1]], beskrivning (krävs)
 *   himlakroppar_i_skala kroppar: [{namn, diameter (km), grupp?}], kant?: {namn, diameter}, storst? – i samma skala
 *   avstandslinje       kroppar: [{namn, ae}], enhet?: 'AE'|'miljoner km' – avstånden från solen på en linje
 *   jordklot_tyngd      personer?: [{vinkel, namn?}] – tyngdkraften mot jordens mitt
 *   manfaser            (inga data) – månen i åtta lägen och så ser den ut från jorden
 *   arstider            lutning?: 23.5 – jorden i fyra lägen runt solen
 *   diagram_graf        diagram: [{rubrik?, x: {storhet, enhet, max, steg?, tal?}, y, grafer, ytor?, delta?}] (1–3) –
 *                       diagram med rutnät, grafer, skuggade ytor och Δ-linjer (Nästa steg, se nedan)
 *   vektor_rutnat       pilar: [{dx, dy, namn?}], resultant?: {namn?}, ratVinkel?, skala? – pilar efter varandra på
 *                       rutat papper (Nästa steg, se nedan)
 *   resultant_rutor     lage: 'steg' | 'vinklar' | 'komposanter' – den resulterande kraften på rutat papper (Kraft och
 *                       rörelse IV A, se nedan); kraftpilar har dessutom kedja, rod, komposanter och lampan i snören
 *   kastbana            lage: 'hoghus' | 'komposanter' | 'vinklar' | 'hopp' – kaströrelsen räknad ur fysiken (IV C och D)
 *   cirkelrorelse       lage: 'snore' | 'bil' – kraften in mot mitten och den raka banan längs tangenten (IV C)
 *   stabilitet          lage: 'lada' | 'fordon' | 'hojdhopp' – tyngdpunkt, lodlinje och stödyta (IV D)
 *   krock               stopp?: [styv, deformationszon] (m) – två bilar mot en vägg, stoppsträckan och kupén (IV D)
 *   tryck               lage: 'sno' | 'hydraulik' | 'lyftkraft' | 'hydraulik-vag' – tryck, hydraulik och lyftkraft (V A)
 *   energi              lage: 'studs' | 'arbete' | 'snett' – energin byter form, när en kraft utför arbete, arbete när kraften drar snett (V B)
 *                       | 'fall' | 'gunga' | 'stavhopp' – mekanisk energi: staplarna, gungan och stavhoppet (V C)
 *                       | 'ramp' | 'gungbrada' | 'talja' – maskiner: två vägar upp, moment i balans, taljan (V D)
 *   ljud                lage: 'membran' | 'modeller' | 'doppler' | 'orat' | 'jamforelse' | 'resonans' | 'ekolod' | 'isolering' –
 *                       ljudvågor i partikel- och vågmodellen (VI A, se nedan)
 *   ljus                lage: 'foremal' | 'reflektion' | 'spegelbild' | 'speglar' | 'brytning' | 'penna' | 'totalreflektion' |
 *                       'linser' | 'ogat' | 'synfel' | 'prisma' | 'farg' | 'spektrum' | 'jamforelse' – ljusstrålar (VI B, se nedan)
 *   universum           lage: 'skalor' | 'big-bang' | 'ballong' | 'livscykel' | 'passage' | 'stjarna-balans' | 'rotationskurva' |
 *                       'vickar' | 'planeter' | 'varldsbilder' | 'manfaser8' | 'arstider4' | 'solvinkel' | 'jordens-skydd' |
 *                       'polarsken' | 'formorkelser' | 'kanon5' | 'tidvatten' | 'raket' – universum och solsystemet (V, se nedan)
 *
 * Figurerna ritas ungefär i textspaltens bredd (440 enheter), så att texten i dem blir läsbar (≈ 14–17 px).
 * Hela partiklar ritas i neutral sandfärg, som i filmernas modeller (bok.py: ATOM). En ny sorts figur är en ny
 * funktion här (motorn), inte något den som skriver innehåll gör. */
(function () {
  'use strict';

  const f = v => Math.round(v * 10) / 10;
  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const svg = (b, h, inne) => `<svg viewBox="0 0 ${b} ${h}" xmlns="http://www.w3.org/2000/svg">${inne}</svg>`;
  const text = (x, y, s, k = 'fig-text') => `<text x="${f(x)}" y="${f(y)}" class="${k}">${esc(s)}</text>`;
  const partikel = (x, y, r = 7.5) => `<circle class="fig-partikel" cx="${f(x)}" cy="${f(y)}" r="${r}"/>`;
  // Tal som i texten: decimalkomma och mellanslag mellan tusental (1 538). minDec: antal decimaler som alltid visas.
  const tal = (v, minDec = 0) => Number(v).toLocaleString('sv-SE', { minimumFractionDigits: minDec, maximumFractionDigits: 2 }).replace(/ /g, ' ');
  const fel = s => { throw new Error(s); };

  function pil(x1, y1, x2, y2, spets = 8, klass = '') {
    const a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), s = Math.sin(a);
    const bx = x2 - spets * 1.4 * c, by = y2 - spets * 1.4 * s, w = spets * 0.75;
    return `<line class="fig-pil ${klass}" x1="${f(x1)}" y1="${f(y1)}" x2="${f(bx)}" y2="${f(by)}"/>` +
      `<polygon class="fig-pilspets ${klass}" points="${f(x2)},${f(y2)} ${f(bx - w * s)},${f(by + w * c)} ${f(bx + w * s)},${f(by - w * c)}"/>`;
  }

  // Samma "slumpmässiga" oordning varje gång figuren ritas.
  function slump(fro) { let x = fro; return () => ((x = (x * 16807) % 2147483647) / 2147483647) - 0.5; }

  /* Fast, flytande, gas – och övergångarna mellan dem. Kolumner: 0–88, 176–264, 352–440. */
  Bok.figur('aggregationsformer', d => {
    const [exFast, exFlyt, exGas] = d.exempel || ['is', 'vatten', 'vattenånga'];
    const golv = 196, sl = slump(7);
    let s = `<line class="fig-bord" x1="0" y1="${golv + 1}" x2="440" y2="${golv + 1}"/>`;

    // Fast: tätt och i ordning, egen form
    for (let rad = 0; rad < 4; rad++) for (let k = 0; k < 5; k++) s += partikel(12 + k * 16, golv - 7.5 - rad * 16);

    // Flytande: tätt men oordnat, tar kärlets form
    s += `<rect class="fig-vatten" x="177" y="146" width="86" height="49" opacity=".55"/>`;
    [[186, 5, 188], [194, 4, 173], [186, 5, 158]].forEach(([x0, n, y]) => {
      for (let k = 0; k < n; k++) s += partikel(x0 + k * 16.5 + sl() * 4, y + sl() * 3);
    });
    s += `<line class="fig-vattenyta" x1="177" y1="146" x2="263" y2="146"/>`;
    s += `<path class="fig-kontur" d="M176 92 L176 ${golv} L264 ${golv} L264 92"/>`;

    // Gas: långt isär, rör sig fritt och fyller det stängda kärlet
    [[372, 86, 1, .4], [416, 80, -1, .3], [426, 124, -.3, -1], [380, 132, 1, -.6],
     [418, 166, -1, .5], [370, 178, .5, -1], [400, 104, .2, 1]].forEach(([x, y, dx, dy]) => {
      const l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l;
      s += `<line class="fig-spar" x1="${f(x - ux * 11)}" y1="${f(y - uy * 11)}" x2="${f(x - ux * 21)}" y2="${f(y - uy * 21)}"/>`;
      s += partikel(x, y);
    });
    s += `<rect class="fig-kontur" x="353" y="64" width="86" height="${golv - 64}"/>`;

    // Rubriker, exempel och övergångar
    s += text(44, 24, 'Fast', 'fig-rubrik') + text(220, 24, 'Flytande', 'fig-rubrik') + text(396, 24, 'Gas', 'fig-rubrik');
    s += text(44, 222, exFast, 'fig-text fig-mitt fig-dampad') + text(220, 222, exFlyt, 'fig-text fig-mitt fig-dampad') +
         text(396, 222, exGas, 'fig-text fig-mitt fig-dampad');
    const overgangar = d.overgangar !== false;
    if (overgangar) {
      s += pil(96, 106, 168, 106) + text(132, 95, 'smälter', 'fig-pil-text');
      s += pil(168, 136, 96, 136) + text(132, 157, 'stelnar', 'fig-pil-text');
      s += pil(272, 106, 344, 106) + text(308, 95, 'förångas', 'fig-pil-text');
      s += pil(344, 136, 272, 136) + text(308, 157, 'kondenserar', 'fig-pil-text');
    }
    return { svg: svg(440, 230, s), beskrivning: `Fast (${exFast}), flytande (${exFlyt}) och gas (${exGas}).` +
      (overgangar ? ' Pilar: fast smälter till flytande och flytande stelnar till fast; flytande förångas till gas och gas kondenserar till flytande.' : '') };
  });

  /* Flyter eller sjunker – läget räknas ur densiteten. Den del av ett flytande föremål som är under ytan är
     föremålets densitet delad med vätskans; har föremålet högre densitet ligger det på botten. */
  const MATERIAL = { tra: [72, 36], is: [46, 46], jarn: [54, 29], foremal: [56, 36] };
  Bok.figur('flyter_sjunker', d => {
    const vatska = Object.assign({ namn: 'Vatten', densitet: 1 }, d.vatska), enhet = d.enhet || 'g/cm³';
    const foremal = d.foremal || fel('flyter_sjunker behöver foremal: [{namn, densitet}]');
    if (!foremal.length || foremal.length > 4) fel('flyter_sjunker ritar 1–4 föremål');
    const yta = 118, botten = 239, hoger = 429, vanster = 11;
    const rho = x => (x.ca ? 'ca ' : '') + tal(x.densitet, 1) + ' ' + enhet;
    let foremalen = '', etiketter = '', beskr = [];
    const steg = (hoger - vanster) / foremal.length;
    foremal.forEach((x, i) => {
      if (!(x.densitet > 0)) fel(`flyter_sjunker: ”${x.namn}” saknar densitet`);
      const stil = MATERIAL[x.stil] ? x.stil : 'foremal', [b, hjd] = MATERIAL[stil];
      const cx = vanster + steg * (i + 0.5), kvot = x.densitet / vatska.densitet;
      const utfall = kvot < 1 ? 'flyter' : kvot > 1 ? 'sjunker' : 'svävar';
      const y = kvot < 1 ? yta - hjd * (1 - kvot) : kvot > 1 ? botten - hjd : (yta + botten - hjd) / 2;
      foremalen += `<rect class="fig-${stil}" x="${f(cx - b / 2)}" y="${f(y)}" width="${b}" height="${hjd}" rx="${stil === 'is' ? 4 : 2}"/>`;
      // Det som flyter får sin etikett ovanför karet; det som sjunker eller svävar ovanför sig, i vätskan.
      const ey = kvot < 1 ? 19 : y - 49;
      etiketter += text(cx, ey, x.namn, 'fig-rubrik') + text(cx, ey + 20, rho(x), 'fig-text fig-mitt') +
        text(cx, ey + 39, utfall, 'fig-text fig-mitt fig-utfall fig-halo');
      beskr.push(`${x.namn}, ${rho(x)}, ${utfall}${kvot < 1 ? (kvot > 0.75 ? ' nästan helt under ytan' : kvot >= 0.4 ? ' delvis under ytan' : ' högt i ytan') : kvot > 1 ? ' och ligger på botten' : ''}.`);
    });
    // vätskans namn i ett hörn där inget föremål ligger på botten
    const nere = i => foremal[i].densitet >= vatska.densitet;
    const vx = !nere(0) ? 22 : !nere(foremal.length - 1) ? 418 : null;
    const vatskeEtikett = vx === null
      ? text(22, 60, vatska.namn + ', ' + tal(vatska.densitet, 1) + ' ' + enhet, 'fig-text fig-vanster')
      : text(vx, 207, vatska.namn, 'fig-rubrik ' + (vx < 220 ? 'fig-vanster' : 'fig-hoger')) +
        text(vx, 227, tal(vatska.densitet, 1) + ' ' + enhet, 'fig-text' + (vx < 220 ? '' : ' fig-hoger'));
    let s = foremalen;
    // vätskan läggs över, så att det som är under ytan syns genom den
    s += `<rect class="fig-vatten" x="${vanster}" y="${yta}" width="${hoger - vanster}" height="${botten + 1 - yta}" opacity=".5"/>`;
    s += `<line class="fig-vattenyta" x1="${vanster}" y1="${yta}" x2="${hoger}" y2="${yta}"/>`;
    s += `<path class="fig-kontur" d="M10 70 L10 240 L430 240 L430 70"/>`;
    s += etiketter + vatskeEtikett;
    return { svg: svg(440, 248, s), beskrivning: `Ett kar med ${vatska.namn.toLowerCase()}, ${tal(vatska.densitet, 1)} ${enhet}. ` + beskr.join(' ') };
  });

  /* Värme flödar från varmt till kallt – tills temperaturen är densamma. Pilen pekar från det varmare. */
  Bok.figur('varmeflode', d => {
    const [a, b] = d.foremal || [{ namn: 'varm', temp: 80 }, { namn: 'kall', temp: 20 }];
    const enhet = d.enhet || '°C', efter = d.efter || 'lika varm';
    const slutrad = d.slutrad || 'samma temperatur – inget mer värmeflöde';
    if (a.temp === b.temp) fel('varmeflode: föremålen har samma temperatur – då flödar ingen värme');
    const aVarm = a.temp > b.temp;
    let s = '';
    s += text(10, 18, 'Först', 'fig-rubrik fig-vanster');
    s += `<rect class="${aVarm ? 'fig-varm' : 'fig-kall'}" x="10" y="28" width="205" height="72" rx="3"/>`;
    s += `<rect class="${aVarm ? 'fig-kall' : 'fig-varm'}" x="215" y="28" width="205" height="72" rx="3"/>`;
    s += text(66, 54, a.namn, 'fig-text fig-mitt fig-dampad') + text(66, 86, `${tal(a.temp)} ${enhet}`, 'fig-text fig-stor fig-mitt');
    s += text(364, 54, b.namn, 'fig-text fig-mitt fig-dampad') + text(364, 86, `${tal(b.temp)} ${enhet}`, 'fig-text fig-stor fig-mitt');
    s += (aVarm ? pil(128, 70, 302, 70, 10) : pil(302, 70, 128, 70, 10)) + text(215, 56, 'värme', 'fig-pil-text fig-halo');

    s += text(10, 136, 'Sedan', 'fig-rubrik fig-vanster');
    s += `<rect class="fig-ljum" x="10" y="146" width="205" height="62" rx="3"/>`;
    s += `<rect class="fig-ljum" x="215" y="146" width="205" height="62" rx="3"/>`;
    const sedan = d.sluttemp != null ? `${tal(d.sluttemp)} ${enhet}` : efter;
    s += text(112, 183, sedan, 'fig-text fig-mitt') + text(318, 183, sedan, 'fig-text fig-mitt');
    s += text(215, 232, slutrad, 'fig-text fig-mitt fig-dampad');
    const [varm, kall] = aVarm ? [a, b] : [b, a];
    return { svg: svg(440, 240, s), beskrivning: `Först: ${a.namn} ${tal(a.temp)} ${enhet} och ${b.namn} ${tal(b.temp)} ${enhet}. ` +
      `En pil visar att värme flödar från det som är ${tal(varm.temp)} ${enhet} till det som är ${tal(kall.temp)} ${enhet}. Sedan: ${sedan} båda, ${slutrad}.` };
  });

  /* Kraftpilar: krafterna på ett föremål, ritade från dess mitt. Pilens riktning är kraftens riktning och dess
     längd är proportionell mot storleken (den största kraften får den längsta pilen).
     Arbetsorder 12 (2026-11-07), utan att det som fanns ändras:
       kedja: true      krafterna efter varandra (varje pil börjar vid den förras spets), resultanten under (R1)
       rod: true        resultanten röd (som i figurerna med rutat papper), inte streckad indigo
       komposanter: true  varje sned kraft med sina komposanter streckade: först åt sidan, sedan uppåt/nedåt (R4)
       foremal.form: 'lampa'  en lampa; snoren: true ritar snörena från lampan längs krafterna upp till taket (R4)
     Varje pil står i en g med data-storlek och data-g (grinden mäter längderna, summan och komposanterna). */
  const RIKTNING = { upp: 90, ner: 270, hoger: 0, vanster: 180, 'höger': 0, 'vänster': 180 };
  const RIKTORD = { 90: 'uppåt', 270: 'nedåt', 0: 'åt höger', 180: 'åt vänster' };
  Bok.figur('kraftpilar', d => {
    const krafter = d.krafter || fel('kraftpilar behöver krafter: [{namn, riktning, storlek}]');
    if (!krafter.length) fel('kraftpilar behöver minst en kraft');
    const enhet = d.enhet || 'N', form = (d.foremal && d.foremal.form) || 'lada';
    const grader = g => ((g % 360) + 360) % 360;
    const vinkel = r => grader(typeof r === 'number' ? r : RIKTNING[r] != null ? RIKTNING[r] : fel(`kraftpilar: okänd riktning ”${r}”`));
    const riktord = g => RIKTORD[g] || `i riktningen ${g}°`;
    // Föremålet är litet (64 × 48). Den största kraften får längden L; en kraft under ungefär en tredjedel av den
    // största ritas över föremålet. Figurens höjd följer krafterna, så att en figur med bara vågräta krafter blir låg.
    // skala: den storlek som får den längsta pilen – samma skala i flera figurer gör pilarna jämförbara mellan dem.
    // varden: false ritar längderna ur storleken men skriver inte ut värdena.
    const B = 440, L = 104, bh = 24, KANT = 12;
    const storst = d.skala || Math.max(...krafter.map(k => k.storlek || 1));
    const visa = d.varden !== false;
    const varde = m => m != null && visa ? `${tal(m)} ${enhet}` : '';
    const pilar = krafter.map(k => ({ namn: k.namn, g: vinkel(k.riktning), m: k.storlek, klass: '' }));
    const beskr = pilar.map(p => `${p.namn ? p.namn + ' ' : ''}${varde(p.m) ? varde(p.m) + ' ' : ''}${riktord(p.g)}`.trim());
    if (d.resultant) {
      let rx = 0, ry = 0;
      krafter.forEach(k => { const v = vinkel(k.riktning) * Math.PI / 180, m = k.storlek || 0; rx += m * Math.cos(v); ry += m * Math.sin(v); });
      const m = Math.round(Math.hypot(rx, ry) * 100) / 100;
      if (m > 0) {
        const g = grader(Math.round(Math.atan2(ry, rx) * 180 / Math.PI));
        // Parallell med en av krafterna: resultanten ritas en bit vid sidan om, med etiketten på andra sidan.
        pilar.push({ namn: 'Resultant', g, m, klass: 'fig-resultant' + (d.rod ? ' fig-rod' : ''), resultant: true, bredvid: !d.kedja && pilar.some(p => p.g === g) });
        beskr.push(`Resultanten${varde(m) ? ' ' + varde(m) : ''} ${riktord(g)}`);
      } else beskr.push('krafterna tar ut varandra');
    }
    // Lägen i förhållande till föremålets mitt (kedja: varje kraft från den förras spets, resultanten under)
    let kx = 0, ky = 0;
    for (const p of pilar) {
      const v = p.g * Math.PI / 180, l = Math.max(16, L * (p.m || storst) / storst);   // 16: pilspetsens egen längd
      p.lodrat = Math.abs(Math.sin(v)) >= Math.abs(Math.cos(v));
      if (d.kedja) {
        if (p.resultant) { p.x1 = 0; p.y1 = bh + 26; } else { p.x1 = kx; p.y1 = ky; }
        p.x2 = p.x1 + l * Math.cos(v); p.y2 = p.y1 - l * Math.sin(v);
        if (!p.resultant) { kx = p.x2; ky = p.y2; }
        continue;
      }
      // vågrät resultant över mitten, så att etiketten inte hamnar på underlaget
      p.x1 = p.bredvid ? (p.lodrat ? -18 : 0) : 0; p.y1 = p.bredvid && !p.lodrat ? (d.rod ? bh + 18 : -18) : 0;   // röd: under föremålet
      p.x2 = p.x1 + l * Math.cos(v); p.y2 = p.y1 - l * Math.sin(v);
    }
    // i en kedja: föremålet och pilarna i mitten av figuren i sidled
    const xs = pilar.flatMap(p => [p.x1, p.x2]), cx = d.kedja ? B / 2 - (Math.min(0, ...xs) + Math.max(0, ...xs)) / 2 : 220;
    // överst: föremålets namn (över föremålet) eller pilarna; snörena går till taket ovanför de högsta pilarna
    const namnHojd = d.foremal && d.foremal.namn ? 8 + 15 : 0;
    const overst = Math.min(-bh - namnHojd, ...pilar.map(p => p.y2 - 6)) - (d.snoren ? 26 : 0), nederst = Math.max(bh + (d.underlag ? 13 : 0), ...pilar.map(p => Math.max(p.y1, p.y2) + 6) , ...(d.kedja ? pilar.filter(p => p.resultant).map(p => p.y1 + 24) : []));
    const cy = KANT - overst, H = Math.ceil(nederst - overst + 2 * KANT);

    let s = '';
    if (d.underlag) s += `<line class="fig-bord" x1="70" y1="${cy + bh}" x2="370" y2="${cy + bh}"/>` +
      Array.from({ length: 15 }, (_, i) => `<line class="fig-skraffer" x1="${80 + i * 20}" y1="${cy + bh + 1}" x2="${70 + i * 20}" y2="${cy + bh + 12}"/>`).join('');
    // snörena: från lampan längs varje kraft som drar uppåt, till taket
    if (d.snoren) {
      const tak = KANT + 6;
      s += `<line class="fig-bord" x1="40" y1="${tak}" x2="400" y2="${tak}"/>` +
        Array.from({ length: 18 }, (_, i) => `<line class="fig-skraffer" x1="${50 + i * 20}" y1="${tak - 1}" x2="${40 + i * 20}" y2="${tak - 12}"/>`).join('');
      pilar.filter(p => !p.resultant && Math.sin(p.g * Math.PI / 180) > 0.01).forEach(p => {
        const v = p.g * Math.PI / 180, t = (cy - tak) / Math.sin(v);
        s += `<line class="fig-snore" x1="${f(cx)}" y1="${f(cy)}" x2="${f(cx + t * Math.cos(v))}" y2="${tak}"/>`;
      });
    }
    if (!d.kedja) s += form === 'boll' ? `<circle class="fig-foremal" cx="${cx}" cy="${cy}" r="${bh + 2}"/>`
      : form === 'lampa' ? `<path class="fig-foremal" d="M${f(cx - 22)} ${f(cy + 6)} L${f(cx - 10)} ${f(cy - 12)} L${f(cx + 10)} ${f(cy - 12)} L${f(cx + 22)} ${f(cy + 6)} Z"/><circle class="fig-lampa" cx="${f(cx)}" cy="${f(cy + 10)}" r="7"/>`
      : `<rect class="fig-foremal" x="${cx - 32}" y="${cy - bh}" width="64" height="${2 * bh}" rx="2"/>`;
    if (d.foremal && d.foremal.namn) s += text(cx - 38, cy - bh - 8, d.foremal.namn, 'fig-text fig-hoger fig-dampad');
    for (const p of pilar) {
      const x1 = cx + p.x1, y1 = cy + p.y1, x2 = cx + p.x2, y2 = cy + p.y2;
      // komposanterna: en sned kraft, streckat först åt sidan och sedan uppåt/nedåt till spetsen
      if (d.komposanter && !p.resultant && p.g % 90) s += `<line class="fig-komposant" data-komposant="x" data-kraft="${pilar.indexOf(p)}" x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y1)}"/>` +
        `<line class="fig-komposant" data-komposant="y" data-kraft="${pilar.indexOf(p)}" x1="${f(x2)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}"/>`;
      s += `<g class="fig-kraft" data-storlek="${p.m || ''}" data-g="${p.g}"${p.resultant ? ' data-resultant=""' : ''}>` + pil(x1, y1, x2, y2, 9, p.klass) + '</g>';
      if ((d.komposanter || d.snoren) && p.g % 90) {
        const v = p.g * Math.PI / 180, tx = x2 + 14 * Math.cos(v), ty = y2 - 14 * Math.sin(v) + 5;
        s += text(tx, ty, p.namn, `fig-pil-text fig-halo ${Math.cos(v) > 0 ? 'fig-vanster' : 'fig-hoger'} ${p.klass}`);
      } else if (p.lodrat) {
        // bredvid spetsen, namnet över värdet; resultanten till vänster om pilen
        const ty = y2 < y1 ? y2 + 10 : y2 - 20, tx = p.bredvid ? x2 - 10 : x2 + 10, ank = p.bredvid ? 'fig-hoger' : 'fig-vanster';
        s += text(tx, ty, p.namn, `fig-pil-text ${ank} ${p.klass}`) + (varde(p.m) ? text(tx, ty + 17, varde(p.m), `fig-text ${ank}`) : '');
      } else if (d.kedja) {
        // i en kedja: namnet och värdet över pilens mitt (resultanten: under den)
        // (en pil som går bakåt i kedjan: namnet under den, så att det inte hamnar på den förra pilens namn)
        const ty = p.resultant ? y1 + 22 : Math.cos(p.g * Math.PI / 180) < 0 ? y1 + 20 : y1 - 10;
        s += `<text x="${f((x1 + x2) / 2)}" y="${f(ty)}" class="fig-pil-text fig-halo fig-mitt ${p.klass}">${esc(p.namn || '')}` +
          (varde(p.m) ? `${p.namn ? ' ' : ''}<tspan class="fig-varde">${esc(varde(p.m))}</tspan>` : '') + `</text>`;
      } else {
        // bortom spetsen, på en rad – men aldrig inne i föremålet, när pilen är kortare än det
        const hoger = x2 > x1, ut = Math.max(Math.abs(p.x2), form === 'boll' ? bh + 2 : 32);
        const tx = cx + (hoger ? ut + 8 : -ut - 8), ank = hoger ? 'fig-vanster' : 'fig-hoger';
        s += `<text x="${f(tx)}" y="${f(y2 + 5)}" class="fig-pil-text fig-halo ${ank} ${p.klass}">${esc(p.namn)}` +
          (varde(p.m) ? ` <tspan class="fig-varde">${esc(varde(p.m))}</tspan>` : '') + `</text>`;
      }
    }
    if (!d.kedja) s += `<circle class="fig-angrepp" cx="${cx}" cy="${f(cy)}" r="3.5"/>`;
    const vad = (d.foremal && d.foremal.namn) || (form === 'boll' ? 'en boll' : form === 'lampa' ? 'en lampa' : 'en låda');
    return { svg: svg(B, H, s).replace('<svg ', `<svg data-kraftpilar="${d.kedja ? 'kedja' : form}" `), beskrivning: d.beskrivning || `Kraftpilar på ${vad}${d.kedja ? ', satta efter varandra' : ''}: ${beskr.join(', ')}.` };
  });

  /* Skalmodell: atomer och joner med elektronerna i skal, eller isotoper med kärnans partiklar. Motorn räknar ut
     laddningen (protoner − elektroner), masstalet och formeln (O²⁻), och vilka elektroner som flyttar vid en övergång:
     har den andra atomen fler elektroner är de nya markerade i den; har den färre är de som lämnas markerade i den första.
     Utan rader: isotoper (alla har neutroner) visar protoner, neutroner och masstal; annars protoner, elektroner, laddning. */
  const UPPHOJD = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  const laddningstext = q => q === 0 ? 'oladdad' : `laddning ${q > 0 ? '+' : '−'}${Math.abs(q)}`;
  const formel = (sym, q) => !sym ? '' : sym + (q === 0 ? '' : (Math.abs(q) === 1 ? '' : String(Math.abs(q)).split('').map(c => UPPHOJD[c]).join('')) + (q > 0 ? '⁺' : '⁻'));
  const st = (n, en, fl) => `${n} ${n === 1 ? en : fl}`;
  Bok.figur('skalmodell', d => {
    const atomer = d.atomer || fel('skalmodell behöver atomer: [{namn, protoner, skal}]');
    if (!atomer.length || atomer.length > 3) fel('skalmodell ritar 1–3 atomer');
    atomer.forEach(a => {
      if (!(a.protoner > 0)) fel(`skalmodell: ”${a.namn}” saknar protoner`);
      if (!Array.isArray(a.skal) || !a.skal.length) fel(`skalmodell: ”${a.namn}” saknar skal`);
    });
    const summa = a => a.skal.reduce((x, y) => x + y, 0);
    const overgang = d.overgang && atomer.length === 2;
    const isotoper = atomer.every(a => a.neutroner != null);
    const rader = d.rader || (isotoper && !overgang ? ['protoner', 'neutroner', 'masstal'] : ['protoner', 'elektroner', 'laddning']);
    // Elektroner som flyttar: de yttersta som lämnas (i den första) eller de nya (i den andra), räknade ur antalet.
    const markerade = atomer.map(() => 0);
    if (overgang) {
      const diff = summa(atomer[1]) - summa(atomer[0]);
      if (diff > 0) markerade[1] = diff; else markerade[0] = -diff;
    }
    const R0 = 15, STEG = 17, RE = 4.6;
    const Rmax = Math.max(...atomer.map(a => R0 + STEG * a.skal.length));
    const B = 440, top = 30, cy = top + Rmax, n = atomer.length;
    const xs = n === 1 ? [220] : n === 2 ? [overgang ? 100 : 120, overgang ? 340 : 320] : [74, 220, 366];
    let s = '', beskr = [];
    atomer.forEach((a, i) => {
      const cx = xs[i], e = summa(a), q = a.protoner - e;
      s += text(cx, 18, a.namn, 'fig-rubrik');
      // skalen, inifrån och ut; de markerade elektronerna är de yttersta i det yttersta skalet
      a.skal.forEach((antal, k) => {
        const r = R0 + STEG * (k + 1);
        s += `<circle class="fig-skal" cx="${cx}" cy="${f(cy)}" r="${r}"/>`;
        const ytterst = k === a.skal.length - 1;
        for (let j = 0; j < antal; j++) {
          const v = -Math.PI / 2 + 2 * Math.PI * j / antal;
          const mark = ytterst && j >= antal - markerade[i];
          s += `<circle class="fig-elektron${mark ? ' fig-elektron-flyttar' : ''}" cx="${f(cx + r * Math.cos(v))}" cy="${f(cy + r * Math.sin(v))}" r="${mark ? RE + 1.2 : RE}"/>`;
        }
      });
      // kärnan: partiklarna när de är få och neutronerna är givna, annars laddningen
      const nukl = a.protoner + (a.neutroner || 0);
      if (a.neutroner != null && nukl <= 4) {
        const lagen = { 1: [[0, 0]], 2: [[-5.5, 0], [5.5, 0]], 3: [[-6, 4], [6, 4], [0, -6.5]], 4: [[-5.5, -5.5], [5.5, -5.5], [-5.5, 5.5], [5.5, 5.5]] }[nukl];
        lagen.forEach(([dx, dy], j) => { s += `<circle class="${j < a.protoner ? 'fig-proton' : 'fig-neutron'}" cx="${f(cx + dx)}" cy="${f(cy + dy)}" r="5.6"/>`; });
      } else {
        s += `<circle class="fig-karna" cx="${cx}" cy="${f(cy)}" r="${R0 - 2}"/>` + text(cx, cy + 5, `${a.protoner}+`, 'fig-text fig-mitt fig-karntext');
      }
      // raderna under atomen
      const vad = {
        protoner: st(a.protoner, 'proton', 'protoner'), elektroner: st(e, 'elektron', 'elektroner'),
        neutroner: a.neutroner != null ? st(a.neutroner, 'neutron', 'neutroner') : '',
        masstal: a.neutroner != null ? `masstal ${a.protoner + a.neutroner}` : '', laddning: laddningstext(q)
      };
      let y = cy + Rmax + 30;
      const fml = formel(a.symbol, q);
      if (fml) { s += text(cx, y, fml, 'fig-text fig-stor fig-mitt'); y += 22; }
      rader.forEach(r => { if (vad[r]) { s += text(cx, y, vad[r], 'fig-text fig-mitt' + (r === 'laddning' || r === 'masstal' ? ' fig-utfall' : '')); y += 19; } });
      beskr.push(`${a.namn}${fml ? ' ' + fml : ''}: ${rader.map(r => vad[r]).filter(Boolean).join(', ')}, elektronerna i skalen ${a.skal.join(' + ')}.`);
    });
    let hojd = cy + Rmax + 30 + (atomer.some(a => a.symbol) ? 22 : 0) + rader.length * 19;
    if (overgang) {
      // pilen mellan atomerna, texten över den på två rader
      const ord = String(d.overgang).split(' '), mitt = Math.max(1, ord.length - 2);   // ”tar upp” / ”2 elektroner”
      s += pil(xs[0] + Rmax + 12, cy, xs[1] - Rmax - 16, cy, 8);
      s += text(220, cy - 30, ord.slice(0, mitt).join(' '), 'fig-pil-text') + text(220, cy - 12, ord.slice(mitt).join(' '), 'fig-pil-text');
      beskr.splice(1, 0, `Pil: ${d.overgang}; de elektroner som flyttar är markerade.`);
    }
    // förklaring av prickarna, längst ner
    const nyckel = [['fig-elektron', 'elektron']];
    if (overgang) nyckel.push(['fig-elektron fig-elektron-flyttar', 'elektron som flyttar']);
    if (atomer.some(a => a.neutroner != null && a.protoner + a.neutroner <= 4)) nyckel.unshift(['fig-proton', 'proton'], ['fig-neutron', 'neutron']);
    hojd += 6;
    const bredd = nyckel.reduce((x, [, t]) => x + 22 + t.length * 7.4 + 18, -18);
    let nx = 220 - bredd / 2;
    nyckel.forEach(([k, t]) => {
      s += `<circle class="${k}" cx="${f(nx + 6)}" cy="${f(hojd)}" r="5.2"/>` + text(nx + 17, hojd + 5, t, 'fig-text fig-vanster fig-dampad fig-liten');
      nx += 22 + t.length * 7.4 + 18;
    });
    hojd += 14;
    return { svg: svg(B, Math.ceil(hojd), s), beskrivning: 'Skalmodell. ' + beskr.join(' ') };
  });

  /* Rörelsespår (prickmodellen): en prick där föremålet är, med lika lång tid mellan prickarna – avståndet visar
     rörelsen. Under prickarna en stråle med pilspets åt höger: rörelseriktningen. Motorn räknar ut lägena:
     likformig lika stora avstånd; accelererande avstånd som växer jämnt (1, 2, 3 …); retarderad avstånd som krymper
     jämnt, tills de två sista nästan ligger ihop; olikformig ett fast ojämnt mönster (kort, långt, mellan, kort, långt …). */
  const RORELSE = {
    likformig: ['lika stora', 'likformig'], olikformig: ['olika långa', 'olikformig'],
    accelererande: ['växer', 'accelererande'], retarderad: ['krymper', 'retarderad']
  };
  const ANTAL = { 4: 'fyra', 5: 'fem', 6: 'sex', 7: 'sju', 8: 'åtta' };
  Bok.figur('rorelsespar', d => {
    const typ = d.rorelse, n = d.prickar == null ? 6 : d.prickar;
    if (!RORELSE[typ]) fel(`rorelsespar: okänd rörelse ”${typ}” (likformig, olikformig, accelererande eller retarderad)`);
    if (!ANTAL[n]) fel('rorelsespar ritar 4–8 prickar');
    const R = 6.5, X0 = 22, SPANN = 374, NARA = 2.6 * R;          // NARA: de två sista vid retardation, nästan ihop
    const m = n - 1;
    const avstand = typ === 'likformig' ? Array(m).fill(1)
      : typ === 'accelererande' ? Array.from({ length: m }, (_, i) => i + 1)
      : typ === 'olikformig' ? Array.from({ length: m }, (_, i) => [1, 3, 2][i % 3])
      : null;
    let steg;
    if (avstand) { const sum = avstand.reduce((a, b) => a + b, 0); steg = avstand.map(a => a * SPANN / sum); }
    else {
      // retarderad: avstånden minskar med lika mycket varje gång, från det största till NARA
      const forst = 2 * SPANN / m - NARA, minskar = (forst - NARA) / (m - 1);
      steg = Array.from({ length: m }, (_, i) => forst - i * minskar);
    }
    const xs = [X0];
    steg.forEach(a => xs.push(xs[xs.length - 1] + a));
    const yP = 16, yS = 40;
    let s = xs.map(x => `<circle class="fig-prick" cx="${f(x)}" cy="${yP}" r="${R}"/>`).join('');
    s += pil(6, yS, 434, yS, 8, 'fig-strale');
    let hojd = yS + 12;
    if (d.tider) {
      // tiderna under strålen; ligger två prickar för tätt för etiketterna hamnar den andra en rad längre ner
      let rad = 0;
      xs.forEach((x, i) => {
        rad = i && x - xs[i - 1] < 30 && rad === 0 ? 1 : 0;
        s += text(x, yS + 26 + rad * 18, `${i} s`, 'fig-text fig-mitt fig-dampad fig-liten');
        hojd = Math.max(hojd, yS + 32 + rad * 18);
      });
    }
    const [hur, namn] = RORELSE[typ];
    const beskr = `Rörelsespår: ${ANTAL[n]} prickar med lika lång tid emellan, avstånden ${hur === 'växer' || hur === 'krymper' ? hur : 'är ' + hur} – ${namn} rörelse.` +
      (d.tider ? ` Under prickarna står tiderna 0 s till ${m} s.` : '') + ' En pil visar rörelseriktningen åt höger.';
    return { svg: `<svg viewBox="0 0 440 ${Math.ceil(hojd)}" xmlns="http://www.w3.org/2000/svg" data-rorelse="${typ}">${s}</svg>`, beskrivning: beskr };
  });

  /* Kraftpar (Newtons tredje lag): två föremål, en kraft på vardera – lika långa pilar åt motsatt håll, var och en
     från sitt föremåls mitt (angreppspunkten). drag: ett snöre mellan föremålen, pilarna pekar mot det andra föremålet;
     knuff: föremålen ligger an mot varandra, pilarna pekar ifrån varandra. Under varje pil vilket föremål kraften
     verkar på (krafter[]), med värdet över pilen när storlek är given. Föremålen är neutrala rektanglar med namn. */
  const textbredd = (s, px) => String(s).length * px * 0.53;          // uppskattad bredd i figurens enheter
  Bok.figur('kraftpar', d => {
    const satt = d.satt;
    if (satt !== 'drag' && satt !== 'knuff') fel(`kraftpar: okänt sätt ”${satt}” (drag eller knuff)`);
    const foremal = d.foremal, krafter = d.krafter;
    if (!Array.isArray(foremal) || foremal.length !== 2 || !foremal.every(x => x && x.namn)) fel('kraftpar behöver två föremål: [{namn}, {namn}]');
    if (!Array.isArray(krafter) || krafter.length !== 2) fel('kraftpar behöver två krafter: [kraften på föremål 1, kraften på föremål 2]');
    const enhet = d.enhet || 'N', varde = d.storlek != null && d.varden !== false ? `${tal(d.storlek)} ${enhet}` : '';
    // Föremålen är så breda att namnet ryms över dem (högst 150). drag: föremålen ute vid kanterna med snöret emellan,
    // pilarna når nästan fram till varandra; knuff: föremålen mot varandra mitt i figuren, pilarna ut mot kanterna.
    const nb = foremal.map(x => textbredd(x.namn, 16.5));
    const BF = Math.min(150, Math.max(76, ...nb.map(b => b + 12))), bh = 24, cy = 56;
    const xs = satt === 'drag' ? [BF / 2 + 8, 440 - BF / 2 - 8] : [220 - BF / 2, 220 + BF / 2];
    const L = satt === 'drag' ? (xs[1] - xs[0]) / 2 - 18 : Math.min(Math.max(110, BF / 2 + 50), xs[0] - 14);
    const mot = satt === 'drag' ? [1, -1] : [-1, 1];                   // pilens riktning: +1 åt höger
    let s = '';
    if (satt === 'drag') s += `<line class="fig-snore" x1="${xs[0] + BF / 2}" y1="${cy}" x2="${xs[1] - BF / 2}" y2="${cy}"/>`;
    xs.forEach(x => { s += `<rect class="fig-foremal" x="${f(x - BF / 2)}" y="${cy - bh}" width="${f(BF)}" height="${2 * bh}" rx="2"/>`; });
    // namnen över föremålen; är de för långa för det står de utåt från mitten
    const krock = xs[0] + nb[0] / 2 + 8 > xs[1] - nb[1] / 2;
    foremal.forEach((x, i) => {
      s += krock ? text(i ? 224 : 216, cy - bh - 10, x.namn, 'fig-text ' + (i ? 'fig-vanster' : 'fig-hoger'))
        : text(xs[i], cy - bh - 10, x.namn, 'fig-text fig-mitt');
    });
    // pilarna, från mitten; etiketterna under pilarna – eller under föremålen, eller åt var sitt håll från figurens
    // mitt, när de annars står för tätt
    const spets = xs.map((x, i) => x + mot[i] * L);
    const lb = krafter.map(k => textbredd(k, 15.5));
    const ryms = lx => lx[0] + lb[0] / 2 + 8 <= lx[1] - lb[1] / 2 && lx[0] - lb[0] / 2 >= 2 && lx[1] + lb[1] / 2 <= 438;
    const lx = [xs.map((x, i) => (x + spets[i]) / 2), xs].find(ryms);
    xs.forEach((x, i) => {
      s += `<g class="fig-kraftpar-pil" data-foremal="${i + 1}">${pil(x, cy, spets[i], cy, 9)}</g>`;
      const ey = cy + bh + 22;
      s += !lx ? text(i ? 224 : 216, ey, krafter[i], 'fig-pil-text ' + (i ? 'fig-vanster' : 'fig-hoger'))
        : text(lx[i], ey, krafter[i], 'fig-pil-text');
      // värdet över den del av pilen som är utanför föremålet
      if (varde) s += text((x + mot[i] * BF / 2 + spets[i]) / 2, cy - 9, varde, 'fig-text fig-mitt fig-halo');
    });
    xs.forEach(x => { s += `<circle class="fig-angrepp" cx="${x}" cy="${cy}" r="3.5"/>`; });
    const H = cy + bh + 32;
    const riktning = m => m > 0 ? 'åt höger' : 'åt vänster';
    // den andra kraften mitt i meningen: ”Blocket drar …” → ”blocket drar …” (men ”B drar …” står kvar)
    const andra = String(krafter[1]).replace(/^(\p{Lu})(?=\p{Ll})/u, c => c.toLowerCase());
    const beskr = `Kraftpar: ${foremal[0].namn} och ${foremal[1].namn} ${satt === 'drag' ? 'är förbundna med ett snöre' : 'ligger an mot varandra'}. ` +
      `${krafter[0]} ${riktning(mot[0])} och ${andra} ${riktning(mot[1])}, lika stora krafter${varde ? ', ' + varde + ',' : ''} på två olika föremål.`;
    return { svg: `<svg viewBox="0 0 440 ${H}" xmlns="http://www.w3.org/2000/svg" data-kraftpar="${satt}">${s}</svg>`, beskrivning: beskr };
  });

  /* Friktion – ytorna i förstoring. Överst blocket på bordet som det ser ut, med kontaktytan i en liten streckad ruta;
     nederst samma ställe förstorat: blockets undersida och bordets yta har oregelbundna toppar och gropar som hakar i
     varandra. Mönstret är detsamma varje gång (fast frö); ytor avgör hur ojämnt det ritas. Pilarna verkar på blocket:
     draget framåt (åt höger) och friktionen bakåt, lika långa. Strecklinjerna från rutan går till förstoringens övre
     hörn; rubriken I förstoring står mitt emellan dem, så att de aldrig korsar den. Med andra namn än Block och Bord
     blir beskrivningen enklare ("Låda på hylla.") – skriv då gärna en egen beskrivning i data. */
  const YTOR = { normal: [4.5, 9.5, 1, 'små'], grov: [7.5, 13, 1.3, 'tydliga'], slat: [1.2, 3, 0.8, 'mycket små'] };
  const ytorNamn = y => String(y || 'normal').replace('ä', 'a');
  // De två ytorna i förstoringen Z (föremålets undersida och underlagets yta), kring höjden Y0. Samma mönster varje gång.
  function ytorna(Z, Y0, ytor) {
    const [amin, amax, vidd] = YTOR[ytor];
    const sl = slump(11), yta = [], topp = [];
    let forra = null;
    for (let x = Z.x, upp = true; ; upp = !upp) {
      const y = Y0 + (upp ? -1 : 1) * (amin + (sl() + 0.5) * (amax - amin));
      if (forra) { const t = 0.35 + (sl() + 0.5) * 0.3; yta.push([forra[0] + (x - forra[0]) * t, forra[1] + (y - forra[1]) * t + sl() * (amax - amin) * 0.6]); topp.push(false); }
      yta.push([x, y]); topp.push(upp); forra = [x, y];
      if (x >= Z.x + Z.b) break;
      x = Math.min(Z.x + Z.b, x + (8 + (sl() + 0.5) * 12) * vidd);
    }
    const undersida = yta.map(([x, y], i) => { const r = sl(); return [x, y - (topp[i] && r < -0.1 ? 0.6 : 1.8 + (r + 0.5) * 2.4)]; });
    const pts = l => l.map(([x, y]) => `${f(x)},${f(y)}`).join(' ');
    return `<polygon class="fig-yta-foremal" points="${Z.x},${Z.y} ${Z.x + Z.b},${Z.y} ${pts(undersida.slice().reverse())}"/>` +
      `<polygon class="fig-yta-underlag" points="${pts(yta)} ${Z.x + Z.b},${Z.y + Z.h} ${Z.x},${Z.y + Z.h}"/>` +
      `<polyline class="fig-ytlinje" points="${pts(undersida)}"/><polyline class="fig-ytlinje fig-ytlinje-underlag" points="${pts(yta)}"/>` +
      `<rect class="fig-lupp" x="${Z.x}" y="${Z.y}" width="${Z.b}" height="${Z.h}"/>`;
  }
  Bok.figur('friktion', d => {
    // paneler: två (eller fler) förstoringar bredvid varandra, var och en med rubrik och egna ytor – t.ex. däcket mot
    // torr asfalt och mot blank is (III B Djupdykning). Bara förstoringen, inga pilar.
    if (d.paneler) {
      const p = d.paneler;
      if (!Array.isArray(p) || p.length < 2 || p.length > 3) fel('friktion: paneler är en lista med 2–3 paneler');
      const gap = 24, b = (440 - gap * (p.length - 1)) / p.length, Z0 = { y: 30, h: 78 };
      let s = '';
      p.forEach((q, i) => {
        const ytor = ytorNamn(q.ytor);
        if (!YTOR[ytor]) fel(`friktion: okända ytor ”${q.ytor}” (normal, grov eller slat)`);
        const Z = { x: f(i * (b + gap)), y: Z0.y, b: f(b), h: Z0.h };
        s += `<g class="fig-friktion-panel" data-ytor="${ytor}">` + text(Z.x + Z.b / 2, 18, q.rubrik || '', 'fig-rubrik') + ytorna(Z, Z.y + 46, ytor) +
          text(Z.x + Z.b - 6, Z.y + 18, q.foremal || 'Block', 'fig-text fig-hoger fig-dampad') +
          text(Z.x + Z.b - 6, Z.y + Z.h - 6, q.underlag || 'Bord', 'fig-text fig-hoger fig-dampad') + '</g>';
      });
      const beskr = 'Förstorade ytor: ' + p.map(q => `${q.rubrik ? q.rubrik + ' – ' : ''}${(q.foremal || 'Block').toLowerCase()} mot ${(q.underlag || 'Bord').toLowerCase()}, ${YTOR[ytorNamn(q.ytor)][3]} toppar och gropar`).join('; ') + '.';
      return { svg: `<svg viewBox="0 0 440 ${Z0.y + Z0.h + 6}" xmlns="http://www.w3.org/2000/svg" data-friktion-paneler="${p.length}">${s}</svg>`, beskrivning: beskr };
    }
    const ytor = ytorNamn(d.ytor);
    const [, , , hur] = YTOR[ytor] || fel(`friktion: okända ytor ”${d.ytor}” (normal, grov eller slat)`);
    const foremal = d.foremal || 'Block', underlag = d.underlag || 'Bord', pilar = d.pilar !== false;
    // Så ser det ut: blocket (76 × 30) på bordslinjen med namnet till vänster, kontaktytan i rutan. Figuren hålls låg (186), så att den får
    // stå i textspaltens bredd (en figur är högst en knapp tredjedel av sidan)
    const BORD = 56, RUTA = { x: 200, y: 50, b: 40, h: 18 };
    // I förstoring: utsnittet, med ytorna kring Y0
    const Z = { x: 20, y: 104, b: 400, h: 78 }, Y0 = 150;
    let s = text(220, 17, 'Så ser det ut', 'fig-rubrik');
    s += `<line class="fig-bord" x1="70" y1="${BORD}" x2="370" y2="${BORD}"/>` +
      Array.from({ length: 15 }, (_, i) => `<line class="fig-skraffer" x1="${80 + i * 20}" y1="${BORD + 1}" x2="${72 + i * 20}" y2="${BORD + 10}"/>`).join('');
    s += `<rect class="fig-foremal" x="182" y="${BORD - 30}" width="76" height="30" rx="2"/>`;
    s += text(176, BORD - 10, foremal, 'fig-text fig-hoger fig-dampad') + text(380, BORD + 6, underlag, 'fig-text fig-vanster fig-dampad');
    s += `<rect class="fig-lupp" x="${RUTA.x}" y="${RUTA.y}" width="${RUTA.b}" height="${RUTA.h}"/>`;
    s += [[RUTA.x, Z.x], [RUTA.x + RUTA.b, Z.x + Z.b]].map(([a, b]) => `<line class="fig-lupp fig-lupplinje" x1="${a}" y1="${RUTA.y + RUTA.h}" x2="${b}" y2="${Z.y}"/>`).join('');
    s += text(220, Z.y - 8, 'I förstoring', 'fig-rubrik');
    // bordets yta: växelvis topp och grop med olika höjd och bredd, och en ojämn punkt på varje sluttning; blockets
    // undersida följer den en bit ovanför och ligger an mot några av topparna – blockets toppar står ner i gropar
    s += ytorna(Z, Y0, ytor);
    s += text(Z.x + Z.b - 8, Z.y + 20, foremal, 'fig-text fig-hoger fig-dampad') + text(Z.x + Z.b - 8, Z.y + Z.h - 6, underlag, 'fig-text fig-hoger fig-dampad');
    if (pilar) {
      // från blockets mitt i utsnittet, lika långa åt var sitt håll; etiketterna bortom spetsarna
      const cx = 220, cy = Z.y + 18, L = 90;
      s += `<g class="fig-friktion-pil" data-kraft="drag">${pil(cx, cy, cx + L, cy, 9)}</g><g class="fig-friktion-pil" data-kraft="friktion">${pil(cx, cy, cx - L, cy, 9)}</g>`;
      s += text(cx + L + 8, cy + 5, 'Drag', 'fig-pil-text fig-halo fig-vanster') + text(cx - L - 8, cy + 5, 'Friktion', 'fig-pil-text fig-halo fig-hoger');
      s += `<circle class="fig-angrepp" cx="${cx}" cy="${cy}" r="3.5"/>`;
    }
    const vanlig = foremal === 'Block' && underlag === 'Bord';
    const beskr = `${vanlig ? 'Ett block på ett bord' : `${foremal} på ${underlag.toLowerCase()}`}. I förstoring syns att båda ytorna har ${hur} toppar och gropar som hakar i varandra.` +
      (pilar ? ` Draget pekar framåt och friktionen bakåt på ${vanlig ? 'blocket' : 'föremålet'}.` : '');
    return { svg: `<svg viewBox="0 0 440 ${Z.y + Z.h + 6}" xmlns="http://www.w3.org/2000/svg" data-friktion="${ytor}">${s}</svg>`, beskrivning: beskr };
  });

  /* Bildpilar: ett foto med kraftpilar ritade ovanpå. Fotot visar den verkliga situationen; pilarna ritas ur data
     (fotots pixlar), så att de alltid blir rätt – samma längd när krafterna är lika (lika), rätt riktning, på rätt
     föremål. Pilarna är röda med vit kant (fysikens guld försvinner mot trä), med en prick i angreppspunkten och
     etiketten i samma röda färg. Figuren ritas i 440 enheters bredd, så att texten blir lika stor som i de andra
     figurerna, och får vara upp till 45 % av sidhöjden (bok.css). Fotot kan inte beskrivas ur data: beskrivning krävs.
     Fotot görs utan pilar; pilarna ritas alltid här. */
  Bok.figur('bildpilar', d => {
    if (!d.bild || !(d.bredd > 0) || !(d.hojd > 0)) fel('bildpilar behöver bild, bredd och hojd (fotots pixlar)');
    if (!d.beskrivning) fel('bildpilar behöver en beskrivning – fotot kan inte beskrivas ur data');
    // prickar: lägesmarkeringar (som i rörelsespåren) med lika lång tid emellan, och stråle: riktningen under dem.
    // Utan pilar går det också, om prickarna finns (curlingstenen i III A Djupdykning).
    const prickar = d.prickar || [], strale = d.stråle || d.strale || null;
    const pilar = d.pilar || (prickar.length ? [] : fel('bildpilar behöver pilar: [{namn, fran: [x, y], till: [x, y], etikett?}] (eller prickar)'));
    const [ux, uy, ub, uh] = d.utsnitt || [0, 0, d.bredd, d.hojd];
    if (ux < 0 || uy < 0 || ub <= 0 || uh <= 0 || ux + ub > d.bredd || uy + uh > d.hojd) fel('bildpilar: utsnittet går utanför bilden');
    const inne = ([x, y]) => x >= ux && x <= ux + ub && y >= uy && y <= uy + uh;
    pilar.forEach(p => { if (!p.fran || !p.till || !inne(p.fran) || !inne(p.till)) fel(`bildpilar: pilen ”${p.namn}” går utanför utsnittet`); });
    const langd = p => Math.hypot(p.till[0] - p.fran[0], p.till[1] - p.fran[1]);
    const lika = d.lika || [];
    lika.forEach(([a, b]) => {
      if (!pilar[a] || !pilar[b]) fel(`bildpilar: lika [${a}, ${b}] pekar på en pil som inte finns`);
      if (Math.abs(langd(pilar[a]) - langd(pilar[b])) > 1) fel(`bildpilar: ”${pilar[a].namn}” och ”${pilar[b].namn}” ska vara lika långa`);
    });
    const k = 440 / ub, H = f(uh * k), X = x => (x - ux) * k, Y = y => (y - uy) * k;
    let s = `<image href="${esc(d.bild)}" x="${f(-ux * k)}" y="${f(-uy * k)}" width="${f(d.bredd * k)}" height="${f(d.hojd * k)}" preserveAspectRatio="none"/>`;
    // lägesmarkeringarna och strålen under dem, i pilarnas röda färg med vit kant
    prickar.forEach(p => { if (!Array.isArray(p) || !inne(p)) fel('bildpilar: en prick går utanför utsnittet'); });
    if (strale && (!strale.fran || !strale.till || !inne(strale.fran) || !inne(strale.till))) fel('bildpilar: strålen går utanför utsnittet');
    if (strale) {
      const [x1, y1, x2, y2] = [X(strale.fran[0]), Y(strale.fran[1]), X(strale.till[0]), Y(strale.till[1])];
      s += `<g class="fig-bildpil-strale">${pil(x1, y1, x2, y2, 9, 'fig-bildpil-kant')}${pil(x1, y1, x2, y2, 9, 'fig-bildpil-rod')}</g>`;
    }
    s += prickar.map(([x, y]) => `<circle class="fig-bildpil-lage" cx="${f(X(x))}" cy="${f(Y(y))}" r="6"/>`).join('');
    pilar.forEach((p, i) => {
      const [x1, y1, x2, y2] = [X(p.fran[0]), Y(p.fran[1]), X(p.till[0]), Y(p.till[1])];
      // först den vita kanten, sedan den röda pilen; pricken i angreppspunkten
      s += `<g class="fig-bildpil" data-pil="${i}">${pil(x1, y1, x2, y2, 10, 'fig-bildpil-kant')}${pil(x1, y1, x2, y2, 10, 'fig-bildpil-rod')}` +
        `<circle class="fig-bildpil-prick" cx="${f(x1)}" cy="${f(y1)}" r="4.5"/></g>`;
    });
    // etiketterna sist, så att ingen pil går över en etikett; utan etikett: över pilens mitt
    pilar.forEach((p, i) => {
      const [ex, ey] = p.etikett ? [X(p.etikett[0]), Y(p.etikett[1])] : [(X(p.fran[0]) + X(p.till[0])) / 2, (Y(p.fran[1]) + Y(p.till[1])) / 2 - 12];
      s += `<text x="${f(ex)}" y="${f(ey)}" class="fig-bildpil-text" data-pil="${i}">${esc(p.namn)}</text>`;
    });
    const data = esc(JSON.stringify(lika)).replace(/"/g, '&quot;');
    // maxhojd: en lägre maxhöjd för just den här bilden (andel av sidhöjden, 0,2–0,45; annars 0,45 i bok.css), t.ex.
    // ett stående foto som annars inte ryms på samma sida som stycket före (III D, BILD M: 0,43)
    if (d.maxhojd != null && !(d.maxhojd >= 0.2 && d.maxhojd <= 0.45)) fel('bildpilar: maxhojd ska vara mellan 0.2 och 0.45 (andel av sidhöjden)');
    const stil = d.maxhojd != null ? ` style="max-height: calc(var(--sh) * ${d.maxhojd})" data-maxhojd="${d.maxhojd}"` : '';
    return { svg: `<svg viewBox="0 0 440 ${H}" xmlns="http://www.w3.org/2000/svg" data-bildpilar="${pilar.length}" data-lika="${data}"${prickar.length ? ` data-prickar="${prickar.length}"` : ''}${stil}>${s}</svg>`, beskrivning: d.beskrivning };
  });

  /* Stoppsträckan (III B Djupdykning, 2026-11-04): liggande staplar, en rad per fart, varje stapel i två delar –
   * reaktionssträckan (ljus) och bromssträckan (mörk). Fartens namn till vänster, stoppsträckan (summan) till höger,
   * en gemensam skala under staplarna (var tionde enhet, upp till den längsta stapeln) och förklaringen en gång.
   * markering: en streckad lodrät linje genom alla rader vid ett värde på skalan, med en etikett överst. */
  Bok.figur('stoppstracka', d => {
    const rader = d.rader, enhet = d.enhet || 'm', m = d.markering || null;
    if (!Array.isArray(rader) || !rader.length || rader.length > 5) fel('stoppstracka behöver rader: [{fart, reaktion, broms}] (1–5)');
    rader.forEach(r => { if (!(r.reaktion >= 0) || !(r.broms >= 0) || !r.fart) fel('stoppstracka: varje rad behöver fart, reaktion och broms'); });
    const summa = r => Math.round((r.reaktion + r.broms) * 100) / 100, max = Math.max(...rader.map(summa), m ? m.varde : 0);
    const X0 = 76, XS = 440 - 52, k = (XS - X0) / max, X = v => X0 + v * k;
    const TOPP = m ? 28 : 8, RAD = 30, BH = 16, yA = TOPP + rader.length * RAD + 2;
    const hart = v => `${tal(v)} ${enhet}`;                          // hårt mellanslag mellan tal och enhet
    let s = '';
    rader.forEach((r, i) => {
      const y = TOPP + i * RAD;
      s += `<g class="fig-stopp-rad" data-reaktion="${r.reaktion}" data-broms="${r.broms}">` +
        text(X0 - 8, y + BH - 3, r.fart, 'fig-text fig-hoger') +
        `<rect class="fig-stopp-reaktion" x="${X0}" y="${y}" width="${f(r.reaktion * k)}" height="${BH}"/>` +
        `<rect class="fig-stopp-broms" x="${f(X(r.reaktion))}" y="${y}" width="${f(r.broms * k)}" height="${BH}"/>` +
        text(X(summa(r)) + 6, y + BH - 3, hart(summa(r)), 'fig-text fig-vanster fig-stopp-total') + '</g>';
    });
    // skalan: var tionde enhet upp till den längsta stapeln
    s += `<line class="fig-bord" x1="${X0}" y1="${yA}" x2="${f(X(max))}" y2="${yA}"/>`;
    for (let v = 0; v <= max + 1e-9; v += 10) {
      s += `<line class="fig-bord" x1="${f(X(v))}" y1="${yA}" x2="${f(X(v))}" y2="${yA + 5}"/>` +
        text(X(v), yA + 20, v + 10 > max ? hart(v) : tal(v), 'fig-text fig-mitt fig-dampad fig-liten fig-stopp-skala');
    }
    if (m) {
      s += `<line class="fig-stopp-markering" data-varde="${m.varde}" x1="${f(X(m.varde))}" y1="${TOPP - 8}" x2="${f(X(m.varde))}" y2="${yA}"/>` +
        text(X(m.varde), TOPP - 12, m.text || '', 'fig-text fig-mitt fig-stopp-markering-text');
    }
    // förklaringen en gång, under skalan
    const yF = yA + 40;
    s += `<rect class="fig-stopp-reaktion" x="${X0}" y="${yF - 10}" width="14" height="10"/>` + text(X0 + 20, yF, 'reaktionssträcka', 'fig-text fig-vanster fig-liten') +
      `<rect class="fig-stopp-broms" x="${X0 + 150}" y="${yF - 10}" width="14" height="10"/>` + text(X0 + 170, yF, 'bromssträcka', 'fig-text fig-vanster fig-liten');
    const beskr = d.beskrivning || `Liggande staplar för ${rader.map(r => r.fart).join(', ').replace(/, ([^,]*)$/, ' och $1')}. Varje stapel består av reaktionssträcka och bromssträcka: ` +
      rader.map(r => `${tal(r.reaktion)} + ${tal(r.broms)} = ${hart(summa(r))}`).join(', ').replace(/, ([^,]*)$/, ' och $1') + '.' +
      (m ? ` En streckad linje vid ${hart(m.varde)}${m.text ? ' visar ' + m.text : ''}.` : '');
    return { svg: `<svg viewBox="0 0 440 ${yF + 6}" xmlns="http://www.w3.org/2000/svg" data-stoppstracka="${rader.length}" data-x0="${X0}" data-k="${k}">${s}</svg>`, beskrivning: beskr };
  });

  /* Den fallande hissen (III D Djupdykning, 2026-11-04): två hissar i genomskärning bredvid varandra. Till vänster står
   * hissen still: kabeln, en person på en våg som visar 70 kg, tyngdkraften nedåt och lika stor normalkraft uppåt
   * (kraftpilarnas stil, utan värden), bollen på golvet. Till höger faller hissen fritt: kabeln avklippt, vågen visar 0,
   * bara tyngdkraften, bollen svävar och en stråle utanför korgen visar att hela hissen faller. */
  const pilBoje = (pts, klass = '') => {                 // en böjd pil: en bana (path) och en spets i banans riktning
    const n = pts.length, [x2, y2] = pts[n - 1], [x1, y1] = pts[n - 2];
    const a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), sn = Math.sin(a), sp = 8, bx = x2 - sp * 1.4 * c, by = y2 - sp * 1.4 * sn, w = sp * 0.75;
    const d = n === 3 ? `M${f(pts[0][0])} ${f(pts[0][1])}Q${f(x1)} ${f(y1)} ${f(bx)} ${f(by)}`
      : `M${f(pts[0][0])} ${f(pts[0][1])}C${f(pts[1][0])} ${f(pts[1][1])} ${f(x1)} ${f(y1)} ${f(bx)} ${f(by)}`;
    return `<path class="fig-pil ${klass}" d="${d}"/><polygon class="fig-pilspets ${klass}" points="${f(x2)},${f(y2)} ${f(bx - w * sn)},${f(by + w * c)} ${f(bx + w * sn)},${f(by - w * c)}"/>`;
  };
  Bok.figur('fallande_hiss', d => {
    const L = 42, GOLV = 178;
    const panel = (px, faller) => {
      const cx = px + 40, cy = 124;                       // personen; kraftpilarna utgår från (cx + 14, cy)
      let s = `<g class="fig-hiss" data-faller="${faller}">` +
        text(px + 98, 14, faller ? 'Hissen faller fritt' : 'Hissen står still', 'fig-text fig-mitt fig-hiss-rubrik');
      // kabeln – eller den avklippta stumpen
      // (den avklippta: en kort lodrät stump från taket med en sned, trasig ände och några lösa trådar)
      const kx = px + 98;
      s += faller ? `<polygon class="fig-hiss-stump" points="${kx - 2},34 ${kx - 2},25 ${kx - 0.7},26.5 ${kx + 0.4},23 ${kx + 1.2},24 ${kx + 2},20.5 ${kx + 2},34"/>` +
          `<path class="fig-hiss-fransar" d="M${kx - 1.4} 25.6L${kx - 4.5} 22M${kx + 0.4} 23.4L${kx - 0.4} 19M${kx + 2} 21L${kx + 5} 17.5"/>`
        : `<line class="fig-hiss-kabel" x1="${kx}" y1="20" x2="${kx}" y2="34" style="stroke-width: 4"/>`;
      s += `<rect class="fig-hiss-korg" x="${px + 8}" y="34" width="180" height="${GOLV - 34}"/>`;
      // vågen med sin display, och personen på den
      s += `<rect class="fig-foremal" x="${cx - 24}" y="${GOLV - 16}" width="48" height="16"/>` +
        text(cx, GOLV - 3.5, faller ? '0' : '70 kg', 'fig-text fig-mitt fig-liten fig-hiss-display');
      const fot = GOLV - 16;
      s += `<g class="fig-gubbe"><line x1="${cx - 7}" y1="${fot}" x2="${cx}" y2="${fot - 24}"/><line x1="${cx + 7}" y1="${fot}" x2="${cx}" y2="${fot - 24}"/>` +
        `<line x1="${cx}" y1="${fot - 24}" x2="${cx}" y2="${fot - 54}"/><line x1="${cx}" y1="${fot - 46}" x2="${cx - 12}" y2="${fot - 30}"/>` +
        `<line x1="${cx}" y1="${fot - 46}" x2="${cx + 12}" y2="${fot - 30}"/><circle cx="${cx}" cy="${fot - 63}" r="8.5"/></g>`;
      // kraftpilarna från en punkt bredvid personen, med namnen till höger
      const ax = cx + 16;
      s += `<g class="fig-hiss-pil" data-kraft="tyngd">${pil(ax, cy, ax, cy + L, 8)}</g>` + text(ax + 8, cy + L - 2, 'tyngdkraft', 'fig-pil-text fig-vanster');
      if (!faller) s += `<g class="fig-hiss-pil" data-kraft="normal">${pil(ax, cy, ax, cy - L, 8)}</g>` + text(ax + 8, cy - L + 10, 'normalkraft', 'fig-pil-text fig-vanster');
      s += `<circle class="fig-angrepp" cx="${ax}" cy="${cy}" r="3.5"/>`;
      // bollen: på golvet – eller svävande bredvid personen
      s += `<circle class="fig-partikel" cx="${px + 160}" cy="${faller ? 112 : GOLV - 7}" r="7"/>`;
      // hela hissen faller: en stråle utanför korgen
      if (faller) s += pil(px + 196, 56, px + 196, 168, 7, 'fig-strale');
      return s + '</g>';
    };
    // Två paneler (III D massa, 2026-11-05): var hiss i en egen svg, så att de kan staplas på mobilen. På datorn står de
    // bredvid varandra precis som förut (den högra panelen visar figurens enheter 220–440).
    const beskr = d.beskrivning || 'Två hissar. I den som står still står en person på en våg som visar 70 kg; tyngdkraften drar nedåt och golvet trycker uppåt lika mycket. I den som faller fritt finns ingen kabel, vågen visar 0, bollen svävar och bara tyngdkraften verkar – nedåt.';
    return { svg: paneler('fallande_hiss', GOLV + 4, [panel(0, false), panel(240, true)], 'data-fallande-hiss="2"'), beskrivning: beskr };
  });

  /* Två paneler bredvid varandra (fallande_hiss, jord_och_mane), var och en en egen svg 220 enheter bred – den andra
   * visar enheterna 220–440, så att en figur ritad i 440 enheter delas utan att något flyttas. På datorn står de
   * bredvid varandra som en figur (samma storlek som en svg på 440 enheter, med samma gräns för höjden). Blir texten
   * under 14 px när de står bredvid varandra (mobilen) staplas de under varandra, så stora att den minsta texten är
   * 14 px – gränsen och storleken per figur står i bok.css (.fig-paneler). H: panelernas höjd i figurens enheter. */
  function paneler(namn, H, inne, attr = '') {
    return `<div class="fig-paneler" data-paneler="${namn}" ${attr} style="--fig-kvot: ${f(440 / H * 1000) / 1000}">` +
      inne.map((s, i) => `<svg viewBox="${i * 220} 0 220 ${H}" xmlns="http://www.w3.org/2000/svg" data-panel="${i + 1}">${s}</svg>`).join('') + '</div>';
  }

  /* Massa och tyngd på jorden och på månen (III D, BILD J, 2026-11-05): två lika stora paneler med samma person (en
   * streckgubbe som i hissen) på en badrumsvåg. Samma etikett "massa 60 kg" i båda; tyngdkraftspilen från personens
   * tyngdpunkt rakt nedåt (kraftpilarnas stil) med en gemensam skala – den största tyngden får pilen L – och vågens
   * display ur data. Jorden: sand med en grön kant; månen: grå med två kratrar i horisonten.
   * Data: massa, tyngd: [jorden, månen] (N), vag: [jorden, månen] (kg). */
  Bok.figur('jord_och_mane', d => {
    const massa = d.massa, tyngd = d.tyngd, vag = d.vag;
    if (!(massa > 0) || !Array.isArray(tyngd) || tyngd.length !== 2 || !Array.isArray(vag) || vag.length !== 2 || !tyngd.every(t => t > 0) || !vag.every(v => v >= 0))
      fel('jord_och_mane behöver massa, tyngd: [jorden, månen] och vag: [jorden, månen]');
    const L = 96, H = 182, cx = 104, fot = 104, GOLV = fot + 18, ty = fot - 30, k = L / Math.max(...tyngd);
    const NAMN = ['På jorden', 'På månen'], hart = (v, e) => `${tal(v)} ${e}`;
    const panel = (i, px) => {
      const x = v => px + v, l = tyngd[i] * k, spets = ty + l, mane = i === 1;
      let s = `<g class="fig-jm-panel" data-${mane ? 'mane' : 'jorden'}="1">` + text(x(110), 20, NAMN[i], 'fig-rubrik');
      // marken: jordens sand med grön kant, månens grå yta med två kratrar i horisonten
      s += `<rect class="${mane ? 'fig-jm-mane' : 'fig-jm-jord'}" x="${px}" y="${GOLV}" width="220" height="${H - GOLV}"/>` +
        `<line class="${mane ? 'fig-jm-mane-kant' : 'fig-jm-jord-kant'}" x1="${px}" y1="${GOLV}" x2="${px + 220}" y2="${GOLV}"/>`;
      if (mane) s += `<ellipse class="fig-jm-krater" cx="${x(172)}" cy="${GOLV + 5}" rx="15" ry="3.5"/><ellipse class="fig-jm-krater" cx="${x(204)}" cy="${GOLV + 12}" rx="9" ry="2.5"/>`;
      // vågen med displayen till vänster om pilen
      s += `<rect class="fig-foremal" x="${x(cx - 60)}" y="${fot}" width="84" height="18" rx="3"/>` +
        `<rect class="fig-jm-display" x="${x(cx - 54)}" y="${fot + 2}" width="46" height="14" rx="1.5"/>` +
        text(x(cx - 31), fot + 13.2, hart(vag[i], 'kg'), 'fig-text fig-mitt fig-jm-vag');
      // personen (samma som i hissen) och massan under den, till vänster om pilen
      s += `<g class="fig-gubbe"><line x1="${x(cx - 7)}" y1="${fot}" x2="${x(cx)}" y2="${fot - 24}"/><line x1="${x(cx + 7)}" y1="${fot}" x2="${x(cx)}" y2="${fot - 24}"/>` +
        `<line x1="${x(cx)}" y1="${fot - 24}" x2="${x(cx)}" y2="${fot - 54}"/><line x1="${x(cx)}" y1="${fot - 46}" x2="${x(cx - 12)}" y2="${fot - 30}"/>` +
        `<line x1="${x(cx)}" y1="${fot - 46}" x2="${x(cx + 12)}" y2="${fot - 30}"/><circle cx="${x(cx)}" cy="${fot - 63}" r="8.5"/></g>`;
      s += text(x(cx - 10), GOLV + 24, 'massa ' + hart(massa, 'kg'), 'fig-text fig-hoger fig-halo fig-jm-massa');
      // tyngdkraften från tyngdpunkten rakt nedåt, med etiketten till höger om spetsen
      s += `<g class="fig-jm-pil" data-tyngd="${tyngd[i]}">${pil(x(cx), ty, x(cx), spets, 9)}</g><circle class="fig-angrepp" cx="${x(cx)}" cy="${ty}" r="3.5"/>`;
      s += text(x(cx + 11), spets + 1, 'tyngd ' + hart(tyngd[i], 'N'), 'fig-pil-text fig-vanster fig-halo fig-jm-tyngd');
      return s + '</g>';
    };
    const beskr = d.beskrivning || `Två bilder bredvid varandra. På jorden står en person med massan ${hart(massa, 'kg')} på en våg som visar ${hart(vag[0], 'kg')}; en pil nedåt visar tyngden ${hart(tyngd[0], 'N')}. ` +
      `På månen står samma person, fortfarande ${hart(massa, 'kg')}, på en våg som visar ${hart(vag[1], 'kg')}; pilen nedåt visar tyngden ${hart(tyngd[1], 'N')}.`;
    return { svg: paneler('jord_och_mane', H, [panel(0, 0), panel(1, 220)], 'data-jord-och-mane="2"'), beskrivning: beskr };
  });

  /* Newtons kanon (III D Djupdykning, 2026-11-04): jorden, ett alldeles för högt berg upptill och en kanon som skjuter
   * vågrätt. Tre banor i samma pilfärg: låg fart landar nära berget, högre fart längre bort, och med tillräckligt hög
   * fart går kulan runt hela jorden (streckad cirkel med pil). */
  Bok.figur('newtons_kanon', d => {
    // Stor (Joachims justering 2026-11-05: 1,5 gånger större), och får vara upp till 48 % av sidhöjden (bok.css)
    const C = [220, 132], R = 69, B = 126, rad = g => g * Math.PI / 180;
    const paJorden = (g, r = R) => [C[0] + r * Math.sin(rad(g)), C[1] - r * Math.cos(rad(g))];   // g grader medurs från toppen
    const M = [C[0] + 18, C[1] - B];                       // kanonens mynning, högst upp på berget
    let s = `<circle class="fig-jorden" cx="${C[0]}" cy="${C[1]}" r="${R}"/>`;
    // berget: alldeles för högt, med kanonen på toppen
    const [v1, v2] = [paJorden(-12), paJorden(12)];
    s += `<polygon class="fig-berg" points="${f(v1[0])},${f(v1[1])} ${C[0]},${f(C[1] - B + 6)} ${f(v2[0])},${f(v2[1])}"/>`;
    s += `<rect class="fig-kanon" x="${C[0] - 6}" y="${C[1] - B - 4.5}" width="24" height="9" rx="2"/>`;
    // banorna: låg fart, högre fart, och runt hela jorden
    const L1 = paJorden(40), L2 = paJorden(100);
    s += `<g class="fig-kanon-bana" data-bana="1">${pilBoje([M, [M[0] + 36, M[1]], L1])}</g>`;
    s += `<g class="fig-kanon-bana" data-bana="2">${pilBoje([M, [M[0] + 105, M[1]], [C[0] + R + 51, C[1] - 45], L2])}</g>`;
    const Q = paJorden(156, B);
    s += `<g class="fig-kanon-bana" data-bana="3"><circle class="fig-pil fig-kanon-runt" cx="${C[0]}" cy="${C[1]}" r="${B}"/>${pilBoje([paJorden(146, B), paJorden(151, B), Q])}</g>`;
    // namnen intill sina banor: den låga på jorden vid landningen (med papperskant), den högre strax utanför
    // omloppsbanan där den landar, omloppsbanans på två rader strax utanför den till vänster
    s += text(L1[0] + 2, L1[1] + 20, 'låg fart', 'fig-pil-text fig-vanster fig-halo');
    s += text(C[0] + B + 6, L2[1] + 6, 'högre fart', 'fig-pil-text fig-vanster');
    s += `<text class="fig-pil-text fig-hoger" x="${C[0] - B - 6}" y="${C[1] - 4}">tillräckligt <tspan x="${C[0] - B - 6}" dy="18">hög fart</tspan></text>`;
    const beskr = d.beskrivning || 'Jorden med ett mycket högt berg och en kanon på toppen. Tre kulbanor: med låg fart landar kulan nära berget, med högre fart längre bort, och med tillräckligt hög fart går den runt hela jorden utan att landa.';
    return { svg: `<svg viewBox="0 0 440 ${C[1] + B + 6}" xmlns="http://www.w3.org/2000/svg" data-newtons-kanon="3">${s}</svg>`, beskrivning: beskr };
  });

  /* Galileos tankeexperiment med två lutande plan (III A Djupdykning, 2026-11-04), i tre steg under varandra:
   *   1. Lika branta – kulan släpps högt upp till vänster och når nästan samma höjd till höger.
   *   2. Flackare – det högra planet är flackare, och kulan rullar längre för att nå samma höjd.
   *   3. Vågrätt – det högra planet är vågrätt: kulan når aldrig höjden. Rörelsespåret (lika långa avstånd, lika lång
   *      tid emellan) och strålen visar att den rullar vidare i samma fart.
   * Den streckade linjen (guld) är starthöjden; kulan har sandfärg, där den stannar är den tonad. steg: 1–3 (3). */
  Bok.figur('lutande_plan', d => {
    const n = d.steg == null ? 3 : d.steg;
    if (![1, 2, 3].includes(n)) fel('lutande_plan ritar 1–3 steg');
    const RAD = 60, X0 = 110, X1 = 436, DAL = 170, H = 34, R = 5.5;
    // en kula som ligger på ett plan från p till q, en bit (andel t) från p: mittpunkten en radie ut från planet
    const pa = (p, q, t) => { const dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy);
      return [p[0] + dx * t + (dy / l) * R, p[1] + dy * t - (dx / l) * R]; };
    const NAMN = ['Lika branta', 'Flackare', 'Vågrätt'];
    let s = '';
    for (let i = 0; i < n; i++) {
      const yt = i * RAD, yb = yt + 44, yh = yb - H;
      const hoger = i === 0 ? DAL + 60 : i === 1 ? 400 : null;          // var det högra planet når starthöjden
      s += `<g class="fig-lp-steg" data-steg="${i + 1}">`;
      s += text(0, yb - 8, NAMN[i], 'fig-text fig-vanster');
      // planen: det vänstra lika brant i alla steg, det högra brant, flackt eller vågrätt
      s += `<polygon class="fig-foremal" points="${X0},${yh} ${DAL},${yb} ${X0},${yb}"/>`;
      if (hoger) s += `<polygon class="fig-foremal" points="${DAL},${yb} ${hoger},${yh} ${hoger},${yb}"/>`;
      s += `<line class="fig-bord" x1="${X0}" y1="${yb}" x2="${X1}" y2="${yb}"/>`;
      s += `<line class="fig-hojd" x1="${X0}" y1="${yh}" x2="${X1}" y2="${yh}"/>`;
      const [kx, ky] = pa([X0, yh], [DAL, yb], 0.1);
      s += `<circle class="fig-partikel" cx="${f(kx)}" cy="${f(ky)}" r="${R}"/>`;
      if (hoger) {
        // där kulan stannar: nästan samma höjd (steg 1, med friktion), samma höjd (steg 2, tänkt utan friktion)
        const [ex, ey] = pa([DAL, yb], [hoger, yh], i === 0 ? 0.88 : 0.97);
        s += `<circle class="fig-partikel fig-tonad" cx="${f(ex)}" cy="${f(ey)}" r="${R}"/>`;
      } else {
        // vågrätt: rörelsespåret (lika långa avstånd) och strålen åt höger
        for (let x = 200; x <= 380; x += 45) s += `<circle class="fig-prick" cx="${x}" cy="${f(yb - R)}" r="3.5"/>`;
        s += pil(DAL + 10, yb + 11, X1 - 2, yb + 11, 7, 'fig-strale');
      }
      s += '</g>';
    }
    const hojd = (n - 1) * RAD + (n === 3 ? 44 + 17 : 48);
    const beskr = d.beskrivning || (n === 3
      ? 'Tre steg: kulan rullar ner för ett plan och upp för ett annat. Ju flackare det andra planet är, desto längre rullar kulan för att nå starthöjden. När planet är vågrätt når den aldrig höjden och rullar vidare i samma fart.'
      : `${n === 1 ? 'Ett steg' : 'Två steg'}: kulan rullar ner för ett plan och upp för ett annat${n === 2 ? '. Ju flackare det andra planet är, desto längre rullar kulan för att nå starthöjden' : ' och når nästan samma höjd'}.`);
    return { svg: svg(440, hojd, s).replace('<svg ', `<svg data-lutande-plan="${n}" `), beskrivning: beskr };
  });

  /* ---------- Omslagsmotiven (Bok.illustration): ett per kapitel, i kapitel.js som illustration ----------
   * Ritade ur musikvideornas omslag (1800-talet/verktyg/bok.py, bara läst) med filmens koordinater och färger:
   * 792 enheter brett, från motivets topp (0) ned till marken (hojd). Omslaget (bok.js) lägger motivet under
   * undertiteln och krymper det på ett smalare omslag. id: ett unikt prefix för gradienter. */
  const OM = { ljusbla: '#96c4ec', koppar: '#ce8250', plan: '#284070', kloss: '#345084', lins: '#121e3e', sken: '#3c6096' };
  const PARTIKEL = { proton: [200, 74, 50], neutron: [150, 157, 168], elektron: [72, 150, 220] };   // bok.py: PROTON …
  const rgb = c => `rgb(${c.map(Math.round).join(',')})`;
  const punkter = l => l.map(p => p.map(f).join(',')).join(' ');
  // En partikel som i filmen (bok.py: kula): en skuggad kula med laddningen som tecken
  function kula(x, y, r, farg, tecken) {
    return `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${rgb(farg)}" stroke="${rgb(farg.map(c => c * 0.6))}" stroke-width="${f(Math.max(1, r * 0.09))}"/>` +
      `<ellipse cx="${f(x - r * 0.32)}" cy="${f(y - r * 0.44)}" rx="${f(r * 0.3)}" ry="${f(r * 0.22)}" fill="${rgb(farg.map(c => c + (255 - c) * 0.5))}"/>` +
      (tecken ? `<text x="${f(x)}" y="${f(y + r * 0.04)}" font-family="EB Garamond" font-weight="600" font-size="${Math.max(10, Math.round(r * 1.25))}" ` +
        `fill="#fff" text-anchor="middle" dominant-baseline="central">${tecken}</text>` : '');
  }
  // En pil med fylld spets (bok.py: _pil)
  function omslagsPil(a, b, farg, w, spets) {
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d;
    const bas = [b[0] - ux * spets, b[1] - uy * spets];
    return `<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(bas[0])}" y2="${f(bas[1])}" stroke="${farg}" stroke-width="${w}"/>` +
      `<polygon points="${punkter([b, [bas[0] - uy * spets * 0.5, bas[1] + ux * spets * 0.5], [bas[0] + uy * spets * 0.5, bas[1] - ux * spets * 0.5]])}" fill="${farg}"/>`;
  }
  // Kolatomen som på filmens omslag (bok.py: atom i closed_book_fysik): kärnans 6 protoner och 6 neutroner där
  // karna_positioner(6, 6, r) lägger dem (uträknat ur filmens kod, i enheter av kulans radie, yttersta först),
  // 2 elektroner i K-skalet och 4 i L-skalet.
  const KOL_KARNA = [[1.2655, -3.4355, 1], [0.9447, 3.4367, 0], [-3.207, 1.1692, 0], [-1.4659, -2.8719, 1], [2.8751, 0.9115, 1],
    [-0.8005, 2.5466, 1], [1.9376, -1.413, 0], [-2.28, -0.5388, 1], [-0.0678, -1.9321, 0], [1.1222, 1.3651, 0], [-1.0132, 0.7931, 0], [0.6892, -0.0308, 1]];
  function kolatom(cx, cy, R, rb, re, linje) {
    const kr = rb * 1.08 * Math.sqrt(11.5) + rb, rk = kr + (R - kr) * 0.46;           // bok.py: karna_radie
    const pa = (r, antal, vrid) => Array.from({ length: antal }, (_, k) => {
      const v = (-90 + vrid + k * 360 / antal) * Math.PI / 180; return [cx + r * Math.cos(v), cy + r * Math.sin(v)]; });
    return [rk, R].map(r => `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="none" stroke="${OM.ljusbla}" stroke-width="${linje}"/>`).join('') +
      KOL_KARNA.map(([x, y, p]) => kula(cx + x * rb, cy + y * rb, rb, p ? PARTIKEL.proton : PARTIKEL.neutron, p ? '+' : null)).join('') +
      [...pa(rk, 2, 90), ...pa(R, 4, 45)].map(([x, y]) => kula(x, y, re, PARTIKEL.elektron, '−')).join('');
  }

  /* Kraft och rörelse (filmens _kraft_och_rorelse, 2026-10-26): en kloss dras uppför ett lutande plan av kraften F
   * (koppar). Klossens tidigare lägen visar rörelsen, små pilar under klossen trycket mot underlaget, och en förstoring
   * av klossen kolatomen (materia). */
  Bok.illustration('kraft-och-rorelse', ({ hojd, id }) => {
    const L = OM.ljusbla, x0 = 0, x1 = 792, topp = 0, yb = hojd;
    const A = [x0 + 76, yb], C = [x1 - 84, topp + 150];
    const lang = Math.hypot(C[0] - A[0], C[1] - A[1]), u = [(C[0] - A[0]) / lang, (C[1] - A[1]) / lang], n = [u[1], -u[0]];
    const p = (s, h) => [A[0] + u[0] * s + n[0] * h, A[1] + u[1] * s + n[1] * h];      // s längs planet, h ovanför det
    const bw = 128, bh = 84, s0 = lang * 0.62;
    const kloss = s => [p(s - bw / 2, 0), p(s + bw / 2, 0), p(s + bw / 2, bh), p(s - bw / 2, bh)];
    // ett svagt blått sken bakom motivet (filmen: en suddad ellips; här en radiell toning)
    const sx0 = x0 + 90, sy0 = topp + 60, sx1 = x1 - 60, sy1 = yb + 40;
    let s = `<defs><radialGradient id="${id}-sken"><stop offset="0" stop-color="${OM.sken}" stop-opacity=".18"/>` +
      `<stop offset=".62" stop-color="${OM.sken}" stop-opacity=".15"/><stop offset="1" stop-color="${OM.sken}" stop-opacity="0"/></radialGradient></defs>` +
      `<ellipse class="omslag-sken" cx="${f((sx0 + sx1) / 2)}" cy="${f((sy0 + sy1) / 2)}" rx="${f((sx1 - sx0) / 2 + 70)}" ry="${f((sy1 - sy0) / 2 + 70)}" fill="url(#${id}-sken)"/>`;
    // det lutande planet och marken, med streck under marken
    s += `<polygon points="${punkter([A, [C[0], yb], C])}" fill="${OM.plan}" opacity=".75"/>`;
    let streck = '';
    for (let x = x0 + 50; x < x1 - 40; x += 22) streck += `M${x} ${f(yb + 2)}L${x - 14} ${f(yb + 16)}`;
    s += `<g stroke="${L}" fill="none" opacity=".85"><polygon points="${punkter([A, C, [C[0], yb]])}" stroke-width="2.2"/>` +
      `<line x1="${x0 + 40}" y1="${f(yb)}" x2="${x1 - 40}" y2="${f(yb)}" stroke-width="2.2"/><path d="${streck}" stroke-width="1.2"/></g>`;
    // rörelsen: klossens tidigare lägen, allt svagare bakåt
    [[2, 0.3], [1, 0.52]].forEach(([k, a]) => { s += `<polygon points="${punkter(kloss(s0 - k * 118))}" fill="none" stroke="${L}" stroke-width="1.6" opacity="${a}"/>`; });
    // trycket: små pilar från klossen in mot underlaget
    s += `<g opacity=".9">${[-0.36, -0.12, 0.12, 0.36].map(t => omslagsPil(p(s0 + t * bw, -4), p(s0 + t * bw, -36), L, 1.8, 10)).join('')}</g>`;
    // klossen och kraften F, som drar den uppför planet
    const fp = p(s0 + bw / 2 + 120, bh / 2 + 40);
    s += `<polygon points="${punkter(kloss(s0))}" fill="${OM.kloss}" stroke="${OM.koppar}" stroke-width="3"/>` +
      omslagsPil(p(s0 + bw / 2 + 4, bh / 2), p(s0 + bw / 2 + 170, bh / 2), OM.koppar, 6, 26) +
      `<text x="${f(fp[0])}" y="${f(fp[1])}" font-family="Marcellus" font-size="44" fill="${OM.koppar}" text-anchor="middle" dominant-baseline="central">F</text>`;
    // förstoringen: en lins på klossen och kolatomen i en cirkel ovanför planet
    const q = p(s0 - bw * 0.18, bh * 0.6), rq = 15, Z = [x0 + 190, topp + 120], RZ = 104;
    const dx = Z[0] - q[0], dy = Z[1] - q[1], d = Math.hypot(dx, dy), vx = -dy / d, vy = dx / d;
    s += `<g stroke="${L}" stroke-width="1.4" opacity=".55">` + [1, -1].map(t =>
      `<line x1="${f(q[0] + vx * rq * t)}" y1="${f(q[1] + vy * rq * t)}" x2="${f(Z[0] + vx * RZ * t)}" y2="${f(Z[1] + vy * RZ * t)}"/>`).join('') + '</g>';
    s += `<circle cx="${Z[0]}" cy="${Z[1]}" r="${RZ}" fill="${OM.lins}" stroke="${L}" stroke-width="2.2"/>` +
      `<circle cx="${f(q[0])}" cy="${f(q[1])}" r="${rq}" fill="none" stroke="${L}" stroke-width="2"/>` + kolatom(Z[0], Z[1], RZ - 22, 9, 7.5, 1.6);
    return s;
  });

  /* Materia och universum (arbetsorder 9, 2026-11-07; filmerna har inget omslag för kapitlet): solen nere till
   * vänster, planeternas banor runt den och planeterna på dem, och – som på Kraft och rörelse – en lins på jorden och
   * en förstoring med kolatomen (materia). Samma färger och samma sken som Kraft och rörelse. */
  Bok.illustration('materia-och-universum', ({ hojd, id }) => {
    const L = OM.ljusbla, x0 = 0, x1 = 792, topp = 0, yb = hojd;
    const S = [x0 + 130, yb - 92], RS = 88;                                    // solen (innanför ramen, ovanför upphovet)
    const sx0 = x0 + 90, sy0 = topp + 60, sx1 = x1 - 60, sy1 = yb + 40;
    let s = `<defs><radialGradient id="${id}-sken"><stop offset="0" stop-color="${OM.sken}" stop-opacity=".18"/>` +
      `<stop offset=".62" stop-color="${OM.sken}" stop-opacity=".15"/><stop offset="1" stop-color="${OM.sken}" stop-opacity="0"/></radialGradient>` +
      `<radialGradient id="${id}-sol" cx=".42" cy=".4"><stop offset="0" stop-color="#f3c98e"/><stop offset=".55" stop-color="${OM.koppar}"/>` +
      `<stop offset="1" stop-color="#a8613a"/></radialGradient></defs>` +
      `<ellipse class="omslag-sken" cx="${f((sx0 + sx1) / 2)}" cy="${f((sy0 + sy1) / 2)}" rx="${f((sx1 - sx0) / 2 + 70)}" ry="${f((sy1 - sy0) / 2 + 70)}" fill="url(#${id}-sken)"/>`;
    // stjärnorna: små prickar på fasta platser
    const STJ = [[150, 40], [260, 22], [330, 70], [420, 30], [500, 58], [600, 20], [700, 48], [740, 140], [560, 120], [460, 150],
      [380, 200], [640, 230], [720, 300], [300, 260], [210, 150], [120, 110], [520, 300], [430, 260]];
    s += `<g fill="${L}">${STJ.filter(([, y]) => y < yb - 40).map(([x, y], k) => `<circle cx="${x}" cy="${y}" r="${k % 3 ? 1.6 : 2.4}" opacity="${k % 2 ? .55 : .8}"/>`).join('')}</g>`;
    // banorna: ellipser runt solen, tillplattade (sedda snett), bara den del som står inom motivets ruta (de större
    // banorna når utanför den: utan att klippas skulle de gå ut över ramen och ned i upphovet)
    const BANOR = [200, 290, 390, 510, 640, 770], K = 0.34, ruta = [x0 + 40, x1 - 40, topp + 4, yb];
    const bage = r => { let d = '', pa = false;
      for (let g = 0; g <= 360; g += 1.5) { const v = g * Math.PI / 180, x = S[0] + r * Math.cos(v), y = S[1] - r * K * Math.sin(v);
        if (x >= ruta[0] && x <= ruta[1] && y >= ruta[2] && y <= ruta[3]) { d += (pa ? 'L' : 'M') + f(x) + ' ' + f(y); pa = true; } else pa = false; }
      return d; };
    s += `<path d="${BANOR.map(bage).join('')}" fill="none" stroke="${L}" stroke-width="1.6" opacity=".5"/>`;
    // planeterna på banorna (vinkeln uppåt höger), jorden på den tredje
    const pa = (r, v) => [S[0] + r * Math.cos(v * Math.PI / 180), S[1] - r * K * Math.sin(v * Math.PI / 180)];
    // Merkurius, Venus, Mars och Jupiter (jorden ritas för sig nedan); Jupiter högt på sin bana, fritt från förstoringen
    const PLANETER = [[0, 62, 7, '#b9a58e'], [1, 48, 10, '#e2c48a'], [3, -8, 9, '#c8714a'], [4, 72, 22, '#d6b083']];
    PLANETER.forEach(([b, v, r, farg]) => { const [x, y] = pa(BANOR[b], v); s += `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${farg}" stroke="${L}" stroke-width="1.2" opacity=".95"/>`; });
    const J = pa(BANOR[2], 40), rj = 12;
    s += `<circle cx="${f(J[0])}" cy="${f(J[1])}" r="${rj}" fill="#4a86c4" stroke="${L}" stroke-width="1.6"/>` +
      `<path d="M${f(J[0] - 7)} ${f(J[1] - 3)} q4 -6 9 -2 q2 4 -3 6 z" fill="#7fb07a" opacity=".85"/>`;
    // solen
    s += `<circle cx="${S[0]}" cy="${S[1]}" r="${RS}" fill="url(#${id}-sol)" stroke="${OM.koppar}" stroke-width="3"/>`;
    // förstoringen: en lins på jorden och kolatomen i en cirkel uppe till höger
    const rq = 21, Z = [x1 - 170, topp + 130], RZ = 104;
    const dx = Z[0] - J[0], dy = Z[1] - J[1], d = Math.hypot(dx, dy), vx = -dy / d, vy = dx / d;
    s += `<g stroke="${L}" stroke-width="1.4" opacity=".55">` + [1, -1].map(t =>
      `<line x1="${f(J[0] + vx * rq * t)}" y1="${f(J[1] + vy * rq * t)}" x2="${f(Z[0] + vx * RZ * t)}" y2="${f(Z[1] + vy * RZ * t)}"/>`).join('') + '</g>';
    s += `<circle cx="${Z[0]}" cy="${Z[1]}" r="${RZ}" fill="${OM.lins}" stroke="${L}" stroke-width="2.2"/>` +
      `<circle cx="${f(J[0])}" cy="${f(J[1])}" r="${rq}" fill="none" stroke="${L}" stroke-width="2"/>` + kolatom(Z[0], Z[1], RZ - 22, 9, 7.5, 1.6);
    return s;
  });

  /* Ljud och ljus (kapitel 2, arbetsorder 33, 2026-11-21; ett nytt motiv, kräver Joachims godkännande): en högtalare
   * nere till vänster med ljudvågorna som bågar åt höger, ett prisma till höger där en ljusstråle delas i regnbågens
   * färger, och – som på de andra omslagen – en lins på en ljudvåg och en förstoring med luftens molekyler, täta i
   * förtätningarna och glesa i förtunningarna. Samma färger och samma sken som Kraft och rörelse. */
  Bok.illustration('ljud-och-ljus', ({ hojd, id }) => {
    const L = OM.ljusbla, x0 = 0, x1 = 792, topp = 0, yb = hojd;
    const sx0 = x0 + 90, sy0 = topp + 60, sx1 = x1 - 60, sy1 = yb + 40;
    let s = `<defs><radialGradient id="${id}-sken"><stop offset="0" stop-color="${OM.sken}" stop-opacity=".18"/>` +
      `<stop offset=".62" stop-color="${OM.sken}" stop-opacity=".15"/><stop offset="1" stop-color="${OM.sken}" stop-opacity="0"/></radialGradient></defs>` +
      `<ellipse class="omslag-sken" cx="${f((sx0 + sx1) / 2)}" cy="${f((sy0 + sy1) / 2)}" rx="${f((sx1 - sx0) / 2 + 70)}" ry="${f((sy1 - sy0) / 2 + 70)}" fill="url(#${id}-sken)"/>`;
    // högtalaren och ljudvågorna (bågar runt membranet)
    const H = [x0 + 110, yb - 120];
    s += `<rect x="${H[0] - 40}" y="${H[1] - 34}" width="34" height="68" rx="4" fill="${OM.kloss}" stroke="${L}" stroke-width="2.2"/>` +
      `<polygon points="${punkter([[H[0] - 6, H[1] - 30], [H[0] + 40, H[1] - 70], [H[0] + 40, H[1] + 70], [H[0] - 6, H[1] + 30]])}" fill="${OM.plan}" stroke="${L}" stroke-width="2.2"/>`;
    const bagar = [70, 110, 150, 190, 230];
    s += `<g fill="none" stroke="${L}" stroke-linecap="round">` + bagar.map((r, k) => { const v = 0.62;
      return `<path d="M${f(H[0] + 40 + r * Math.cos(-v))} ${f(H[1] + r * Math.sin(-v))} A${r} ${r} 0 0 1 ${f(H[0] + 40 + r * Math.cos(v))} ${f(H[1] + r * Math.sin(v))}" stroke-width="${k % 2 ? 1.6 : 3}" opacity="${f(0.95 - k * 0.12)}"/>`; }).join('') + '</g>';
    // prismat och spektrumet
    const P = [x1 - 230, yb - 110], ps = 92;
    const hor = [[P[0], P[1] - ps * 0.58], [P[0] - ps / 2, P[1] + ps * 0.29], [P[0] + ps / 2, P[1] + ps * 0.29]];
    s += omslagsPil([P[0] - 210, P[1] - 60], [P[0] - 26, P[1] - 14], OM.koppar, 5, 0);
    s += `<polygon points="${punkter(hor)}" fill="${OM.lins}" stroke="${L}" stroke-width="2.4" opacity=".95"/>`;
    ['#e05a4a', '#ee9a3c', '#f2d35a', '#6cc26a', '#5aa0e6', '#8a6ad8'].forEach((c, k) => {
      s += `<line x1="${f(P[0] + 20)}" y1="${f(P[1] - 8)}" x2="${f(x1 - 50)}" y2="${f(P[1] + 10 + k * 22)}" stroke="${c}" stroke-width="5" stroke-linecap="round" opacity=".9"/>`; });
    // förstoringen: en lins på den tredje ljudvågen och luftens molekyler i en cirkel
    const q = [H[0] + 40 + 150 * Math.cos(-0.35), H[1] + 150 * Math.sin(-0.35)], rq = 16, Z = [x0 + 360, topp + 120], RZ = 100;
    const dx = Z[0] - q[0], dy = Z[1] - q[1], d = Math.hypot(dx, dy), vx = -dy / d, vy = dx / d;
    s += `<g stroke="${L}" stroke-width="1.4" opacity=".55">` + [1, -1].map(t =>
      `<line x1="${f(q[0] + vx * rq * t)}" y1="${f(q[1] + vy * rq * t)}" x2="${f(Z[0] + vx * RZ * t)}" y2="${f(Z[1] + vy * RZ * t)}"/>`).join('') + '</g>';
    s += `<circle cx="${Z[0]}" cy="${Z[1]}" r="${RZ}" fill="${OM.lins}" stroke="${L}" stroke-width="2.2"/>` +
      `<circle cx="${f(q[0])}" cy="${f(q[1])}" r="${rq}" fill="none" stroke="${L}" stroke-width="2"/>`;
    const r = slump(9), lam = 80; let pr = '';
    for (let j = -5; j <= 5; j++) for (let x = -RZ; x <= RZ; x += 11) {
      const xe = x + r() * 4, y = j * 16 + r() * 6, xx = xe - 0.9 * lam / (2 * Math.PI) * Math.sin(2 * Math.PI * xe / lam);
      if (xx * xx + y * y < (RZ - 10) * (RZ - 10)) pr += `<circle cx="${f(Z[0] + xx)}" cy="${f(Z[1] + y)}" r="3.4"/>`; }
    s += `<g fill="${L}" opacity=".9">${pr}</g>`;
    return s;
  });

  /* ---------- Rymden (kapitel I Materia och universum, arbetsorder 9, 2026-11-07) ----------
   * Fem figurer där storlek, läge eller riktning bär betydelsen. Varje svg har data-rymd="<figur>", och grinden mäter
   * det som figuren påstår (storlekarna i samma skala, avstånden på linjen, pilarna mot jordens mitt, månens belysta
   * halva och faserna, jordaxelns lutning).
   *   himlakroppar_i_skala  kroppar: [{namn, diameter (km), grupp?}], kant?: {namn, diameter} (en bit av kanten till
   *                         vänster), storst?: diametern för den största kroppen i figuren (enheter)
   *   avstandslinje         kroppar: [{namn, ae}], enhet?: 'AE'|'miljoner km' – prickarna på en linje från solen
   *   jordklot_tyngd        personer?: [{vinkel (grader, 90 = överst), namn?}] (standard: fyra, Sverige och Australien)
   *   manfaser              (inga data) – månen i åtta lägen runt jorden, solljuset från vänster, och ytterringen: så
   *                         ser månen ut från jorden
   *   arstider              lutning?: 23.5 – jorden i fyra lägen runt solen, axeln åt samma håll */
  const RYMD_FARG = { Solen: '#f2c27b', Merkurius: '#b7b0a6', Venus: '#e6cf98', Jorden: '#8fb4d8', Mars: '#d38b62', Jupiter: '#d8b388',
    Saturnus: '#e4d2a2', Uranus: '#a8d4d6', Neptunus: '#7f9fd8' };
  const rymdFarg = n => RYMD_FARG[n] || '#d9d7d0';                     // månar och andra: grå
  const f3 = v => Math.round(v * 1000) / 1000;                         // en radie i skala: tre decimaler (grinden mäter 1 %)
  const textBredd = (s, px = 14.5) => String(s).length * px * 0.47;    // EB Garamond, ungefär
  // en etikett som stannar innanför figuren (0–B)
  const etikett = (x, y, s, B, klass = 'fig-text fig-liten') => {
    const w = textBredd(s) / 2;
    if (x - w < 2) return `<text x="2" y="${f(y)}" class="${klass} fig-vanster">${esc(s)}</text>`;
    if (x + w > B - 2) return `<text x="${B - 2}" y="${f(y)}" class="${klass} fig-hoger">${esc(s)}</text>`;
    return `<text x="${f(x)}" y="${f(y)}" class="${klass} fig-mitt">${esc(s)}</text>`;
  };
  const rymdSvg = (namn, b, h, inne) => svg(b, h, inne).replace('<svg ', `<svg data-rymd="${namn}" `);

  // Himlakropparna i samma skala: cirklarnas diametrar står i samma förhållande som kropparnas. Namnen under, i två rader
  // (varannan), med en tunn linje upp till kroppen; en bit av solens kant till vänster om kant är angiven.
  Bok.figur('himlakroppar_i_skala', d => {
    const K = (d.kroppar || []).filter(x => x && x.namn && x.diameter > 0);
    if (!K.length) fel('himlakroppar_i_skala: kroppar [{namn, diameter}] saknas');
    const B = 440, kant = d.kant, storst = Math.max(...K.map(x => x.diameter));
    const dmax = d.storst || (kant ? 40 : 90), k = dmax / storst;                         // enheter per km
    const radH = 22, y0 = 10 + dmax / 2, yText = y0 + dmax / 2 + 20, H = Math.round(yText + radH + 8);
    let s = '', xStart = 12;
    if (kant) {
      const R = kant.diameter * k / 2, syns = 30;
      s += `<circle class="fig-sol fig-kant" cx="${f(syns - R)}" cy="${f(H / 2)}" r="${f3(R)}" data-d="${kant.diameter}"/>`;
      s += `<text x="4" y="16" class="fig-text fig-liten fig-halo">${esc(kant.namn)}</text>`;
      xStart = syns + 14;
    }
    const behov = K.map(x => Math.max(x.diameter * k, 8)), extra = 14;
    const skiften = K.filter((x, i) => i && (x.grupp || 0) !== (K[i - 1].grupp || 0)).length;
    const luft = Math.max(6, (B - 8 - xStart - behov.reduce((a, b) => a + b, 0) - skiften * extra) / K.length);
    let x = xStart;
    K.forEach((kr, i) => {
      if (i && (kr.grupp || 0) !== (K[i - 1].grupp || 0)) x += extra;
      const cx = x + luft / 2 + behov[i] / 2, r = kr.diameter * k / 2, ty = yText + (i % 2) * radH;
      x += luft + behov[i];
      s += `<line class="fig-skal" x1="${f(cx)}" y1="${f(y0 + Math.max(r, 1) + 3)}" x2="${f(cx)}" y2="${f(ty - 12)}"/>`;
      s += `<circle class="fig-kropp" cx="${f(cx)}" cy="${f(y0)}" r="${f3(Math.max(r, 0.8))}" fill="${rymdFarg(kr.namn)}" data-d="${kr.diameter}"/>`;
      s += etikett(cx, ty, kr.namn, B);
    });
    const beskr = d.beskrivning || `I samma skala: ${K.map(x => x.namn).join(', ')}${kant ? `, bredvid en bit av kanten på ${kant.namn.toLowerCase()}` : ''}. ` +
      'Storlekarna kan jämföras direkt.';
    return { svg: rymdSvg('himlakroppar_i_skala', B, H, s), beskrivning: beskr };
  });

  // Avstånden från solen på en linje: prickarnas lägen står i proportion till avstånden. Namnen ovanför, åt höger så att
  // de inte krockar (de inre planeterna står tätt), med en tunn linje ned till pricken. Skalan under linjen.
  Bok.figur('avstandslinje', d => {
    const K = (d.kroppar || []).filter(x => x && x.namn && x.ae >= 0);
    if (!K.length) fel('avstandslinje: kroppar [{namn, ae}] saknas');
    const enhet = d.enhet || 'AE', faktor = enhet === 'AE' ? 1 : enhet === 'miljoner km' ? 149.6 : fel('avstandslinje: enhet AE eller miljoner km');
    const B = 440, x0 = 30, x1 = 420, maxAe = Math.max(...K.map(x => x.ae)), k = (x1 - x0) / maxAe;
    const yText = 18, yLinje = 50, H = 106;
    let s = `<line class="fig-bord" x1="${x0}" y1="${yLinje}" x2="${x1 + 8}" y2="${yLinje}"/>`;
    s += `<circle class="fig-sol fig-ae-sol" cx="${x0}" cy="${yLinje}" r="9" data-x0="${x0}" data-k="${k}"/>`;
    s += `<text x="${x0}" y="${yLinje + 27}" class="fig-text fig-liten fig-mitt">Solen</text>`;
    // namnen: från vänster, var och en så långt till höger som behövs för att inte krocka med föregående
    let hogerKant = -Infinity;
    K.forEach(kr => {
      const px = x0 + kr.ae * k, w = textBredd(kr.namn);
      let lx = Math.max(px, hogerKant + 6 + w / 2);
      if (lx + w / 2 > B - 2) lx = B - 2 - w / 2;
      hogerKant = lx + w / 2;
      s += `<line class="fig-skal" x1="${f(px)}" y1="${yLinje - 5}" x2="${f(lx)}" y2="${yText + 5}"/>`;
      s += `<circle class="fig-ae-prick" cx="${f(px)}" cy="${yLinje}" r="4" fill="${rymdFarg(kr.namn)}" data-ae="${kr.ae}"/>`;
      s += `<text x="${f(lx)}" y="${yText}" class="fig-text fig-liten fig-mitt">${esc(kr.namn)}</text>`;
    });
    // skalan: jämna steg i enheten
    const max = maxAe * faktor, rå = max / 5, p = Math.pow(10, Math.floor(Math.log10(rå))), steg = [1, 2, 5, 10].map(m => m * p).find(m => m >= rå);
    for (let v = steg; v <= max + 1e-9; v += steg) {
      const tx = x0 + v / faktor * k;
      s += `<line class="fig-bord" x1="${f(tx)}" y1="${yLinje}" x2="${f(tx)}" y2="${yLinje + 6}"/>`;
      s += `<text x="${f(tx)}" y="${yLinje + 22}" class="fig-text fig-liten fig-mitt fig-dampad">${tal(v)}</text>`;
    }
    s += `<text x="${B - 2}" y="${H - 7}" class="fig-text fig-liten fig-hoger fig-dampad">${esc(enhet)}</text>`;
    const beskr = d.beskrivning || `Avstånden från solen på en linje: ${K.map(x => `${x.namn} ${tal(Math.round(x.ae * faktor * 10) / 10)} ${enhet}`).join(', ')}.`;
    return { svg: rymdSvg('avstandslinje', B, H, s), beskrivning: beskr };
  });

  // Tyngdkraften mot jordens mitt: ett genomskuret jordklot med personer på olika ställen, var och en med fötterna mot
  // jordens mitt och en kraftpil från fötterna in mot mitten.
  Bok.figur('jordklot_tyngd', d => {
    const P = (d.personer || [{ vinkel: 65, namn: 'Sverige' }, { vinkel: 180 }, { vinkel: -115, namn: 'Australien' }, { vinkel: 0 }]);
    const B = 440, cx = 220, cy = 150, R = 92, H = 300, slut = 30;
    let s = `<circle class="fig-jorden" cx="${cx}" cy="${cy}" r="${R}"/>` +
      `<circle class="fig-jord-mantel" cx="${cx}" cy="${cy}" r="${f(R * 0.82)}"/>` +
      `<circle class="fig-jord-karna" cx="${cx}" cy="${cy}" r="${f(R * 0.42)}"/>`;
    P.forEach(p => {
      const a = p.vinkel * Math.PI / 180, ut = [Math.cos(a), -Math.sin(a)], fx = cx + R * ut[0], fy = cy + R * ut[1];
      // personen: fötterna på ytan, huvudet utåt
      s += `<g class="fig-gubbe" transform="translate(${f(fx)} ${f(fy)}) rotate(${f(90 - p.vinkel)}) scale(1.3)">` +
        '<line x1="0" y1="-10" x2="-4.5" y2="0"/><line x1="0" y1="-10" x2="4.5" y2="0"/><line x1="0" y1="-10" x2="0" y2="-22"/>' +
        '<line x1="-6.5" y1="-18" x2="6.5" y2="-18"/><circle cx="0" cy="-26.5" r="4.5"/></g>';
      s += `<g class="fig-tyngd" data-cx="${cx}" data-cy="${cy}">` + pil(fx - ut[0] * 2, fy - ut[1] * 2, cx + ut[0] * slut, cy + ut[1] * slut, 7) + '</g>';
      if (p.namn) {
        // namnet utanför huvudet; rakt uppe eller nere bredvid huvudet (annars går det utanför figuren), och inom figuren
        const rakt = Math.abs(ut[0]) < 0.3, rn = rakt ? R + 36 : R + 52;
        const lx = cx + rn * ut[0] + (rakt ? 16 : 0), ly = Math.min(H - 6, Math.max(16, cy + rn * ut[1] + 5));
        const ank = rakt || ut[0] > 0.3 ? 'fig-vanster' : 'fig-hoger';
        s += `<text x="${f(lx)}" y="${f(ly)}" class="fig-text ${ank}">${esc(p.namn)}</text>`;
      }
    });
    s += `<circle class="fig-prick" cx="${cx}" cy="${cy}" r="3"/>`;
    s += `<text x="${cx + 8}" y="${cy + 26}" class="fig-text fig-liten fig-vanster fig-halo">Jordens mitt</text>`;
    const namn = P.filter(p => p.namn).map(p => p.namn);
    const beskr = d.beskrivning || `Ett genomskuret jordklot med ${P.length} personer på olika ställen${namn.length ? ` (bland annat ${namn.join(' och ')})` : ''}, ` +
      'alla med fötterna mot jorden. Från var och en går en kraftpil in mot jordens mitt: nedåt är alltid mot jordens mitt, var man än står.';
    return { svg: rymdSvg('jordklot_tyngd', B, H, s), beskrivning: beskr };
  });

  // Månens faser: jorden i mitten, solljuset från vänster. Inre ringen: månen i åtta lägen, alltid belyst på den halva
  // som är vänd mot solen. Ytterringen: så ser månen ut från jorden i samma läge (växande: ljuset till höger).
  function fasIkon(X, Y, r, v) {
    const fi = ((v - 180) % 360 + 360) % 360, andel = Math.round((1 - Math.cos(fi * Math.PI / 180)) / 2 * 100) / 100;
    let s = `<g class="fig-mane-sedd" data-vinkel="${v}" data-andel="${andel}"><circle class="fig-mane-mork" cx="${f(X)}" cy="${f(Y)}" r="${r}"/>`;
    if (andel >= 0.995) s += `<circle class="fig-mane-ljus" cx="${f(X)}" cy="${f(Y)}" r="${r}"/>`;
    else if (andel > 0.005) {
      const vaxer = fi < 180, rx = f(r * Math.abs(Math.cos(fi * Math.PI / 180)));
      const top = `${f(X)} ${f(Y - r)}`, bot = `${f(X)} ${f(Y + r)}`;
      // den belysta halvan (höger när den växer), tillbaka längs skuggränsen (en ellips): tunn skära eller mer än halv
      const halv = vaxer ? `M${top} A${r} ${r} 0 0 1 ${bot}` : `M${top} A${r} ${r} 0 0 0 ${bot}`;
      const skara = andel < 0.5, svep = vaxer ? (skara ? 0 : 1) : (skara ? 1 : 0);
      s += `<path class="fig-mane-ljus" d="${halv} A${rx} ${r} 0 0 ${svep} ${top} Z"/>`;
    }
    return s + '</g>';
  }
  Bok.figur('manfaser', d => {
    const B = 440, cx = 250, cy = 134, rB = 64, rY = 108, rm = 10, rs = 11, H = 266;
    let s = [cy - 64, cy, cy + 64].map(y => pil(8, y, 66, y, 7)).join('') + `<text x="8" y="${cy - 78}" class="fig-text fig-liten">Solljus</text>`;
    s += `<circle class="fig-lupp" cx="${cx}" cy="${cy}" r="${rB}"/><circle class="fig-jorden" cx="${cx}" cy="${cy}" r="16"/>`;
    s += `<text x="${cx}" y="${cy + 34}" class="fig-text fig-liten fig-mitt">Jorden</text>`;
    const NAMN = { 180: 'Nymåne', 0: 'Fullmåne', 270: 'Halvmåne', 90: 'Halvmåne' };
    [0, 45, 90, 135, 180, 225, 270, 315].forEach(v => {
      const a = v * Math.PI / 180, x = cx + rB * Math.cos(a), y = cy - rB * Math.sin(a), X = cx + rY * Math.cos(a), Y = cy - rY * Math.sin(a);
      s += `<g class="fig-mane" data-vinkel="${v}"><circle class="fig-mane-mork" cx="${f(x)}" cy="${f(y)}" r="${rm}"/>` +
        `<path class="fig-mane-ljus" d="M${f(x)} ${f(y - rm)} A${rm} ${rm} 0 0 0 ${f(x)} ${f(y + rm)} Z"/></g>`;
      s += fasIkon(X, Y, rs, v);
      if (NAMN[v]) s += v === 180 ? `<text x="${f(X - rs - 6)}" y="${f(Y + 5)}" class="fig-text fig-liten fig-hoger">${NAMN[v]}</text>`
        : `<text x="${f(X + rs + 6)}" y="${f(Y + 5)}" class="fig-text fig-liten fig-vanster">${NAMN[v]}</text>`;
    });
    const beskr = d.beskrivning || 'Månen i åtta lägen runt jorden, med solljuset från vänster. Månen är alltid belyst på den halva som är vänd ' +
      'mot solen. Ytterringen visar hur månen ser ut från jorden i varje läge: nymåne när den står mellan jorden och solen, ' +
      'fullmåne när jorden står mellan solen och månen, och halvmåne däremellan.';
    return { svg: rymdSvg('manfaser', B, H, s), beskrivning: beskr };
  });

  // Årstiderna: solen i mitten, jorden i fyra lägen på banan (sedd snett), axeln lutad lika mycket åt samma håll i alla
  // lägen, natthalvan bort från solen. Där norra halvklotet lutar mot solen är det sommar där, där det lutar bort vinter.
  Bok.figur('arstider', d => {
    const lut = d.lutning != null ? d.lutning : 23.5, t = lut * Math.PI / 180;
    const B = 440, cx = 220, cy = 112, rx = 158, ry = 66, rj = 17, H = 226, n = [Math.sin(t), -Math.cos(t)];   // norr, på skärmen
    let s = `<ellipse class="fig-lupp" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`;
    const jord = v => {
      const a = v * Math.PI / 180, x = cx + rx * Math.cos(a), y = cy - ry * Math.sin(a);
      const ux = (cx - x), uy = (cy - y), ul = Math.hypot(ux, uy) || 1, u = [ux / ul, uy / ul];          // mot solen
      const mork = Array.from({ length: 19 }, (_, i) => { const b = Math.atan2(-u[1], -u[0]) - Math.PI / 2 + i * Math.PI / 18; return f(x + rj * Math.cos(b)) + ',' + f(y + rj * Math.sin(b)); });
      const mot = n[0] * u[0] + n[1] * u[1];       // > 0: norra halvklotet lutar mot solen
      return `<g class="fig-arstid" data-vinkel="${v}" data-lutning="${lut}" data-mot="${f(mot)}"><circle class="fig-jorden" cx="${f(x)}" cy="${f(y)}" r="${rj}"/>` +
        `<polygon class="fig-jorden-natt" points="${mork.join(' ')}"/>` +
        `<line class="fig-axel" x1="${f(x - n[0] * 27)}" y1="${f(y - n[1] * 27)}" x2="${f(x + n[0] * 27)}" y2="${f(y + n[1] * 27)}"/>` +
        `<text x="${f(x + n[0] * 35)}" y="${f(y + n[1] * 35 + 5)}" class="fig-text fig-liten fig-mitt">N</text></g>`;
    };
    s += jord(90);                                                          // bakom solen
    s += `<circle class="fig-sol" cx="${cx}" cy="${cy}" r="24"/><text x="${cx - 28}" y="${cy - 20}" class="fig-text fig-liten fig-hoger fig-halo">Solen</text>`;
    s += [180, 0, 270].map(jord).join('');
    // solljuset mot de två lägena med sommar och vinter
    s += pil(cx - 28, cy, cx - rx + rj + 6, cy, 7) + pil(cx + 28, cy, cx + rx - rj - 6, cy, 7);
    // etiketterna under lägena till vänster och höger, i två rader
    [[180, 'Sommar'], [0, 'Vinter']].forEach(([v, ord]) => {
      const x = cx + rx * Math.cos(v * Math.PI / 180), y = cy + 46;
      s += `<g class="fig-arstid-text" data-vinkel="${v}">` + etikett(x, y, ord, B, 'fig-text fig-hiss-rubrik') + etikett(x, y + 21, 'på norra halvklotet', B) + '</g>';
    });
    const beskr = d.beskrivning || `Jorden i fyra lägen runt solen. Jordaxeln lutar ${tal(lut)} grader åt samma håll i alla lägen. Där norra halvklotet ` +
      'lutar mot solen är det sommar där, och där det lutar bort från solen är det vinter. Avstånden är inte skalenliga.';
    return { svg: rymdSvg('arstider', B, H, s), beskrivning: beskr };
  });
  /* ---------- Diagram och vektorer (Nästa steg, arbetsorder 11, 2026-11-07) ----------
   *   diagram_graf   diagram: [{ rubrik?, x: {storhet, enhet, max, steg?, tal?}, y: {…},
   *                    grafer: [{ punkter: [[x, y], …], kurva?: true }], ytor?: [{ punkter, ton?: 1|2, namn?, etikett?: [x, y] }],
   *                    delta?: [{ fran: [x, y], till: [x, y], dx?: 'Δt', dy?: 'Δv' }] }] (1–3, bredvid varandra)
   *                  Axlar med rutnät (steg: en ruta), storhet och enhet på varje axel, talen var tal:e enhet (utan tal:
   *                  inga tal). Graferna: räta linjer mellan punkterna, eller en mjuk kurva genom dem (kurva: true).
   *                  Punkterna markeras. Ytorna (trianglar, rektanglar) skuggas i två ljusa toner, och Δ-linjerna är
   *                  streckade. Grinden mäter att varje punkt ligger på sin koordinat och att ytorna följer grafen.
   *                  En yta kan ha ett namn (arbetsorder 13: "v₀ · t", "a · t² / 2"), i ytans tyngdpunkt eller vid
   *                  etikett (textens mitt i axlarnas värden). Grinden mäter ytans hörn mot data och att namnet står i ytan.
   *   vektor_rutnat  pilar: [{ dx, dy, namn? }] (rutor; dy uppåt), resultant?: { namn? }, ratVinkel?: true, skala?: text
   *                  Rutat papper; pilarna efter varandra (varje pil börjar där den förra slutar), resultanten från den
   *                  första pilens början till den sista pilens spets. Grinden mäter det. */
  const DIA_TEXT = 19;                       // texten i diagrammen: 19 enheter = minst 14 px i mobilens spalt (328 px)
  Bok.figur('diagram_graf', d => {
    const D = d.diagram || fel('diagram_graf behöver diagram: [{x, y, grafer}]');
    if (!D.length || D.length > 3) fel('diagram_graf: 1–3 diagram');
    const B = 440, n = D.length, mellan = n > 1 ? 18 : 0, pw = (B - mellan * (n - 1)) / n;
    // Varje diagram: plats för rubriken överst, axelns namn ovanför den lodräta axeln, talen till vänster och under
    // (en rubrik kan ha flera rader: ['Konstant', 'hastighet'] – en smal del av figuren)
    const harTal = D.some(x => x.x.tal || x.y.tal), rubriker = D.map(x => [].concat(x.rubrik || [])), nRub = Math.max(...rubriker.map(r => r.length));
    const topp = (nRub ? nRub * (DIA_TEXT + 6) + 12 : 0) + DIA_TEXT + 16, vTal = harTal ? 30 : 6, nedre = (harTal ? DIA_TEXT + 6 : 0) + DIA_TEXT + 10;
    const hojdRutor = Math.max(...D.map(x => x.y.max / (x.y.steg || 1))), breddRutor = Math.max(...D.map(x => x.x.max / (x.x.steg || 1)));
    // Rutorna kvadratiska: samma storlek i alla diagram i figuren
    const ruta = Math.min((pw - vTal - 14) / breddRutor, (n > 1 ? 150 : 200) / hojdRutor);
    const H = Math.ceil(topp + hojdRutor * ruta + nedre);
    let s = '';
    const beskr = [];
    D.forEach((dg, i) => {
      // origo: diagrammet (talen, rutnätet och axelpilen) i mitten av sin del av figuren
      const anvand = vTal + dg.x.max / (dg.x.steg || 1) * ruta + 14;
      const x0 = i * (pw + mellan) + (pw - anvand) / 2 + vTal, y0 = topp + hojdRutor * ruta;
      const sx = ruta / (dg.x.steg || 1), sy = ruta / (dg.y.steg || 1);
      const X = v => x0 + v * sx, Y = v => y0 - v * sy;
      const xs = dg.x.max, ys = dg.y.max;
      // (axlarnas största värden ur data: grinden räknar punkternas lägen ur rutnätet och dem)
      s += `<g class="fig-diagram" data-diagram="${i + 1}" data-xmax="${xs}" data-ymax="${ys}">`;
      // ytorna under graferna
      (dg.ytor || []).forEach((y, j) => { s += `<polygon class="fig-yta fig-yta-${y.ton || 1}" points="${y.punkter.map(([a, b]) => f(X(a)) + ',' + f(Y(b))).join(' ')}" data-yta="${j + 1}" data-punkter="${y.punkter.map(p => p.join(',')).join(' ')}"/>`; });
      // rutnätet
      for (let v = 0; v <= xs + 1e-9; v += dg.x.steg || 1) s += `<line class="fig-rutnat" x1="${f(X(v))}" y1="${f(Y(0))}" x2="${f(X(v))}" y2="${f(Y(ys))}"/>`;
      for (let v = 0; v <= ys + 1e-9; v += dg.y.steg || 1) s += `<line class="fig-rutnat" x1="${f(X(0))}" y1="${f(Y(v))}" x2="${f(X(xs))}" y2="${f(Y(v))}"/>`;
      // axlarna med pilspets, namnen (storhet och enhet) och talen
      s += pil(X(0), Y(0), X(xs) + 12, Y(0), 7, 'fig-axel-pil') + pil(X(0), Y(0), X(0), Y(ys) - 12, 7, 'fig-axel-pil');
      s += `<text x="${f(X(0) + 8)}" y="${f(Y(ys) - 10)}" class="fig-text fig-diagram-axel fig-vanster">${esc(dg.y.storhet)} (${esc(dg.y.enhet)})</text>`;
      s += `<text x="${f(X(xs) + 12)}" y="${f(y0 + (dg.x.tal ? DIA_TEXT + 6 : 0) + DIA_TEXT + 4)}" class="fig-text fig-diagram-axel fig-hoger">${esc(dg.x.storhet)} (${esc(dg.x.enhet)})</text>`;
      if (dg.x.tal) for (let v = 0; v <= xs + 1e-9; v += dg.x.tal) s += `<text x="${f(X(v))}" y="${f(y0 + DIA_TEXT + 2)}" class="fig-text fig-diagram-tal fig-mitt" data-x="${v}">${tal(v)}</text>`;
      if (dg.y.tal) for (let v = dg.y.tal; v <= ys + 1e-9; v += dg.y.tal) s += `<text x="${f(X(0) - 6)}" y="${f(Y(v) + 6)}" class="fig-text fig-diagram-tal fig-hoger" data-y="${v}">${tal(v)}</text>`;
      rubriker[i].forEach((r, k) => { s += `<text x="${f(i * (pw + mellan) + pw / 2)}" y="${DIA_TEXT + 4 + k * (DIA_TEXT + 6)}" class="fig-text fig-diagram-rubrik fig-mitt">${esc(r)}</text>`; });
      // Δ-linjerna (streckade), namnen bredvid
      (dg.delta || []).forEach(dl => {
        const [a, b] = dl.fran, [c, e] = dl.till;
        s += `<line class="fig-delta" x1="${f(X(a))}" y1="${f(Y(b))}" x2="${f(X(c))}" y2="${f(Y(b))}" data-delta="x"/>` +
          `<line class="fig-delta" x1="${f(X(c))}" y1="${f(Y(b))}" x2="${f(X(c))}" y2="${f(Y(e))}" data-delta="y"/>`;
        if (dl.dx) s += `<text x="${f((X(a) + X(c)) / 2)}" y="${f(Y(b) - 7)}" class="fig-text fig-delta-text fig-mitt">${esc(dl.dx)}</text>`;
        if (dl.dy) s += `<text x="${f(X(c) + 7)}" y="${f((Y(b) + Y(e)) / 2 + 6)}" class="fig-text fig-delta-text fig-vanster">${esc(dl.dy)}</text>`;
      });
      // ytornas namn (arbetsorder 13): i ytans tyngdpunkt, eller där etikett anger (textens mitt, i axlarnas värden)
      (dg.ytor || []).forEach((y, j) => {
        if (!y.namn) return;
        const [ex, ey] = y.etikett || [y.punkter.reduce((a, p) => a + p[0], 0) / y.punkter.length, y.punkter.reduce((a, p) => a + p[1], 0) / y.punkter.length];
        s += `<text x="${f(X(ex))}" y="${f(Y(ey) + 6.5)}" class="fig-text fig-yta-namn fig-mitt" data-yta="${j + 1}">${esc(y.namn)}</text>`;
      });
      // graferna och punkterna
      (dg.grafer || []).forEach(g => {
        const P = g.punkter.map(([a, b]) => [X(a), Y(b)]);
        let dd = `M${f(P[0][0])} ${f(P[0][1])}`;
        if (g.kurva && P.length > 2) {
          // en mjuk kurva genom punkterna (Catmull–Rom som Bézierkurvor)
          for (let k = 0; k < P.length - 1; k++) {
            const p0 = P[k - 1] || P[k], p1 = P[k], p2 = P[k + 1], p3 = P[k + 2] || p2;
            dd += ` C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
          }
        } else P.slice(1).forEach(p => { dd += ` L${f(p[0])} ${f(p[1])}`; });
        s += `<path class="fig-graf" d="${dd}" data-punkter="${g.punkter.map(p => p.join(',')).join(' ')}"${g.kurva ? ' data-kurva=""' : ''}/>`;
        g.punkter.forEach(([a, b]) => { s += `<circle class="fig-graf-punkt" cx="${f(X(a))}" cy="${f(Y(b))}" r="3.6" data-x="${a}" data-y="${b}"/>`; });
      });
      s += '</g>';
      beskr.push(`${rubriker[i].length ? rubriker[i].join(' ') + ': ' : ''}ett diagram med ${dg.x.storhet} (${dg.x.enhet}) på den vågräta axeln och ${dg.y.storhet} (${dg.y.enhet}) på den lodräta; ` +
        (dg.grafer || []).map(g => `${g.kurva ? 'en kurva' : 'en graf'} genom ${g.punkter.map(([a, b]) => `(${tal(a)}; ${tal(b)})`).join(', ')}`).join(', ') +
        ((dg.ytor || []).length ? `, med ${dg.ytor.length} skuggade ytor under grafen` +
          (dg.ytor.some(y => y.namn) ? ` (${dg.ytor.filter(y => y.namn).map(y => y.namn).join(' och ')})` : '') : '') + ((dg.delta || []).length ? ' och streckade Δ-linjer' : ''));
    });
    return { svg: svg(B, H, s).replace('<svg ', '<svg data-diagram-graf="' + n + '" '), beskrivning: beskr.join('. ') + '.' };
  });

  Bok.figur('vektor_rutnat', d => {
    const P = d.pilar || fel('vektor_rutnat behöver pilar: [{dx, dy}]');
    if (!P.length) fel('vektor_rutnat: minst en pil');
    // pilarnas lägen i rutor (dy uppåt), och rutnätets utsträckning med en ruta runt om
    const pts = [[0, 0]];
    P.forEach(p => { const [x, y] = pts[pts.length - 1]; pts.push([x + p.dx, y + p.dy]); });
    const minX = Math.min(...pts.map(p => p[0])) - 1, maxX = Math.max(...pts.map(p => p[0])) + 1;
    const minY = Math.min(...pts.map(p => p[1])) - 1, maxY = Math.max(...pts.map(p => p[1])) + 1;
    const nedre = d.skala ? DIA_TEXT + 12 : 4;
    const ruta = Math.min(52, 400 / (maxX - minX), 230 / (maxY - minY));
    const B = 440, bredd = (maxX - minX) * ruta, x0 = (B - bredd) / 2, H = Math.ceil((maxY - minY) * ruta + 8 + nedre);
    const X = v => x0 + (v - minX) * ruta, Y = v => 4 + (maxY - v) * ruta;
    let s = '';
    for (let v = minX; v <= maxX; v++) s += `<line class="fig-rutnat" x1="${f(X(v))}" y1="${f(Y(minY))}" x2="${f(X(v))}" y2="${f(Y(maxY))}"/>`;
    for (let v = minY; v <= maxY; v++) s += `<line class="fig-rutnat" x1="${f(X(minX))}" y1="${f(Y(v))}" x2="${f(X(maxX))}" y2="${f(Y(v))}"/>`;
    // tyngdpunkten: namnen står på den sida av pilen som är bort från den
    const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cy = pts.reduce((a, p) => a + p[1], 0) / pts.length;
    const namn = (a, b, t, klass) => {
      if (!t) return '';
      const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      let nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l;                 // normalen (i rutor, y uppåt)
      if (nx * (mx - cx) + ny * (my - cy) < 0) { nx = -nx; ny = -ny; }
      const tx = X(mx) + nx * 16, ty = Y(my) - ny * 16 + 6;
      const ank = Math.abs(nx) < 0.3 ? 'fig-mitt' : nx > 0 ? 'fig-vanster' : 'fig-hoger';
      return `<text x="${f(tx)}" y="${f(ty)}" class="fig-text fig-vektor-text ${ank} ${klass}">${esc(t)}</text>`;
    };
    // rät vinkel: en liten kvadrat i hörnet mellan två vinkelräta pilar, inåt mot resultanten
    if (d.ratVinkel && P.length >= 2) {
      const [a, b, c] = [pts[0], pts[1], pts[2]];
      const u = [(a[0] - b[0]) / Math.hypot(a[0] - b[0], a[1] - b[1]), (a[1] - b[1]) / Math.hypot(a[0] - b[0], a[1] - b[1])];
      const w = [(c[0] - b[0]) / Math.hypot(c[0] - b[0], c[1] - b[1]), (c[1] - b[1]) / Math.hypot(c[0] - b[0], c[1] - b[1])];
      if (Math.abs(u[0] * w[0] + u[1] * w[1]) < 1e-9) {
        const k = 0.32;
        const q = [[b[0] + u[0] * k, b[1] + u[1] * k], [b[0] + (u[0] + w[0]) * k, b[1] + (u[1] + w[1]) * k], [b[0] + w[0] * k, b[1] + w[1] * k]];
        s += `<polyline class="fig-ratvinkel" points="${q.map(p => f(X(p[0])) + ',' + f(Y(p[1]))).join(' ')}"/>`;
      }
    }
    P.forEach((p, i) => {
      const a = pts[i], b = pts[i + 1];
      s += `<g class="fig-vektor" data-vektor="${i + 1}">${pil(X(a[0]), Y(a[1]), X(b[0]), Y(b[1]), 9)}</g>` + namn(a, b, p.namn, '');
    });
    if (d.resultant) {
      const a = pts[0], b = pts[pts.length - 1];
      s += `<g class="fig-vektor" data-vektor="resultant">${pil(X(a[0]), Y(a[1]), X(b[0]), Y(b[1]), 9, 'fig-resultant')}</g>` + namn(a, b, d.resultant.namn, 'fig-resultant');
    }
    if (d.skala) s += `<text x="${f(X(minX))}" y="${f(Y(minY) + DIA_TEXT + 6)}" class="fig-text fig-vektor-skala fig-vanster">${esc(d.skala)}</text>`;
    const beskr = `Rutat papper${d.skala ? ` (skalan ${d.skala})` : ''}: ` + P.map(p => `en pil ${Math.abs(p.dx) ? Math.abs(p.dx) + ' rutor ' + (p.dx > 0 ? 'åt höger' : 'åt vänster') : ''}${p.dx && p.dy ? ' och ' : ''}${Math.abs(p.dy) ? Math.abs(p.dy) + ' rutor ' + (p.dy > 0 ? 'uppåt' : 'nedåt') : ''}${p.namn ? ' (' + p.namn + ')' : ''}`).join(', ') +
      ', satta efter varandra' + (d.resultant ? `, och resultanten från den första pilens början till den sista pilens spets${d.resultant.namn ? ' (' + d.resultant.namn + ')' : ''}` : '') + (d.ratVinkel ? '; den räta vinkeln är markerad' : '') + '.';
    return { svg: svg(B, H, s).replace('<svg ', '<svg data-vektor-rutnat="' + P.length + '" '), beskrivning: beskr };
  });
  /* ---------- Resulterande kraft på rutat papper (Kraft och rörelse IV A, arbetsorder 12, 2026-11-07) ----------
   *   resultant_rutor  lage: 'steg' | 'vinklar' | 'komposanter'
   *     steg         krafter: [{dx, dy, namn?}, {dx, dy, namn?}] (rutor, dy uppåt), resultant?: {namn?}, rubriker?: [3],
   *                  skala?: text – tre rutor bredvid varandra: 1 båda krafterna från samma punkt, 2 den andra flyttad
   *                  (streckad) till den förstas spets, 3 resultanten (röd) från start till den flyttade pilens spets
   *     vinklar      kraft: 100, vinklar: [0, 45, 90, 180], enhet?: 'N' – två lika stora krafter från samma punkt med
   *                  vinkeln mellan sig, och resultanten (röd); värdet över varje (≈ när det inte är jämnt)
   *     komposanter  kraft: {dx, dy, namn?}, komposanter?: [namn x, namn y], skala?: text – en pil och dess
   *                  komposanter streckade längs rutorna (först åt sidan, sedan uppåt, till pilens spets)
   * Grinden mäter: pilarna börjar och slutar i rutnätets hörn, den flyttade pilen har samma komposanter, resultanten går
   * från start till den sista spetsen (steg); resultantens längd mot det uträknade värdet inom en pixel (vinklar);
   * komposanterna längs rutlinjerna och till pilens spets (komposanter). */
  const RR_TEXT = 19;
  // en rad som ryms i bredden b (EB Garamond, ungefär) – ord för ord
  const radbrytFig = (s, b, px = RR_TEXT) => { const ut = [];
    String(s).split(' ').forEach(o => { const r = ut.length ? ut[ut.length - 1] + ' ' + o : o;
      if (ut.length && r.length * px * 0.47 <= b) ut[ut.length - 1] = r; else ut.push(o); }); return ut; };
  const rrPil = (x1, y1, x2, y2, klass, data) => `<g class="fig-rr-pil ${klass}" ${data}>` +
    (Math.hypot(x2 - x1, y2 - y1) < 1 ? `<circle class="fig-rr-noll" cx="${f(x1)}" cy="${f(y1)}" r="4"/>` : pil(x1, y1, x2, y2, 8, klass)) + '</g>';
  const rrText = (x, y, s, klass = '', ank = 'fig-mitt') => `<text x="${f(x)}" y="${f(y)}" class="fig-text fig-rr-text ${ank} ${klass}">${esc(s)}</text>`;
  // Namnen vid pilarna: för varje namn prövas några lägen runt pilens mitt (kand: [dx, dy], i ordning), och det första
  // som ryms i området [x0, x1, y0, y1] och inte ligger på ett namn som redan står väljs (bredden ungefär, som ovan).
  const RR_RAD = RR_TEXT + 7;                // radavståndet i rubrikerna
  function placera(namn, omr) {
    const satta = [], ut = [];
    const ruta = (x, y, t, ank) => { const w = String(t).length * RR_TEXT * 0.5, x0 = ank === 'fig-vanster' ? x : ank === 'fig-hoger' ? x - w : x - w / 2;
      return [x0, y - RR_TEXT * 0.8, x0 + w, y + RR_TEXT * 0.3]; };
    const krock = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
    namn.filter(n => n.t).forEach(n => {
      const val = n.kand.map(([dx, dy]) => { const ank = dx > 4 ? 'fig-vanster' : dx < -4 ? 'fig-hoger' : 'fig-mitt', x = n.mx + dx, y = n.my + dy;
        return { x, y, ank, r: ruta(x, y, n.t, ank) }; });
      const ok = val.find(v => v.r[0] >= omr[0] && v.r[2] <= omr[1] && v.r[1] >= omr[2] && v.r[3] <= omr[3] && !satta.some(r => krock(r, v.r))) || val[0];
      satta.push(ok.r); ut.push(rrText(ok.x, ok.y, n.t, n.klass, ok.ank));
    });
    return ut.join('');
  }
  const KAND = [[10, 14], [-10, -6], [10, -6], [-10, 14], [0, -10], [0, 26]];
  Bok.figur('resultant_rutor', d => {
    const lage = d.lage || fel('resultant_rutor behöver lage: steg, vinklar eller komposanter');
    const B = 440;
    let s = '', H, beskr;
    if (lage === 'steg') {
      const [F1, F2] = d.krafter || fel('resultant_rutor (steg) behöver krafter: [F1, F2]');
      const R = [F1.dx + F2.dx, F1.dy + F2.dy];
      const rub = d.rubriker || ['1', '2', '3'];
      // rutnätet: från en ruta till vänster om starten till en ruta bortom den längsta spetsen
      const xs = [0, F1.dx, F2.dx, R[0]], ys = [0, F1.dy, F2.dy, R[1]];
      const minX = Math.min(...xs) - 1, maxX = Math.max(...xs) + 3, minY = Math.min(...ys) - 1, maxY = Math.max(...ys) + 1;   // (3: namnen till höger)
      const mellan = 14, pw = (B - 2 * mellan) / 3, ruta = Math.min((pw - 4) / (maxX - minX), 26);
      const rubRader = rub.map(r => radbrytFig(r, pw - 4)), nRub = Math.max(...rubRader.map(r => r.length));
      const topp = nRub * RR_RAD + 8, gh = (maxY - minY) * ruta, nedre = RR_TEXT + 10 + (d.skala ? RR_TEXT + 6 : 0);   // F1:s namn under rutnätet
      H = Math.ceil(topp + gh + nedre);
      [0, 1, 2].forEach(i => {
        const x0 = i * (pw + mellan) + (pw - (maxX - minX) * ruta) / 2;
        const X = v => x0 + (v - minX) * ruta, Y = v => topp + (maxY - v) * ruta;
        s += `<g class="fig-rr-steg" data-steg="${i + 1}" data-ruta="${f(ruta)}" data-origo="${f(X(0))},${f(Y(0))}">`;
        for (let v = minX; v <= maxX; v++) s += `<line class="fig-rutnat" x1="${f(X(v))}" y1="${f(Y(minY))}" x2="${f(X(v))}" y2="${f(Y(maxY))}"/>`;
        for (let v = minY; v <= maxY; v++) s += `<line class="fig-rutnat" x1="${f(X(minX))}" y1="${f(Y(v))}" x2="${f(X(maxX))}" y2="${f(Y(v))}"/>`;
        rubRader[i].forEach((r, k) => { s += rrText(i * (pw + mellan) + pw / 2, RR_TEXT + k * RR_RAD, r, 'fig-rr-rubrik'); });
        const mitt = (a, b) => [(X(a[0]) + X(b[0])) / 2, (Y(a[1]) + Y(b[1])) / 2];
        // F1 från start; F2 från start (steg 1) eller från F1:s spets, streckad (steg 2 och 3); resultanten i steg 3
        s += rrPil(X(0), Y(0), X(F1.dx), Y(F1.dy), 'fig-rr-f1', `data-kraft="1" data-d="${F1.dx},${F1.dy}"`);
        const F2a = i === 0 ? [0, 0] : [F1.dx, F1.dy], F2b = i === 0 ? [F2.dx, F2.dy] : R;
        s += rrPil(X(F2a[0]), Y(F2a[1]), X(F2b[0]), Y(F2b[1]), 'fig-rr-f2' + (i ? ' fig-rr-flyttad' : ''), `data-kraft="2" data-d="${F2.dx},${F2.dy}"${i ? ' data-flyttad=""' : ''}`);
        if (i === 2) s += rrPil(X(0), Y(0), X(R[0]), Y(R[1]), 'fig-rr-resultant', `data-resultant=""`);
        const [m1x, m1y] = mitt([0, 0], [F1.dx, F1.dy]), [m2x, m2y] = mitt(F2a, F2b), [mrx, mry] = mitt([0, 0], R);
        s += placera([
          { t: F1.namn, mx: m1x, my: m1y, klass: 'fig-rr-f1', kand: [[0, 26], [0, -10], ...KAND] },
          i === 2 && d.resultant && { t: d.resultant.namn, mx: mrx, my: mry, klass: 'fig-rr-resultant', kand: [[-6, -12], [0, -14], ...KAND] },
          { t: F2.namn, mx: m2x, my: m2y, klass: 'fig-rr-f2', kand: KAND }
        ].filter(Boolean), [i * (pw + mellan), i * (pw + mellan) + pw, topp - 4, H]);
        s += '</g>';
      });
      if (d.skala) s += rrText(B / 2, H - 6, d.skala, 'fig-rr-skala');
      beskr = `Rutat papper i tre steg${d.skala ? ` (${d.skala})` : ''}. 1: båda krafterna från samma punkt, ${F1.dx} rutor åt höger och ${F2.dx} rutor åt höger och ${F2.dy} uppåt. ` +
        `2: den andra kraften flyttad, utan att vridas, så att den börjar vid spetsen av den första. 3: resultanten från startpunkten till den flyttade pilens spets, ${R[0]} rutor åt höger och ${R[1]} uppåt.`;
    } else if (lage === 'vinklar') {
      const F = d.kraft || 100, V = d.vinklar || [0, 45, 90, 180], enhet = d.enhet || 'N', n = V.length;
      const mellan = 10, pw = (B - mellan * (n - 1)) / n, L = Math.min(pw * 0.42, 52);
      const varden = V.map(v => 2 * F * Math.cos(v * Math.PI / 360));
      const etikett = (v, r) => [`${tal(v)}°`, `${Math.abs(r - Math.round(r)) > 0.05 ? '≈ ' + tal(Math.round(r / 5) * 5) : tal(Math.round(r))} ${enhet}`];
      const topp = 2 * RR_RAD + 12;
      // höjden: den högsta pilen (den andra kraften och resultanten når lika högt: L · sin v) plus marginal
      const upp = Math.max(...V.map(v => L * Math.sin(v * Math.PI / 180))) + 14;
      H = Math.ceil(topp + upp + 18);
      V.forEach((v, i) => {
        // pilarnas utsträckning i sidled (från startpunkten), i mitten av sin del av figuren
        const rad = v * Math.PI / 180, ex = [0, L, L * Math.cos(rad), L + L * Math.cos(rad)];
        const cx = i * (pw + mellan) + pw / 2, ox = cx - (Math.min(...ex) + Math.max(...ex)) / 2, oy = topp + upp;
        const ax = ox + L, ay = oy, bx = ox + L * Math.cos(rad), by = oy - L * Math.sin(rad);
        const rx = ox + (ax - ox) + (bx - ox), ry = oy + (by - oy);
        s += `<g class="fig-rr-vinkel" data-vinkel="${v}" data-kraft="${F}" data-varde="${f(varden[i] * 1000) / 1000}">`;
        s += rrPil(ox, oy, ax, ay, 'fig-rr-f1', 'data-kraft="1"') + rrPil(ox, oy, bx, by, 'fig-rr-f1', 'data-kraft="2"');
        s += rrPil(ox, oy, rx, ry, 'fig-rr-resultant', 'data-resultant=""');
        etikett(v, varden[i]).forEach((t, k) => { s += rrText(cx, RR_TEXT + k * RR_RAD, t, k ? 'fig-rr-resultant fig-rr-varde' : 'fig-rr-rubrik'); });
        s += '</g>';
      });
      beskr = `Två krafter på ${tal(F)} ${enhet} från samma punkt med vinkeln ${V.map(v => tal(v) + '°').join(', ')} mellan sig, och resultanten: ` +
        V.map((v, i) => `${tal(v)}° ger ${etikett(v, varden[i])[1]}`).join(', ') + '.';
    } else if (lage === 'komposanter') {
      const K = d.kraft || fel('resultant_rutor (komposanter) behöver kraft: {dx, dy}');
      const [nx, ny] = d.komposanter || [];
      const minX = Math.min(0, K.dx) - 1, maxX = Math.max(0, K.dx) + 1, minY = Math.min(0, K.dy) - 1, maxY = Math.max(0, K.dy) + 1;
      const ruta = Math.min(40, 380 / (maxX - minX)), bredd = (maxX - minX) * ruta, x0 = (B - bredd) / 2, nedre = d.skala ? RR_TEXT + 14 : 6;
      const gh = (maxY - minY) * ruta; H = Math.ceil(gh + 8 + nedre + RR_TEXT);
      const X = v => x0 + (v - minX) * ruta, Y = v => 4 + (maxY - v) * ruta;
      s += `<g class="fig-rr-komp" data-ruta="${f(ruta)}" data-origo="${f(X(0))},${f(Y(0))}">`;
      for (let v = minX; v <= maxX; v++) s += `<line class="fig-rutnat" x1="${f(X(v))}" y1="${f(Y(minY))}" x2="${f(X(v))}" y2="${f(Y(maxY))}"/>`;
      for (let v = minY; v <= maxY; v++) s += `<line class="fig-rutnat" x1="${f(X(minX))}" y1="${f(Y(v))}" x2="${f(X(maxX))}" y2="${f(Y(v))}"/>`;
      s += `<line class="fig-komposant" data-komposant="x" x1="${f(X(0))}" y1="${f(Y(0))}" x2="${f(X(K.dx))}" y2="${f(Y(0))}"/>` +
        `<line class="fig-komposant" data-komposant="y" x1="${f(X(K.dx))}" y1="${f(Y(0))}" x2="${f(X(K.dx))}" y2="${f(Y(K.dy))}"/>`;
      s += rrPil(X(0), Y(0), X(K.dx), Y(K.dy), 'fig-rr-f1', `data-kraft="1" data-d="${K.dx},${K.dy}"`);
      // namnen: komposanten åt sidan under (eller över) den, komposanten uppåt bredvid den, pilen vid sin mitt
      s += placera([
        { t: nx, mx: (X(0) + X(K.dx)) / 2, my: Y(0), klass: 'fig-rr-komp-text', kand: K.dy >= 0 ? [[0, 24], [0, -8]] : [[0, -8], [0, 24]] },
        { t: ny, mx: X(K.dx), my: (Y(0) + Y(K.dy)) / 2 + 6, klass: 'fig-rr-komp-text', kand: K.dx >= 0 ? [[8, 0], [-8, 0]] : [[-8, 0], [8, 0]] },
        { t: K.namn, mx: (X(0) + X(K.dx)) / 2, my: (Y(0) + Y(K.dy)) / 2, klass: 'fig-rr-f1', kand: [[-6, -10], [6, -10], [0, -14], ...KAND] }
      ], [0, B, 0, H]);
      s += '</g>';
      if (d.skala) s += rrText(X(minX), H - 6, d.skala, 'fig-rr-skala', 'fig-vanster');
      beskr = `En kraft på rutat papper, ${K.dx} rutor åt höger och ${K.dy} uppåt${d.skala ? ` (${d.skala})` : ''}, med komposanterna streckade längs rutorna: först ${K.dx} rutor åt sidan, sedan ${K.dy} uppåt till pilens spets.`;
    } else fel(`resultant_rutor: okänt läge ”${lage}”`);
    return { svg: svg(B, H, s).replace('<svg ', `<svg data-resultant-rutor="${lage}" `), beskrivning: d.beskrivning || beskr };
  });

  /* Kaströrelse (Kraft och rörelse IV C, arbetsorder 16, 2026-11-11). Text 19 enheter (som diagrammen i order 11: minst
   * 14 px i mobilens spalt), kraftpilarna i kraftpilarnas färg. Varje läge skriver sina mått i elementen (data-*), och
   * grinden mäter det figuren påstår i elementen själva.
   *   kastbana, lage 'hoghus':       hojd (m), fart (m/s), g?: 10, steg?: 0,5 (s) – ett hus, en släppt och en vågrätt
   *                                  kastad boll med lägena varje steg, streckade vågräta linjer mellan bollarna
   *   kastbana, lage 'komposanter':  fart (m/s), sekunder?: 3, g?: 10 – ett vågrätt kast med bollens läge varje sekund,
   *                                  en vågrät pil (farten framåt) och en lodrät pil (farten nedåt) vid varje läge
   *   kastbana, lage 'vinklar':      fart (m/s), vinklar?: [30, 45, 60], g?: 10 – banorna från samma punkt, utan luft
   *   kastbana, lage 'hopp':         fart?: 6, vinkel?: 45, g?: 10 – (IV D, arbetsorder 17) en enkel figur i fem lägen i ett hopp,
   *                                  tyngdpunkten som en prick på kastbanan i varje läge, figuren i olika ställning
   * Bollarnas lägen räknas ur fysiken (x = v·t, fallet g·t²/2), inte ritas för hand. */
  const KT = 19;
  const kastText = (x, y, s, k = '') => `<text x="${f(x)}" y="${f(y)}" class="fig-text fig-kast-text ${k}">${esc(s)}</text>`;
  const skraffer = (x1, x2, y) => `<line class="fig-bord" x1="${f(x1)}" y1="${f(y)}" x2="${f(x2)}" y2="${f(y)}"/>` +
    Array.from({ length: Math.floor((x2 - x1) / 20) }, (_, i) => `<line class="fig-skraffer" x1="${f(x1 + 10 + i * 20)}" y1="${f(y + 1)}" x2="${f(x1 + i * 20)}" y2="${f(y + 12)}"/>`).join('');
  Bok.figur('kastbana', d => {
    const lage = d.lage || fel('kastbana behöver lage: hoghus, komposanter, vinklar eller hopp'), g = d.g || 10, B = 440;
    let s = '', H = 0, beskr = '';
    if (lage === 'hoghus') {
      const h = d.hojd || fel('kastbana hoghus behöver hojd'), v = d.fart || fel('kastbana hoghus behöver fart'), dt = d.steg || 0.5;
      const T = Math.sqrt(2 * h / g), tider = [];
      for (let k = 0; k * dt <= T + 1e-9; k++) tider.push(k * dt);
      if (T - tider[tider.length - 1] > 1e-6) tider.push(T);
      const r = 7, husB = 58, x0 = 18 + husB, topp = KT + 16, nedre = 14 + KT + 10;
      const k = Math.min((B - x0 - 2 * r - 26) / (v * T), 250 / h);
      const Y = y => topp + (h - y) * k, xs = x0 + r + 2;
      H = Math.ceil(Y(0) + nedre);
      // huset (med fönster) och marken
      s += `<rect class="fig-hus" x="${18}" y="${topp}" width="${husB}" height="${f(h * k)}"/>`;
      for (let yy = topp + 12; yy < Y(0) - 18; yy += 26) for (const xx of [28, 50]) s += `<rect class="fig-hus-fonster" x="${xx}" y="${f(yy)}" width="12" height="14"/>`;
      s += skraffer(6, B - 6, Y(0));
      // banan för den kastade bollen
      const P = Array.from({ length: 41 }, (_, i) => { const t = T * i / 40; return [xs + v * t * k, Y(h - g * t * t / 2) - r]; });
      s += `<path class="fig-kast-bana" d="M${P.map(p => f(p[0]) + ' ' + f(p[1])).join(' L')}"/>`;
      // de streckade linjerna och bollarna vid varje tidpunkt
      tider.forEach(t => { const y = Y(h - g * t * t / 2) - r, xk = xs + v * t * k;
        if (t > 0) s += `<line class="fig-kast-hojd" x1="${f(xs + r)}" y1="${f(y)}" x2="${f(xk - r)}" y2="${f(y)}" data-t="${t}"/>`;
        s += `<circle class="fig-kast-boll fig-kast-slappt" cx="${f(xs)}" cy="${f(y)}" r="${r}" data-boll="slappt" data-t="${t}"/>`;
        s += `<circle class="fig-kast-boll fig-kast-kastad" cx="${f(xk)}" cy="${f(y)}" r="${r}" data-boll="kastad" data-t="${t}"/>`; });
      s += kastText(xs, Y(0) + 12 + KT, 'släppt', 'fig-mitt') + kastText(xs + v * T * k, Y(0) + 12 + KT, 'kastad', 'fig-mitt');
      s += kastText(18 + husB / 2, topp - 8, tal(h) + ' m', 'fig-mitt');
      beskr = `Ett höghus som är ${tal(h)} m högt. Från taket släpps en boll rakt ned och en annan kastas vågrätt med ${tal(v)} m/s, samtidigt. ` +
        `Bollarna är ritade var ${tal(dt)} sekund: de ligger på samma höjd vid varje tidpunkt, och båda når marken efter ${tal(Math.round(T * 100) / 100)} s, den kastade ${tal(Math.round(v * T * 10) / 10)} m från huset.`;
    } else if (lage === 'komposanter') {
      const v = d.fart || fel('kastbana komposanter behöver fart'), n = d.sekunder || 3;
      const r = 7, vanster = 34, topp = KT + 20;
      const k = Math.min((B - vanster - 40) / (v * n + 0.75 * v), 300 / (g * n * n / 2 + 0.75 * g * n)), kv = 0.75 * k;
      const X = x => vanster + x * k, Y = y => topp + y * k;         // y: fallet nedåt (m)
      H = Math.ceil(Y(g * n * n / 2) + g * n * kv + 14);
      const P = Array.from({ length: 41 }, (_, i) => { const t = n * i / 40; return [X(v * t), Y(g * t * t / 2)]; });
      s += `<path class="fig-kast-bana" d="M${P.map(p => f(p[0]) + ' ' + f(p[1])).join(' L')}"/>`;
      for (let t = 0; t <= n; t++) {
        const x = X(v * t), y = Y(g * t * t / 2), vy = g * t;
        s += `<circle class="fig-kast-boll fig-kast-kastad" cx="${f(x)}" cy="${f(y)}" r="${r}" data-t="${t}"/>`;
        s += `<g class="fig-kast-fart" data-riktning="x" data-t="${t}" data-varde="${v}" data-x1="${f(x)}" data-x2="${f(x + v * kv)}">${pil(x, y, x + v * kv, y, 7, 'fig-kast-vx')}</g>`;
        s += `<g class="fig-kast-fart" data-riktning="y" data-t="${t}" data-varde="${vy}" data-y1="${f(y)}" data-y2="${f(y + vy * kv)}">${vy ? pil(x, y, x, y + vy * kv, 7, 'fig-kast-vy') : ''}</g>`;
        s += kastText(x - r - 6, y + 6, tal(t) + ' s', 'fig-hoger');
      }
      s += kastText(X(0) + v * kv / 2 + 4, Y(0) - 12, 'framåt: lika', 'fig-vanster fig-kast-vx-text');
      s += kastText(X(v * 2) - 10, Y(2 * g) + g * kv + KT, 'nedåt: ökar', 'fig-hoger fig-kast-vy-text');
      beskr = `Ett vågrätt kast med ${tal(v)} m/s. Bollens läge är ritat varje sekund, ${n} sekunder. Vid varje läge visar en vågrät pil farten framåt, som är lika hela tiden, och en lodrät pil farten nedåt, som ökar med ${tal(g)} m/s varje sekund (${Array.from({ length: n + 1 }, (_, t) => tal(g * t)).join(', ')} m/s).`;
    } else if (lage === 'vinklar') {
      const v = d.fart || fel('kastbana vinklar behöver fart'), V = d.vinklar || [30, 45, 60], rad = a => a * Math.PI / 180;
      const R = a => v * v * Math.sin(2 * rad(a)) / g, Hm = a => (v * Math.sin(rad(a))) ** 2 / (2 * g);
      const maxR = Math.max(...V.map(R)), maxH = Math.max(...V.map(Hm)), x0 = 26, topp = KT + 18;
      const k = Math.min((B - x0 - 30) / maxR, 190 / maxH), Y0 = topp + maxH * k;
      H = Math.ceil(Y0 + 22);
      s += skraffer(6, B - 6, Y0);
      V.forEach(a => {
        const T = 2 * v * Math.sin(rad(a)) / g, P = Array.from({ length: 61 }, (_, i) => { const t = T * i / 60; return [x0 + v * Math.cos(rad(a)) * t * k, Y0 - (v * Math.sin(rad(a)) * t - g * t * t / 2) * k]; });
        s += `<path class="fig-kast-bana-v" d="M${P.map(p => f(p[0]) + ' ' + f(p[1])).join(' L')}" data-vinkel="${a}"/>`;
        s += `<circle class="fig-kast-landning" cx="${f(P[60][0])}" cy="${f(Y0)}" r="4" data-vinkel="${a}"/>`;
      });
      // vinklarnas namn: på varje bana, på första stället (från toppen och utåt) där namnet inte ligger på en annan bana
      // eller ett annat namn
      const bana = a => { const T = 2 * v * Math.sin(rad(a)) / g; return t => [x0 + v * Math.cos(rad(a)) * t * T * k, Y0 - (v * Math.sin(rad(a)) * t * T - g * (t * T) ** 2 / 2) * k]; };
      const lagda = [];
      V.forEach(a => {
        const w = (String(a).length + 1) * KT * 0.5 + 4, ovr = V.filter(b => b !== a).map(bana);
        const ledig = ([x, y]) => { const r = [x - w / 2, y - KT, x + w / 2, y + 3];
          return r[1] > 0 && ovr.every(b => Array.from({ length: 121 }, (_, i) => b(i / 120)).every(([px, py]) => px < r[0] - 3 || px > r[2] + 3 || py < r[1] - 3 || py > r[3] + 3)) &&
            lagda.every(q => r[2] < q[0] || r[0] > q[2] || r[3] < q[1] || r[1] > q[3]); };
        const kand = [0.5, 0.42, 0.58, 0.34, 0.66, 0.26, 0.74, 0.18, 0.82].map(t => { const [x, y] = bana(a)(t); return [x, y - 8]; });
        const [lx, ly] = kand.find(ledig) || kand[0];
        lagda.push([lx - w / 2, ly - KT, lx + w / 2, ly + 3]);
        s += kastText(lx, ly, a + '°', 'fig-mitt fig-halo');
      });
      s += `<circle class="fig-kast-start" cx="${x0}" cy="${f(Y0)}" r="4"/>`;
      const bast = V.reduce((a, b) => (R(b) > R(a) ? b : a));
      beskr = `Tre kastbanor från samma punkt med farten ${tal(v)} m/s, utan luftmotstånd: ${V.map(a => a + '°').join(', ')}. ${bast}° landar längst` +
        (V.length === 3 && Math.abs(V[0] + V[2] - 90) < 1e-9 ? `, ${V[0]}° och ${V[2]}° landar på samma ställe, och ${V[2]}° når högst.` : '.');
    } else if (lage === 'hopp') {
      // IV D (arbetsorder 17): en enkel figur i fem lägen i ett hopp – avstamp, uppåt, högst, nedåt, landning – med
      // tyngdpunkten som en prick i varje läge. Prickarna räknas ur kastet (samma tid mellan lägena); figurens
      // ställning ritas runt pricken och ändrar inte banan. Figuren är ritad mindre än i skala.
      const v = d.fart || 6, a = (d.vinkel || 45) * Math.PI / 180, T = 2 * v * Math.sin(a) / g, vx = v * Math.cos(a), vy = v * Math.sin(a);
      const kf = 52, x0 = 44, bredd = B - 2 * x0, k = Math.min(bredd / (vx * T), 120 / (vy * vy / (2 * g)));
      const topp = KT + 26 + 0.75 * kf, Y0 = topp + vy * vy / (2 * g) * k, mark = Y0 + 0.95 * kf;
      H = Math.ceil(mark + 16);
      const X = t => x0 + (bredd - vx * T * k) / 2 + vx * t * k, Y = t => Y0 - (vy * t - g * t * t / 2) * k;
      s += skraffer(6, B - 6, mark);
      const P = Array.from({ length: 41 }, (_, i) => [X(T * i / 40), Y(T * i / 40)]);
      s += `<path class="fig-kast-bana" d="M${P.map(p => f(p[0]) + ' ' + f(p[1])).join(' L')}"/>`;
      // ställningarna (meter från tyngdpunkten, y uppåt): huvud, nacke, höft, armar och ben (armbåge/knä, hand/fot)
      const S = [
        { hu: [0.33, 0.62], na: [0.25, 0.45], ho: [0, -0.12], ar: [[[0.45, 0.6], [0.6, 0.78]], [[0.02, 0.18], [-0.16, 0.02]]], be: [[[-0.15, -0.52], [-0.32, -0.95]], [[0.3, -0.32], [0.24, -0.76]]] },
        { hu: [0.2, 0.68], na: [0.14, 0.5], ho: [0, -0.12], ar: [[[0.28, 0.76], [0.38, 1.0]], [[0.04, 0.76], [0.14, 1.0]]], be: [[[-0.1, -0.52], [-0.36, -0.9]], [[0.16, -0.46], [0.0, -0.86]]] },
        { hu: [0.08, 0.68], na: [0.05, 0.5], ho: [0, -0.12], ar: [[[0.3, 0.36], [0.5, 0.3]], [[0.25, 0.3], [0.45, 0.24]]], be: [[[0.36, -0.08], [0.26, -0.5]], [[0.3, -0.14], [0.2, -0.56]]] },
        { hu: [-0.05, 0.68], na: [-0.04, 0.5], ho: [0, -0.12], ar: [[[0.24, 0.26], [0.5, 0.12]], [[0.2, 0.2], [0.46, 0.06]]], be: [[[0.4, -0.2], [0.76, -0.44]], [[0.35, -0.26], [0.7, -0.5]]] },
        { hu: [0.3, 0.6], na: [0.2, 0.44], ho: [0, -0.12], ar: [[[0.44, 0.4], [0.7, 0.42]], [[0.4, 0.34], [0.66, 0.36]]], be: [[[0.36, -0.46], [0.3, -0.95]], [[0.3, -0.5], [0.18, -0.95]]] }
      ];
      S.forEach((st, i) => {
        const t = T * i / 4, cx = X(t), cy = Y(t), p = q => f(cx + q[0] * kf) + ' ' + f(cy - q[1] * kf);
        let fig = `<path class="fig-hopp-kropp" d="M${p(st.na)} L${p(st.ho)}"/>`;
        st.ar.forEach(([e, h]) => { fig += `<path class="fig-hopp-lem" d="M${p(st.na)} L${p(e)} L${p(h)}"/>`; });
        st.be.forEach(([kn, fo]) => { fig += `<path class="fig-hopp-lem" d="M${p(st.ho)} L${p(kn)} L${p(fo)}"/>`; });
        fig += `<circle class="fig-hopp-huvud" cx="${f(cx + st.hu[0] * kf)}" cy="${f(cy - st.hu[1] * kf)}" r="${f(0.12 * kf)}"/>`;
        s += `<g class="fig-hopp-figur" data-t="${tal(Math.round(t * 1000) / 1000)}">${fig}</g>`;
        s += `<circle class="fig-tyngdpunkt fig-hopp-tp" cx="${f(cx)}" cy="${f(cy)}" r="5" data-t="${Math.round(t * 1000) / 1000}"/>`;
      });
      s += kastText(10, KT + 4, 'tyngdpunktens bana', 'fig-vanster fig-kast-vx-text');
      beskr = `Ett hopp i fem lägen med samma tid mellan: avstamp, på väg upp, högst upp, på väg ned och landning. Pricken är tyngdpunkten. ` +
        'Den följer en kastbana (streckad), fast armar och ben har olika ställning i varje läge.';
    } else fel('kastbana: okänt läge ”' + lage + '”');
    return { svg: svg(B, H, s).replace('<svg ', `<svg data-kastbana="${lage}" `), beskrivning: d.beskrivning || beskr };
  });

  /* Cirkelrörelse (IV C, arbetsorder 16), sedd uppifrån:
   *   lage 'snore': radie?, vinkel? (grader, bollen i snöret), slapp? (grader, där snöret släpps) – en boll som snurras i
   *                 ett snöre runt mitten (moturs): snöret och kraftpilen in mot mitten, och där snöret släpps bollen med
   *                 sin fortsatta raka bana längs tangenten (streckad pil)
   *   lage 'bil':   radie?, vinkel? – en bil i en kurva (moturs): friktionen från vägen in mot kurvans mitt, och en
   *                 streckad rak linje längs tangenten för vart bilen tar vägen om friktionen inte räcker
   * Vinklar räknas moturs från höger (matematikens). Grinden mäter att kraftpilen pekar mot mitten och att den raka
   * banan är vinkelrät mot radien där den börjar. */
  Bok.figur('cirkelrorelse', d => {
    const lage = d.lage || fel('cirkelrorelse behöver lage: snore eller bil'), B = 440, rad = a => a * Math.PI / 180;
    let s = '', H, beskr, nedersta = 0;
    const P = (C, R, a) => [C[0] + R * Math.cos(rad(a)), C[1] - R * Math.sin(rad(a))];
    const tangent = (a) => [-Math.sin(rad(a)), -Math.cos(rad(a))];          // moturs, i skärmens koordinater
    const kraft = (C, p, L, namn, tx, klass = '') => {
      const dx = C[0] - p[0], dy = C[1] - p[1], l = Math.hypot(dx, dy), e = [p[0] + dx / l * L, p[1] + dy / l * L];
      // utan tx: namnet vid pilens mitt, vinkelrätt ut från pilen (uppåt, eller åt höger om pilen är vågrät)
      let n = [-dy / l, dx / l]; if (n[1] > 0.2 || (Math.abs(n[1]) <= 0.2 && n[0] < 0)) n = [-n[0], -n[1]];
      return `<g class="fig-cirkel-kraft" data-cx="${f(C[0])}" data-cy="${f(C[1])}">${pil(p[0], p[1], e[0], e[1], 8)}</g>` +
        (tx ? kastText(tx[0], tx[1], namn, 'fig-kast-pil-text ' + klass) : etikett((p[0] + e[0]) / 2, (p[1] + e[1]) / 2, namn, n[0], n[1], 'fig-kast-pil-text ' + klass));
    };
    // en etikett vid punkten (x, y), förskjuten åt (ux, uy): förankrad efter riktningen och flyttad in i figuren om den
    // skulle gå utanför (bredden uppskattad i överkant)
    const etikett = (x, y, namn, ux, uy, klass = '', fore = null) => {
      const w = namn.length * KT * 0.45;
      let anc = ux > 0.35 ? 'fig-vanster' : ux < -0.35 ? 'fig-hoger' : 'fig-mitt';
      // ryms den inte bredvid punkten står den över eller under den i stället – vid en pilspets på den sida pilen pekar åt
      if ((anc === 'fig-vanster' && x + ux * 12 + w > B - 4) || (anc === 'fig-hoger' && x + ux * 12 - w < 4)) { ux = 0; uy = (fore ? fore[1] : uy) < 0 ? -1 : 1; anc = 'fig-mitt'; }
      x += ux * 12; y += uy * 12 + (uy > 0.35 ? KT * 0.75 : uy < -0.35 ? 0 : KT * 0.35);
      if (anc === 'fig-vanster') x = Math.min(x, B - 4 - w); else if (anc === 'fig-hoger') x = Math.max(x, 4 + w); else x = Math.max(4 + w / 2, Math.min(B - 4 - w / 2, x));
      y = Math.max(KT, y); nedersta = Math.max(nedersta, y + 6);
      return kastText(x, y, namn, anc + ' ' + klass); };
    const ut = (C, p) => { const dx = p[0] - C[0], dy = p[1] - C[1], l = Math.hypot(dx, dy); return [dx / l, dy / l]; };
    const rakt = (C, p, a, L, namn) => { const t = tangent(a), e = [p[0] + t[0] * L, p[1] + t[1] * L], u = ut(C, e);
      return `<g class="fig-cirkel-tangent" data-cx="${f(C[0])}" data-cy="${f(C[1])}" data-bx="${f(p[0])}" data-by="${f(p[1])}">${pil(p[0], p[1], e[0], e[1], 8, 'fig-tangent')}</g>` +
        etikett(e[0], e[1], namn, u[0], u[1], 'fig-halo', t); };
    if (lage === 'snore') {
      const R = d.radie || 105, a = d.vinkel != null ? d.vinkel : 40, b = d.slapp != null ? d.slapp : 200, C = [220, 40 + R + 20];
      H = Math.ceil(C[1] + R + 40);
      s += `<circle class="fig-cirkel-bana" cx="${C[0]}" cy="${f(C[1])}" r="${R}"/>`;
      // rotationsriktningen: en kort båge med pilspets på banan, en bit före bollen
      const b1 = P(C, R, a - 52), b2 = P(C, R, a - 22);
      s += `<path class="fig-pil fig-cirkel-riktning" d="M${f(b1[0])} ${f(b1[1])} A${R} ${R} 0 0 0 ${f(b2[0])} ${f(b2[1])}"/>`;
      const tr = tangent(a - 22);
      s += `<polygon class="fig-pilspets fig-cirkel-riktning" points="${f(b2[0] + tr[0] * 9)},${f(b2[1] + tr[1] * 9)} ${f(b2[0] - tr[1] * 5)},${f(b2[1] + tr[0] * 5)} ${f(b2[0] + tr[1] * 5)},${f(b2[1] - tr[0] * 5)}"/>`;
      s += `<circle class="fig-cirkel-mitt" cx="${C[0]}" cy="${f(C[1])}" r="4"/>` + kastText(C[0], C[1] + KT + 8, 'mitten', 'fig-mitt');
      const p = P(C, R, a), q = P(C, R, b);
      s += `<line class="fig-snore" x1="${C[0]}" y1="${f(C[1])}" x2="${f(p[0])}" y2="${f(p[1])}"/>`;
      s += kraft(C, p, R * 0.55, 'snörets kraft', null, 'fig-halo');
      s += `<circle class="fig-kast-boll fig-kast-kastad" cx="${f(p[0])}" cy="${f(p[1])}" r="9"/>`;
      s += `<circle class="fig-kast-boll fig-kast-slappt" cx="${f(q[0])}" cy="${f(q[1])}" r="9"/>`;
      s += rakt(C, q, b, R * 0.95, 'snöret släpps');
      H = Math.max(H, Math.ceil(nedersta));
      beskr = d.beskrivning || 'En boll som snurras runt i ett snöre, sedd uppifrån. Snöret drar bollen in mot mitten: kraftpilen pekar mot cirkelns mitt. Där snöret släpps fortsätter bollen rakt fram längs en tangent, inte utåt från mitten.';
    } else if (lage === 'bil') {
      const R = d.radie || 150, a = d.vinkel != null ? d.vinkel : 62, w = 40, C = [210, 46 + R + w / 2 + 26];
      H = Math.ceil(C[1] + KT + 16);
      const a0 = 12, a1 = 168, arc = (r) => { const p0 = P(C, r, a0), p1 = P(C, r, a1); return `M${f(p0[0])} ${f(p0[1])} A${r} ${r} 0 0 0 ${f(p1[0])} ${f(p1[1])}`; };
      s += `<path class="fig-vag" d="${arc(R + w / 2)} L${f(P(C, R - w / 2, a1)[0])} ${f(P(C, R - w / 2, a1)[1])} A${R - w / 2} ${R - w / 2} 0 0 1 ${f(P(C, R - w / 2, a0)[0])} ${f(P(C, R - w / 2, a0)[1])} Z"/>`;
      s += `<path class="fig-vag-mitt" d="${arc(R)}"/>`;
      s += `<path class="fig-cirkel-mittkors" d="M${C[0] - 6} ${f(C[1])} L${C[0] + 6} ${f(C[1])} M${C[0]} ${f(C[1] - 6)} L${C[0]} ${f(C[1] + 6)}"/>` + kastText(C[0], C[1] + KT + 6, 'kurvans mitt', 'fig-mitt');
      const p = P(C, R, a), t = tangent(a), ang = Math.atan2(t[1], t[0]) * 180 / Math.PI;
      s += kraft(C, p, R * 0.42, 'friktion från vägen', [C[0], C[1] - R * 0.3], 'fig-mitt');
      s += rakt(C, p, a, R * 0.8, 'utan friktion: rakt fram');
      s += `<g class="fig-bil" transform="translate(${f(p[0])} ${f(p[1])}) rotate(${f(ang)})"><rect x="-17" y="-9" width="34" height="18" rx="4"/><rect class="fig-bil-ruta" x="2" y="-6" width="9" height="12" rx="2"/></g>`;
      H = Math.max(H, Math.ceil(nedersta));
      beskr = d.beskrivning || 'En bil i en kurva, sedd uppifrån. Friktionen från vägen drar bilen in mot kurvans mitt. Om friktionen inte räcker fortsätter bilen rakt fram längs tangenten, den streckade linjen.';
    } else fel('cirkelrorelse: okänt läge ”' + lage + '”');
    return { svg: svg(B, H, s).replace('<svg ', `<svg data-cirkelrorelse="${lage}" `), beskrivning: d.beskrivning || beskr };
  });
  /* Stabilitet (IV D, arbetsorder 17): tyngdpunkt, lodlinje och stödyta, i ett eller flera lägen bredvid varandra.
   *   lage 'lada':     bredd?: 2, hojd?: 3, vinklar?: [0, 15, 45] – en låda per vinkel, lutad åt höger runt sin högra
   *                    nedre kant; tyngdpunkten i lådans mitt och en streckad lodlinje ned till marken. Under varje låda
   *                    vad som händer: står rakt, faller tillbaka eller välter (räknat ur var lodlinjen träffar).
   *   lage 'fordon':   vinkel?: 30, fordon?: [{namn, sparvidd (m), tpHojd (m), hojd (m), form: 'racer' | 'last'}] –
   *                    fordonen bakifrån, lutade runt det högra hjulet; stödytan är sträckan mellan hjulen
   *   lage 'hojdhopp': ribba?: 2 (m) – en höjdhoppare i bågform (ryggen först) över ribban; tyngdpunkten räknad ur
   *                    kroppens delar (bål och lår, huvud, armar, underben)
   * Stödytan är markerad på marken. Grinden mäter var lodlinjen träffar, att tyngdpunkten ligger i lådans mitt och,
   * i höjdhoppet, att tyngdpunkten är under ribbans överkant och kroppen över den. */
  const vridP = (P, v) => ([x, y]) => [P[0] + x * Math.cos(v) - y * Math.sin(v), P[1] + x * Math.sin(v) + y * Math.cos(v)];
  const hornP = q => q.map(p => f(p[0]) + ',' + f(p[1])).join(' ');
  // en böjd pil runt P (radie R) från vinkeln a1 till a2 (radianer, skärmens): faller tillbaka eller välter
  const stabBage = (P, R, a1, a2, klass) => {
    const p = a => [P[0] + R * Math.cos(a), P[1] + R * Math.sin(a)], e = p(a2), riktn = Math.sign(a2 - a1), t = [-Math.sin(a2) * riktn, Math.cos(a2) * riktn];
    const b = [e[0] - t[0] * 9, e[1] - t[1] * 9];
    return `<path class="fig-pil fig-stab-pil ${klass}" d="M${f(p(a1)[0])} ${f(p(a1)[1])} A${f(R)} ${f(R)} 0 0 ${riktn > 0 ? 1 : 0} ${f(b[0])} ${f(b[1])}"/>` +
      `<polygon class="fig-pilspets fig-stab-pil ${klass}" points="${f(e[0])},${f(e[1])} ${f(b[0] - t[1] * 5)},${f(b[1] + t[0] * 5)} ${f(b[0] + t[1] * 5)},${f(b[1] - t[0] * 5)}"/>`;
  };
  Bok.figur('stabilitet', d => {
    const lage = d.lage || fel('stabilitet behöver lage: lada, fordon eller hojdhopp'), B = 440, rad = a => a * Math.PI / 180;
    let s = '', H, beskr;
    // ett lutat föremål i en panel: hörnen (lokalt, vridpunkten i 0,0, y uppåt negativ), tyngdpunkten och stödytans
    // vänstra ände (lokalt); tillbaka: om lodlinjen träffar stödytan
    const lutat = (P, v, tp, stod) => { const R = vridP(P, v), T = R(tp), S = R(stod);
      return { R, T, ute: T[0] > P[0] + 1e-6, stodyta: [Math.min(S[0], P[0]), Math.max(S[0], P[0])] }; };
    const lod = (T, mark, stodyta) => `<line class="fig-lodlinje" x1="${f(T[0])}" y1="${f(T[1])}" x2="${f(T[0])}" y2="${f(mark)}"/>` +
      `<line class="fig-stodyta" x1="${f(stodyta[0])}" y1="${f(mark)}" x2="${f(stodyta[1])}" y2="${f(mark)}"/>` +
      `<circle class="fig-tyngdpunkt" cx="${f(T[0])}" cy="${f(T[1])}" r="5.5"/>`;
    if (lage === 'lada') {
      const w = d.bredd || 2, h = d.hojd || 3, V = d.vinklar || [0, 15, 45], n = V.length, pb = B / n;
      const ext = V.map(a => [w * Math.cos(rad(a)) + h * Math.sin(rad(a)), w * Math.sin(rad(a)) + h * Math.cos(rad(a))]);
      const k = Math.min((pb - 34) / Math.max(...ext.map(e => e[0])), 180 / Math.max(...ext.map(e => e[1])));
      const topp = KT + 26, mark = topp + Math.max(...ext.map(e => e[1])) * k;
      H = Math.ceil(mark + 12 + KT + 8);
      s += skraffer(6, B - 6, mark);
      const utfall = [];
      V.forEach((a, i) => {
        const v = rad(a), hn = [[0, 0], [-w * k, 0], [-w * k, -h * k], [0, -h * k]];
        const xs = hn.map(vridP([0, 0], v)).map(p => p[0]), P = [pb * (i + 0.5) - (Math.min(...xs) + Math.max(...xs)) / 2, mark];
        const L = lutat(P, v, [-w * k / 2, -h * k / 2], [-w * k, 0]), ord = !a ? 'står rakt' : L.ute ? 'välter' : 'faller tillbaka';
        utfall.push(a + '°: ' + ord);
        let g = `<polygon class="fig-lada" points="${hornP(hn.map(L.R))}"/>` + lod(L.T, mark, L.stodyta);
        if (a) { const topp_ = L.R([-w * k / 2, -h * k]), fi = Math.atan2(topp_[1] - P[1], topp_[0] - P[0]), R = Math.hypot(topp_[0] - P[0], topp_[1] - P[1]) + 12;
          g += L.ute ? stabBage(P, R, fi - 0.12, fi + 0.3, 'fig-stab-valter') : stabBage(P, R, fi + 0.05, fi - 0.3, 'fig-stab-tillbaka'); }
        g += kastText(pb * (i + 0.5), KT + 4, a ? a + '°' : 'rak', 'fig-mitt');
        g += kastText(pb * (i + 0.5), mark + 12 + KT, ord, 'fig-mitt' + (a && L.ute ? ' fig-stab-valter-text' : ''));
        s += `<g class="fig-stab-panel" data-vinkel="${a}" data-utfall="${!a ? 'star' : L.ute ? 'valter' : 'tillbaka'}">${g}</g>`;
      });
      beskr = `En låda (bredd ${tal(w)}, höjd ${tal(h)}) i ${n} lägen: ${utfall.join(', ')}. Tyngdpunkten är i lådans mitt, ` +
        'och den streckade lodlinjen går rakt ned från den. Så länge linjen träffar lådans botten (stödytan) faller lådan tillbaka; hamnar den utanför välter lådan.';
    } else if (lage === 'fordon') {
      const a = d.vinkel != null ? d.vinkel : 30, v = rad(a);
      const F = d.fordon || [{ namn: 'racerbil', sparvidd: 1.8, tpHojd: 0.35, hojd: 0.85, form: 'racer' }, { namn: 'lastbil', sparvidd: 2.0, tpHojd: 2.2, hojd: 3.8, form: 'last' }];
      const n = F.length, pb = B / n;
      const ext = F.map(x => [(x.sparvidd + 0.4) * Math.cos(v) + x.hojd * Math.sin(v), (x.sparvidd + 0.4) * Math.sin(v) + x.hojd * Math.cos(v)]);
      const k = Math.min((pb - 30) / Math.max(...ext.map(e => e[0])), 200 / Math.max(...ext.map(e => e[1])));
      const topp = KT + 22, mark = topp + Math.max(...ext.map(e => e[1])) * k;
      H = Math.ceil(mark + 12 + KT + 8);
      s += skraffer(6, B - 6, mark);
      const utfall = [];
      F.forEach((x, i) => {
        const S = x.sparvidd * k, hj = (x.form === 'last' ? 0.5 : 0.32) * k, hb = (x.form === 'last' ? 0.3 : 0.28) * k;
        const lok = [[0.2 * k, 0], [-S - 0.2 * k, 0], [-S - 0.2 * k, -x.hojd * k], [0.2 * k, -x.hojd * k]];
        const xs = lok.map(vridP([0, 0], v)).map(p => p[0]), P = [pb * (i + 0.5) - (Math.min(...xs) + Math.max(...xs)) / 2, mark];
        const L = lutat(P, v, [-S / 2, -x.tpHojd * k], [-S, 0]), R = L.R, ord = L.ute ? 'välter' : 'står kvar';
        utfall.push(`${x.namn}: ${ord}`);
        const ruta = (x1, y1, x2, y2) => [[x1, y1], [x2, y1], [x2, y2], [x1, y2]].map(R);
        let g = '';
        // karossen: racerbilen låg och bred med en vinge, lastbilen ett högt skåp på ett chassi
        if (x.form === 'last') {
          g += `<polygon class="fig-fordon-chassi" points="${hornP(ruta(-S - 0.05 * k, -0.25 * k, 0.05 * k, -0.85 * k))}"/>`;
          g += `<polygon class="fig-fordon" points="${hornP(ruta(-S - 0.2 * k, -0.85 * k, 0.2 * k, -x.hojd * k))}"/>`;
          g += `<polygon class="fig-fordon-dorr" points="${hornP(ruta(-S / 2 - 0.02 * k, -0.95 * k, -S / 2 + 0.02 * k, -x.hojd * k + 0.1 * k))}"/>`;
        } else {
          g += `<polygon class="fig-fordon" points="${hornP([[-S - 0.2 * k, -0.1 * k], [0.2 * k, -0.1 * k], [0.12 * k, -0.5 * k], [-S / 2 + 0.3 * k, -0.62 * k], [-S / 2 - 0.3 * k, -0.62 * k], [-S - 0.12 * k, -0.5 * k]].map(R))}"/>`;
          g += `<polygon class="fig-fordon-dorr" points="${hornP([[-S / 2 - 0.25 * k, -0.5 * k], [-S / 2 + 0.25 * k, -0.5 * k], [-S / 2 + 0.18 * k, -0.62 * k], [-S / 2 - 0.18 * k, -0.62 * k]].map(R))}"/>`;
          g += `<polygon class="fig-fordon" points="${hornP(ruta(-S / 2 - 0.55 * k, -x.hojd * k, -S / 2 + 0.55 * k, -x.hojd * k + 0.08 * k))}"/>`;
          g += `<polygon class="fig-fordon-chassi" points="${hornP(ruta(-S / 2 - 0.35 * k, -0.62 * k, -S / 2 - 0.27 * k, -x.hojd * k + 0.1 * k))}"/>`;
          g += `<polygon class="fig-fordon-chassi" points="${hornP(ruta(-S / 2 + 0.27 * k, -0.62 * k, -S / 2 + 0.35 * k, -x.hojd * k + 0.1 * k))}"/>`;
        }
        [0, -S].forEach(cx => { const kp = R([cx, 0]);
          g += `<polygon class="fig-hjul" data-kx="${f(kp[0])}" data-ky="${f(kp[1])}" points="${hornP(ruta(cx - hb / 2, 0, cx + hb / 2, -hj))}"/>`; });
        g += lod(L.T, mark, L.stodyta);
        g += kastText(pb * (i + 0.5), KT + 4, x.namn, 'fig-mitt');
        g += kastText(pb * (i + 0.5), mark + 12 + KT, ord, 'fig-mitt' + (L.ute ? ' fig-stab-valter-text' : ''));
        s += `<g class="fig-stab-panel" data-vinkel="${a}" data-utfall="${L.ute ? 'valter' : 'tillbaka'}" data-sparvidd="${x.sparvidd}" data-tp-hojd="${x.tpHojd}">${g}</g>`;
      });
      beskr = `${F.map(x => x.namn[0].toUpperCase() + x.namn.slice(1)).join(' och ')} bakifrån, lutade ${a}° åt höger. Tyngdpunkten är markerad, och den streckade lodlinjen går rakt ned från den. ` +
        `Stödytan är sträckan mellan hjulen. ${utfall.map(u => u[0].toUpperCase() + u.slice(1)).join('. ')}.`;
    } else if (lage === 'hojdhopp') {
      const hb = d.ribba || 2, Rc = 0.62, al = rad(78), k = 150, x0 = B / 2 - 10, botten = hb - 1.15, mark = KT + 20 + (hb + 0.2 - botten) * k;
      const X = x => x0 + x * k, Y = y => mark - (y - botten) * k;
      H = Math.ceil(mark + 14 + KT + 6);
      // kroppen (meter, y uppåt): bål och lår en båge över ribban, huvud och armar till vänster, underbenen till höger
      const yc = hb + 0.13 - Rc, bagP = Array.from({ length: 41 }, (_, i) => { const t = Math.PI / 2 + al - 2 * al * i / 40; return [Rc * Math.cos(t) + 0.04, yc + Rc * Math.sin(t)]; });
      const axel = bagP[4], knä = bagP[40], huvud = [bagP[0][0] - 0.1, bagP[0][1] - 0.1];
      const arm = [[axel[0], axel[1]], [axel[0] - 0.12, axel[1] - 0.3], [axel[0] - 0.06, axel[1] - 0.58]];
      const ben = [[knä[0], knä[1]], [knä[0] + 0.1, knä[1] - 0.42]];
      // tyngdpunkten: bål och lår (68 %) jämnt längs bågen, huvudet 8 %, armarna 10 %, underbenen 14 %
      const langs = (p, m) => { const L = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])), Lt = L.reduce((a, b) => a + b, 0);
        return L.reduce((a, l, i) => [a[0] + (p[i][0] + p[i + 1][0]) / 2 * l / Lt * m, a[1] + (p[i][1] + p[i + 1][1]) / 2 * l / Lt * m], [0, 0]); };
      const delar = [langs(bagP, 0.68), [huvud[0] * 0.08, huvud[1] * 0.08], langs(arm, 0.10), langs(ben, 0.14)];
      const tp = delar.reduce((a, p) => [a[0] + p[0], a[1] + p[1]], [0, 0]);
      // bara överdelen av stången
      s += `<line class="fig-stang" x1="${f(X(0))}" y1="${f(mark)}" x2="${f(X(0))}" y2="${f(Y(hb) + 6)}"/>`;
      const vag = p => 'M' + p.map(q => f(X(q[0])) + ' ' + f(Y(q[1]))).join(' L');
      s += `<path class="fig-kropp" d="${vag(bagP)}"/><path class="fig-kropp fig-lem" d="${vag(arm)}"/><path class="fig-kropp fig-lem" d="${vag(ben)}"/>`;
      s += `<circle class="fig-huvud" cx="${f(X(huvud[0]))}" cy="${f(Y(huvud[1]))}" r="${f(0.11 * k)}"/>`;
      s += `<circle class="fig-ribba" cx="${f(X(0))}" cy="${f(Y(hb))}" r="5"/>`;
      s += `<circle class="fig-tyngdpunkt" cx="${f(X(tp[0]))}" cy="${f(Y(tp[1]))}" r="5.5"/>`;
      // teckenförklaringen under figuren
      const ty = mark + 14 + KT * 0.7;
      s += `<circle class="fig-tyngdpunkt fig-tecken" cx="60" cy="${f(ty - 6)}" r="5.5"/>` + kastText(72, ty, 'tyngdpunkten', 'fig-vanster');
      s += `<circle class="fig-ribba-tecken" cx="260" cy="${f(ty - 6)}" r="5"/>` + kastText(272, ty, 'ribban', 'fig-vanster');
      beskr = `En höjdhoppare går över ribban (${tal(hb)} m) med ryggen först och kroppen böjd som en båge. Tyngdpunkten, räknad ur kroppens delar, ligger ${tal(Math.round((hb - tp[1]) * 100))} cm under ribban, medan kroppen går över den.`;
    } else fel('stabilitet: okänt läge ”' + lage + '”');
    return { svg: svg(B, H, s).replace('<svg ', `<svg data-stabilitet="${lage}" `), beskrivning: d.beskrivning || beskr };
  });

  /* Krock (IV D, arbetsorder 17): två bilar från sidan mot en vägg, ögonblicket då de har stannat. Överst en styv bil,
   * nederst en bil med deformationszon. Streckat: bilen när fronten nuddade väggen; den heldragna har rört sig
   * stoppsträckan framåt, och fronten är hoptryckt lika mycket. Kupén är lika lång i båda.
   *   stopp?: [0.05, 0.5] (m, den styva bilens och deformationszonens stoppsträcka), langd?: 4.4 (m), front?: 1.1 (m)
   * Grinden mäter att deformationszonens sträcka är tydligt längre (minst dubbelt) och att kupén är lika lång. */
  Bok.figur('krock', d => {
    const [s1, s2] = d.stopp || [0.05, 0.5], L = d.langd || 4.4, Fr = d.front || 1.1, B = 440, vagg = B - 30;
    if (!(s1 < s2) || s2 >= Fr) fel('krock: stopp ska vara [styv, deformationszon], den styva kortast och båda kortare än fronten');
    const k = 260 / L, kh = 1.45 * k, radH = KT + 14 + kh + 12 + KT + 20;
    let s = `<rect class="fig-vagg" x="${vagg}" y="8" width="20" height="${f(2 * radH - 8)}"/>`;
    [[s1, 'styv bil', 'kort tid – stor kraft', 72, 'styv'], [s2, 'deformationszon', 'längre tid – mindre kraft', 34, 'zon']].forEach(([st, namn, kraft, pl, id], i) => {
      const y0 = i * radH, mark = y0 + KT + 14 + kh, front0 = Fr * k, fram = vagg, bak0 = vagg - L * k, bak = bak0 + st * k;
      const kupe = 2.3 * k, bakDel = L * k - front0 - kupe;
      // kroppen (y uppåt från marken): bakdel, kupé och front
      const bil = (x0, front, kl) => { const xb = x0, xk = x0 + bakDel, xf = xk + kupe, xe = xf + front, Yy = h => mark - h * k;
        return `<polygon class="${kl}" points="${hornP([[xb, Yy(0.25)], [xb, Yy(0.95)], [xk, Yy(0.98)], [xk + 0.35 * k, Yy(1.45)], [xf - 0.3 * k, Yy(1.45)], [xf, Yy(0.98)], [xe, Yy(0.85)], [xe, Yy(0.25)]])}"/>`; };
      s += `<g class="fig-krock-rad" data-rad="${id}" data-stopp="${st}">`;
      s += bil(bak0, front0, 'fig-krock-fore');
      s += bil(bak, front0 - st * k, 'fig-krock-bil');
      // fronten hoptryckt: en sicksack över den del som har tryckts ihop (bara om den syns)
      const xf = bak + bakDel + kupe, fe = fram;
      if (st * k > 6) { const nz = Math.max(3, Math.round((fe - xf) / 9)), zz = Array.from({ length: nz + 1 }, (_, j) => [xf + (fe - xf) * j / nz, mark - (j % 2 ? 0.75 : 0.45) * k]);
        s += `<polyline class="fig-krock-veck" points="${hornP(zz)}"/>`; }
      s += `<rect class="fig-kupe" x="${f(bak + bakDel)}" y="${f(mark - 1.4 * k)}" width="${f(kupe)}" height="${f(0.36 * k)}" data-langd="${f(kupe)}"/>`;
      [bak + 0.75 * k, bak + bakDel + kupe + 0.1 * k].forEach(cx => { s += `<circle class="fig-krock-hjul" cx="${f(cx)}" cy="${f(mark - 0.33 * k)}" r="${f(0.33 * k)}"/>`; });
      s += `<line class="fig-bord" x1="6" y1="${f(mark)}" x2="${vagg}" y2="${f(mark)}"/>`;
      // stoppsträckan: från den streckade bilens bakända till den heldragnas
      s += `<line class="fig-krock-matt" x1="${f(bak0)}" y1="${f(mark + 10)}" x2="${f(bak)}" y2="${f(mark + 10)}" data-stracka="${f(bak - bak0)}"/>` +
        `<line class="fig-krock-matt" x1="${f(bak0)}" y1="${f(mark + 4)}" x2="${f(bak0)}" y2="${f(mark + 16)}"/><line class="fig-krock-matt" x1="${f(bak)}" y1="${f(mark + 4)}" x2="${f(bak)}" y2="${f(mark + 16)}"/>`;
      s += kastText(bak0 - 6, mark + 10 + KT * 0.35, 'stoppsträcka ' + (st < 1 ? tal(Math.round(st * 100)) + ' cm' : tal(st) + ' m'), 'fig-hoger');
      s += '</g>';
      s += kastText(10, y0 + KT + 4, namn, 'fig-vanster fig-krock-namn');
      // kraften från väggen på bilen: en pil åt vänster vid väggen, med texten före
      s += `<g class="fig-krock-kraft">${pil(vagg - 4, y0 + KT - 2, vagg - 4 - pl, y0 + KT - 2, 8)}</g>` + kastText(vagg - 4 - pl - 10, y0 + KT + 4, kraft, 'fig-hoger fig-kast-pil-text');
    });
    const H = Math.ceil(2 * radH);
    const beskr = `Två bilar har krockat rakt in i en vägg, sedda från sidan. Streckat: bilen när fronten nuddade väggen. Den styva bilen stannar på ${tal(Math.round(s1 * 100))} cm: kort tid och stor kraft. ` +
      `Bilen med deformationszon stannar på ${tal(Math.round(s2 * 100))} cm, fronten trycks ihop men kupén är hel: längre tid och mindre kraft.`;
    return { svg: svg(B, H, s).replace('<svg ', '<svg data-krock="1" '), beskrivning: d.beskrivning || beskr };
  });

  /* Tryck (Kraft och rörelse V A, arbetsorder 21, 2026-11-12). Text 19 enheter (minst 14 px i mobilens spalt), krafterna
   * i kraftpilarnas guld, tryckpilarna i vattnet i indigo. Varje läge skriver sina mått i elementen (data-*), och grinden
   * mäter det figuren påstår i elementen själva (verktyg/bok-grind.js, figurKoll: tr).
   *   lage 'sno':           tyngd?: 600 (N), skor?: [{namn, langd (m)}, {namn, langd}] – samma person i djup snö, en panel
   *                         per sko. Hur djupt foten sjunker räknas ur trycket (kortare sula: högre tryck); tyngdpilen är
   *                         lika lång i båda
   *   lage 'hydraulik':     areor?: [2, 100] (cm²) – två cylindrar med olja, sammankopplade; en smal och en bred kolv på
   *                         samma höjd, en kort pil ned på den lilla och en längre pil upp under bilen på den stora (pilen
   *                         har ett tak: skala 1:50 går inte), och samma tryck p i båda cylindrarna
   *   lage 'lyftkraft':     djup?: 0.7 (klossens överkant under ytan, i klossens sidor) – en kloss helt under vatten,
   *                         tryckpilar mot alla fyra sidor, långa i proportion till djupet, och lyftkraften uppåt =
   *                         undersidans pil − ovansidans
   *   lage 'hydraulik-vag': areor?: [2, 100] (cm²), krafter?: [200, 10000] (N), vag?: 0.5 (m) – samma lyft med sträckorna:
   *                         den lilla kolven pressas ned vag, den stora stiger vag · A₁/A₂ (samma oljevolym); krafterna,
   *                         areorna och sträckorna utskrivna */
  const cmText = m => tal(Math.round(m * 1000) / 10) + ' cm';
  Bok.figur('tryck', d => {
    const lage = d.lage || fel('tryck behöver lage: sno, hydraulik, lyftkraft eller hydraulik-vag'), B = 440;
    let s = '', H, beskr;
    if (lage === 'sno') {
      const tyngd = d.tyngd || 600, skor = d.skor || [{ namn: 'kängor', langd: 0.3 }, { namn: 'snöskor', langd: 0.8 }];
      if (skor.length !== 2 || !(skor[0].langd > 0 && skor[1].langd > 0) || skor[0].langd === skor[1].langd) fel('tryck sno: två skor med olika sullängd (m)');
      const k = 70, sjunk = l => Math.min(0.45, 0.03 / (l * l)) * k;          // px: kortare sula – högre tryck – djupare
      const pb = B / 2, S = KT + 16 + 123 - Math.min(...skor.map(x => sjunk(x.langd))), botten = S + Math.max(...skor.map(x => sjunk(x.langd))) + 34;
      H = Math.ceil(botten + KT + 14);
      const kort = Math.min(...skor.map(x => x.langd)), PL = 55;
      skor.forEach((x, i) => {
        const cx = pb * (i + 0.5) - 14, yF = S + sjunk(x.langd), L = x.langd * k, liten = x.langd === kort;
        let g = `<rect class="fig-sno" x="${f(pb * i + 8)}" y="${f(S)}" width="${f(pb - 16)}" height="${f(botten - S)}"/>`;
        g += `<line class="fig-sno-yta" x1="${f(pb * i + 8)}" y1="${f(S)}" x2="${f(pb * (i + 1) - 8)}" y2="${f(S)}"/>`;
        // personen från sidan: ben, bål, armar och huvud; sulan under foten
        g += `<path class="fig-hopp-lem" d="M${f(cx)} ${f(yF - 60)} L${f(cx - 3)} ${f(yF - 6)} M${f(cx)} ${f(yF - 60)} L${f(cx + 3)} ${f(yF - 6)}"/>`;
        g += `<path class="fig-hopp-kropp" d="M${f(cx)} ${f(yF - 60)} L${f(cx)} ${f(yF - 100)}"/>`;
        g += `<path class="fig-hopp-lem" d="M${f(cx)} ${f(yF - 98)} L${f(cx - 7)} ${f(yF - 62)} M${f(cx)} ${f(yF - 98)} L${f(cx + 7)} ${f(yF - 62)}"/>`;
        g += `<circle class="fig-hopp-huvud" cx="${f(cx)}" cy="${f(yF - 112)}" r="11"/>`;
        g += `<rect class="fig-tryck-sula${liten ? '' : ' fig-tryck-snosko'}" x="${f(cx - L / 2)}" y="${f(yF - 6)}" width="${f(L)}" height="6" rx="${liten ? 1.5 : 3}" data-langd="${x.langd}"/>`;
        // snön som täcker det som har sjunkit ned
        if (yF - S > 1) g += `<rect class="fig-sno-tacke" x="${f(cx - L / 2 - 5)}" y="${f(S)}" width="${f(L + 10)}" height="${f(yF - S + 1)}"/>`;
        g += `<g class="fig-tryck-tyngd" data-tyngd="${tyngd}">${pil(cx + 32, yF - 80, cx + 32, yF - 80 + PL, 8)}</g>`;
        g += kastText(cx + 40, yF - 46, 'tyngd', 'fig-vanster fig-kast-pil-text');
        g += kastText(pb * (i + 0.5), KT + 4, `${x.namn} – ${liten ? 'liten' : 'stor'} yta`, 'fig-mitt');
        g += kastText(pb * (i + 0.5), botten + KT + 4, yF - S > 0.1 * k ? 'sjunker ned' : 'står kvar ovanpå', 'fig-mitt');
        s += `<g class="fig-tryck-panel" data-sko="${esc(x.namn)}" data-langd="${x.langd}" data-yta="${f(S)}">${g}</g>`;
      });
      const [a, b] = skor[0].langd < skor[1].langd ? skor : [skor[1], skor[0]];
      beskr = `Samma person, med tyngden ${tal(tyngd)} N, i djup snö två gånger. Med ${a.namn} är ytan mot snön liten, trycket blir högt och personen sjunker ned. ` +
        `Med ${b.namn} är ytan stor, trycket blir lågt och personen står kvar ovanpå. Tyngdpilen är lika lång i båda.`;
    } else if (lage === 'hydraulik' || lage === 'hydraulik-vag') {
      const vagL = lage === 'hydraulik-vag', [A1, A2] = d.areor || [2, 100];
      if (!(A2 > A1 && A1 > 0)) fel('tryck hydraulik: areor [liten, stor] (cm²), den stora störst');
      const [F1, F2] = d.krafter || [200, 200 * A2 / A1], vag = d.vag || 0.5, upp = vag * A1 / A2;
      if (vagL && Math.abs(F1 * vag - F2 * upp) > 1e-9 * F2) fel('tryck hydraulik-vag: krafterna ska ha samma kvot som areorna');
      const c = Math.min(24 / Math.sqrt(A1), 156 / Math.sqrt(A2)), w1 = c * Math.sqrt(A1), w2 = c * Math.sqrt(A2);
      const x1 = 95, x2 = 300, L1 = 38, L2 = Math.min(L1 * A2 / A1, 116), ph = 22;
      const sPx = vagL ? 100 : 0, uPx = sPx * A1 / A2, yP0 = KT + 62, yB = yP0 + 145;
      const yL = yP0 + sPx, yR = yP0 - uPx;                 // kolvarnas undersidor (oljans yta) efter
      const v1 = [x1 - w1 / 2, x1 + w1 / 2], v2 = [x2 - w2 / 2, x2 + w2 / 2];
      // oljan: den lilla cylindern, röret längst ned och den stora cylindern, en yta
      const olja = [[v1[0], yL], [v1[0], yB], [v2[1], yB], [v2[1], yR], [v2[0], yR], [v2[0], yB - ph], [v1[1], yB - ph], [v1[1], yL]];
      s += `<polygon class="fig-olja" points="${hornP(olja)}"/>`;
      s += `<polyline class="fig-cylinder" points="${hornP([[v1[0], yP0 - 30], [v1[0], yB], [v2[1], yB], [v2[1], yP0 - 30]])}"/>`;
      s += `<polyline class="fig-cylinder" points="${hornP([[v1[1], yP0 - 30], [v1[1], yB - ph], [v2[0], yB - ph], [v2[0], yP0 - 30]])}"/>`;
      // kolvarna (före: streckade, på samma höjd)
      const kolv = (v, y, sida, A, F, vg) => `<g class="fig-tryck-kolv" data-sida="${sida}" data-area="${A}" data-kraft="${F}"${vagL ? ` data-vag="${vg}"` : ''}>` +
        (vagL ? `<rect class="fig-kolv-fore" x="${f(v[0] + 1)}" y="${f(yP0 - 10)}" width="${f(v[1] - v[0] - 2)}" height="10"/>` : '') +
        `<rect class="fig-kolv" x="${f(v[0] + 1)}" y="${f(y - 10)}" width="${f(v[1] - v[0] - 2)}" height="10"/></g>`;
      s += kolv(v1, yL, 'liten', A1, F1, vag) + kolv(v2, yR, 'stor', A2, F2, upp);
      // bilen på den stora kolven
      const cw = Math.min(w2 - 16, 128), bx = x2 - cw / 2, by = yR - 10, Y = h => by - h;
      s += `<polygon class="fig-krock-bil" points="${hornP([[bx, Y(9)], [bx, Y(26)], [bx + cw * 0.22, Y(28)], [bx + cw * 0.32, Y(46)], [bx + cw * 0.72, Y(46)], [bx + cw * 0.84, Y(28)], [bx + cw, Y(25)], [bx + cw, Y(9)]])}"/>`;
      s += `<polygon class="fig-kupe" points="${hornP([[bx + cw * 0.35, Y(29)], [bx + cw * 0.40, Y(42)], [bx + cw * 0.68, Y(42)], [bx + cw * 0.76, Y(29)]])}"/>`;
      [bx + cw * 0.2, bx + cw * 0.8].forEach(hx => { s += `<circle class="fig-krock-hjul" cx="${f(hx)}" cy="${f(Y(9))}" r="9"/>`; });
      // krafterna: ned på den lilla kolven, upp på den stora (i oljan, under kolven)
      s += `<g class="fig-tryck-kraft" data-sida="liten">${pil(x1, yL - 12 - L1, x1, yL - 12, 8)}</g>`;
      s += `<g class="fig-tryck-kraft" data-sida="stor">${pil(x2, yR + 3 + L2, x2, yR + 3, 9)}</g>`;
      // samma tryck p i båda cylindrarna
      const pY = (yL + yB - ph) / 2 + 7;
      s += `<text class="fig-text fig-kast-text fig-tryck-p fig-mitt" x="${f(x1)}" y="${f(Math.max(pY, yL + 22))}" data-sida="liten">p</text>`;
      s += `<text class="fig-text fig-kast-text fig-tryck-p fig-mitt" x="${f(v2[1] - 18)}" y="${f(yR + 50)}" data-sida="stor">p</text>`;
      if (!vagL) {
        s += kastText(x1, yL - 12 - L1 - 8, 'liten kraft', 'fig-mitt fig-kast-pil-text');
        s += kastText((v1[1] + v2[0]) / 2, yR + 3 + L2 / 2 + 6, 'stor kraft', 'fig-mitt fig-kast-pil-text');
        s += kastText(B / 2, yB + 12 + KT, 'p: samma tryck i hela oljan', 'fig-mitt');
        H = Math.ceil(yB + 12 + KT + 10);
        beskr = `En hydraulisk lyft: två cylindrar med olja, sammankopplade med ett rör längst ned. Den lilla kolven och den stora kolven står på samma höjd. ` +
          `En kort pil trycker ned den lilla kolven, och en längre pil lyfter den stora kolven med en bil på. Trycket p är lika stort i hela oljan, ` +
          `och den stora kolven har ${tal(A2 / A1)} gånger så stor yta – därför blir kraften på den ${tal(A2 / A1)} gånger så stor.`;
      } else {
        s += kastText(v1[1] + 8, yL - 12 - L1 / 2 + 6, tal(F1) + ' N', 'fig-vanster fig-kast-pil-text');
        s += kastText(v2[0] - 6, yP0 + 40, tal(F2) + ' N', 'fig-hoger fig-kast-pil-text');
        // sträckorna: den lilla kolven ned, den stora upp
        const matt = (x, ya, yb, sida, m) => `<g class="fig-tryck-matt" data-sida="${sida}" data-vag="${m}">` +
          `<line class="fig-krock-matt" x1="${f(x)}" y1="${f(ya)}" x2="${f(x)}" y2="${f(yb)}"/>` +
          `<line class="fig-krock-matt" x1="${f(x - 5)}" y1="${f(ya)}" x2="${f(x + 5)}" y2="${f(ya)}"/><line class="fig-krock-matt" x1="${f(x - 5)}" y1="${f(yb)}" x2="${f(x + 5)}" y2="${f(yb)}"/></g>`;
        s += matt(v1[0] - 14, yP0, yL, 'liten', vag) + kastText(v1[0] - 20, (yP0 + yL) / 2 + 6, cmText(vag), 'fig-hoger');
        s += matt(v2[1] + 8, yR, yP0, 'stor', upp) + kastText(v2[1] + 14, yP0 + 6, cmText(upp), 'fig-vanster');
        s += kastText(x1, yB + 8 + KT, tal(A1) + ' cm²', 'fig-mitt') + kastText(x2, yB + 8 + KT, tal(A2) + ' cm²', 'fig-mitt');
        H = Math.ceil(yB + 8 + KT + 10);
        beskr = `Samma hydrauliska lyft med sträckorna utmärkta. Den lilla kolven (${tal(A1)} cm²) pressas ned ${cmText(vag)} med kraften ${tal(F1)} N, ` +
          `och den stora kolven (${tal(A2)} cm²) stiger ${cmText(upp)} med kraften ${tal(F2)} N. Lika mycket olja flyttas: ${tal(A1)} · ${tal(vag * 100)} = ${tal(A2)} · ${tal(Math.round(upp * 1000) / 10)} cm³. ` +
          `Kraft gånger väg är lika stort på båda sidor: ${tal(F1)} · ${tal(vag)} = ${tal(F2)} · ${tal(upp)}.`;
      }
      s = s.replace('<polygon class="fig-olja"', `<polygon class="fig-olja" data-v1="${f(v1[0])},${f(v1[1])}" data-v2="${f(v2[0])},${f(v2[1])}"`);
    } else if (lage === 'lyftkraft') {
      const kl = 100, yta = KT + 16, dTop = (d.djup != null ? d.djup : 0.7) * kl, c = 0.42, cx = 150, top = yta + dTop, bot = top + kl;
      if (!(dTop > 0)) fel('tryck lyftkraft: djup > 0');
      const Lp = y => c * (y - yta), botten = bot + Lp(bot) + 18;
      H = Math.ceil(botten + 8);
      s += `<rect class="fig-vatten" x="8" y="${f(yta)}" width="${B - 16}" height="${f(botten - yta)}"/>`;
      s += `<line class="fig-vatten-yta" x1="8" y1="${f(yta)}" x2="${B - 8}" y2="${f(yta)}"/>`;
      s += `<rect class="fig-kloss" x="${f(cx - kl / 2)}" y="${f(top)}" width="${kl}" height="${kl}"/>`;
      const tp = (sida, x1, y1, x2, y2) => `<g class="fig-tryck-tryckpil" data-sida="${sida}">${pil(x1, y1, x2, y2, 7, 'fig-tryck-pil')}</g>`;
      s += tp('over', cx, top - Lp(top), cx, top) + tp('under', cx, bot + Lp(bot), cx, bot);
      for (const y of [top + kl / 4, top + 3 * kl / 4]) s += tp('vanster', cx - kl / 2 - Lp(y), y, cx - kl / 2, y) + tp('hoger', cx + kl / 2 + Lp(y), y, cx + kl / 2, y);
      const lyft = Lp(bot) - Lp(top), m = top + kl / 2;
      s += `<g class="fig-tryck-lyftkraft">${pil(cx, m + lyft / 2, cx, m - lyft / 2, 9, 'fig-tryck-lyft')}</g>`;
      s += kastText(cx + 12, top - 10, 'lägre tryck', 'fig-vanster') + kastText(cx + 12, bot + Lp(bot) / 2 + 8, 'högre tryck', 'fig-vanster');
      s += kastText(cx + kl / 2 + Lp(top + 3 * kl / 4) + 16, m + 6, 'lyftkraft', 'fig-vanster fig-tryck-lyft-text');
      beskr = 'En kloss helt under vatten. Vattnet trycker på klossen från alla håll, och pilarna är längre ju djupare de sitter. ' +
        'Pilarna mot sidorna är lika långa parvis och tar ut varandra. Pilen mot undersidan är längre än pilen mot ovansidan, och skillnaden är lyftkraften, som pekar uppåt.';
    } else fel('tryck: okänt läge ”' + lage + '”');
    return { svg: svg(B, H, s).replace('<svg ', `<svg data-tryck="${lage}" `), beskrivning: d.beskrivning || beskr };
  });

  /* ---------- Energi och arbete (Kraft och rörelse V B, arbetsorder 28, 2026-11-19) ----------
   * Text 19 enheter (som kastbanorna), kraftpilarna i kraftpilarnas guld. Rörelsepilarna är indigo, streckade och har
   * öppen spets: de ska inte kunna förväxlas med kraftpilar. Varje läge skriver sina mått i elementen (data-*), och
   * grinden mäter det figuren påstår i elementen själva (verktyg/bok-grind.js, figurKoll: en).
   *   energi, lage 'studs':  studsar?: 3 (1–5), kvar?: 0.6 (den del av höjden som är kvar efter varje studs, 0–1) – en
   *                          boll som släpps och studsar; banan är parabler (samma fart framåt, tiden ∝ √höjden), varje
   *                          topp lägre än den förra; bollen är hoptryckt bara vid golvet; "lägesenergi" i toppen,
   *                          "rörelseenergi" på vägen ned, "elastisk energi" vid golvet och små vågor vid varje studs
   *                          ("värme och ljud")
   *   energi, lage 'arbete': foremal?: 'lådan' – tre paneler: en person som lyfter lådan (kraft upp, rörelse upp: arbete), håller
   *                          den still (kraft upp, ingen rörelse) och bär den framåt (kraft upp, rörelse framåt)
   *   energi, lage 'snett':  kraft?: 100 (N), vinkel?: 30 (°) – en kälke som dras i ett snett rep; kraften i repet och dess
   *                          delar framåt (F · cos v) och uppåt (F · sin v), streckade som komposanterna i resultant_rutor;
   *                          vinkeln utmärkt, och rörelsen rakt fram
   *   energi, lage 'fall':   hojd?: 5 (m), lagen?: [5, 2.5, 0] (m) – (V C, arbetsorder 29) en boll som faller, och vid varje
   *                          läge två staplar: lägesenergins andel (i proportion till höjden) och rörelseenergins; tillsammans
   *                          lika höga i alla lägen
   *   energi, lage 'gunga':  vinkel?: 45 (°) – en gunga i tre lägen: högst till vänster och höger (samma höjd), lägst i mitten
   *   energi, lage 'stavhopp': (inga data) – ansatsen (staven rak), staven böjd i lådan, hopparen över ribban (staven rak)
   *   energi, lage 'ramp':   massa?: 50 (kg), hojd?: 1 (m), ramp?: 2 (m) – (V D) klotet upp på bordet rakt upp och i en vagn
   *                          längs rampen; krafterna, sträckorna och kraft gånger sträcka under båda
   *   energi, lage 'gungbrada': vanster?: {kraft: 800, arm: 1}, hoger?: {kraft: 400, arm: 2} – gungbrädan i balans, avstånden
   *                          i skala, tyngdpilarna i proportion och två lika stora motriktade vridpilar
   *   energi, lage 'talja':  lyft?: 1 (m) – ett fast och ett rörligt block, två repdelar; startläge och slutläge: lasten lyft
   *                          lyft m och 2 · lyft m rep indraget; dragkraftens pil halva tyngdpilen */
  const rorelsePil = (x1, y1, x2, y2) => {
    const a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), s = Math.sin(a), l = 12, w = 7;
    return `<line class="fig-rorelse" x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2 - 1.5 * c)}" y2="${f(y2 - 1.5 * s)}"/>` +
      `<polyline class="fig-rorelse-spets" points="${f(x2 - l * c - w * s)},${f(y2 - l * s + w * c)} ${f(x2)},${f(y2)} ${f(x2 - l * c + w * s)},${f(y2 - l * s - w * c)}"/>`;
  };
  const golvLinje = (x1, x2, y) => `<line class="fig-bord" x1="${f(x1)}" y1="${f(y)}" x2="${f(x2)}" y2="${f(y)}"/>` +
    Array.from({ length: Math.floor((x2 - x1) / 20) }, (_, i) => `<line class="fig-skraffer" x1="${f(x1 + 10 + i * 20)}" y1="${f(y + 1)}" x2="${f(x1 + i * 20)}" y2="${f(y + 12)}"/>`).join('');
  Bok.figur('energi', d => {
    const lage = d.lage || fel('energi behöver lage: studs, arbete, snett, fall, gunga, stavhopp, ramp, gungbrada eller talja'), B = 440;
    let s = '', H, beskr;
    if (lage === 'studs') {
      const n = d.studsar || 3, kvar = d.kvar != null ? d.kvar : 0.6;
      if (!(kvar > 0 && kvar < 1) || !(n >= 1 && n <= 5)) fel('energi studs: kvar mellan 0 och 1, studsar 1–5');
      const r = 13, h0 = 150, x0 = 132, xMax = B - 22, topp0 = r + 8, golvC = topp0 + h0, golv = golvC + r;
      const h = Array.from({ length: n + 1 }, (_, i) => h0 * Math.pow(kvar, i));
      // bredden: halva bågen ned från h0, hela bågar för studs 1 … n−1 och halva bågen upp till toppen efter den sista
      const k = (xMax - x0) / (Math.sqrt(h[0]) + 2 * h.slice(1, n).reduce((a, x) => a + Math.sqrt(x), 0) + Math.sqrt(h[n]));
      const halv = i => k * Math.sqrt(h[i]);
      // bågarna (bollens mitt): båge 0 från toppen till den första studsen, båge i från studs i till studs i+1 (den sista
      // till toppen efter den sista studsen)
      const studsX = [x0 + halv(0)];
      for (let i = 1; i < n; i++) studsX.push(studsX[i - 1] + 2 * halv(i));
      const bage = (xa, i, del) => {          // del: 'ned' (från toppen), 'hel', 'upp' (till toppen)
        const w = halv(i), pts = [], ty = golvC - h[i];
        const fran = del === 'ned' ? 0 : -1, till = del === 'upp' ? 0 : 1, xm = del === 'ned' ? xa : xa + w;
        for (let j = 0; j <= 24; j++) { const u = fran + (till - fran) * j / 24; pts.push([xm + u * w, ty + h[i] * u * u]); }
        return `<polyline class="fig-energi-bana" data-bage="${i}" points="${pts.map(p => f(p[0]) + ',' + f(p[1])).join(' ')}"/>`;
      };
      s += golvLinje(8, B - 8, golv);
      s += bage(x0, 0, 'ned');
      for (let i = 1; i <= n; i++) s += bage(studsX[i - 1], i, i === n ? 'upp' : 'hel');
      // värme och ljud: små vågor åt båda hållen vid varje studs
      studsX.forEach((x, i) => {
        let v = '';
        for (const sida of [-1, 1]) for (const rr of [9, 15]) {
          const a = x + sida * (r + 6 + rr * 0.35);
          v += `<path class="fig-energi-vag" d="M${f(a)} ${f(golv - rr)} Q${f(a + sida * rr * 0.55)} ${f(golv - rr / 2)} ${f(a)} ${f(golv - 1)}"/>`;
        }
        s += `<g class="fig-energi-vagor" data-studs="${i + 1}">${v}</g>`;
      });
      // bollarna: i toppen, på vägen ned, hoptryckt vid den första studsen, och svagt i topparna efter studsarna
      const boll = (x, y, rx, ry, klass, data) => `<ellipse class="fig-energi-boll ${klass}" ${data} cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}"/>`;
      for (let i = 1; i <= n; i++) s += boll(i === n ? xMax : studsX[i - 1] + halv(i), golvC - h[i], r, r, 'fig-energi-skugga', `data-topp="${i}"`);
      const uNed = 0.72, xNed = x0 + uNed * halv(0), yNed = topp0 + h0 * uNed * uNed;
      s += boll(x0, topp0, r, r, '', 'data-topp="0"') + boll(xNed, yNed, r, r, '', 'data-ned=""');
      const ry = r * 0.6, rx = r * 1.35;
      s += boll(studsX[0], golv - ry, rx, ry, '', 'data-golv=""');
      s += kastText(x0 - r - 8, topp0 + 6, 'lägesenergi', 'fig-hoger fig-energi-ord');
      s += kastText(xNed - r - 8, yNed + 6, 'rörelseenergi', 'fig-hoger fig-energi-ord');
      // "elastisk energi" till vänster om den första studsen, "värme och ljud" under golvet vid den andra (eller den enda)
      s += kastText(studsX[0] - rx - 22, golv - 6, 'elastisk energi', 'fig-hoger fig-energi-ord');
      const yT = golv + 14 + KT;
      s += kastText(studsX[Math.min(1, n - 1)], yT, 'värme och ljud', 'fig-mitt fig-energi-varme');
      H = Math.ceil(yT + 8);
      beskr = `En boll släpps och studsar ${n} ${n === 1 ? 'gång' : 'gånger'} mot ett golv. Varje studs blir lägre än den förra: bollen når ${tal(Math.round(kvar * 100))} % av höjden före. ` +
        'Högst upp har bollen lägesenergi, på vägen ned rörelseenergi, och mot golvet trycks den ihop: elastisk energi. Små vågor vid golvet visar värme och ljud.';
      s = s.replace('<line class="fig-bord"', `<line class="fig-bord" data-golv="${f(golv)}"`);
    } else if (lage === 'arbete') {
      const pw = B / 3, yG = KT + 40 + 128, lf = d.foremal || 'lådan';
      // förklaringen överst: kraftpil och rörelsepil
      s += `<g class="fig-energi-forklaring">${pil(B / 2 - 150, KT, B / 2 - 112, KT, 8)}${kastText(B / 2 - 104, KT + 6, 'kraft', 'fig-vanster fig-kast-pil-text')}` +
        `${rorelsePil(B / 2 + 18, KT, B / 2 + 56, KT)}${kastText(B / 2 + 64, KT + 6, 'rörelse', 'fig-vanster fig-energi-rorelse-text')}</g>`;
      const paneler = [
        { id: 'lyfter', ord: ['arbete'], rorelse: 'upp' },
        { id: 'haller', ord: ['inget arbete', 'på ' + lf], rorelse: null },
        { id: 'bar', ord: radbrytFig('kraften uppåt utför inget arbete på ' + lf, pw - 8), rorelse: 'fram' }
      ];
      paneler.forEach((p, i) => {
        const cx = pw * (i + 0.5), px = cx - 24, gang = p.id === 'bar';
        let g = golvLinje(pw * i + 6, pw * (i + 1) - 6, yG);
        // personen från sidan (ben, bål, huvud) och armarna fram till lådan
        g += `<path class="fig-hopp-lem" d="M${f(px)} ${f(yG - 52)} L${f(px - (gang ? 12 : 3))} ${f(yG)} M${f(px)} ${f(yG - 52)} L${f(px + (gang ? 12 : 3))} ${f(yG)}"/>`;
        g += `<path class="fig-hopp-kropp" d="M${f(px)} ${f(yG - 52)} L${f(px)} ${f(yG - 94)}"/>`;
        g += `<circle class="fig-hopp-huvud" cx="${f(px)}" cy="${f(yG - 106)}" r="11"/>`;
        const lx = cx - 6, ly = yG - 86, lb = 36, lh = 28;           // lådan
        g += `<path class="fig-hopp-lem" d="M${f(px)} ${f(yG - 90)} L${f(lx + 2)} ${f(ly + 10)} M${f(px)} ${f(yG - 86)} L${f(lx + 2)} ${f(ly + 18)}"/>`;
        if (p.id === 'lyfter') g += `<rect class="fig-energi-fore" x="${f(lx)}" y="${f(yG - lh)}" width="${lb}" height="${lh}"/>`;
        g += `<rect class="fig-lada fig-energi-lada" x="${f(lx)}" y="${f(ly)}" width="${lb}" height="${lh}"/>`;
        g += `<g class="fig-energi-kraft">${pil(lx + lb / 2, ly, lx + lb / 2, ly - 46, 8)}</g>`;
        if (p.rorelse === 'upp') g += `<g class="fig-energi-rorelse">${rorelsePil(lx + lb + 14, yG - 30, lx + lb + 14, ly - 6)}</g>`;
        if (p.rorelse === 'fram') g += `<g class="fig-energi-rorelse">${rorelsePil(lx - 4, ly + lh + 18, lx + lb + 30, ly + lh + 18)}</g>`;
        p.ord.forEach((t, j) => { g += kastText(cx, yG + 14 + KT + j * (KT + 9), t, 'fig-mitt fig-energi-ord' + (p.id === 'lyfter' ? ' fig-energi-arbete' : '')); });
        s += `<g class="fig-energi-panel" data-panel="${p.id}">${g}</g>`;
      });
      H = Math.ceil(yG + 14 + KT + (Math.max(...paneler.map(p => p.ord.length)) - 1) * (KT + 9) + 8);
      beskr = `Tre bilder av en person med ${lf}. Kraften från armarna pekar uppåt i alla tre. 1: personen lyfter ${lf}, som rör sig uppåt – ett arbete. ` +
        `2: personen håller ${lf} still – ingen rörelse, inget arbete på ${lf}. 3: personen bär ${lf} framåt – rörelsen är framåt, och kraften uppåt utför inget arbete på ${lf}. ` +
        'Kraftpilarna är guldfärgade, rörelsepilarna blå och streckade.';
    } else if (lage === 'snett') {
      const F = d.kraft || 100, v = d.vinkel != null ? d.vinkel : 30;
      if (!(v > 0 && v < 90) || !(F > 0)) fel('energi snett: kraft > 0 och vinkel mellan 0 och 90°');
      const rad = v * Math.PI / 180, L = 170, ax = 178, yG = KT + 34 + Math.max(L * Math.sin(rad) + 40, 120) + 36, ay = yG - 34;
      const tx = ax + L * Math.cos(rad), ty = ay - L * Math.sin(rad), fram = F * Math.cos(rad), upp = F * Math.sin(rad);
      s += golvLinje(8, B - 8, yG);
      // kälken: medarna och flaket; repet från flakets framkant snett uppåt, förbi kraftpilens spets
      s += `<path class="fig-energi-mede" d="M${f(ax - 122)} ${f(yG - 2)} L${f(ax - 6)} ${f(yG - 2)} Q${f(ax + 8)} ${f(yG - 2)} ${f(ax + 6)} ${f(yG - 14)}"/>`;
      s += `<rect class="fig-lada fig-energi-kalke" x="${f(ax - 116)}" y="${f(ay - 4)}" width="116" height="${f(yG - 10 - ay + 4)}"/>`;
      const rl = Math.min((B - 14 - ax) / Math.cos(rad), (ay - 6) / Math.sin(rad));
      s += `<line class="fig-snore" x1="${f(ax)}" y1="${f(ay)}" x2="${f(ax + rl * Math.cos(rad))}" y2="${f(ay - rl * Math.sin(rad))}"/>`;
      // delarna, streckade: först framåt längs marken, sedan uppåt till kraftpilens spets
      s += `<line class="fig-komposant" data-komposant="x" x1="${f(ax)}" y1="${f(ay)}" x2="${f(tx)}" y2="${f(ay)}"/>` +
        `<line class="fig-komposant" data-komposant="y" x1="${f(tx)}" y1="${f(ay)}" x2="${f(tx)}" y2="${f(ty)}"/>`;
      s += `<g class="fig-energi-repkraft" data-kraft="${F}" data-vinkel="${v}">${pil(ax, ay, tx, ty, 9)}</g>`;
      // vinkeln mellan marken och repet
      const vr = 46;
      s += `<path class="fig-energi-vinkel" d="M${f(ax + vr)} ${f(ay)} A${vr} ${vr} 0 0 0 ${f(ax + vr * Math.cos(rad))} ${f(ay - vr * Math.sin(rad))}"/>`;
      s += kastText(ax + (vr + 10) * Math.cos(rad / 2), ay - (vr + 10) * Math.sin(rad / 2) + 7, tal(v) + '°', 'fig-vanster fig-energi-vinkel-text');
      // talen: kraften vid pilens mitt (ovanför), delen framåt under den streckade linjen, delen uppåt bredvid
      const avr = x => Math.abs(x - Math.round(x)) > 0.05 ? '≈ ' + tal(Math.round(x)) : tal(Math.round(x));
      const del = (x, y, t, k, namn) => `<text x="${f(x)}" y="${f(y)}" class="fig-text fig-kast-text fig-energi-del ${k}" data-del="${namn}">${esc(t)}</text>`;
      s += del(ax + L * 0.5 * Math.cos(rad) - 14 * Math.sin(rad), ay - L * 0.5 * Math.sin(rad) - 14 * Math.cos(rad), tal(F) + ' N', 'fig-hoger fig-kast-pil-text fig-halo', 'kraft');
      s += del((ax + tx) / 2 + 18, ay + KT + 2, avr(fram) + ' N framåt', 'fig-mitt', 'fram');
      s += del(tx + 10, (ay + ty) / 2 + 7, avr(upp) + ' N uppåt', 'fig-vanster fig-halo', 'upp');
      // rörelsen: rakt fram, ovanför kälken
      const ry = ay - 30;
      s += `<g class="fig-energi-rorelse">${rorelsePil(ax - 112, ry, ax - 24, ry)}</g>` + kastText(ax - 68, ry - 12, 'rörelse', 'fig-mitt fig-energi-rorelse-text');
      H = Math.ceil(yG + 16);
      beskr = `En kälke som dras i ett rep. Repet drar med ${tal(F)} N snett uppåt, ${tal(v)}° mot marken. Kraften är delad i en del framåt, ${avr(fram)} N, och en del uppåt, ${avr(upp)} N. ` +
        'Kälken rör sig rakt fram längs marken, så bara delen framåt utför arbete.';
    } else if (lage === 'fall') {
      // C1: en boll som faller, i några lägen; vid varje läge lägesenergins och rörelseenergins staplar (andelar av den
      // mekaniska energin). Lägesenergins stapel är lika hög som bollens höjd över marken (samma skala).
      const Hm = d.hojd || 5, lagen = d.lagen || [Hm, Hm / 2, 0];
      if (!lagen.length || lagen.some(x => !(x >= 0 && x <= Hm))) fel('energi fall: lagen mellan 0 och hojd (m)');
      const n = lagen.length, pw = B / n, r = 11, S = 130, k = S / Hm, yG = KT + 34 + S + 2 * r + 6;
      // förklaringen överst
      s += `<g class="fig-energi-forklaring"><rect class="fig-energi-stapel fig-energi-ep" x="${f(B / 2 - 168)}" y="${f(KT - 8)}" width="14" height="14"/>` +
        kastText(B / 2 - 148, KT + 4, 'lägesenergi', 'fig-vanster') +
        `<rect class="fig-energi-stapel fig-energi-ek" x="${f(B / 2 + 18)}" y="${f(KT - 8)}" width="14" height="14"/>` + kastText(B / 2 + 38, KT + 4, 'rörelseenergi', 'fig-vanster') + '</g>';
      s += golvLinje(8, B - 8, yG);
      lagen.forEach((hm, i) => {
        const x0 = pw * i, bx = x0 + 30, ep = hm / Hm, ek = 1 - ep, cy = yG - r - 1 - hm * k;
        let g = '';
        if (i) g += `<line class="fig-kast-hojd" x1="${f(bx)}" y1="${f(yG - r - 1 - Hm * k)}" x2="${f(bx)}" y2="${f(cy - r - 3)}"/>`;
        g += `<circle class="fig-energi-boll fig-energi-fallboll" cx="${f(bx)}" cy="${f(cy)}" r="${r}"/>`;
        const stapel = (x, andel, klass, slag) => { const hh = andel * S;
          return `<rect class="fig-energi-stapel ${klass}" data-slag="${slag}" data-andel="${f(andel * 1000) / 1000}" x="${f(x)}" y="${f(yG - hh)}" width="24" height="${f(hh)}"/>` +
            kastText(x + 12, yG - hh - 7, tal(Math.round(andel * 100)) + ' %', 'fig-mitt'); };
        g += stapel(x0 + 60, ep, 'fig-energi-ep', 'lage') + stapel(x0 + 100, ek, 'fig-energi-ek', 'rorelse');
        g += kastText(bx + 46, yG + 14 + KT, hm === 0 ? '≈ 0 m' : tal(hm) + ' m', 'fig-mitt');
        s += `<g class="fig-energi-lage" data-hojd="${hm}">${g}</g>`;
      });
      H = Math.ceil(yG + 14 + KT + 8);
      s = s.replace('<line class="fig-bord"', `<line class="fig-bord" data-golv="${f(yG)}"`);
      beskr = `En boll som faller från ${tal(Hm)} m, i ${n} lägen: ` + lagen.map(x => `${x === 0 ? 'strax ovanför marken' : tal(x) + ' m'} – lägesenergi ${tal(Math.round(x / Hm * 100))} %, rörelseenergi ${tal(Math.round((1 - x / Hm) * 100))} %`).join('; ') +
        '. Staplarna är tillsammans lika höga i alla lägen.';
    } else if (lage === 'gunga') {
      // C2: en gunga i tre lägen – högst till vänster, lägst i mitten, högst till höger (samma vinkel åt båda hållen). Orden
      // vid ytterlägena står utanför gungan, vid mitten under den.
      const v = (d.vinkel || 45) * Math.PI / 180, L = 120, px = B / 2, py = KT + 6;
      s += `<line class="fig-bord" x1="${f(px - 100)}" y1="${f(py)}" x2="${f(px + 100)}" y2="${f(py)}"/>` +
        Array.from({ length: 10 }, (_, i) => `<line class="fig-skraffer" x1="${f(px - 100 + i * 20)}" y1="${f(py - 1)}" x2="${f(px - 90 + i * 20)}" y2="${f(py - 12)}"/>`).join('');
      const plats = [['vanster', -v], ['mitt', 0], ['hoger', v]].map(([id, a]) => ({ id, x: px + L * Math.sin(a), y: py + L * Math.cos(a), a }));
      const [pv, pm, ph] = plats;
      s += `<path class="fig-energi-bana" d="M${f(pv.x)} ${f(pv.y)} A${L} ${L} 0 0 0 ${f(ph.x)} ${f(ph.y)}"/>`;
      plats.forEach(p => {
        let g = `<line class="fig-snore" x1="${f(px)}" y1="${f(py)}" x2="${f(p.x)}" y2="${f(p.y)}"/>`;
        // barnet sitter upprätt på sitsen
        g += `<path class="fig-hopp-kropp" d="M${f(p.x)} ${f(p.y - 3)} L${f(p.x)} ${f(p.y - 30)}"/><circle class="fig-hopp-huvud" cx="${f(p.x)}" cy="${f(p.y - 40)}" r="9"/>`;
        g += `<path class="fig-hopp-lem" d="M${f(p.x)} ${f(p.y - 2)} L${f(p.x + 12)} ${f(p.y + 2)} L${f(p.x + 14)} ${f(p.y + 18)}"/>`;
        g += `<rect class="fig-energi-sits" x="${f(p.x - 15)}" y="${f(p.y - 3)}" width="30" height="6"/>`;
        if (p.id === 'mitt') {
          ['störst rörelseenergi', 'går fortast'].forEach((t, j) => { g += kastText(p.x, p.y + 44 + j * (KT + 9), t, 'fig-mitt' + (j ? '' : ' fig-energi-ord')); });
          g += `<g class="fig-energi-rorelse">${rorelsePil(p.x + 24, p.y, p.x + 72, p.y)}</g>`;
        } else {
          const ut = p.id === 'vanster' ? -1 : 1, x = p.x + ut * 20, ank = ut < 0 ? 'fig-hoger' : 'fig-vanster';
          ['störst', 'lägesenergi', 'står stilla'].forEach((t, j) => { g += kastText(x, p.y - 24 + j * (KT + 9), t, ank + (j < 2 ? ' fig-energi-ord' : '')); });
        }
        s += `<g class="fig-energi-gungplats" data-plats="${p.id}">${g}</g>`;
      });
      H = Math.ceil(pm.y + 44 + KT + 9 + 10);
      beskr = 'En gunga i tre lägen. Högst till vänster står den stilla ett ögonblick och har störst lägesenergi. Lägst i mitten går den fortast och har störst rörelseenergi. ' +
        'Högst till höger, på samma höjd som till vänster, står den stilla igen och har störst lägesenergi.';
    } else if (lage === 'stavhopp') {
      // C3: stavhoppet i tre lägen – ansatsen (staven rak, framåt), staven böjd i lådan, hopparen över ribban
      const pw = B / 3, yG = KT + 190;
      s += golvLinje(8, B - 8, yG);
      const gubbe = (axl, hoft, huvud, fot1, fot2, hand) => `<path class="fig-hopp-kropp" d="M${f(axl[0])} ${f(axl[1])} L${f(hoft[0])} ${f(hoft[1])}"/>` +
        `<path class="fig-hopp-lem" d="M${f(hoft[0])} ${f(hoft[1])} L${f(fot1[0])} ${f(fot1[1])} M${f(hoft[0])} ${f(hoft[1])} L${f(fot2[0])} ${f(fot2[1])} M${f(axl[0])} ${f(axl[1])} L${f(hand[0])} ${f(hand[1])}"/>` +
        `<circle class="fig-hopp-huvud" cx="${f(huvud[0])}" cy="${f(huvud[1])}" r="9"/>`;
      const steg = [];
      // 1: ansatsen – hopparen springer med staven rak framför sig
      { const c = pw * 0.5 - 20;
        steg.push({ ord: 'rörelseenergi', stav: `M${f(c - 20)} ${f(yG - 104)} L${f(c + 78)} ${f(yG - 74)}`,
          g: gubbe([c + 4, yG - 88], [c - 4, yG - 48], [c + 8, yG - 102], [c + 14, yG - 4], [c - 24, yG - 10], [c + 22, yG - 91]) +
            `<g class="fig-energi-rorelse">${rorelsePil(c - 30, yG - 136, c + 40, yG - 136)}</g>` }); }
      // 2: staven i lådan, böjd – hopparen hänger i den övre änden
      { const c = pw * 1.5, lx = c + 44, top = [c - 14, yG - 112];
        steg.push({ ord: 'elastisk energi', stav: `M${f(lx)} ${f(yG)} Q${f(c + 58)} ${f(yG - 104)} ${f(top[0])} ${f(top[1])}`,
          g: `<rect class="fig-energi-lada" x="${f(lx - 8)}" y="${f(yG - 6)}" width="16" height="6"/>` +
            gubbe([c - 24, yG - 96], [c - 36, yG - 56], [c - 30, yG - 110], [c - 30, yG - 16], [c - 48, yG - 22], top) });
      }
      // 3: över ribban – kroppen vågrät över ribban, staven släppt (rak)
      { const c = pw * 2.5 + 6, yR = yG - 132;
        steg.push({ ord: 'lägesenergi', stav: `M${f(c - 62)} ${f(yG)} L${f(c - 74)} ${f(yG - 118)}`,
          g: `<line class="fig-stang" x1="${f(c - 46)}" y1="${f(yG)}" x2="${f(c - 46)}" y2="${f(yR - 8)}"/><line class="fig-stang" x1="${f(c + 46)}" y1="${f(yG)}" x2="${f(c + 46)}" y2="${f(yR - 8)}"/>` +
            `<line class="fig-energi-ribba" x1="${f(c - 46)}" y1="${f(yR)}" x2="${f(c + 46)}" y2="${f(yR)}"/>` +
            gubbe([c + 18, yR - 16], [c - 18, yR - 14], [c + 32, yR - 22], [c - 42, yR - 26], [c - 40, yR - 18], [c + 26, yR - 2]) });
      }
      steg.forEach((st, i) => {
        s += `<g class="fig-energi-stavsteg" data-steg="${i + 1}">${st.g}<path class="fig-energi-stav" d="${st.stav}"/>` +
          kastText(pw * (i + 0.5), yG + 14 + KT, st.ord, 'fig-mitt fig-energi-ord') + '</g>';
      });
      H = Math.ceil(yG + 14 + KT + 8);
      beskr = 'Stavhoppet i tre lägen. 1: ansatsen – hopparen springer fort med staven rak framför sig: rörelseenergi. 2: staven är satt i lådan och böjd: elastisk energi. ' +
        '3: staven har rätat ut sig och hopparen är över ribban: lägesenergi.';
    } else if (lage === 'ramp') {
      // D1: klotet upp på bordet två vägar – rakt upp och i en vagn längs en ramp; kraft gånger sträcka lika i båda
      const m = d.massa || 50, h = d.hojd || 1, l = d.ramp || 2, T = m * 10, Fr = T * h / l;
      if (!(l > h && h > 0)) fel('energi ramp: rampen längre än höjden');
      const run = Math.sqrt(l * l - h * h), k = Math.min(70, 120 / run, 90 / h), yG = KT + 40 + h * k + 34, top = yG - h * k, r = 11;
      const sin = h / l, cos = run / l, nx = -sin, ny = -cos;   // rampens riktning (cos, −sin) och normalen uppåt-vänster
      const matt = (x1, y1, x2, y2, t, tx, ty, ank) => `<g class="fig-energi-matt"><line class="fig-krock-matt" x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}"/></g>` + kastText(tx, ty, t, ank);
      s += golvLinje(8, B - 8, yG);
      // vänster: rakt upp
      { const tx = 112, tb = 64, bx = 58;
        let g = `<rect class="fig-lada fig-energi-bord" x="${f(tx)}" y="${f(top)}" width="${tb}" height="${f(h * k)}"/>`;
        g += `<circle class="fig-energi-fore" cx="${f(bx)}" cy="${f(yG - r)}" r="${r}"/>`;
        g += `<circle class="fig-energi-boll fig-energi-klot" cx="${f(tx + tb / 2)}" cy="${f(top - r)}" r="${r}"/>`;
        const Lf = 56;
        g += `<g class="fig-energi-kraftpil" data-kraft="${T}">${pil(bx, yG - 2 * r - 4, bx, yG - 2 * r - 4 - Lf, 8)}</g>` + kastText(bx, yG - 2 * r - 4 - Lf - 8, tal(T) + ' N', 'fig-mitt fig-kast-pil-text');
        g += matt(tx - 10, yG, tx - 10, top, tal(h) + ' m', tx - 16, (yG + top) / 2 + 7, 'fig-hoger');
        g += kastText(110, yG + 14 + KT, `${tal(T)} N · ${tal(h)} m = ${tal(T * h)} J`, 'fig-mitt fig-energi-ord');
        s += `<g class="fig-energi-vagen" data-vag="rakt" data-kraft="${T}" data-stracka="${h}" data-mpx="${f(k)}" data-topp="${f(top)}">${g}</g>`;
      }
      // höger: vagnen längs rampen
      { const x0 = 236, x1 = x0 + run * k, tb = Math.min(56, B - 12 - x1);
        let g = `<polygon class="fig-energi-ramp" points="${f(x0)},${f(yG)} ${f(x1)},${f(top)} ${f(x1)},${f(yG)}"/>`;
        g += `<rect class="fig-lada fig-energi-bord" x="${f(x1)}" y="${f(top)}" width="${f(tb)}" height="${f(h * k)}"/>`;
        g += `<circle class="fig-energi-boll fig-energi-skugga" cx="${f(x1 + tb / 2)}" cy="${f(top - r)}" r="${r}"/>`;
        const t = 0.3, p = [x0 + t * run * k, yG - t * h * k], a = -Math.atan2(h, run) * 180 / Math.PI;
        g += `<g transform="rotate(${f(a)} ${f(p[0])} ${f(p[1])})"><rect class="fig-energi-vagn" x="${f(p[0] - 16)}" y="${f(p[1] - 15)}" width="32" height="10"/>` +
          `<circle class="fig-krock-hjul" cx="${f(p[0] - 9)}" cy="${f(p[1] - 3)}" r="3"/><circle class="fig-krock-hjul" cx="${f(p[0] + 9)}" cy="${f(p[1] - 3)}" r="3"/>` +
          `<circle class="fig-energi-boll fig-energi-klot" cx="${f(p[0])}" cy="${f(p[1] - 15 - r + 3)}" r="${r}"/></g>`;
        const Lf = 56 * Fr / T, q = [p[0] + 18 * cos + 10 * nx, p[1] - 18 * sin + 10 * ny];
        g += `<g class="fig-energi-kraftpil" data-kraft="${Fr}">${pil(q[0], q[1], q[0] + Lf * cos, q[1] - Lf * sin, 8)}</g>` +
          kastText(q[0] + Lf * cos + 4, q[1] - Lf * sin - 8, tal(Fr) + ' N', 'fig-vanster fig-kast-pil-text fig-halo');
        const o = 46, a1 = [x0 + o * nx, yG + o * ny], a2 = [x1 + o * nx, top + o * ny];
        g += matt(a1[0], a1[1], a2[0], a2[1], tal(l) + ' m', (a1[0] + a2[0]) / 2 + 14 * nx, (a1[1] + a2[1]) / 2 + 14 * ny, 'fig-hoger');
        g += kastText(330, yG + 14 + KT, `${tal(Fr)} N · ${tal(l)} m = ${tal(Fr * l)} J`, 'fig-mitt fig-energi-ord');
        s += `<g class="fig-energi-vagen" data-vag="ramp" data-kraft="${Fr}" data-stracka="${l}" data-mpx="${f(k)}" data-topp="${f(top)}">${g}</g>`;
      }
      s = s.replace('<line class="fig-bord"', `<line class="fig-bord" data-golv="${f(yG)}"`);
      H = Math.ceil(yG + 14 + KT + 8);
      beskr = `Ett klot på ${tal(m)} kg ska upp på ett bord som är ${tal(h)} m högt. Till vänster lyfts det rakt upp med ${tal(T)} N längs ${tal(h)} m. Till höger dras det i en vagn uppför en ramp som är ${tal(l)} m lång, med ${tal(Fr)} N. ` +
        `Arbetet blir ${tal(T * h)} J i båda fallen, och klotet hamnar på samma höjd.`;
    } else if (lage === 'gungbrada') {
      // D2: en gungbräda i balans – kraft gånger hävarm lika på båda sidor, avstånden i skala, två lika stora motriktade vridpilar
      const V = d.vanster || { kraft: 800, arm: 1 }, Hh = d.hoger || { kraft: 400, arm: 2 };
      if (Math.abs(V.kraft * V.arm - Hh.kraft * Hh.arm) > 1e-9 * V.kraft) fel('energi gungbrada: momenten ska vara lika stora');
      const cx = B / 2, k = Math.min(85, 150 / Math.max(V.arm, Hh.arm)), yP = KT + 112, Fmax = Math.max(V.kraft, Hh.kraft), M = V.kraft * V.arm;
      s += `<rect class="fig-energi-planka" x="${f(cx - 205)}" y="${f(yP)}" width="410" height="8"/>`;
      s += `<polygon class="fig-energi-vridpunkt" points="${f(cx)},${f(yP + 8)} ${f(cx - 17)},${f(yP + 44)} ${f(cx + 17)},${f(yP + 44)}"/>`;
      s += golvLinje(8, B - 8, yP + 44);
      [['vanster', V, -1, 12, 52], ['hoger', Hh, 1, 9, 36]].forEach(([sida, P, tecken, rh, kropp]) => {
        const x = cx + tecken * P.arm * k, Lw = 64 * P.kraft / Fmax;
        let g = `<circle class="fig-energi-sittpunkt" cx="${f(x)}" cy="${f(yP)}" r="2.5"/>`;
        g += `<path class="fig-hopp-kropp" d="M${f(x)} ${f(yP - 2)} L${f(x)} ${f(yP - 2 - kropp)}"/><circle class="fig-hopp-huvud" cx="${f(x)}" cy="${f(yP - 2 - kropp - rh)}" r="${rh}"/>`;
        const ax = x + tecken * 20;
        g += `<g class="fig-energi-tyngdpil" data-kraft="${P.kraft}">${pil(ax, yP - Lw, ax, yP - 1, 8)}</g>` + kastText(ax + tecken * 20, yP - Lw - 8, tal(P.kraft) + ' N', 'fig-mitt fig-kast-pil-text');   // utåt, fritt från huvudet
        // avståndet till vridningspunkten under plankan
        const my = yP + 16;
        g += `<g class="fig-energi-matt"><line class="fig-krock-matt" x1="${f(cx + tecken * 10)}" y1="${f(my)}" x2="${f(x)}" y2="${f(my)}"/><line class="fig-krock-matt" x1="${f(x)}" y1="${f(my - 5)}" x2="${f(x)}" y2="${f(my + 5)}"/></g>` +
          kastText((cx + tecken * 10 + x) / 2, my + 21, tal(P.arm) + ' m', 'fig-mitt');
        s += `<g class="fig-energi-person" data-sida="${sida}" data-kraft="${P.kraft}" data-arm="${P.arm}">${g}</g>`;
      });
      // vridpilarna: lika stora bågar kring vridningspunkten, åt var sitt håll
      const R = 70, bage =(sida, fran, till) => { const p1 = [cx + R * Math.cos(fran), yP - R * Math.sin(fran)], p2 = [cx + R * Math.cos(till), yP - R * Math.sin(till)];
        const tang = till > fran ? [-Math.sin(till), -Math.cos(till)] : [Math.sin(till), Math.cos(till)];   // spetsens riktning (skärmens y nedåt)
        const sp = 9, b = [p2[0] - tang[0] * sp * 1.3, p2[1] - tang[1] * sp * 1.3], w = sp * 0.7;
        return `<g class="fig-energi-vrid" data-sida="${sida}"><path class="fig-energi-vridbage" d="M${f(p1[0])} ${f(p1[1])} A${R} ${R} 0 0 ${till > fran ? 0 : 1} ${f(b[0])} ${f(b[1])}"/>` +
          `<polygon class="fig-energi-vridspets" points="${f(p2[0])},${f(p2[1])} ${f(b[0] - w * tang[1])},${f(b[1] + w * tang[0])} ${f(b[0] + w * tang[1])},${f(b[1] - w * tang[0])}"/></g>`; };
      const gr = Math.PI / 180;
      s += bage('vanster', 100 * gr, 150 * gr) + bage('hoger', 80 * gr, 30 * gr);
      // talen ovanför bågarna, högre än den vuxnas huvud bredvid
      s += kastText(cx - 4, yP - R - 8, tal(M) + ' Nm', 'fig-hoger fig-energi-vrid-text') + kastText(cx + 4, yP - R - 8, tal(M) + ' Nm', 'fig-vanster fig-energi-vrid-text');
      s = s.replace('<rect class="fig-energi-planka"', `<rect class="fig-energi-planka" data-vridpunkt="${f(cx)},${f(yP)}" data-mpx="${f(k)}"`);
      H = Math.ceil(yP + 44 + 16);
      beskr = `En gungbräda i balans med vridningspunkten i mitten. ${tal(V.kraft)} N sitter ${tal(V.arm)} m ut på ena sidan och ${tal(Hh.kraft)} N sitter ${tal(Hh.arm)} m ut på den andra. ` +
        `Momenten är lika stora, ${tal(V.kraft)} · ${tal(V.arm)} = ${tal(Hh.kraft)} · ${tal(Hh.arm)} = ${tal(M)} Nm. Två lika stora vridpilar åt var sitt håll visar att de tar ut varandra.`;
    } else if (lage === 'talja') {
      // D3: en talja med ett fast block i taket och ett rörligt block med lasten; två repdelar bär lasten. Startläge och
      // slutläge: lasten lyft lyft m och 2 · lyft m rep indraget; dragkraften halva tyngden.
      const lyft = d.lyft || 1, k = Math.min(40, 80 / lyft), pw = B / 2, yT = KT + 34, Lw = 56, rb = 14;
      [['start', 0], ['slut', 1]].forEach(([id, i]) => {
        const cx = pw * i + 100, Fy = yT + 26, yM0 = yT + 150, yM = yM0 - i * lyft * k, yH0 = yT + 90, yH = yH0 + i * 2 * lyft * k;
        let g = `<line class="fig-bord" x1="${f(cx - 70)}" y1="${f(yT)}" x2="${f(cx + 70)}" y2="${f(yT)}"/>` +
          Array.from({ length: 7 }, (_, j) => `<line class="fig-skraffer" x1="${f(cx - 70 + j * 20)}" y1="${f(yT - 1)}" x2="${f(cx - 60 + j * 20)}" y2="${f(yT - 12)}"/>`).join('');
        g += kastText(cx, KT + 4, id === 'start' ? 'startläge' : 'slutläge', 'fig-mitt fig-energi-ord');
        g += `<line class="fig-snore" x1="${f(cx)}" y1="${f(yT)}" x2="${f(cx)}" y2="${f(Fy)}"/>`;
        // repet: fäst i taket, ned och runt det rörliga blocket, upp och över det fasta, ned till handen
        g += `<line class="fig-energi-rep fig-energi-repdel" data-bar="" x1="${f(cx - 42)}" y1="${f(yT)}" x2="${f(cx - 42)}" y2="${f(yM)}"/>`;
        g += `<path class="fig-energi-rep" d="M${f(cx - 42)} ${f(yM)} A${rb} ${rb} 0 0 0 ${f(cx - 14)} ${f(yM)}"/>`;
        g += `<line class="fig-energi-rep fig-energi-repdel" data-bar="" x1="${f(cx - 14)}" y1="${f(Fy)}" x2="${f(cx - 14)}" y2="${f(yM)}"/>`;
        g += `<path class="fig-energi-rep" d="M${f(cx - 14)} ${f(Fy)} A${rb} ${rb} 0 0 1 ${f(cx + 14)} ${f(Fy)}"/>`;
        g += `<line class="fig-energi-rep fig-energi-repdel" data-drag="" x1="${f(cx + 14)}" y1="${f(Fy)}" x2="${f(cx + 14)}" y2="${f(yH)}"/>`;
        g += `<circle class="fig-energi-block" cx="${f(cx)}" cy="${f(Fy)}" r="${rb}"/><circle class="fig-energi-block fig-energi-rorligt" cx="${f(cx - 28)}" cy="${f(yM)}" r="${rb}"/>`;
        g += `<line class="fig-snore" x1="${f(cx - 28)}" y1="${f(yM)}" x2="${f(cx - 28)}" y2="${f(yM + 26)}"/>`;
        g += `<rect class="fig-lada fig-energi-last" x="${f(cx - 48)}" y="${f(yM + 26)}" width="40" height="30"/>`;
        g += `<g class="fig-energi-tyngdpil">${pil(cx - 28, yM + 56, cx - 28, yM + 56 + Lw, 8)}</g>` + kastText(cx - 38, Math.max(yM + 56 + Lw / 2 + 12, i ? yM0 + 74 : 0), 'tyngd', 'fig-hoger fig-kast-pil-text');   // i slutläget under den streckade lasten
        g += `<circle class="fig-energi-hand" cx="${f(cx + 14)}" cy="${f(yH)}" r="5"/>`;
        g += `<g class="fig-energi-dragpil">${pil(cx + 14, yH + 6, cx + 14, yH + 6 + Lw / 2, 8)}</g>` + kastText(cx + 22, yH + 6 + Lw / 4 + 12, 'dragkraft', 'fig-vanster fig-kast-pil-text');
        if (i) {
          // före: lasten och handen streckade; sträckorna utmärkta
          g += `<rect class="fig-energi-fore" x="${f(cx - 48)}" y="${f(yM0 + 26)}" width="40" height="30"/><circle class="fig-energi-fore" cx="${f(cx + 14)}" cy="${f(yH0)}" r="5"/>`;
          const matt = (x, y1, y2, data) => `<g class="fig-energi-matt" ${data}><line class="fig-krock-matt" x1="${f(x)}" y1="${f(y1)}" x2="${f(x)}" y2="${f(y2)}"/>` +
            `<line class="fig-krock-matt" x1="${f(x - 5)}" y1="${f(y1)}" x2="${f(x + 5)}" y2="${f(y1)}"/><line class="fig-krock-matt" x1="${f(x - 5)}" y1="${f(y2)}" x2="${f(x + 5)}" y2="${f(y2)}"/></g>`;
          g += matt(cx - 62, yM0 + 26, yM + 26, 'data-matt="lyft"') + kastText(cx - 68, (yM0 + yM) / 2 + 33, tal(lyft) + ' m', 'fig-hoger');
          g += matt(cx + 32, yH0, yH, 'data-matt="rep"') + kastText(cx + 38, (yH0 + yH) / 2 + 7, tal(2 * lyft) + ' m', 'fig-vanster');
        }
        s += `<g class="fig-energi-taljlage" data-lage="${id}" data-mpx="${f(k)}" data-lyft="${lyft}">${g}</g>`;
      });
      H = Math.ceil(yT + 150 + 56 + Lw + 14);
      beskr = `En talja med ett fast block i taket och ett rörligt block med lasten. Lasten bärs av två repdelar, och dragkraften är halva tyngden. ` +
        `Till vänster startläget, till höger slutläget: lasten har lyfts ${tal(lyft)} m, och ${tal(2 * lyft)} m rep har dragits in.`;
    } else fel('energi: okänt läge ”' + lage + '”');
    return { svg: svg(B, H, s).replace('<svg ', `<svg data-energi="${lage}" `), beskrivning: d.beskrivning || beskr };
  });


  /* ---------- Ljud och ljus (Kraft och rörelse VI, arbetsorder 30, 2026-11-20) ----------
   * Två nya figurslag, ritade som energi: text 19 enheter, och varje figur skriver sina mått i elementen (data-*), så att
   * grinden mäter det figuren påstår (verktyg/bok-grind.js, figurKoll: lj).
   *   ljud, lage: 'membran' (A1, steg 1–5) | 'modeller' (A2) | 'doppler' (A3) | 'orat' (A4, struktur) | 'jamforelse' (A5)
   *               | 'resonans' (A6, steg 1–4) | 'ekolod' (A7, steg 1–5) | 'isolering' (A8)
   *   ljus, lage: 'foremal' (B1) | 'reflektion' (B2) | 'spegelbild' (B3, steg 1–4) | 'speglar' (B4, struktur)
   *               | 'brytning' (B5, steg 1–3) | 'penna' (B6, steg 1–4) | 'totalreflektion' (B7, steg 1–3) | 'linser' (B8, struktur)
   *               | 'ogat' (B9, steg 1–4) | 'synfel' (B10) | 'prisma' (B11) | 'farg' (B12, steg 1–3) | 'spektrum' (B13, struktur)
   *               | 'jamforelse' (B14: ljud och ljus i två kolumner, inga pilar)
   *   Data: bara lage, bildtext? och beskrivning?; vinklar och brytningsindex står i figuren (n = 1,33 för vatten).
   * Förlopp har numrerade steg (README, "Figurer som visar ett förlopp får numrerade steg"): en ring med numret, "börja
   * här" vid steg 1 och en kort mening intill; svg:n har data-steg-antal. Strukturer får bara namn (data-struktur).
   * Färgerna (arbetsorder 30, kräver Joachims godkännande): ljusstrålar orangeröda (#c2410c), heldragna, med en liten
   * spets mitt på; strålar som ögat följer bakåt streckade i samma färg; normalen streckad i dämpat bläck; ljudvågornas
   * linje och vågfronter blågröna (#1f6f78); luftens molekyler mörkt sandfärgade prickar, den markerade molekylen indigo med
   * rörelsepilar (indigo, streckade, som förut). Kraftpilarna (guld) används inte här. */
  const LT = (x, y, s, k = '') => kastText(x, y, s, k);
  const LRAD = 26;                                   // radavståndet i figurernas text
  const stegNr = (n, x, y) => `<g class="fig-steg" data-steg="${n}" data-cx="${f(x)}" data-cy="${f(y)}"><circle class="fig-steg-ring" cx="${f(x)}" cy="${f(y)}" r="12"/>` +
    `<text x="${f(x)}" y="${f(y + 6.5)}" class="fig-text fig-kast-text fig-mitt fig-steg-nr">${n}</text></g>`;
  const borjaHar = (x, y, ank = 'fig-mitt') => `<text x="${f(x)}" y="${f(y)}" class="fig-text fig-kast-text ${ank} fig-steg-start">börja här</text>`;
  // ett steg: ringen vid (x, y) och meningen (rader) till höger (sida 1) eller vänster (sida −1) om den, eller under (sida 0)
  const steg = (n, x, y, rader, sida = 1) => stegNr(n, x, y) + [].concat(rader).map((r, i) => {
    const tx = sida > 0 ? x + 18 : sida < 0 ? x - 18 : x, ty = sida ? y + 6.5 + i * LRAD : y + 34 + i * LRAD;
    return `<text x="${f(tx)}" y="${f(ty)}" class="fig-text fig-kast-text ${sida > 0 ? 'fig-vanster' : sida < 0 ? 'fig-hoger' : 'fig-mitt'} fig-steg-text fig-halo" data-steg-text="${n}">${esc(r)}</text>`; }).join('');
  const rader = (x, y, rr, k = '') => [].concat(rr).map((r, i) => LT(x, y + i * LRAD, r, k)).join('');
  // ljusstrålar: heldragen linje med en liten spets en bit efter mitten (riktningen); skenbar: streckad, utan spets
  const stralSpets = (x1, y1, x2, y2, k = '', t = 0.55) => { const a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), s = Math.sin(a), l = 11, w = 5;
    const px = x1 + (x2 - x1) * t + 5 * c, py = y1 + (y2 - y1) * t + 5 * s;
    return `<polygon class="fig-ljus-spets ${k}" points="${f(px)},${f(py)} ${f(px - l * c - w * s)},${f(py - l * s + w * c)} ${f(px - l * c + w * s)},${f(py - l * s - w * c)}"/>`; };
  const strale = (x1, y1, x2, y2, data = '', k = '', spets = true) => `<line class="fig-ljus-strale ${k}" ${data} x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}"/>` +
    (spets && Math.hypot(x2 - x1, y2 - y1) > 34 ? stralSpets(x1, y1, x2, y2, k) : '');
  const skenbar = (x1, y1, x2, y2, data = '', k = '') => `<line class="fig-ljus-skenbar ${k}" ${data} x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}"/>`;
  const normalLinje = (x1, y1, x2, y2, data = '') => `<line class="fig-normal" ${data} x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}"/>`;
  // en vinkel: bågen från riktningen a1 till a2 (radianer, skärmens y nedåt), den kortaste vägen
  const vinkelBage = (cx, cy, r, a1, a2, data = '') => { let dv = a2 - a1; while (dv > Math.PI) dv -= 2 * Math.PI; while (dv < -Math.PI) dv += 2 * Math.PI;
    const p1 = [cx + r * Math.cos(a1), cy + r * Math.sin(a1)], p2 = [cx + r * Math.cos(a1 + dv), cy + r * Math.sin(a1 + dv)];
    return `<path class="fig-vinkel" ${data} data-cx="${f(cx)}" data-cy="${f(cy)}" d="M${f(p1[0])} ${f(p1[1])} A${r} ${r} 0 0 ${dv > 0 ? 1 : 0} ${f(p2[0])} ${f(p2[1])}"/>`; };
  const vinkelText = (cx, cy, r, a1, a2, s, k = 'fig-mitt') => { let dv = a2 - a1; while (dv > Math.PI) dv -= 2 * Math.PI; while (dv < -Math.PI) dv += 2 * Math.PI;
    const a = a1 + dv / 2; return LT(cx + r * Math.cos(a), cy + r * Math.sin(a) + 7, s, k + ' fig-halo'); };
  const GR = Math.PI / 180;
  const snell = (v1, n1, n2) => { const x = n1 / n2 * Math.sin(v1 * GR); return x >= 1 ? null : Math.asin(x) / GR; };
  // ljudvågen i vågmodellen: trycket som en linje (topp där luften är tätast), med amplitud och våglängd i elementet
  const vagLinje = (x0, x1, yc, amp, lam, xTopp, data = '') => { const p = [];
    for (let x = x0; x <= x1 + 0.01; x += 2) p.push(f(x) + ',' + f(yc - amp * Math.cos(2 * Math.PI * (x - xTopp) / lam)));
    return `<polyline class="fig-ljud-vag" data-amplitud="${amp}" data-vaglangd="${lam}" data-topp="${f(xTopp)}" ${data} points="${p.join(' ')}"/>`; };
  // luftens molekyler: ett rutnät (avstånd a) med lite oordning, varje molekyl förskjuten s(x) från sitt viloläge –
  // förtätningar där s avtar. data-vaglangd: förtätningarnas avstånd (det grinden mäter i prickarna).
  const prickband = (x0, x1, y0, nr, a, sF, fro, data = '', jit = 0.45) => { const r = slump(fro); let p = '';
    for (let j = 0; j < nr; j++) for (let x = x0 + a / 2 + (j % 2) * a / 2; x < x1 - a / 4; x += a) {
      const xe = x + r() * a * jit, y = y0 + j * a * 0.9 + r() * a * 0.35, xx = xe + sF(xe);
      if (xx > x0 - 1 && xx < x1 + 1) p += `<circle class="fig-ljud-prick" cx="${f(xx)}" cy="${f(y)}" r="2.3"/>`; }
    return `<g class="fig-ljud-prickar" ${data}>${p}</g>`; };
  // förskjutningen när trycket har topp i xTopp: s(x) = −A · sin(2π(x − xTopp)/λ), A ur den relativa täthetsändringen k·A
  const forskj = (lam, kA, xTopp) => x => -kA * lam / (2 * Math.PI) * Math.sin(2 * Math.PI * (x - xTopp) / lam);
  // en tunn riktningspil (ljudets eller vågens väg), inte en kraftpil
  const riktPil = (x1, y1, x2, y2, k = '', data = '') => { const a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), s = Math.sin(a), l = 10, w = 5;
    return `<g class="fig-ljud-riktning ${k}" ${data}><line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2 - l * 0.8 * c)}" y2="${f(y2 - l * 0.8 * s)}"/>` +
      `<polygon points="${f(x2)},${f(y2)} ${f(x2 - l * c - w * s)},${f(y2 - l * s + w * c)} ${f(x2 - l * c + w * s)},${f(y2 - l * s - w * c)}"/></g>`; };
  const fet = (x, y, s, k = 'fig-vanster') => LT(x, y, s, k + ' fig-energi-ord');
  const ledare = (x1, y1, x2, y2) => `<line class="fig-ledare" x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}"/>`;
  const ogaFig = (x, y, mot = 1) => `<g class="fig-oga" data-x="${f(x)}" data-y="${f(y)}"><path class="fig-oga-vita" d="M${f(x - 14 * mot)} ${f(y)} Q${f(x)} ${f(y - 11)} ${f(x + 14 * mot)} ${f(y)} Q${f(x)} ${f(y + 11)} ${f(x - 14 * mot)} ${f(y)} Z"/>` +
    `<circle class="fig-oga-iris" cx="${f(x + 4 * mot)}" cy="${f(y)}" r="5"/></g>`;
  const ljudSvg = (B, H, s, namn, lage, stegAntal, struktur) => svg(B, H, s).replace('<svg ', `<svg data-${namn}="${lage}" ${stegAntal ? `data-steg-antal="${stegAntal}" ` : ''}${struktur ? 'data-struktur="" ' : ''}`);

  // Kapitel 2 avsnitt II (arbetsorder 34): vågor med TID på den vågräta axeln (som på ett oscilloskop), en kurva ur en
  // funktion, en person, en logaritmisk frekvensaxel och ambulansen
  const tidAxel = (x1, x2, y) => `<g class="fig-ljud-axel" data-axel="tid"><line x1="${f(x1)}" y1="${f(y)}" x2="${f(x2 - 6)}" y2="${f(y)}"/><polygon points="${f(x2 + 2)},${f(y)} ${f(x2 - 9)},${f(y - 5)} ${f(x2 - 9)},${f(y + 5)}"/></g>` +
    LT(x2 + 8, y + 6, 'tid', 'fig-vanster fig-ljud-axeltext');
  const kurva = (x0, x1, yc, fn, data = '', k = 'fig-ljud-vag') => { const p = [];
    for (let x = x0; x <= x1 + 0.01; x += 1) p.push(f(x) + ',' + f(yc - fn(x - x0)));
    return `<polyline class="${k}" ${data} points="${p.join(' ')}"/>`; };
  const gubbe = (x, yG, h = 50) => { const k = h / 50, F = v => f(v);
    return `<g class="fig-ljud-person" data-x="${F(x)}"><circle class="fig-hopp-huvud" cx="${F(x)}" cy="${F(yG - 50 * k)}" r="${F(8 * k)}"/><path class="fig-hopp-kropp" d="M${F(x)} ${F(yG - 42 * k)} L${F(x)} ${F(yG - 18 * k)}"/>` +
      `<path class="fig-hopp-lem" d="M${F(x)} ${F(yG - 18 * k)} L${F(x - 6 * k)} ${F(yG)} M${F(x)} ${F(yG - 18 * k)} L${F(x + 6 * k)} ${F(yG)} M${F(x)} ${F(yG - 36 * k)} L${F(x - 8 * k)} ${F(yG - 24 * k)} M${F(x)} ${F(yG - 36 * k)} L${F(x + 8 * k)} ${F(yG - 24 * k)}"/></g>`; };
  const ambulans = (xn, yc) => `<g class="fig-ljud-ambulans" data-x="${f(xn)}"><rect class="fig-ljud-bil" x="${f(xn - 20)}" y="${f(yc - 10)}" width="40" height="18" rx="3"/><rect class="fig-ljud-bil-fonster" x="${f(xn + 8)}" y="${f(yc - 7)}" width="9" height="7"/>` +
    `<rect class="fig-ljud-blixt" x="${f(xn - 6)}" y="${f(yc - 15)}" width="10" height="5"/><circle class="fig-ljud-hjul" cx="${f(xn - 11)}" cy="${f(yc + 9)}" r="4"/><circle class="fig-ljud-hjul" cx="${f(xn + 11)}" cy="${f(yc + 9)}" r="4"/></g>`;
  // en logaritmisk frekvensaxel: X(hz), och axeln med markeringar (data-hz) – som i I B3
  const logAxel = (xa, W, hz0, hz1) => { const a = Math.log10(hz0), b = Math.log10(hz1); return hz => xa + (Math.log10(hz) - a) / (b - a) * W; };
  // flygplanet med nosen i (xn, y), ungefär 26 enheter långt
  const flygplan = (xn, y) => { const P = (dx, dy) => f(xn - dx * 0.6) + ' ' + f(y + dy * 0.6);
    return `<g class="fig-ljud-plan" data-x="${f(xn)}" data-y="${f(y)}"><path d="M${P(0, 0)} L${P(10, -4)} L${P(34, -4)} L${P(40, -11)} L${P(44, -11)} L${P(42, 3)} L${P(10, 4)} Z"/>` +
      `<path d="M${P(18, 0)} L${P(28, 10)} L${P(32, 10)} L${P(28, 0)}"/></g>`; };

  Bok.figur('ljud', d => {
    const lage = d.lage || fel('ljud behöver lage: membran, modeller, doppler, orat, jamforelse, resonans, ekolod, isolering – eller (kapitel 2) linjal, membran-hoger, fjader, vakuum, vagtyper, tva-modeller, vagbegrepp, horomraden, aska, hastigheter, orat-delar, orat-vag, huvud, snacka, tonhojd-tid, styrka-tid, gitarrhals, klang-tid, strang-delar, tonomfang, gunga, stamgafflar, stamgaffel-bord, flaskor, vinglas, eko-berg, ekolod-botten, doppler-centrum, ljudbang, decibel, exponering, bullerbekampning, avstandslagen eller audiogram'), B = 440;
    let s = '', H, beskr, nSteg = 0, struktur = false;
    if (lage === 'membran') {
      // A1: tre ögonblick efter varandra (rader); s(x, t) = A · sin(2π(t − u/λ)) där vågen har hunnit (u ≤ λt)
      const lam = 100, kA = 0.9, A = kA * lam / (2 * Math.PI), x0 = 58, x1 = 262, top = 40, rh = 64, mark = 44, xm = x0 + mark;
      const sF = t => x => { const u = x - x0; return u >= 0 && u <= lam * t ? A * Math.sin(2 * Math.PI * (t - u / lam)) : 0; };
      const T = [0.25, 0.75, 1.25];
      s += `<line class="fig-ljud-hjalp" x1="${f(xm)}" y1="${f(top + 2)}" x2="${f(xm)}" y2="${f(top + 2 * rh + 92)}"/>`;
      T.forEach((t, i) => {
        const yc = top + 26 + i * rh, m = sF(t)(x0 + 0.001), mx = x0 - 8 + m;
        let g = `<rect class="fig-ljud-hogtalare" x="10" y="${f(yc - 11)}" width="15" height="22"/>` +
          `<path class="fig-ljud-kon" d="M25 ${f(yc - 11)} L${f(mx)} ${f(yc - 25)} L${f(mx)} ${f(yc + 25)} L25 ${f(yc + 11)} Z"/>` +
          `<line class="fig-ljud-membran" data-utslag="${f(m)}" x1="${f(mx)}" y1="${f(yc - 25)}" x2="${f(mx)}" y2="${f(yc + 25)}"/>`;
        // förtätningarna skuggade: där molekylerna ligger tätare än 1,6 gånger vilan (s' < −0,38), i sina förskjutna lägen
        const ds = x => (sF(t)(x + 0.5) - sF(t)(x - 0.5)); let ii = null;
        for (let x = x0; x <= x1; x += 1) { const tat = ds(x) < -0.38;
          if (tat && ii === null) ii = x + sF(t)(x);
          if ((!tat || x + 1 > x1) && ii !== null) { const xe = x + sF(t)(x); if (ii < x0 + 4) ii = x0 + 4; if (xe - ii > 4) g += `<rect class="fig-ljud-tat" data-tat="" x="${f(ii)}" y="${f(yc - 23)}" width="${f(xe - ii)}" height="46" rx="4"/>`; ii = null; } }
        g += prickband(x0, x1, yc - 19, 5, 8, sF(t), 11, `data-tid="${t}" data-vaglangd="${lam}"`, 0.12);
        g += `<circle class="fig-ljud-markerad" data-vila="${f(xm)}" cx="${f(xm + sF(t)(xm))}" cy="${f(yc - 0.5)}" r="4.4"/>`;
        s += `<g class="fig-ljud-ogonblick" data-rad="${i + 1}">${g}</g>`;
      });
      // steg 1–3 till höger om raderna, steg 4 och 5 under (arbetsorder 32, källan v4: 4 vågen vandrar bort, 5 den
      // markerade biten luft svänger bara lite (pilarna visar fram och tillbaka; en rad, så att texten håller 14 px på
      // mobilen) – underst, vid sin kolumn, så att stegen läses uppifrån)
      s += borjaHar(278, top - 12) + steg(1, 278, top + 12, ['membranet framåt:', 'förtätning']);
      s += steg(2, 278, top + 12 + rh, ['membranet bakåt:', 'förtunning']);
      s += steg(3, 278, top + 12 + 2 * rh, ['framåt igen:', 'ny förtätning']);
      const y4 = top + 2 * rh + 68;
      s += steg(4, 132, y4, ['förtätningarna vandrar bort']) + riktPil(366, y4, 434, y4);
      const y5 = y4 + 34;
      s += `<g class="fig-energi-rorelse">${rorelsePil(xm - 4, y5, xm - 24, y5)}${rorelsePil(xm + 4, y5, xm + 24, y5)}</g>`;
      s += steg(5, xm + 44, y5, ['luften svänger bara lite']);
      H = Math.ceil(y5 + 16); nSteg = 5;
      beskr = 'En högtalare och luften framför den i tre ögonblick. 1: membranet går framåt och trycker ihop luften: en förtätning. 2: membranet går bakåt, och bakom förtätningen blir luften gles: en förtunning. ' +
        '3: membranet går framåt igen och gör en ny förtätning. 4: förtätningarna och förtunningarna vandrar bort från högtalaren. 5: en markerad bit luft svänger bara lite fram och tillbaka medan vågen vandrar vidare.';
    } else if (lage === 'modeller') {
      // A2: samma ljudvåg i partikelmodellen och vågmodellen; vågtopparna där luften är tätast
      const lam = 150, xa = 70, xb = 430, xT = 110, yc = 200, amp = 40, ax = 62;
      s += fet(xa, 20, 'partikelmodellen') + prickband(xa, xb, 34, 5, 8, forskj(lam, 0.95, xT), 5, `data-vaglangd="${lam}" data-topp="${xT}"`, 0.12);
      s += LT(185, 88, 'förtunning', 'fig-mitt') + LT(436, 88, 'förtätning', 'fig-hoger');
      s += fet(xa, 114, 'vågmodellen');
      [xT, xT + lam].forEach(x => { s += `<line class="fig-ljud-hjalp" x1="${f(x)}" y1="${f(76)}" x2="${f(x)}" y2="${f(yc - amp - 3)}"/>`; });
      s += `<line class="fig-ljud-noll" x1="${ax}" y1="${yc}" x2="${xb + 4}" y2="${yc}"/>`;
      s += `<g class="fig-ljud-axel" data-axel="tryck"><line x1="${ax}" y1="${yc + amp + 22}" x2="${ax}" y2="${yc - amp - 30}"/><polygon points="${ax},${yc - amp - 38} ${ax - 5},${yc - amp - 27} ${ax + 5},${yc - amp - 27}"/></g>`;
      s += LT(ax - 6, yc - amp - 22, 'tryck', 'fig-hoger fig-ljud-axeltext');
      s += vagLinje(xa, xb, yc, amp, lam, xT);
      // våglängden mellan de två första topparna
      const ym = yc - amp - 10;
      s += `<g class="fig-ljud-matt" data-matt="vaglangd"><line class="fig-krock-matt" x1="${xT}" y1="${ym}" x2="${xT + lam}" y2="${ym}"/>` +
        `<line class="fig-krock-matt" x1="${xT}" y1="${ym - 5}" x2="${xT}" y2="${ym + 5}"/><line class="fig-krock-matt" x1="${xT + lam}" y1="${ym - 5}" x2="${xT + lam}" y2="${ym + 5}"/></g>`;
      s += LT(xT + lam / 2, ym - 8, 'våglängd', 'fig-mitt');
      s += `<g class="fig-ljud-etikett" data-del="topp">${rader(436, yc - amp - 44, ['vågtopp:', 'högre tryck'], 'fig-hoger')}</g>`;
      s += `<g class="fig-ljud-etikett" data-del="dal">${LT(xT + 1.5 * lam, yc + amp + 26, 'vågdal: lägre tryck', 'fig-mitt')}</g>`;
      H = Math.ceil(yc + amp + 36);
      beskr = 'Samma ljudvåg ritad på två sätt. Överst partikelmodellen: luftens molekyler som prickar, täta i förtätningarna och glesa i förtunningarna. ' +
        'Under vågmodellen: en linje som visar trycket, med den lodräta axeln märkt tryck. Vågtopparna, högre tryck, står under förtätningarna och vågdalarna, lägre tryck, under förtunningarna. Våglängden är avståndet mellan två vågtoppar.';
    } else if (lage === 'doppler') {
      // A3: ambulansen kör åt höger; vågfronterna skickades ut från de platser där den var (centrum bakåt), och de som är
      // framför ligger tätare än de bakom
      const xn = 232, yc = 106, c = 20, u = 0.45 * c, n = 5;
      for (let a = 1; a <= n; a++) s += `<circle class="fig-ljud-front" data-alder="${a}" cx="${f(xn - u * a)}" cy="${yc}" r="${f(c * a)}"/>`;
      s += `<g class="fig-ljud-ambulans"><rect class="fig-ljud-bil" x="${xn - 20}" y="${yc - 10}" width="40" height="18" rx="3"/><rect class="fig-ljud-bil-fonster" x="${xn + 8}" y="${yc - 7}" width="9" height="7"/>` +
        `<rect class="fig-ljud-blixt" x="${xn - 6}" y="${yc - 15}" width="10" height="5"/><circle class="fig-ljud-hjul" cx="${xn - 11}" cy="${yc + 9}" r="4"/><circle class="fig-ljud-hjul" cx="${xn + 11}" cy="${yc + 9}" r="4"/></g>`;
      s += `<g class="fig-energi-rorelse" data-rorelse="bilen">${rorelsePil(xn + 26, yc - 30, xn + 68, yc - 30)}</g>`;
      const yG = 216, person = (x) => `<g class="fig-ljud-person"><circle class="fig-hopp-huvud" cx="${x}" cy="${yG - 50}" r="8"/><path class="fig-hopp-kropp" d="M${x} ${yG - 42} L${x} ${yG - 18}"/>` +
        `<path class="fig-hopp-lem" d="M${x} ${yG - 18} L${x - 6} ${yG} M${x} ${yG - 18} L${x + 6} ${yG} M${x} ${yG - 36} L${x - 8} ${yG - 24} M${x} ${yG - 36} L${x + 8} ${yG - 24}"/></g>`;
      s += `<line class="fig-bord" x1="6" y1="${yG}" x2="${B - 6}" y2="${yG}"/>` + person(24) + person(B - 24);
      s += `<g class="fig-ljud-etikett" data-sida="bakom">${rader(8, yG + 24, ['lång våglängd:', 'mörkare ton'], 'fig-vanster')}</g>`;
      s += `<g class="fig-ljud-etikett" data-sida="framfor">${rader(B - 8, yG + 24, ['kort våglängd:', 'ljusare ton'], 'fig-hoger')}</g>`;
      H = yG + 24 + LRAD + 10;
      beskr = 'En ambulans som kör åt höger med sirenen på. Ljudvågorna sprids som ringar från de platser där ambulansen var. Framför ambulansen ligger ringarna tätt: kort våglängd och ljusare ton för den som står där. ' +
        'Bakom den ligger de glest: lång våglängd och mörkare ton.';
    } else if (lage === 'orat') {
      // A4: örats delar i genomskärning, bara namn
      struktur = true;
      const yc = 118;
      s += `<path class="fig-ljud-huvud" d="M58 40 L330 40 Q360 40 360 70 L360 180 Q360 200 330 200 L58 200 Z"/>`;
      [14, 26, 38].forEach((r, i) => { s += `<path class="fig-ljud-front" d="M${f(4 + i * 12)} ${f(yc - 26)} Q${f(16 + i * 12)} ${yc} ${f(4 + i * 12)} ${f(yc + 26)}"/>`; });
      s += `<path class="fig-ljud-ora" data-del="ytteröra" d="M78 ${yc - 14} C66 ${yc - 40} 70 ${yc - 70} 58 ${yc - 76} C40 ${yc - 84} 26 ${yc - 40} 40 ${yc} C50 ${yc + 30} 56 ${yc + 52} 74 ${yc + 52} C84 ${yc + 52} 84 ${yc + 34} 78 ${yc + 14}"/>`;
      s += `<path class="fig-ljud-gang" data-del="hörselgång" d="M78 ${yc - 14} L196 ${yc - 12} M78 ${yc + 14} L196 ${yc + 12}"/>`;
      s += `<line class="fig-ljud-trumhinna" data-del="trumhinna" x1="196" y1="${yc - 16}" x2="202" y2="${yc + 16}"/>`;
      s += `<g class="fig-ljud-ben" data-del="hörselben"><path d="M203 ${yc - 2} L214 ${yc - 8} L226 ${yc - 2} L238 ${yc - 6} L248 ${yc + 2}"/><circle cx="214" cy="${yc - 8}" r="5"/><circle cx="228" cy="${yc - 3}" r="5"/><rect x="242" y="${yc - 6}" width="9" height="12" rx="2"/></g>`;
      const sp = []; for (let i = 0; i <= 90; i++) { const v = i / 90 * 2.4 * 2 * Math.PI, r = 4 + 24 * i / 90; sp.push(f(286 + r * Math.cos(v)) + ',' + f(yc + r * Math.sin(v))); }
      s += `<polyline class="fig-ljud-snacka" data-del="hörselsnäcka" points="${sp.reverse().join(' ')}"/>`;
      s += `<path class="fig-ljud-nerv" data-del="hörselnerv" d="M312 ${yc - 6} C340 ${yc - 20} 360 ${yc + 4} 390 ${yc - 10} S420 ${yc - 14} 436 ${yc - 8}"/>`;
      const namn = (t, x, y, px, py) => ledare(x, y + (y < yc ? 6 : -20), px, py) + LT(x, y, t, 'fig-mitt fig-halo fig-ljud-namn');
      s += namn('ytteröra', 52, 22, 62, yc - 60) + namn('trumhinna', 178, 22, 199, yc - 14) + namn('hörselsnäcka', 312, 22, 290, yc - 26);
      s += namn('hörselgång', 128, 232, 128, yc + 14) + namn('hörselben', 236, 232, 228, yc + 4) + namn('hörselnerv', 388, 232, 392, yc - 8);
      H = 244;
      beskr = 'Örat i genomskärning. Ljudvågor kommer in från vänster till ytterörat och vidare in i hörselgången. Längst in sitter trumhinnan, sedan de tre hörselbenen, hörselsnäckan och hörselnerven som går till hjärnan.';
    } else if (lage === 'jamforelse') {
      // A5: tonhöjd (frekvens) överst och ljudstyrka (amplitud) underst, i båda modellerna
      const kol = [[8, 214], [226, 432]];
      const panel = (x0, x1, yT, t, lam, kA, amp, typ) => {
        let g = LT((x0 + x1) / 2, yT, t, 'fig-mitt fig-energi-ord');
        const xT = x0 + lam / 2;
        g += prickband(x0, x1, yT + 14, 3, 6.2, forskj(lam, kA, xT), 3, `data-vaglangd="${lam}"`);
        g += vagLinje(x0, x1, yT + 66, amp, lam, xT);
        return `<g class="fig-ljud-ljud" data-ljud="${typ}">${g}</g>`;
      };
      s += LT(B / 2, 20, 'tonhöjd – frekvensen skiljer', 'fig-mitt');
      s += panel(...kol[0], 48, 'ljust: hög frekvens', 40, 0.6, 18, 'ljust') + panel(...kol[1], 48, 'mörkt: låg frekvens', 90, 0.6, 18, 'morkt');
      s += `<line class="fig-ljud-skilje" x1="8" y1="138" x2="432" y2="138"/>`;
      s += LT(B / 2, 162, 'ljudstyrka – amplituden skiljer', 'fig-mitt');
      s += panel(...kol[0], 188, 'starkt: stor amplitud', 56, 0.8, 26, 'starkt') + panel(...kol[1], 188, 'svagt: liten amplitud', 56, 0.18, 7, 'svagt');
      H = 188 + 66 + 26 + 8;
      beskr = 'Fyra ljud i båda modellerna. Överst tonhöjden: det ljusa ljudet har vågtopparna tätt (hög frekvens), det mörka glest (låg frekvens), med samma amplitud. ' +
        'Underst ljudstyrkan: det starka ljudet har höga vågtoppar och mycket täta förtätningar, det svaga låga vågtoppar och nästan jämnt fördelade molekyler – men avståndet mellan förtätningarna är detsamma.';
    } else if (lage === 'resonans') {
      // A6: strängen ensam ger svaga ljudvågor; på gitarrens resonanslåda starkare, med samma våglängd (samma ton)
      const lam = 48, yS = 62, yG = 198;
      s += `<rect class="fig-ljud-fast" x="16" y="${yS - 16}" width="8" height="32"/><rect class="fig-ljud-fast" x="182" y="${yS - 16}" width="8" height="32"/>`;
      s += `<line class="fig-ljud-strang" x1="24" y1="${yS}" x2="182" y2="${yS}"/><path class="fig-ljud-svang" d="M24 ${yS} Q103 ${yS - 22} 182 ${yS} M24 ${yS} Q103 ${yS + 22} 182 ${yS}"/>`;
      s += `<g class="fig-ljud-ljud" data-ljud="svagt">${vagLinje(222, 432, yS, 7, lam, 222 + lam / 2)}</g>`;
      s += borjaHar(84, 32, 'fig-hoger') + steg(1, 100, 26, ['strängen knäpps']);
      s += steg(2, 236, yS + 38, ['svaga ljudvågor']);
      // gitarren: kroppen med ljudhål, strängen över den
      s += `<path class="fig-ljud-gitarr" d="M40 ${yG} C40 ${yG - 46} 92 ${yG - 46} 104 ${yG - 30} C114 ${yG - 50} 176 ${yG - 50} 176 ${yG} C176 ${yG + 50} 114 ${yG + 50} 104 ${yG + 30} C92 ${yG + 46} 40 ${yG + 46} 40 ${yG} Z"/>`;
      s += `<circle class="fig-ljud-hal" cx="128" cy="${yG}" r="13"/><rect class="fig-ljud-stall" x="58" y="${yG - 9}" width="8" height="18"/>`;
      s += `<line class="fig-ljud-strang" x1="62" y1="${yG}" x2="196" y2="${yG}"/><rect class="fig-ljud-hals" x="176" y="${yG - 7}" width="26" height="14"/>`;
      [[34, -1], [182, 1]].forEach(([x, sd]) => { [10, 18].forEach(r => { s += `<path class="fig-ljud-svang" d="M${f(x + sd * r * 0.3)} ${f(yG - r)} Q${f(x + sd * r * 0.75)} ${yG} ${f(x + sd * r * 0.3)} ${f(yG + r)}"/>`; }); });
      s += `<g class="fig-ljud-ljud" data-ljud="starkt">${vagLinje(222, 432, yG, 24, lam, 222 + lam / 2)}</g>`;
      s += steg(3, 40, yG - 64, ['lådan svänger med']);
      s += steg(4, 236, yG + 46, ['starkare ljudvågor,', 'samma ton']);
      H = yG + 46 + 6.5 + LRAD + 12; nSteg = 4;
      beskr = 'En gitarrsträng och en akustisk gitarr. 1: strängen knäpps. 2: strängen ensam ger svaga ljudvågor. 3: på gitarren förs svängningarna till lådan, som svänger med. ' +
        '4: lådan och luften i den sätter mer luft i svängning – ljudvågorna får större amplitud men samma våglängd, så tonen är densamma.';
    } else if (lage === 'ekolod') {
      // A7: signalen ned till fiskstimmet och ekot upp igen; sträckan ned och upp delas med 2
      const yY = 64, yF = 224, xs = 100, xe = 124;
      s += `<rect class="fig-ljud-vatten" x="0" y="${yY}" width="${B}" height="${yF + 34 - yY}"/><line class="fig-ljud-yta" x1="0" y1="${yY}" x2="${B}" y2="${yY}"/>`;
      s += `<path class="fig-ljud-bat" d="M50 ${yY - 18} L176 ${yY - 18} L160 ${yY + 4} L66 ${yY + 4} Z"/><rect class="fig-ljud-hytt" x="84" y="${yY - 36}" width="44" height="18"/>`;
      s += `<g class="fig-ljud-klocka"><circle cx="150" cy="${yY - 32}" r="9"/><line x1="150" y1="${yY - 32}" x2="150" y2="${yY - 38}"/><line x1="150" y1="${yY - 32}" x2="155" y2="${yY - 30}"/><rect x="147" y="${yY - 45}" width="6" height="3"/></g>`;
      for (let i = 0; i < 9; i++) { const fx = 74 + (i % 3) * 26 + (i % 2) * 6, fy = yF - 10 + Math.floor(i / 3) * 10; s += `<path class="fig-ljud-fisk" d="M${fx} ${fy} q9 -6 16 0 q-7 6 -16 0 Z M${fx + 16} ${fy} l5 -4 l0 8 Z"/>`; }
      s += riktPil(xs, yY + 8, xs, yF - 18, 'fig-ljud-signal', 'data-vag="ned"') + riktPil(xe, yF - 18, xe, yY + 8, 'fig-ljud-eko', 'data-vag="upp"');
      [0.3, 0.55].forEach(t => { const y = yY + 8 + t * (yF - 26 - yY); s += `<path class="fig-ljud-front" d="M${xs - 9} ${f(y)} Q${xs} ${f(y + 6)} ${xs + 9} ${f(y)}"/>`; });
      s += borjaHar(214, 22, 'fig-vanster') + steg(1, 200, 48, ['ljudsignalen skickas ned,', 'klockan startar']);
      s += steg(4, 200, 104, ['ekolodet hör ekot,', 'klockan stoppar']);
      s += steg(3, 200, 160, ['ekot studsar tillbaka']);
      s += steg(2, 200, yF - 4, ['signalen når fiskstimmet']);
      s += steg(5, 20, yF + 50, ['sträckan ned och upp delas med 2']);
      H = yF + 50 + 16; nSteg = 5;
      beskr = 'En båt med ett ekolod. 1: ekolodet skickar ned en ljudsignal, och klockan startar. 2: signalen når ett fiskstim. 3: ekot studsar tillbaka upp. 4: ekolodet hör ekot, och klockan stoppar. ' +
        '5: ljudet har gått både ned och upp, så sträckan delas med 2 för att få djupet.';
    } else if (lage === 'isolering') {
      // A8: samma ljudvåg från vänster mot en tung vägg och mot luftig isolering; svagare våg ut
      const lam = 40, rad = (yc, ut, amp, namn, vagg) => {
        let g = `<g class="fig-ljud-ljud" data-ljud="in">${vagLinje(10, 150, yc, 20, lam, 10 + lam / 2)}</g>`;
        g += vagg;
        g += `<g class="fig-ljud-ljud" data-ljud="ut">${vagLinje(ut, 432, yc, amp, lam, ut + lam / 2)}</g>`;
        return `<g class="fig-ljud-isolering" data-satt="${namn}">${g}</g>`; };
      const y1 = 80, y2 = 208;
      let vagg = `<rect class="fig-ljud-betong" x="160" y="${y1 - 46}" width="44" height="92"/>`;
      const r = slump(7); for (let i = 0; i < 26; i++) vagg += `<circle class="fig-ljud-ballast" cx="${f(166 + (r() + 0.5) * 32)}" cy="${f(y1 - 40 + (r() + 0.5) * 80)}" r="${f(1.5 + (r() + 0.5) * 1.5)}"/>`;
      s += rad(y1, 214, 4, 'vagg', vagg) + LT(182, y1 - 56, 'tung vägg (betong)', 'fig-mitt') + LT(432, y1 + 44, 'svag våg ut', 'fig-hoger');
      let iso = `<rect class="fig-ljud-isomaterial" x="160" y="${y2 - 46}" width="96" height="92"/>`;
      for (let i = 0; i < 7; i++) iso += `<path class="fig-ljud-fiber" d="M162 ${y2 - 40 + i * 13} q12 -6 24 0 t24 0 t24 0 t20 0"/>`;
      iso += `<polyline class="fig-ljud-studs" points="160,${y2} 184,${y2 - 34} 206,${y2 + 30} 226,${y2 - 26} 244,${y2 + 18} 256,${y2}"/>`;
      [184, 226].forEach(x => { iso += `<path class="fig-ljus-varme" d="M${x - 4} ${y2 + 40} q4 -5 0 -10 t0 -10"/>`; });
      s += rad(y2, 266, 9, 'isolering', iso) + LT(208, y2 - 56, 'luftig isolering', 'fig-mitt') + LT(208, y2 + 70, 'en del blir värme', 'fig-mitt fig-ljus-varme-text') + LT(432, y2 + 44, 'svagare våg ut', 'fig-hoger');
      H = y2 + 80;
      beskr = 'Två sätt att isolera mot ljud. Samma ljudvåg kommer från vänster. Överst en tung betongvägg: bara en svag våg kommer ut på andra sidan. ' +
        'Underst ett luftigt isoleringsmaterial: vågen studsar runt bland fibrerna, en del av energin blir värme, och en svagare våg kommer ut.';
    // ---------- Kapitel 2 Ljud och ljus, avsnitt I Vad ljud är (arbetsorder 33, 2026-11-21) ----------
    // Egna lägen (kapitel 2 har egna interna namn; figurernas id i texten är A1, A2 …, som i källan). Färgerna enligt
    // README, "Färger för ljud och ljus – standard för kapitel 2".
    } else if (lage === 'linjal') {
      // I A1: linjalen över bordskanten i steg 1–4; den fria änden svänger upp och ned, och ljudet sprids från den
      const yR = 120, xK = 190, L = 110, xT = xK + L, ut = 36;
      const fri = (dy, k) => `<path class="fig-ljud-linjal ${k}" data-utslag="${dy}" d="M${xK} ${yR} Q${f(xK + L * 0.55)} ${yR} ${xT} ${yR + dy}"/>`;
      s += `<rect class="fig-ljud-bord" x="8" y="${yR + 4}" width="${xK - 8}" height="16"/>` +
        `<rect class="fig-ljud-bord" x="18" y="${yR + 20}" width="10" height="80"/><rect class="fig-ljud-bord" x="104" y="${yR + 20}" width="10" height="80"/>`;
      s += `<line class="fig-ljud-linjal" x1="34" y1="${yR}" x2="${xK}" y2="${yR}"/>`;
      s += fri(-ut, 'fig-ljud-spok') + fri(ut, 'fig-ljud-spok') + fri(0, '');
      s += `<rect class="fig-ljud-hand" data-del="handen" x="62" y="${yR - 24}" width="66" height="20" rx="9"/>` +
        `<path class="fig-ljud-handlinje" d="M78 ${yR - 22} l0 16 M94 ${yR - 22} l0 16 M110 ${yR - 22} l0 16"/>`;
      s += `<g class="fig-energi-rorelse" data-rorelse="anden">${rorelsePil(xT + 16, yR - 4, xT + 16, yR - ut + 4)}${rorelsePil(xT + 16, yR + 4, xT + 16, yR + ut - 4)}</g>`;
      [40, 58, 76].forEach(r => { const a = 26 * GR;
        s += `<path class="fig-ljud-front" data-ljudvag="" d="M${f(xT + 8 + r * Math.cos(-a))} ${f(yR + r * Math.sin(-a))} A${r} ${r} 0 0 1 ${f(xT + 8 + r * Math.cos(a))} ${f(yR + r * Math.sin(a))}"/>`; });
      s += borjaHar(8, 22, 'fig-vanster') + steg(1, 20, 46, ['håll fast linjalen och knäpp', 'den fria änden nedåt']);
      s += steg(2, xT + 26, 66, ['svänger upp']);
      s += steg(3, xT + 26, yR + 54, ['svänger ned igen – många', 'gånger varje sekund'], -1);
      s += steg(4, 374, yR + 106, ['ljudet sprids', 'ut i luften'], -1);
      H = yR + 106 + 6.5 + LRAD + 12; nSteg = 4;
      beskr = 'En linjal som ligger på ett bord med halva längden utanför kanten. 1: handen håller fast linjalen mot bordet, och den fria änden knäpps nedåt. ' +
        '2: linjalen svänger upp. 3: den svänger ned igen, och rörelsen upprepas många gånger varje sekund. 4: ett surrande ljud sprids ut i luften från den svängande änden.';
    } else if (lage === 'membran-hoger') {
      // I A2: högtalaren i tre ögonblick (rader) och vågen åt höger. Prickarna är samma molekyler i alla rader: var och en
      // står kvar nära sitt viloläge (data-vila), bara tätare eller glesare – det är förtätningarna som vandrar.
      const lam = 100, kA = 0.9, A = kA * lam / (2 * Math.PI), x0 = 58, x1 = 262, top = 40, rh = 64, xm = x0 + 44;
      const sF = t => x => { const u = x - x0; return u >= 0 && u <= lam * t ? A * Math.sin(2 * Math.PI * (t - u / lam)) : 0; };
      // molekylerna: ett fast rutnät med lite oordning (samma i varje rad), förskjutna s(x) i varje ögonblick
      const r = slump(21), vila = [];
      for (let j = 0; j < 5; j++) for (let x = x0 + 4 + (j % 2) * 4; x < x1 - 2; x += 8) vila.push([x + r() * 8 * 0.12, j * 8 * 0.9 + r() * 8 * 0.35]);
      s += `<line class="fig-ljud-hjalp" x1="${f(xm)}" y1="${f(top + 2)}" x2="${f(xm)}" y2="${f(top + 2 * rh + 50)}"/>`;
      [0.25, 0.75, 1.25].forEach((t, i) => {
        const yc = top + 26 + i * rh, m = sF(t)(x0 + 0.001), mx = x0 - 8 + m;
        let g = `<rect class="fig-ljud-hogtalare" x="10" y="${f(yc - 11)}" width="15" height="22"/>` +
          `<path class="fig-ljud-kon" d="M25 ${f(yc - 11)} L${f(mx)} ${f(yc - 25)} L${f(mx)} ${f(yc + 25)} L25 ${f(yc + 11)} Z"/>` +
          `<line class="fig-ljud-membran" data-utslag="${f(m)}" x1="${f(mx)}" y1="${f(yc - 25)}" x2="${f(mx)}" y2="${f(yc + 25)}"/>`;
        const ds = x => (sF(t)(x + 0.5) - sF(t)(x - 0.5)); let ii = null;
        for (let x = x0; x <= x1; x += 1) { const tat = ds(x) < -0.38;
          if (tat && ii === null) ii = x + sF(t)(x);
          if ((!tat || x + 1 > x1) && ii !== null) { const xe = x + sF(t)(x); if (ii < x0 + 4) ii = x0 + 4; if (xe - ii > 4) g += `<rect class="fig-ljud-tat" data-tat="" x="${f(ii)}" y="${f(yc - 23)}" width="${f(xe - ii)}" height="46" rx="4"/>`; ii = null; } }
        g += `<g class="fig-ljud-prickar" data-tid="${t}" data-vaglangd="${lam}">` +
          vila.map(([x, y], k) => `<circle class="fig-ljud-prick" data-i="${k}" data-vila="${f(x)}" cx="${f(x + sF(t)(x))}" cy="${f(yc - 19 + y)}" r="2.3"/>`).join('') + '</g>';
        g += `<circle class="fig-ljud-markerad" data-vila="${f(xm)}" cx="${f(xm + sF(t)(xm))}" cy="${f(yc - 0.5)}" r="4.4"/>`;
        s += `<g class="fig-ljud-ogonblick" data-rad="${i + 1}">${g}</g>`;
      });
      s += borjaHar(278, top - 12) + steg(1, 278, top + 12, ['membranet framåt:', 'förtätning']);
      s += steg(2, 278, top + 12 + rh, ['membranet bakåt:', 'förtunning']);
      s += steg(3, 278, top + 12 + 2 * rh, ['framåt igen:', 'ny förtätning']);
      const y4 = top + 2 * rh + 68;
      s += steg(4, 70, y4, ['förtätningarna vandrar åt höger']) + riktPil(352, y4, 430, y4, '', 'data-vagen="hoger"');
      H = Math.ceil(y4 + 16); nSteg = 4;
      beskr = 'En högtalare och luften framför den i tre ögonblick, med luftens molekyler som prickar. 1: membranet går framåt och trycker ihop luften: en förtätning. ' +
        '2: membranet går bakåt, och bakom förtätningen blir luften gles: en förtunning. 3: membranet går framåt igen och gör en ny förtätning. ' +
        '4: förtätningarna och förtunningarna vandrar bort åt höger. Prickarna ligger kvar på ungefär samma ställen i alla tre ögonblicken, bara tätare eller glesare.';
    } else if (lage === 'fjader') {
      // I A3: spiralfjädern i tre ögonblick; en förtätning (knuff framåt och tillbaka) vandrar åt höger. Varvens förskjutning
      // s(x) = D · exp(−((x − c) / w)²): varven framför mitten trycks ihop, och när förtätningen har passerat är s ≈ 0 igen.
      const x0 = 52, n = 22, a = 10, D = 7, w = 18, top = 40, rh = 64, km = 10, xm = x0 + km * a;
      const sF = c => x => D * Math.exp(-((x - c) / w) * ((x - c) / w));
      s += `<line class="fig-ljud-hjalp" x1="${f(xm)}" y1="${f(top + 2)}" x2="${f(xm)}" y2="${f(top + 2 * rh + 46)}"/>`;
      [x0 + 26, xm, x0 + (n - 1) * a - 16].forEach((c, i) => {
        const yc = top + 26 + i * rh, sx = sF(c);
        let g = `<line class="fig-bord" x1="${x0 - 30}" y1="${yc + 18}" x2="${x0 + n * a + 4}" y2="${yc + 18}"/>`;
        // förtätningen skuggad: där varven ligger tätare än 0,8 gånger vilan
        const xs = Array.from({ length: n }, (_, k) => x0 + k * a + sx(x0 + k * a));
        let ii = null; for (let k = 1; k < n; k++) { const tat = xs[k] - xs[k - 1] < a * 0.8;
          if (tat && ii === null) ii = xs[k - 1]; if ((!tat || k === n - 1) && ii !== null) { const xe = tat ? xs[k] : xs[k - 1]; g += `<rect class="fig-ljud-tat" data-tat="" x="${f(ii - 4)}" y="${f(yc - 17)}" width="${f(xe - ii + 8)}" height="34" rx="4"/>`; ii = null; } }
        g += `<line class="fig-ljud-fjaderaxel" x1="${f(xs[0])}" y1="${yc}" x2="${f(xs[n - 1])}" y2="${yc}"/>`;
        xs.forEach((x, k) => { g += `<ellipse class="fig-ljud-varv${k === km ? ' fig-ljud-varv-markerad' : ''}" data-k="${k}" data-vila="${f(x0 + k * a)}" cx="${f(x)}" cy="${yc}" rx="3.4" ry="14"/>`; });
        if (i === 0) g += `<rect class="fig-ljud-hand" data-del="handen" x="${x0 - 30}" y="${yc - 10}" width="20" height="20" rx="7"/>` +
          `<g class="fig-energi-rorelse" data-rorelse="handen">${rorelsePil(x0 - 26, yc - 26, x0 + 6, yc - 26)}</g>`;
        s += `<g class="fig-ljud-ogonblick" data-rad="${i + 1}" data-mitt="${f(c)}">${g}</g>`;
      });
      s += borjaHar(278, top - 12) + steg(1, 278, top + 12, ['knuff framåt:', 'varven trycks ihop']);
      s += steg(2, 278, top + 12 + rh, ['förtätningen', 'vandrar']);
      s += steg(3, 278, top + 12 + 2 * rh, ['når andra änden;', 'varvet är tillbaka']);
      H = top + 12 + 2 * rh + 6.5 + LRAD + 12; nSteg = 3;
      beskr = 'En spiralfjäder på ett bord i tre ögonblick. 1: handen knuffar ena änden framåt, och varven trycks ihop. 2: förtätningen vandrar längs fjädern. ' +
        '3: förtätningen når andra änden. Ett rödmarkerat varv i mitten har bara rört sig lite fram och tillbaka och är tillbaka på sin plats.';
    } else if (lage === 'vakuum') {
      // I A4: vakuumförsöket i fyra rader. Klockan hänger i en tråd i glasklockan (vibrationerna leds inte ut genom bordet);
      // luften som prickar (antal: data-luft), ljudvågorna till örat (antal: data-ljud), pumpen till vänster.
      const rad = (i, luft, ljud, pump) => {
        const yt = 28 + i * 64, cx = 62, yb = yt + 50, r = slump(40 + i);
        let g = `<rect class="fig-ljud-platta" x="${cx - 36}" y="${yb}" width="72" height="6"/>`;
        g += `<path class="fig-ljud-glas" d="M${cx - 30} ${yb} L${cx - 30} ${yt + 18} Q${cx - 30} ${yt} ${cx} ${yt} Q${cx + 30} ${yt} ${cx + 30} ${yt + 18} L${cx + 30} ${yb} Z"/>`;
        for (let k = 0; k < luft; k++) g += `<circle class="fig-ljud-prick fig-ljud-luft" cx="${f(cx + r() * 54)}" cy="${f(yt + 26 + r() * 40)}" r="1.8"/>`;
        g += `<line class="fig-ljud-trad" x1="${cx}" y1="${yt + 2}" x2="${cx}" y2="${yt + 18}"/>`;
        g += `<g class="fig-ljud-vackare" data-x="${cx}" data-y="${yt + 30}"><circle cx="${cx}" cy="${yt + 30}" r="10"/><line x1="${cx}" y1="${yt + 30}" x2="${cx}" y2="${yt + 24}"/><line x1="${cx}" y1="${yt + 30}" x2="${cx + 5}" y2="${yt + 32}"/>` +
          `<circle class="fig-ljud-bjallra" cx="${cx - 8}" cy="${yt + 19}" r="3.5"/><circle class="fig-ljud-bjallra" cx="${cx + 8}" cy="${yt + 19}" r="3.5"/></g>`;
        g += `<path class="fig-ljud-ringer" d="M${cx - 16} ${yt + 14} l-4 -4 M${cx + 16} ${yt + 14} l4 -4"/>`;
        g += `<path class="fig-ljud-ror" d="M${cx - 36} ${yb + 3} L${cx - 50} ${yb + 3} L${cx - 50} ${yt + 30}"/><rect class="fig-ljud-pump" x="${cx - 58}" y="${yt + 14}" width="16" height="16" rx="2"/>`;
        if (pump) g += `<g class="fig-ljud-luftpil" data-luftpil="${pump}">${pump === 'ut' ? riktPil(cx - 50, yt + 12, cx - 50, yt - 6) : riktPil(cx - 50, yt - 6, cx - 50, yt + 12)}</g>`;
        const ora = `<path class="fig-ljud-ora" d="M${cx + 66} ${yt + 14} C${cx + 82} ${yt + 10} ${cx + 84} ${yt + 34} ${cx + 74} ${yt + 40} C${cx + 68} ${yt + 44} ${cx + 70} ${yt + 50} ${cx + 64} ${yt + 50}"/>`;
        let v = ''; for (let k = 0; k < ljud; k++) { const x = cx + 38 + k * 8; v += `<path class="fig-ljud-front" d="M${x} ${yt + 16} Q${x + 6} ${yt + 30} ${x} ${yt + 44}"/>`; }
        return `<g class="fig-ljud-forsok" data-rad="${i + 1}" data-luft="${luft}" data-ljud="${ljud}">${g}${ora}${v}</g>`;
      };
      s += rad(0, 40, 3, null) + rad(1, 14, 1, 'ut') + rad(2, 2, 0, 'ut') + rad(3, 40, 3, 'in');
      s += borjaHar(160, 19) + steg(1, 160, 40, ['klockan ringer under glasklockan,', 'ljudvågorna når örat']);
      s += steg(2, 160, 102, ['pumpen suger ut luften: svagare', 'ljud, fast klockan ringer']);
      s += steg(3, 160, 166, ['nästan ingen luft kvar:', 'nästan inget ljud hörs']);
      s += steg(4, 160, 230, ['luften släpps in igen:', 'ljudet kommer tillbaka']);
      H = 230 + 6.5 + LRAD + 12; nSteg = 4;
      beskr = 'Vakuumförsöket i fyra steg. En väckarklocka hänger i en tråd under en glasklocka, så att vibrationerna inte leds ut genom bordet. 1: klockan ringer, och ljudvågorna når örat. ' +
        '2: en pump suger ut luften – ljudet blir svagare, fast klockan fortfarande ringer. 3: nästan ingen luft är kvar, och nästan inget ljud hörs. 4: luften släpps in igen, och ljudet kommer tillbaka.';
    } else if (lage === 'vagtyper') {
      // I A5: samma spiralfjäder två gånger. Överst longitudinell våg (varven fram och tillbaka längs fjädern), underst
      // transversell (en puckel; varven på tvären). Pil för vågens riktning, dubbelpil (rörelsepilar) för varvens rörelse.
      struktur = true;
      const x0 = 70, n = 26, a = 11, yL = 74, yT = 206;
      // longitudinell: två förtätningar
      let g = fet(8, 24, 'longitudinell våg');
      const sL = x => 5 * Math.sin(2 * Math.PI * (x - x0) / 110);
      const xs = Array.from({ length: n }, (_, k) => x0 + k * a + sL(x0 + k * a));
      for (let k = 1; k < n; k++) if (xs[k] - xs[k - 1] < a * 0.75 && !(xs[k - 1] - (xs[k - 2] || -99) < a * 0.75)) { let e = k; while (e + 1 < n && xs[e + 1] - xs[e] < a * 0.75) e++;
        g += `<rect class="fig-ljud-tat" data-tat="" x="${f(xs[k - 1] - 4)}" y="${yL - 16}" width="${f(xs[e] - xs[k - 1] + 8)}" height="32" rx="4"/>`; }
      g += `<line class="fig-ljud-fjaderaxel" x1="${f(xs[0])}" y1="${yL}" x2="${f(xs[n - 1])}" y2="${yL}"/>`;
      xs.forEach((x, k) => { g += `<ellipse class="fig-ljud-varv" data-k="${k}" cx="${f(x)}" cy="${yL}" rx="3" ry="12"/>`; });
      g += `<rect class="fig-ljud-hand" data-del="handen" x="${x0 - 36}" y="${yL - 10}" width="20" height="20" rx="7"/>`;
      g += `<g class="fig-energi-rorelse fig-ljud-dubbel" data-riktning="langs" data-del="handen">${rorelsePil(x0 - 26, yL + 20, x0 - 46, yL + 20)}${rorelsePil(x0 - 26, yL + 20, x0 - 6, yL + 20)}</g>`;
      g += `<g class="fig-energi-rorelse fig-ljud-dubbel" data-riktning="langs" data-del="varven">${rorelsePil(386, yL, 366, yL)}${rorelsePil(386, yL, 406, yL)}</g>`;
      g += rader(386, yL + 30, ['varvens', 'rörelse'], 'fig-mitt');
      g += riktPil(200, yL - 30, 280, yL - 30, '', 'data-vagen=""') + LT(286, yL - 24, 'vågen', 'fig-vanster');
      s += `<g class="fig-ljud-vagtyp" data-vagtyp="longitudinell">${g}</g>`;
      s += `<line class="fig-ljud-skilje" x1="8" y1="134" x2="432" y2="134"/>`;
      // transversell: en puckel vid x = 230
      g = fet(8, 160, 'transversell våg');
      const yP = x => yT - 26 * Math.exp(-((x - 200) / 28) * ((x - 200) / 28));
      const pts = []; for (let x = x0; x <= x0 + (n - 1) * a; x += 2) pts.push(f(x) + ',' + f(yP(x)));
      g += `<polyline class="fig-ljud-fjaderaxel" points="${pts.join(' ')}"/>`;
      for (let k = 0; k < n; k++) { const x = x0 + k * a; g += `<ellipse class="fig-ljud-varv" data-k="${k}" cx="${f(x)}" cy="${f(yP(x))}" rx="3" ry="12"/>`; }
      g += `<rect class="fig-ljud-hand" data-del="handen" x="${x0 - 36}" y="${yT - 10}" width="20" height="20" rx="7"/>`;
      g += `<g class="fig-energi-rorelse fig-ljud-dubbel" data-riktning="tvars" data-del="handen">${rorelsePil(x0 - 52, yT, x0 - 52, yT - 20)}${rorelsePil(x0 - 52, yT, x0 - 52, yT + 20)}</g>`;
      g += `<g class="fig-energi-rorelse fig-ljud-dubbel" data-riktning="tvars" data-del="varven">${rorelsePil(386, yT, 386, yT - 22)}${rorelsePil(386, yT, 386, yT + 22)}</g>`;
      g += rader(386, yT + 44, ['varvens', 'rörelse'], 'fig-mitt');
      g += riktPil(200, yT - 46, 280, yT - 46, '', 'data-vagen=""') + LT(286, yT - 40, 'vågen', 'fig-vanster');
      s += `<g class="fig-ljud-vagtyp" data-vagtyp="transversell">${g}</g>`;
      H = yT + 44 + LRAD + 10;
      beskr = 'Samma spiralfjäder två gånger. Överst en longitudinell våg: handen rör sig fram och tillbaka längs fjädern, det blir förtätningar och förtunningar, och varven rör sig fram och tillbaka längs fjädern medan vågen går åt höger. ' +
        'Underst en transversell våg: handen rör sig åt sidan, en puckel vandrar åt höger, och varven rör sig på tvären.';
    } else if (lage === 'tva-modeller') {
      // I B1: samma ljudvåg i partikelmodellen och vågmodellen, rakt ovanför varandra. Vågtopparna rakt under förtätningarna,
      // vågdalarna rakt under förtunningarna (streckade hjälplinjer). Våglängden lika lång i båda.
      struktur = true;
      const lam = 130, xa = 70, xb = 360, xT = 100, yc = 180, amp = 34, ax = 62, yB = 40;
      s += prickband(xa, xb, yB, 5, 8, forskj(lam, 0.95, xT), 5, `data-vaglangd="${lam}" data-topp="${xT}"`, 0.12);
      const matt = (x1, x2, y, ty, data) => `<g class="fig-ljud-matt" data-matt="vaglangd" ${data}><line class="fig-krock-matt" x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/>` +
        `<line class="fig-krock-matt" x1="${x1}" y1="${y - 5}" x2="${x1}" y2="${y + 5}"/><line class="fig-krock-matt" x1="${x2}" y1="${y - 5}" x2="${x2}" y2="${y + 5}"/></g>` + LT((x1 + x2) / 2, ty, 'våglängd', 'fig-mitt');
      s += matt(xT, xT + lam, 28, 20, 'data-modell="partikel"');
      s += LT(xT, 96, 'förtätning', 'fig-mitt') + LT(xT + 1.5 * lam, 96, 'förtunning', 'fig-mitt');
      for (let x = xT; x <= xb + 0.1; x += lam / 2) { const topp = Math.round((x - xT) / (lam / 2)) % 2 === 0;
        s += `<line class="fig-ljud-hjalp" data-hjalp="${topp ? 'topp' : 'dal'}" x1="${f(x)}" y1="104" x2="${f(x)}" y2="${f(topp ? yc - amp - 2 : yc + amp + 2)}"/>`; }
      s += `<line class="fig-ljud-mittlinje" x1="${ax}" y1="${yc}" x2="${xb}" y2="${yc}"/>` + rader(xb + 6, yc + 2, ['vanligt', 'lufttryck'], 'fig-vanster');
      s += `<g class="fig-ljud-axel" data-axel="tryck"><line x1="${ax}" y1="${yc + amp + 12}" x2="${ax}" y2="${yc - amp - 26}"/><polygon points="${ax},${yc - amp - 34} ${ax - 5},${yc - amp - 23} ${ax + 5},${yc - amp - 23}"/></g>`;
      s += LT(ax - 6, yc - amp - 20, 'tryck', 'fig-hoger fig-ljud-axeltext');
      s += vagLinje(xa, xb, yc, amp, lam, xT);
      s += LT(xb + 6, yc - amp + 6, 'vågtopp', 'fig-vanster') + LT(xT + 1.5 * lam, yc + amp + 22, 'vågdal', 'fig-mitt');
      s += matt(xT, xT + lam, yc + amp + 12, yc + amp + 32, 'data-modell="vag"').replace(`>${'våglängd'}<`, '>våglängd<');
      const yA = yc + amp + 46;
      s += `<g class="fig-ljud-axel" data-axel="avstand"><line x1="${ax}" y1="${yA}" x2="${xb - 6}" y2="${yA}"/><polygon points="${xb + 2},${yA} ${xb - 9},${yA - 5} ${xb - 9},${yA + 5}"/></g>`;
      s += LT(xb + 8, yA + 6, 'avstånd', 'fig-vanster fig-ljud-axeltext');
      H = yA + 14;
      beskr = 'Samma ljudvåg ritad på två sätt, rakt ovanför varandra. Överst partikelmodellen: luften som prickar, täta i förtätningarna och glesa i förtunningarna. ' +
        'Under den vågmodellen: en linje som visar trycket. Varje vågtopp står rakt under en förtätning och varje vågdal rakt under en förtunning (streckade linjer). ' +
        'Den lodräta axeln är märkt tryck och den vågräta avstånd, och en streckad mittlinje visar det vanliga lufttrycket. Våglängden är lika lång i båda modellerna.';
    } else if (lage === 'vagbegrepp') {
      // I B2: en våg med våglängd, amplitud, vågtopp och vågdal utmärkta; under den hög och låg frekvens med samma
      // amplitud. Alla vågor har avstånd på den vågräta axeln och visar ljud i samma ämne.
      struktur = true;
      const dubbel = (x1, y1, x2, y2, data) => { const v = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(v), si = Math.sin(v), l = 8, w = 4;
        const spets = (x, y, k) => `<polygon points="${f(x)},${f(y)} ${f(x - k * l * c - w * si)},${f(y - k * l * si + w * c)} ${f(x - k * l * c + w * si)},${f(y - k * l * si - w * c)}"/>`;
        return `<g class="fig-ljud-pilmatt" ${data}><line x1="${f(x1 + l * 0.8 * c)}" y1="${f(y1 + l * 0.8 * si)}" x2="${f(x2 - l * 0.8 * c)}" y2="${f(y2 - l * 0.8 * si)}"/>${spets(x2, y2, 1)}${spets(x1, y1, -1)}</g>`; };
      const axel = (x1, x2, y, tx) => `<g class="fig-ljud-axel" data-axel="avstand"><line x1="${x1}" y1="${y}" x2="${x2 - 6}" y2="${y}"/><polygon points="${x2 + 2},${y} ${x2 - 9},${y - 5} ${x2 - 9},${y + 5}"/></g>` + tx;
      const lam = 120, xT = 100, yc = 74, amp = 30, x0 = 40, x1 = 340;
      s += `<line class="fig-ljud-mittlinje" x1="${x0}" y1="${yc}" x2="${x1}" y2="${yc}"/>`;
      s += `<g class="fig-ljud-ljud" data-ljud="huvud">${vagLinje(x0, x1, yc, amp, lam, xT)}</g>`;
      s += dubbel(xT, yc - amp - 12, xT + lam, yc - amp - 12, `data-matt="vaglangd" data-langd="${lam}"`) + LT(xT + lam / 2, yc - amp - 20, 'våglängd', 'fig-mitt');
      s += dubbel(x1, yc, x1, yc - amp, `data-matt="amplitud" data-langd="${amp}"`) + LT(x1 + 8, yc - amp / 2 + 6, 'amplitud', 'fig-vanster');
      s += LT(xT + lam + 30, yc - amp + 8, 'vågtopp', 'fig-vanster') + ledare(xT + lam + 27, yc - amp + 1, xT + lam + 4, yc - amp);
      s += LT(xT + lam / 2, yc + amp + 22, 'vågdal', 'fig-mitt');
      s += axel(x0, x1 + 20, yc + amp + 40, LT(x1 + 28, yc + amp + 46, 'avstånd', 'fig-vanster fig-ljud-axeltext'));
      const panel = (xa, xb, l, typ, rubrik, under) => { const yv = 214, a2 = 20;
        return `<g class="fig-ljud-ljud" data-ljud="${typ}">${LT((xa + xb) / 2, yv - a2 - 16, rubrik, 'fig-mitt fig-energi-ord')}${vagLinje(xa, xb - 10, yv, a2, l, xa + l / 4)}</g>` +
          axel(xa, xb, yv + a2 + 12, LT(xb, yv + a2 + 34, 'avstånd', 'fig-hoger fig-ljud-axeltext')) + LT(xa, yv + a2 + 34, under, 'fig-vanster'); };
      s += `<line class="fig-ljud-skilje" x1="8" y1="162" x2="432" y2="162"/>`;
      s += panel(14, 214, 30, 'hog', 'hög frekvens', 'kort våglängd') + panel(234, 432, 80, 'lag', 'låg frekvens', 'lång våglängd');
      H = 214 + 20 + 46;
      beskr = 'En ljudvåg i vågmodellen med avstånd på den vågräta axeln. Våglängden är markerad från en vågtopp till nästa, amplituden från mittlinjen upp till en vågtopp, och en vågtopp och en vågdal har namn. ' +
        'Under den två vågor i samma ämne med samma amplitud: till vänster hög frekvens med många vågtoppar tätt och kort våglängd, till höger låg frekvens med få vågtoppar glest och lång våglängd.';
    } else if (lage === 'horomraden') {
      // I B3: frekvensaxeln med logaritmisk skala (1 Hz – 200 000 Hz): infraljud, hörbart ljud och ultraljud; under den
      // hörselområdena som staplar (människa, hund, fladdermus, delfin) och, för sig och märkta "läten", elefantens och
      // blåvalens låga läten. data-fran/data-till är frekvenserna (Hz).
      struktur = true;
      const xa = 20, W = 384, lg = Math.log10(200000), X = hz => xa + Math.log10(hz) / lg * W, yA = 48;
      [['infraljud', 1, 20], ['hörbart ljud', 20, 20000], ['ultraljud', 20000, 200000]].forEach(([t, a, b], i) => {
        s += `<rect class="fig-ljud-omrade fig-ljud-omrade-${i}" data-omrade="${t}" x="${f(X(a))}" y="${yA - 16}" width="${f(X(b) - X(a))}" height="12"/>` + LT((X(a) + X(b)) / 2, yA - 24, t, 'fig-mitt'); });
      s += `<g class="fig-ljud-axel" data-axel="frekvens" data-skala="log"><line x1="${xa}" y1="${yA}" x2="${f(X(200000) + 4)}" y2="${yA}"/><polygon points="${f(X(200000) + 14)},${yA} ${f(X(200000) + 3)},${yA - 5} ${f(X(200000) + 3)},${yA + 5}"/></g>`;
      [[20, '20'], [200, '200'], [2000, '2 000'], [20000, '20 000'], [200000, '200 000']].forEach(([hz, t]) => {
        s += `<line class="fig-ljud-tick" data-hz="${hz}" x1="${f(X(hz))}" y1="${yA - 4}" x2="${f(X(hz))}" y2="${yA + 5}"/>` + LT(X(hz), yA + 22, t, 'fig-mitt'); });
      s += LT(xa, yA + 22, 'Hz', 'fig-vanster fig-ljud-axeltext');
      const stapel = (namn, a, b, y, k = '') => `<g class="fig-ljud-stapel ${k}" data-namn="${namn}" data-fran="${a}" data-till="${b}"><rect x="${f(X(a))}" y="${y - 8}" width="${f(X(b) - X(a))}" height="14" rx="3"/></g>` +
        LT(X(a) - 6, y + 4, namn, 'fig-hoger');
      let g = fet(xa, yA + 50, 'hörselområden');
      [['människa', 20, 20000], ['hund', 60, 45000], ['fladdermus', 2000, 110000], ['delfin', 100, 150000]].forEach(([n, a, b], i) => { g += stapel(n, a, b, yA + 77 + i * 27); });
      s += `<g class="fig-ljud-grupp" data-grupp="horsel">${g}</g>`;
      s += `<line class="fig-ljud-skilje" x1="8" y1="${yA + 176}" x2="432" y2="${yA + 176}"/>`;
      // lätena på en rad (en stapel för båda, samma ungefärliga område), märkta "läten" först på raden
      g = fet(xa, yA + 204, 'läten') + stapel('elefant och blåval', 10, 40, yA + 200, 'fig-ljud-laten').replace(LT(X(10) - 6, yA + 204, 'elefant och blåval', 'fig-hoger'), LT(X(40) + 8, yA + 204, 'elefant och blåval', 'fig-vanster'));
      s += `<g class="fig-ljud-grupp" data-grupp="laten">${g}</g>`;
      H = yA + 218;
      beskr = 'En frekvensaxel från 1 Hz till 200 000 Hz med logaritmisk skala: varje markering, 20, 200, 2 000, 20 000 och 200 000 Hz, är tio gånger den förra. Axeln är indelad i infraljud (under 20 Hz), hörbart ljud (20–20 000 Hz) och ultraljud (över 20 000 Hz). ' +
        'Under axeln hörselområden som staplar: människa ungefär 20–20 000 Hz, hund 60–45 000 Hz, fladdermus 2 000–110 000 Hz och delfin 100–150 000 Hz. För sig, märkta läten: elefantens och blåvalens låga läten, ungefär 10–40 Hz.';
    } else if (lage === 'aska') {
      // I C1: åskan längs en vågrät linje från blixten till en person 3 km bort. Ljuset en rak pil över hela sträckan;
      // ljudet som vågfronter vid 1, 2 och 3 km (efter 3, 6 och 9 s, alltså ungefär 340 m/s). data-km, data-s.
      const xk = km => 50 + km * 112, yG = 168;
      s += `<line class="fig-bord" x1="16" y1="${yG}" x2="432" y2="${yG}"/>`;
      s += `<path class="fig-ljud-moln" d="M20 30 q4 -18 24 -14 q10 -14 26 -4 q18 -2 16 14 q4 14 -14 14 l-46 0 q-14 0 -6 -10 z"/>`;
      s += `<polygon class="fig-ljud-blixten" data-x="${xk(0)}" points="${xk(0) - 4},40 ${xk(0) + 8},40 ${xk(0) - 2},86 ${xk(0) + 10},86 ${xk(0) - 8},${yG} ${xk(0) - 2},104 ${xk(0) - 12},104"/>`;
      const P = xk(3);
      s += `<g class="fig-ljud-person" data-x="${P}"><circle class="fig-hopp-huvud" cx="${P}" cy="${yG - 50}" r="8"/><path class="fig-hopp-kropp" d="M${P} ${yG - 42} L${P} ${yG - 18}"/>` +
        `<path class="fig-hopp-lem" d="M${P} ${yG - 18} L${P - 6} ${yG} M${P} ${yG - 18} L${P + 6} ${yG} M${P} ${yG - 36} L${P - 8} ${yG - 24} M${P} ${yG - 36} L${P + 8} ${yG - 24}"/></g>`;
      s += strale(xk(0) + 14, 96, P - 14, 96, 'data-roll="ljuset"');
      s += `<polygon class="fig-ljus-spets" points="${P - 12},96 ${P - 24},91 ${P - 24},101"/>`;
      [1, 2, 3].forEach(km => { const r = xk(km) - xk(0), v = 18 * GR;
        s += `<path class="fig-ljud-front" data-km="${km}" data-s="${3 * km}" d="M${f(xk(0) + r * Math.cos(v))} ${f(yG - r * Math.sin(v))} A${r} ${r} 0 0 1 ${f(xk(km))} ${yG}"/>` +
          `<line class="fig-ljud-tick" x1="${f(xk(km))}" y1="${yG}" x2="${f(xk(km))}" y2="${yG + 8}"/>`; });
      s += borjaHar(92, 22, 'fig-vanster') + steg(1, 106, 46, ['blixten slår ned – ljuset', 'når personen nästan direkt']);
      s += steg(2, xk(1), yG + 30, ['efter 3 s:', '1 km'], 0) + steg(3, xk(2), yG + 30, ['efter 6 s:', '2 km'], 0) + steg(4, xk(3) - 4, yG + 30, ['efter 9 s:', 'mullret hörs'], 0);
      H = yG + 30 + 34 + LRAD + 10; nSteg = 4;
      beskr = 'Åskan längs en linje från blixten till en person 3 km bort. 1: blixten slår ned, och ljuset – en rak pil över hela sträckan – når personen nästan direkt. ' +
        '2: efter 3 sekunder har ljudet kommit 1 km. 3: efter 6 sekunder har det kommit 2 km. 4: efter 9 sekunder når mullret personen. Ljudet är ritat som vågfronter vid 1, 2 och 3 km.';
    } else if (lage === 'hastigheter') {
      // I C2: ljudets hastighet som liggande staplar i rätt proportion (data-v i m/s)
      struktur = true;
      const x0 = 84, W = 256, vmax = 6000;
      [['luft', 340, '340 m/s'], ['vatten', 1500, '1 500 m/s'], ['trä', 4000, 'ca 4 000 m/s'], ['stål', 5900, 'ca 5 900 m/s']].forEach(([n, v, t], i) => {
        const y = 30 + i * 40, w = v / vmax * W;
        s += LT(x0 - 8, y + 6, n, 'fig-hoger') + `<rect class="fig-ljud-hastighet" data-amne="${n}" data-v="${v}" x="${x0}" y="${y - 12}" width="${f(w)}" height="24" rx="3"/>` + LT(x0 + w + 8, y + 6, t, 'fig-vanster'); });
      s += `<line class="fig-bord" x1="${x0}" y1="10" x2="${x0}" y2="${30 + 3 * 40 + 20}"/>`;
      H = 30 + 3 * 40 + 28;
      beskr = 'Ljudets hastighet i fyra ämnen som liggande staplar: luft 340 m/s, vatten 1 500 m/s, trä ungefär 4 000 m/s och stål ungefär 5 900 m/s. Staplarnas längd är i rätt proportion.';
    } else if (lage === 'orat-delar') {
      // I D1: örat i genomskärning med namn på delarna och en klammer över ytteröra, mellanöra och inneröra
      struktur = true;
      const yc = 150, xt = 190, xo = 262;
      s += `<path class="fig-ljud-huvud" d="M66 98 L440 98 L440 206 L66 206 Z"/>`;
      s += `<path class="fig-ljud-ora" data-del="öronmussla" data-x="40" d="M72 ${yc - 12} C60 ${yc - 36} 64 ${yc - 56} 52 ${yc - 60} C34 ${yc - 66} 22 ${yc - 30} 34 ${yc + 2} C44 ${yc + 28} 50 ${yc + 46} 66 ${yc + 46} C76 ${yc + 46} 76 ${yc + 30} 72 ${yc + 12}"/>`;
      s += `<path class="fig-ljud-gang" data-del="hörselgång" data-x="130" d="M72 ${yc - 12} L${xt} ${yc - 10} M72 ${yc + 12} L${xt} ${yc + 10}"/>`;
      s += `<rect class="fig-ljud-mellan" x="${xt + 3}" y="${yc - 32}" width="${xo - xt - 3}" height="60" rx="10"/>`;
      s += `<line class="fig-ljud-trumhinna" data-del="trumhinna" data-x="${xt + 2}" x1="${xt}" y1="${yc - 14}" x2="${xt + 4}" y2="${yc + 14}"/>`;
      s += `<g class="fig-ljud-ben" data-del="hammare" data-x="204"><path d="M${xt + 4} ${yc + 4} L206 ${yc - 14}"/><circle cx="208" cy="${yc - 18}" r="6"/></g>`;
      s += `<g class="fig-ljud-ben" data-del="städ" data-x="228"><path d="M218 ${yc - 22} L236 ${yc - 22} L232 ${yc - 8} L226 ${yc + 2}"/></g>`;
      s += `<g class="fig-ljud-ben" data-del="stigbygel" data-x="248"><path d="M228 ${yc + 2} L240 ${yc + 2} M240 ${yc - 6} Q252 ${yc - 6} ${xo} ${yc - 4} M240 ${yc + 10} Q252 ${yc + 10} ${xo} ${yc + 8} M240 ${yc - 6} L240 ${yc + 10}"/></g>`;
      const sp = []; for (let i = 0; i <= 90; i++) { const v = i / 90 * 2.4 * 2 * Math.PI, r = 4 + 22 * i / 90; sp.push(f(292 + r * Math.cos(v)) + ',' + f(yc + 6 + r * Math.sin(v))); }
      s += `<polyline class="fig-ljud-snacka" data-del="snäcka" data-x="292" points="${sp.reverse().join(' ')}"/>`;
      s += `<g class="fig-ljud-balans" data-del="balansorgan" data-x="290"><path d="M276 ${yc - 22} a12 12 0 1 1 14 -12 M290 ${yc - 34} a10 10 0 1 1 14 8 M284 ${yc - 22} a9 9 0 1 0 -6 -14"/></g>`;
      // ovala fönstret (v2): membranet där stigbygelns fotplatta trycker in mot snäckan, på gränsen till innerörat
      s += `<ellipse class="fig-ljud-ovala" data-del="ovala fönstret" data-x="${xo + 3}" cx="${xo + 3}" cy="${yc + 2}" rx="3" ry="9"/>`;
      s += `<path class="fig-ljud-nerv" data-del="hörselnerv" data-x="370" d="M314 ${yc + 2} C340 ${yc - 12} 360 ${yc + 10} 390 ${yc - 4} S420 ${yc - 8} 436 ${yc - 2}"/>`;
      s += `<path class="fig-ljud-trumpet" data-del="örontrumpet" data-x="250" d="M232 ${yc + 28} C238 ${yc + 44} 252 ${yc + 52} 272 ${yc + 60}"/>`;
      // namnen
      const namn = (t, x, y, px, py) => ledare(x, y + (y < yc ? 6 : -20), px, py) + LT(x, y, t, 'fig-mitt fig-halo fig-ljud-namn');
      s += namn('öronmussla', 50, 78, 46, yc - 58) + namn('hammare', 184, 78, 207, yc - 24) + namn('städ', 250, 78, 230, yc - 22) + namn('balansorgan', 344, 78, 300, yc - 36);
      // hörselnerven och snäckan namnges inne i bilden (till höger, ovanför och under nerven), så att ledaren till ovala
      // fönstret går fritt under snäckan
      s += ledare(392, yc - 22, 404, yc - 6) + LT(392, yc - 26, 'hörselnerv', 'fig-mitt fig-halo fig-ljud-namn');
      s += ledare(350, yc + 34, 318, yc + 20) + LT(380, yc + 48, 'snäcka', 'fig-mitt fig-halo fig-ljud-namn');
      s += namn('hörselgång', 100, 236, 110, yc + 12) + namn('stigbygel', 210, 236, 250, yc + 10) + namn('ovala fönstret', 330, 236, xo + 1, yc + 12);
      s += namn('trumhinna', 150, 262, 192, yc + 14) + namn('örontrumpet', 260, 262, 256, yc + 53);
      // klammern över de tre delarna
      const klammer = (x1, x2, t, k) => `<g class="fig-ljud-klammer" data-del="${k}" data-fran="${x1}" data-till="${x2}"><path d="M${x1 + 1} 46 L${x1 + 1} 40 L${x2 - 1} 40 L${x2 - 1} 46 M${(x1 + x2) / 2} 40 L${(x1 + x2) / 2} 34"/></g>` + LT((x1 + x2) / 2, 26, t, 'fig-mitt fig-energi-ord');
      s += klammer(18, xt, 'ytteröra', 'ytteröra') + klammer(xt, xo, 'mellanöra', 'mellanöra') + klammer(xo, 362, 'inneröra', 'inneröra');
      H = 262 + 12;
      beskr = 'Örat i genomskärning. Ytterörat: öronmusslan och hörselgången, som slutar vid trumhinnan. Mellanörat: ett luftfyllt rum med hörselbenen hammaren, städet och stigbygeln, och örontrumpeten som går ned mot svalget. ' +
        'Stigbygeln trycker på ovala fönstret, ett litet membran in till snäckan. Innerörat: snäckan och balansorganet. Från snäckan går hörselnerven till hjärnan. Klammerna överst visar de tre delarna.';
    } else if (lage === 'orat-vag') {
      // I D2: ljudets väg genom örat i steg 1–6 på en förenklad genomskärning; delarna i ordning från vänster (data-x)
      const yc = 146;
      s += `<path class="fig-ljud-huvud" d="M44 112 L440 112 L440 182 L44 182 Z"/>`;
      [0, 1, 2].forEach(i => { s += `<path class="fig-ljud-front" d="M${f(4 + i * 10)} ${yc - 20} Q${f(12 + i * 10)} ${yc} ${f(4 + i * 10)} ${yc + 20}"/>`; });
      s += `<path class="fig-ljud-ora" d="M50 ${yc - 12} C40 ${yc - 30} 44 ${yc - 34} 38 ${yc - 32} M50 ${yc + 12} C44 ${yc + 26} 46 ${yc + 30} 40 ${yc + 30}"/>`;
      s += `<path class="fig-ljud-gang" data-del="hörselgång" data-x="90" d="M50 ${yc - 12} L132 ${yc - 10} M50 ${yc + 12} L132 ${yc + 10}"/>`;
      s += `<line class="fig-ljud-trumhinna" data-del="trumhinna" data-x="134" x1="132" y1="${yc - 14}" x2="136" y2="${yc + 14}"/>`;
      s += `<g class="fig-ljud-ben" data-del="hörselben" data-x="156"><path d="M136 ${yc} L146 ${yc - 8} L158 ${yc - 2} L168 ${yc - 6} L176 ${yc + 2}"/><circle cx="146" cy="${yc - 8}" r="4.5"/><circle cx="160" cy="${yc - 3}" r="4.5"/><rect x="172" y="${yc - 5}" width="8" height="11" rx="2"/></g>`;
      const sp = []; for (let i = 0; i <= 90; i++) { const v = i / 90 * 2.4 * 2 * Math.PI, r = 4 + 22 * i / 90; sp.push(f(206 + r * Math.cos(v)) + ',' + f(yc + r * Math.sin(v))); }
      s += `<g data-del="snäcka" data-x="206"><circle class="fig-ljud-vatska" cx="206" cy="${yc}" r="27"/><polyline class="fig-ljud-snacka" points="${sp.reverse().join(' ')}"/></g>`;
      s += `<ellipse class="fig-ljud-ovala" data-del="ovala fönstret" data-x="181" cx="181" cy="${yc + 1}" rx="2.6" ry="8"/>`;
      s += `<g class="fig-ljud-harceller" data-del="hårceller" data-x="248">${[0, 1, 2, 3, 4].map(k => `<line x1="${240 + k * 4}" y1="${yc + 8}" x2="${240 + k * 4}" y2="${yc - 4}"/>`).join('')}<line x1="236" y1="${yc + 8}" x2="260" y2="${yc + 8}"/></g>`;
      s += `<path class="fig-ljud-nerv" data-del="hörselnerv" data-x="300" d="M260 ${yc + 4} C290 ${yc - 10} 320 ${yc + 12} 352 ${yc - 2}"/>`;
      s += `<g class="fig-ljud-hjarna" data-del="hjärnan" data-x="396"><path d="M356 ${yc + 6} C350 ${yc - 26} 380 ${yc - 34} 400 ${yc - 28} C430 ${yc - 32} 440 ${yc - 6} 432 ${yc + 12} C428 ${yc + 30} 380 ${yc + 32} 356 ${yc + 6} Z"/>` +
        `<path class="fig-ljud-veck" d="M372 ${yc - 12} q8 8 0 16 M392 ${yc - 22} q-6 12 4 20 M414 ${yc - 16} q-8 10 2 22"/></g>`;
      // (v2: steg 4 ovala fönstret, 5 hårcellerna omvandlar rörelsen, 6 nervcellerna skickar impulser; stegen 2, 4 och 6
      // under bilden med meningen under ringen, så att de längre meningarna ryms)
      s += borjaHar(8, 20, 'fig-vanster') + steg(1, 20, 44, ['ljudvågen in', 'i hörselgången']);
      s += steg(3, 154, 44, ['hörselbenen', 'för vidare']) + steg(5, 286, 44, ['hårcellerna gör', 'om rörelsen', 'till signaler']);
      s += steg(2, 70, 202, ['trumhinnan', 'vibrerar'], 0) + steg(4, 200, 202, ['ovala fönstret:', 'vätskan svänger'], 0) + steg(6, 358, 202, ['nervcellerna', 'skickar impulser'], 0);
      H = 202 + 34 + LRAD + 12; nSteg = 6;
      beskr = 'Ljudets väg genom örat i sex steg. 1: ljudvågen kommer in i hörselgången. 2: trumhinnan vibrerar. 3: hörselbenen för vibrationerna vidare. ' +
        '4: stigbygeln trycker på ovala fönstret, och vätskan i snäckan sätts i svängning. 5: hårcellerna omvandlar rörelsen till signaler. 6: hörselnervens nervceller skickar impulser till hjärnan.';
    } else if (lage === 'huvud') {
      // I D3: ett huvud sett uppifrån, två gånger. Till vänster ljud rakt framifrån (raka fronter, båda öronen samtidigt);
      // till höger ljud från höger (högra örat först, skugga bakom huvudet vid vänster öra).
      struktur = true;
      const huvud = (cx, cy) => `<g class="fig-ljud-huvudet" data-cx="${cx}" data-cy="${cy}"><ellipse class="fig-ljud-skalle" cx="${cx}" cy="${cy}" rx="40" ry="48"/>` +
        `<path class="fig-ljud-nasa" d="M${cx - 7} ${cy - 46} L${cx} ${cy - 60} L${cx + 7} ${cy - 46}"/>` +
        `<ellipse class="fig-ljud-orat" data-ora="vanster" cx="${cx - 42}" cy="${cy}" rx="5" ry="11"/><ellipse class="fig-ljud-orat" data-ora="hoger" cx="${cx + 42}" cy="${cy}" rx="5" ry="11"/></g>`;
      const A = [108, 168], Bh = [318, 168];
      let g = LT(A[0], 22, 'ljud framifrån', 'fig-mitt fig-energi-ord') + huvud(...A);
      [42, 62, 82].forEach(y => { g += `<line class="fig-ljud-front" data-front="" x1="${A[0] - 70}" y1="${y}" x2="${A[0] + 70}" y2="${y}"/>`; });
      g += riktPil(A[0] + 86, 40, A[0] + 86, 92);
      g += rader(A[0], 246, ['båda öronen', 'samtidigt'], 'fig-mitt');
      s += `<g class="fig-ljud-panel" data-fran="fram">${g}</g>`;
      g = LT(Bh[0] + 10, 22, 'ljud från höger', 'fig-mitt fig-energi-ord');
      g += `<path class="fig-ljus-skugga fig-ljud-skuggan" data-x="${Bh[0] - 62}" d="M${Bh[0]} ${Bh[1] - 48} L${Bh[0] - 90} ${Bh[1] - 40} L${Bh[0] - 90} ${Bh[1] + 40} L${Bh[0]} ${Bh[1] + 48} Z"/>`;
      g += huvud(...Bh);
      [384, 406, 428].forEach(x => { g += `<line class="fig-ljud-front" data-front="" x1="${x}" y1="${Bh[1] - 60}" x2="${x}" y2="${Bh[1] + 50}"/>`; });
      g += riktPil(436, 52, 384, 52);
      g += LT(Bh[0] - 50, Bh[1] + 80, 'skugga', 'fig-mitt fig-ljus-skuggtext');
      g += rader(Bh[0] + 40, 246, ['högra örat', 'först'], 'fig-mitt');
      s += `<line class="fig-ljud-skilje" x1="216" y1="10" x2="216" y2="276"/>`;
      s += `<g class="fig-ljud-panel" data-fran="hoger">${g}</g>`;
      H = 246 + LRAD + 12;
      beskr = 'Ett huvud sett uppifrån, med näsan uppåt, två gånger. Till vänster kommer ljudvågorna rakt framifrån och når båda öronen samtidigt. ' +
        'Till höger kommer de från höger sida och når det högra örat först; huvudet skuggar det vänstra örat.';
    } else if (lage === 'snacka') {
      // I D4: snäckan utrullad till en lång kil, början till vänster. Membranet (basilarmembranet) är smalt vid början och
      // brett längst in. Bara två markeringar (v2): höga frekvenser vid början, låga längst in, med en pil däremellan –
      // inga mellanliggande värden, eftersom frekvenserna inte är jämnt fördelade längs membranet.
      struktur = true;
      const x0 = 30, x1 = 410, yc = 120, X = t => x0 + t * (x1 - x0);
      s += `<path class="fig-ljud-kil" d="M${x0} ${yc - 40} L${x1} ${yc - 14} Q${x1 + 12} ${yc} ${x1} ${yc + 14} L${x0} ${yc + 40}"/>`;
      s += `<line class="fig-ljud-kilstart" x1="${x0}" y1="${yc - 40}" x2="${x0}" y2="${yc + 40}"/>`;
      const bredd = t => 3 + 9 * t;
      s += `<polygon class="fig-ljud-basilar" data-bredd-borjan="${bredd(0) * 2}" data-bredd-slut="${bredd(1) * 2}" points="${X(0)},${yc - bredd(0)} ${X(1)},${yc - bredd(1)} ${X(1)},${yc + bredd(1)} ${X(0)},${yc + bredd(0)}"/>`;
      [[20000, 0.04, ['höga frekvenser', '(t.ex. 20 000 Hz)'], 'fig-vanster', x0 - 22], [20, 0.97, ['låga frekvenser', '(t.ex. 20 Hz)'], 'fig-hoger', 438]].forEach(([hz, t, txt, k, tx]) => {
        s += `<g class="fig-ljud-plats" data-hz="${hz}" data-x="${f(X(t))}"><line x1="${f(X(t))}" y1="${f(yc - bredd(t) - 2)}" x2="${f(X(t))}" y2="${yc - 50}"/></g>` +
          rader(tx, yc - 84, txt, k); });
      s += riktPil(X(0.42), yc - 72, X(0.68), yc - 72, '', 'data-frekvenspil=""');
      s += LT(x0, yc + 66, 'smalt och styvt', 'fig-vanster') + LT(x1, yc + 66, 'brett och mjukt', 'fig-hoger');
      s += LT(x0, yc + 92, 'början', 'fig-vanster fig-ljus-skuggtext') + LT(x1, yc + 92, 'längst in', 'fig-hoger fig-ljus-skuggtext');
      H = yc + 104;
      beskr = 'Snäckan utrullad till en lång kil, med början till vänster och slutet till höger. Membranet inuti är smalt och styvt vid början och brett och mjukt längst in. ' +
        'Höga frekvenser, till exempel 20 000 Hz, får membranet att svänga vid början, och låga frekvenser, till exempel 20 Hz, längst in. En pil går från de höga till de låga.';
    // ---------- Kapitel 2 Ljud och ljus, avsnitt II Ljud omkring oss (arbetsorder 34, 2026-11-22) ----------
    // Egna lägen; id:t i texten är källans (A1 …). Vågkurvorna i A1, A2 och A4 har TID på den vågräta axeln.
    } else if (lage === 'tonhojd-tid') {
      // II A1: två vågor med samma amplitud; överst hög frekvens (tätt), underst låg (glest)
      struktur = true;
      const x0 = 20, x1 = 396, amp = 26;
      const rad = (yc, lam, typ, namn) => `<g class="fig-ljud-ljud" data-ljud="${typ}">${LT(x0, yc - amp - 16, namn, 'fig-vanster fig-energi-ord')}${vagLinje(x0, x1, yc, amp, lam, x0 + lam / 4)}</g>` + tidAxel(x0, x1 + 8, yc + amp + 14);
      s += rad(74, 37.6, 'hog', 'hög ton – hög frekvens') + rad(196, 125, 'lag', 'låg ton – låg frekvens');
      H = 196 + amp + 14 + 22;
      beskr = 'Två ljudvågor ovanför varandra med samma amplitud och tid på den vågräta axeln. Överst en hög ton: många svängningar tätt, hög frekvens. Underst en låg ton: få svängningar glest, låg frekvens.';
    } else if (lage === 'styrka-tid') {
      // II A2: samma frekvens, olika amplitud; topparna rakt ovanför varandra (streckade hjälplinjer)
      struktur = true;
      const x0 = 20, x1 = 396, lam = 75.2, xT = x0 + lam / 4;
      const rad = (yc, amp, typ, namn) => `<g class="fig-ljud-ljud" data-ljud="${typ}">${LT(x0, yc - 30 - 16, namn, 'fig-vanster fig-energi-ord fig-halo')}${vagLinje(x0, x1, yc, amp, lam, xT)}</g>` + tidAxel(x0, x1 + 8, yc + 30 + 14);
      for (let x = xT; x <= x1; x += lam) s += `<line class="fig-ljud-hjalp" data-hjalp="topp" x1="${f(x)}" y1="${f(80 - 30)}" x2="${f(x)}" y2="${f(202 - 10)}"/>`;
      s += rad(80, 30, 'stark', 'stark ton – stor amplitud') + rad(202, 10, 'svag', 'svag ton – liten amplitud');
      H = 202 + 30 + 14 + 22;
      beskr = 'Två ljudvågor ovanför varandra med samma frekvens och tid på den vågräta axeln. Överst en stark ton med höga toppar, stor amplitud. Underst en svag ton med låga toppar, liten amplitud. ' +
        'Topparna står rakt ovanför varandra (streckade linjer), så svängningarna är lika täta.';
    } else if (lage === 'gitarrhals') {
      // II A3: gitarrhalsen från sidan två gånger. Sadeln till vänster, stallet till höger; banden där tonen blir en
      // halvton högre (strängen förkortas med 2^(−1/12) per band), det tolfte mitt på. Den svängande delen markerad med
      // en båge (data-fran, data-till); underst bara delen mellan det nedtryckta bandet och stallet.
      struktur = true;
      const xS = 34, L = 370, xB = xS + L, band = n => xS + L * (1 - Math.pow(2, -n / 12)), x12 = band(12);
      const rad = (yS, titel, fran, tryckt) => {
        let g = fet(8, yS - 36, titel);
        g += `<path class="fig-ljud-huvudstock" d="M6 ${yS + 2} L${xS} ${yS + 2} L${xS} ${yS + 14} L10 ${yS + 18} Z"/>`;
        g += `<rect class="fig-ljud-hals" x="${xS}" y="${yS + 3}" width="${f(band(14) - xS)}" height="11"/>`;
        g += `<path class="fig-ljud-kropp" d="M${f(band(14) - 6)} ${yS + 3} L432 ${yS + 3} Q438 ${yS + 3} 438 ${yS + 10} L438 ${yS + 34} Q438 ${yS + 40} 432 ${yS + 40} L${f(band(14) + 4)} ${yS + 40} Q${f(band(14) - 6)} ${yS + 40} ${f(band(14) - 6)} ${yS + 30} Z"/>`;
        for (let n = 1; n <= 14; n++) g += `<line class="fig-ljud-band" data-band="${n}" x1="${f(band(n))}" y1="${yS + 3}" x2="${f(band(n))}" y2="${yS}"/>`;
        g += `<rect class="fig-ljud-sadel" data-del="sadel" data-x="${xS}" x="${xS - 3}" y="${yS - 2}" width="5" height="6"/><rect class="fig-ljud-stall" data-del="stall" data-x="${xB}" x="${xB - 3}" y="${yS - 2}" width="7" height="6"/>`;
        if (tryckt) {
          g += `<line class="fig-ljud-strang" x1="${xS}" y1="${yS - 1}" x2="${f(x12 - 3)}" y2="${yS + 1}"/><line class="fig-ljud-strang" x1="${f(x12 - 3)}" y1="${yS + 1}" x2="${xB}" y2="${yS - 1}"/>`;
          g += `<ellipse class="fig-ljud-finger" data-x="${f(x12 - 6)}" cx="${f(x12 - 7)}" cy="${yS - 9}" rx="8" ry="7"/>`;
        } else g += `<line class="fig-ljud-strang" x1="${xS}" y1="${yS - 1}" x2="${xB}" y2="${yS - 1}"/>`;
        const a = fran, b = xB, m = (a + b) / 2;
        g += `<path class="fig-ljud-bage" data-fran="${f(a)}" data-till="${f(b)}" d="M${f(a)} ${yS - 1} Q${f(m)} ${yS - 29} ${f(b)} ${yS - 1} M${f(a)} ${yS - 1} Q${f(m)} ${yS + 27} ${f(b)} ${yS - 1}"/>`;
        return g;
      };
      s += `<g class="fig-ljud-gitarr-rad" data-rad="1">${rad(64, 'hela strängen svänger: låg ton', xS, false)}</g>`;
      s += LT(xS, 64 + 66, 'sadel', 'fig-mitt') + ledare(xS, 64 + 48, xS, 64 + 6) + LT(xB, 64 + 66, 'stall', 'fig-mitt') + ledare(xB, 64 + 48, xB, 64 + 6);
      const y2 = 196;
      s += `<g class="fig-ljud-gitarr-rad" data-rad="2" data-band12="${f(x12)}">${rad(y2, 'halva strängen svänger: högre ton', x12, true)}</g>`;
      s += LT(x12, y2 + 66, 'tolfte bandet', 'fig-mitt') + ledare(x12, y2 + 48, x12, y2 + 4);
      H = y2 + 66 + 12;
      beskr = 'En gitarrhals sedd från sidan, två gånger, med sadeln till vänster och stallet till höger. Överst svänger hela strängen mellan sadeln och stallet, en lång svängande del: låg ton. ' +
        'Underst trycker ett finger ned strängen vid det tolfte bandet, mitt på. Bara delen mellan bandet och stallet svänger, halva strängen: högre ton. Den svängande delen är markerad med en båge.';
    } else if (lage === 'klang-tid') {
      // II A4: ren ton, klang och brus med tid på den vågräta axeln. Klangen upprepar sig i samma takt som den rena tonen
      // (data-period), bruset utan mönster.
      struktur = true;
      const x0 = 20, x1 = 396, P = 75.2, A = 22, w = 2 * Math.PI / P;
      const ren = x => A * Math.sin(w * x);
      const kl = x => A / 1.55 * (Math.sin(w * x) + 0.55 * Math.sin(2 * w * x + 0.6) + 0.4 * Math.sin(3 * w * x + 1.1) + 0.25 * Math.sin(5 * w * x));
      const r = slump(17), br = []; for (let i = 0; i <= Math.ceil(x1 - x0) / 3 + 2; i++) br.push(r() * 2 * A * 0.95);
      const brus = x => { const i = Math.floor(x / 3), t = x / 3 - i; return br[i] * (1 - t) + br[i + 1] * t; };
      const rad = (yc, fn, typ, namn) => `<g class="fig-ljud-ljud" data-ljud="${typ}" data-period="${typ === 'brus' ? '' : P}">${LT(x0, yc - A - 14, namn, 'fig-vanster fig-energi-ord')}${kurva(x0, x1, yc, fn)}</g>` + tidAxel(x0, x1 + 8, yc + A + 12);
      s += rad(58, ren, 'ren', 'ren ton (stämgaffel)') + rad(146, kl, 'klang', 'klang (fiol)') + rad(234, brus, 'brus', 'brus (dusch)');
      H = 234 + A + 12 + 22;
      beskr = 'Tre ljud med tid på den vågräta axeln. Överst en ren ton från en stämgaffel: en jämn, mjuk våg. I mitten klang från en fiol: vågen upprepar sig i samma takt men har en taggigare form. ' +
        'Underst brus från en dusch: en helt oregelbunden kurva utan mönster.';
    } else if (lage === 'strang-delar') {
      // II A5: en sträng mellan två fästen, tre gånger: hela strängen (f), två halvor (2 f) och tre delar (3 f). Den
      // heldragna och den streckade kurvan är strängens två ytterlägen; de stilla punkterna (noderna) som prickar.
      struktur = true;
      const xa = 40, xb = 400, L = xb - xa, A = 17;
      [[1, 'grundton, f'], [2, '2 f'], [3, '3 f']].forEach(([n, t], i) => {
        const yc = 58 + i * 84, fn = sg => x => sg * A * Math.sin(n * Math.PI * x / L);
        let g = fet(xa, yc - A - 18, t);
        g += `<rect class="fig-ljud-fast" x="${xa - 8}" y="${yc - 14}" width="8" height="28"/><rect class="fig-ljud-fast" x="${xb}" y="${yc - 14}" width="8" height="28"/>`;
        g += kurva(xa, xb, yc, fn(1), 'data-ytterlage="1"', 'fig-ljud-strang-bage') + kurva(xa, xb, yc, fn(-1), 'data-ytterlage="-1"', 'fig-ljud-strang-bage fig-ljud-motsatt');
        for (let k = 1; k < n; k++) g += `<circle class="fig-ljud-nod" data-x="${f(xa + k * L / n)}" cx="${f(xa + k * L / n)}" cy="${yc}" r="4.5"/>`;
        s += `<g class="fig-ljud-strangrad" data-delar="${n}" data-fran="${xa}" data-till="${xb}" data-yc="${yc}">${g}</g>`;
      });
      H = 58 + 2 * 84 + A + 14;
      beskr = 'En sträng spänd mellan två fästen, ritad tre gånger. Överst svänger hela strängen som en båge: grundtonen, f. I mitten svänger den i två halvor åt motsatta håll med en stilla punkt i mitten: 2 f. ' +
        'Underst svänger den i tre delar med två stilla punkter: 3 f. Strängens ändar står still, och de stilla punkterna är markerade med en prick.';
    } else if (lage === 'tonomfang') {
      // II A6: tonomfången som liggande staplar över en logaritmisk frekvensaxel 20–20 000 Hz; normaltonen A 440 Hz
      // markerad under axeln. data-fran/data-till i Hz.
      struktur = true;
      const xa = 40, W = 360, X = logAxel(xa, W, 20, 20000), yA = 176;
      const st = [['piano', 27, 4200], ['gitarr', 82, 1200], ['flöjt', 260, 2100], ['människoröst', 80, 1000], ['bastuba', 40, 350]];
      st.forEach(([n, a, b], i) => { const y = 24 + i * 29;
        s += `<g class="fig-ljud-stapel" data-namn="${n}" data-fran="${a}" data-till="${b}"><rect x="${f(X(a))}" y="${y - 8}" width="${f(X(b) - X(a))}" height="14" rx="3"/></g>` + LT(X(b) + 8, y + 4, n, 'fig-vanster'); });
      s += `<g class="fig-ljud-axel" data-axel="frekvens" data-skala="log"><line x1="${xa}" y1="${yA}" x2="${f(X(20000) + 6)}" y2="${yA}"/><polygon points="${f(X(20000) + 16)},${yA} ${f(X(20000) + 5)},${yA - 5} ${f(X(20000) + 5)},${yA + 5}"/></g>`;
      [[20, '20'], [200, '200'], [2000, '2 000'], [20000, '20 000']].forEach(([hz, t]) => {
        s += `<line class="fig-ljud-tick" data-hz="${hz}" x1="${f(X(hz))}" y1="${yA - 4}" x2="${f(X(hz))}" y2="${yA + 5}"/>` + LT(X(hz), yA + 24, t, hz === 20000 ? 'fig-hoger' : 'fig-mitt'); });
      s += LT(X(20000) + 22, yA + 24, 'Hz', 'fig-mitt fig-ljud-axeltext');
      const xA = X(440);
      s += `<g class="fig-ljud-normalton" data-hz="440" data-x="${f(xA)}"><polygon points="${f(xA)},${yA + 6} ${f(xA - 6)},${yA + 16} ${f(xA + 6)},${yA + 16}"/></g>` + LT(xA, yA + 50, 'normaltonen A 440 Hz', 'fig-mitt');
      H = yA + 62;
      beskr = 'Tonomfång som liggande staplar över en frekvensaxel med logaritmisk skala från 20 Hz till 20 000 Hz, där varje markering är tio gånger den förra: piano ungefär 27–4 200 Hz, gitarr 82–1 200 Hz, ' +
        'flöjt 260–2 100 Hz, människoröst 80–1 000 Hz och bastuba 40–350 Hz. Under axeln är normaltonen A, 440 Hz, markerad.';
    } else if (lage === 'gunga') {
      // II B1: gungan i fyra bilder. Utslaget (bågen) växer för varje bild. I bild 1 och 3 har gungan just vänt längst bak
      // (till vänster), och knuffen är en pil i rörelsens riktning, framåt längs bågen (data-dx, data-dy: pilens riktning).
      const L = 86, yP = 30, P = [[56, 8, -8, true], [162, 12, 0, false], [268, 19, -19, true], [376, 34, 34, false]];
      P.forEach(([cx, A, v, knuff], i) => {
        const pt = (deg, r = L) => [cx + r * Math.sin(deg * GR), yP + r * Math.cos(deg * GR)], [sx, sy] = pt(v);
        let g = `<line class="fig-ljud-ram" x1="${cx - 30}" y1="${yP}" x2="${cx + 30}" y2="${yP}"/><circle class="fig-ljud-led" cx="${cx}" cy="${yP}" r="3"/>`;
        const [ax, ay] = pt(-A), [bx, by] = pt(A);
        g += `<path class="fig-ljud-utslag" d="M${f(ax)} ${f(ay)} A${L} ${L} 0 0 0 ${f(bx)} ${f(by)}"/>`;
        if (v !== -A) { const [gx, gy] = pt(-A); g += `<line class="fig-ljud-rep fig-ljud-spok" x1="${cx}" y1="${yP}" x2="${f(gx)}" y2="${f(gy)}"/>`; }
        if (v !== A) { const [gx, gy] = pt(A); g += `<line class="fig-ljud-rep fig-ljud-spok" x1="${cx}" y1="${yP}" x2="${f(gx)}" y2="${f(gy)}"/>`; }
        g += `<line class="fig-ljud-rep" x1="${cx}" y1="${yP}" x2="${f(sx)}" y2="${f(sy)}"/>`;
        g += `<g class="fig-ljud-sits" data-x="${f(sx)}" data-y="${f(sy)}" transform="rotate(${f(-v)} ${f(sx)} ${f(sy)})"><rect x="${f(sx - 10)}" y="${f(sy)}" width="20" height="5" rx="2"/><circle cx="${f(sx)}" cy="${f(sy - 9)}" r="6"/></g>`;
        if (knuff) {
          // tangenten framåt (mot ökande vinkel): (cos v, −sin v) i skärmens koordinater
          const tx = Math.cos(v * GR), ty = -Math.sin(v * GR);
          g += `<g class="fig-ljud-knuff" data-dx="${f(tx)}" data-dy="${f(ty)}">${riktPil(sx - 40 * tx, sy - 40 * ty + 2, sx - 13 * tx, sy - 13 * ty + 2)}</g>`;
        }
        if (i === 1) g += `<g class="fig-energi-rorelse">${rorelsePil(cx - 3, yP + L + 14, cx - 22, yP + L + 13)}${rorelsePil(cx + 3, yP + L + 14, cx + 22, yP + L + 13)}</g>`;
        s += `<g class="fig-ljud-gunga" data-bild="${i + 1}" data-utslag="${A}" data-vinkel="${v}" data-knuff="${knuff ? 1 : 0}">${g}</g>`;
      });
      const yR = 166;
      s += borjaHar(56, yR - 20) + steg(1, 56, yR, ['liten knuff', 'framåt'], 0) + steg(2, 162, yR, ['svänger fram', 'och tillbaka'], 0) + steg(3, 268, yR, ['ny knuff i', 'samma takt'], 0) + steg(4, 376, yR, ['mycket större', 'svängningar'], 0);
      H = yR + 34 + LRAD + 12; nSteg = 4;
      beskr = 'En gunga i fyra bilder, där bågen visar hur långt den svänger. 1: gungan har just vänt längst bak, och den får en liten knuff framåt, i rörelsens riktning (pilen). 2: gungan svänger fram och tillbaka. ' +
        '3: nästa gång den vänder längst bak får den en ny knuff i samma takt. 4: svängningarna har blivit mycket större – bågarna växer för varje bild.';
    } else if (lage === 'stamgafflar') {
      // II B2: två likadana stämgafflar på var sin låda, två rader. Överst: den vänstra slås an och svänger, ljudvågorna går
      // åt höger. Underst: den vänstra hålls tyst, den högra svänger fast ingen har rört den.
      const gaffel = (x, yT, svang, sida) => {
        let g = `<rect class="fig-ljud-lada" x="${x - 34}" y="${yT + 56}" width="68" height="22" rx="2"/><rect class="fig-ljud-ladhal" x="${x - 14}" y="${yT + 63}" width="28" height="8" rx="4"/>`;
        g += `<path class="fig-ljud-gaffel" d="M${x - 7} ${yT} L${x - 7} ${yT + 38} Q${x - 7} ${yT + 46} ${x} ${yT + 46} Q${x + 7} ${yT + 46} ${x + 7} ${yT + 38} L${x + 7} ${yT} M${x} ${yT + 46} L${x} ${yT + 56}"/>`;
        if (svang) [-1, 1].forEach(d => { [6, 12].forEach(r => { g += `<path class="fig-ljud-svang" d="M${f(x + d * (7 + r * 0.5))} ${yT + 4} Q${f(x + d * (7 + r))} ${yT + 20} ${f(x + d * (7 + r * 0.5))} ${yT + 36}"/>`; }); });
        return `<g class="fig-ljud-stamgaffel" data-sida="${sida}" data-svanger="${svang ? 1 : 0}" data-bredd="14" data-hojd="46" data-lada="68">${g}</g>`; };
      const fronter = (x0, n, d, yc) => { let g = ''; for (let k = 0; k < n; k++) { const x = x0 + d * k * 22; g += `<path class="fig-ljud-front" d="M${f(x)} ${yc - 18} Q${f(x + d * 8)} ${yc} ${f(x)} ${yc + 18}"/>`; } return g; };
      const xV = 70, xH = 252, T0 = 44, T1 = 186;
      s += gaffel(xV, T0, true, 'vanster') + gaffel(xH, T0, false, 'hoger');
      s += `<g class="fig-ljud-klubba"><line x1="${xV + 44}" y1="${T0 - 14}" x2="${xV + 14}" y2="${T0 + 8}"/><rect x="${xV + 6}" y="${T0 + 2}" width="14" height="10" rx="3" transform="rotate(-36 ${xV + 13} ${T0 + 7})"/></g>`;
      s += `<g class="fig-ljud-vagor" data-rad="1">${fronter(xV + 44, 6, 1, T0 + 22)}${riktPil(xV + 60, T0 + 52, xH - 50, T0 + 52, '', 'data-vagen="hoger"')}</g>`;
      s += borjaHar(8, 20, 'fig-vanster') + steg(1, 112, 15, ['den vänstra slås an']) + steg(2, xH + 54, T0 + 24, ['ljudvågorna', 'når den högra']);
      s += `<line class="fig-ljud-skilje" x1="8" y1="${T1 - 38}" x2="432" y2="${T1 - 38}"/>`;
      s += gaffel(xV, T1, false, 'vanster') + gaffel(xH, T1, true, 'hoger');
      s += `<rect class="fig-ljud-hand" data-del="handen" x="${xV - 13}" y="${T1 + 6}" width="26" height="24" rx="9"/>`;
      s += `<g class="fig-ljud-vagor" data-rad="2">${fronter(xH - 40, 3, -1, T1 + 22)}</g>`;
      s += steg(3, xV + 52, T1 - 18, ['den vänstra hålls tyst']) + steg(4, xH + 82, T1 + 6, ['den högra', 'svänger', 'och låter']);
      H = T1 + 78 + 12; nSteg = 4;
      beskr = 'Två likadana stämgafflar på var sin låda, i två rader. 1: den vänstra slås an med en klubba och svänger. 2: ljudvågorna går genom luften och når den högra. ' +
        '3: den vänstra hålls tyst med handen. 4: den högra svänger och låter, fast ingen har rört den.';
    } else if (lage === 'stamgaffel-bord') {
      // II B3: stämgaffeln i luften (svaga ljudvågor, liten amplitud) och med foten mot bordsskivan, som svänger med i
      // samma takt och ger kraftigare ljudvågor från hela skivan (större amplitud, samma våglängd).
      const gaffel = (x, yT) => `<path class="fig-ljud-gaffel" d="M${x - 7} ${yT} L${x - 7} ${yT + 38} Q${x - 7} ${yT + 46} ${x} ${yT + 46} Q${x + 7} ${yT + 46} ${x + 7} ${yT + 38} L${x + 7} ${yT} M${x} ${yT + 46} L${x} ${yT + 62}"/>` +
        [-1, 1].map(d => `<path class="fig-ljud-svang" d="M${f(x + d * 10)} ${yT + 4} Q${f(x + d * 15)} ${yT + 20} ${f(x + d * 10)} ${yT + 36}"/>`).join('');
      const lam = 34;
      // vänster: i luften, handen håller i skaftet
      s += gaffel(70, 92) + `<rect class="fig-ljud-hand" data-del="handen" x="58" y="${92 + 56}" width="24" height="26" rx="9"/>`;
      s += `<g class="fig-ljud-ljud" data-ljud="svagt">${vagLinje(92, 196, 112, 5, lam, 92 + lam / 2)}</g>`;
      s += borjaHar(8, 20, 'fig-vanster') + steg(1, 20, 44, ['i luften:', 'svaga ljudvågor']);
      s += `<line class="fig-ljud-skilje" x1="212" y1="10" x2="212" y2="240"/>`;
      // höger: foten mot bordsskivan
      const yB = 174, xa = 226, xb = 434, xg = 262;
      s += `<rect class="fig-ljud-bord" data-del="bordsskiva" x="${xa}" y="${yB}" width="${xb - xa}" height="10"/><rect class="fig-ljud-bord" x="${xa + 8}" y="${yB + 10}" width="8" height="14"/><rect class="fig-ljud-bord" x="${xb - 16}" y="${yB + 10}" width="8" height="14"/>`;
      s += gaffel(xg, yB - 62);
      [0.3, 0.55, 0.8].forEach(t => { const x = xa + t * (xb - xa); s += `<path class="fig-ljud-svang" d="M${f(x - 22)} ${yB + 14} Q${f(x)} ${yB + 22} ${f(x + 22)} ${yB + 14}"/>`; });
      s += `<g class="fig-ljud-ljud" data-ljud="starkt">${vagLinje(xa + 4, xb - 4, 86, 16, lam, xa + 4 + lam / 2)}</g>`;
      s += steg(4, 230, 26, ['kraftigare ljudvågor', 'från hela skivan']);
      s += steg(2, 300, 128, ['foten mot', 'bordsskivan']);
      s += steg(3, 250, yB + 42, ['skivan svänger med', 'i samma takt']);
      H = yB + 42 + 6.5 + LRAD + 12; nSteg = 4;
      beskr = 'Till vänster: 1: stämgaffeln slås an och hålls i luften – svaga ljudvågor med liten amplitud. Till höger: 2: stämgaffelns fot sätts mot bordsskivan. 3: bordsskivan svänger med i samma takt. ' +
        '4: kraftigare ljudvågor sprids från hela bordsskivan – större amplitud men samma våglängd, så tonen är densamma.';
    } else if (lage === 'flaskor') {
      // II B4: tre likadana flaskor med olika mycket vatten; luften ovanför vattnet markerad (data-luft, data-vatten i
      // enheter av flaskans höjd). Mycket luft – låg ton, lite luft – hög ton.
      struktur = true;
      const yT = 34, yN = 64, yB = 196, w = 64, hk = yB - yN;
      [[80, 0.25, ['mycket luft –', 'låg ton']], [220, 0.5, ['mindre luft –', 'mellanton']], [360, 0.75, ['lite luft –', 'hög ton']]].forEach(([x, v, t], i) => {
        const yV = yB - v * hk, form = `M${x - 9} ${yT} L${x - 9} ${yN - 8} Q${x - w / 2} ${yN - 4} ${x - w / 2} ${yN + 14} L${x - w / 2} ${yB - 6} Q${x - w / 2} ${yB} ${x - w / 2 + 6} ${yB} L${x + w / 2 - 6} ${yB} Q${x + w / 2} ${yB} ${x + w / 2} ${yB - 6} L${x + w / 2} ${yN + 14} Q${x + w / 2} ${yN - 4} ${x + 9} ${yN - 8} L${x + 9} ${yT} Z`;
        // luften: hela flaskans insida, vattnet ovanpå den nedifrån (raka väggar där vattnet står)
        let g = `<path class="fig-ljud-luftpelare" data-del="luft" data-hojd="${f(yV - yT)}" d="${form}"/>`;
        g += `<rect class="fig-ljud-vatten" data-del="vatten" data-hojd="${f(yB - yV)}" x="${x - w / 2 + 1}" y="${f(yV)}" width="${w - 2}" height="${f(yB - yV - 1)}" rx="5"/><line class="fig-ljud-yta" x1="${x - w / 2 + 1}" y1="${f(yV)}" x2="${x + w / 2 - 1}" y2="${f(yV)}"/>`;
        g += `<path class="fig-ljud-flaska" d="${form}"/>`;
        g += LT(x, yV - 10, 'luft', 'fig-mitt fig-halo');
        s += `<g class="fig-ljud-flaskan" data-nr="${i + 1}" data-vatten="${v}" data-ton="${['lag', 'mellan', 'hog'][i]}">${g}</g>` + rader(x, yB + 28, t, 'fig-mitt');
      });
      H = yB + 28 + LRAD + 12;
      beskr = 'Tre likadana flaskor bredvid varandra med olika mycket vatten. Luften ovanför vattnet är markerad. När man blåser över flaskan svänger luften: mycket luft ger låg ton, mindre luft en mellanton och lite luft hög ton.';
    } else if (lage === 'vinglas') {
      // II B5: vinglaset i fyra bilder. Glasets kant ritad uppifrån som en ring som deformeras mer och mer (data-e: hur
      // mycket ringen är utdragen till en oval); den streckade cirkeln är kanten i vila. Ljudvågorna med egenfrekvensen
      // kommer från vänster; i bild 4 spricker glaset.
      const C = [55, 165, 275, 385], E = [0, 0.07, 0.15, 0.24], R = 24, yR = 48;
      C.forEach((cx, i) => {
        const e = E[i], pts = [];
        for (let k = 0; k <= 72; k++) { const v = k / 72 * 2 * Math.PI, r = R * (1 + e * Math.cos(2 * v)); pts.push(f(cx + r * Math.cos(v)) + ',' + f(yR + r * Math.sin(v))); }
        let g = `<circle class="fig-ljud-vila" cx="${cx}" cy="${yR}" r="${R}"/><polyline class="fig-ljud-kant" data-e="${e}" points="${pts.join(' ')}"/>`;
        g += `<path class="fig-ljud-glas2" d="M${cx - 20} 92 Q${cx - 22} 130 ${cx} 136 Q${cx + 22} 130 ${cx + 20} 92 Z M${cx} 136 L${cx} 160 M${cx - 14} 162 L${cx + 14} 162"/>`;
        g += `<line class="fig-ljud-hjalp" x1="${cx}" y1="${yR + R + 4}" x2="${cx}" y2="88"/>`;
        [0, 1].forEach(k => { const x = cx - 46 + k * 10; g += `<path class="fig-ljud-front" d="M${x} 98 Q${x + 6} 112 ${x} 126"/>`; });
        if (i === 3) g += `<polyline class="fig-ljud-spricka" data-spricka="" points="${cx - 4},93 ${cx + 3},104 ${cx - 5},113 ${cx + 4},124 ${cx - 2},132"/><polyline class="fig-ljud-spricka" points="${cx + 3},104 ${cx + 13},110"/>`;
        s += `<g class="fig-ljud-glaset" data-bild="${i + 1}" data-e="${e}">${g}</g>`;
      });
      const yS = 204;
      s += borjaHar(55, yS - 20) + steg(1, 55, yS, ['tonen når', 'glaset'], 0);
      s += steg(2, 165, yS, ['kanten börjar', 'svänga'], 0) + steg(3, 275, yS, ['svängningen', 'växer'], 0) + steg(4, 385, yS, ['glaset', 'spricker'], 0);
      H = yS + 34 + LRAD + 12; nSteg = 4;
      beskr = 'Ett vinglas i fyra bilder. Överst syns glasets kant uppifrån som en ring, och den streckade cirkeln är kanten i vila. 1: en ton med glasets egenfrekvens når glaset. 2: kanten börjar svänga och blir lite oval. ' +
        '3: svängningen växer för varje våg, och ringen deformeras mer. 4: utslaget blir så stort att glaset spricker.';
    } else if (lage === 'eko-berg') {
      // II C1: eko mot en bergvägg. Ropet går åt höger till väggen, ekot (streckat) tillbaka till personen; avståndet
      // utmärkt (data-fran = personen, data-till = väggen), och att ljudet går fram och tillbaka.
      const yG = 200, xP = 44, xV = 384;
      s += `<line class="fig-bord" x1="8" y1="${yG}" x2="${xV}" y2="${yG}"/>` + gubbe(xP, yG);
      s += `<path class="fig-ljud-berg" data-x="${xV}" d="M${xV} ${yG} L${xV} 150 L${xV - 4} 118 L${xV + 2} 84 L${xV - 3} 52 L${xV + 4} 24 L436 18 L436 ${yG} Z"/>`;
      s += riktPil(xP + 26, 78, xV - 4, 78, 'fig-ljud-signal', 'data-vag="fram"') + riktPil(xV - 6, 156, xP + 30, 156, 'fig-ljud-eko', 'data-vag="tillbaka"');
      [0, 1].forEach(k => { const x = 150 + k * 24; s += `<path class="fig-ljud-front" d="M${x} 60 Q${x + 8} 78 ${x} 96"/>`; });
      [0, 1].forEach(k => { const x = 324 - k * 24; s += `<path class="fig-ljud-front fig-ljud-ekofront" d="M${x} 138 Q${x - 8} 156 ${x} 174"/>`; });
      s += borjaHar(100, 22) + steg(1, 100, 46, ['ropet går mot berget']);
      s += steg(2, xV - 22, 106, ['studsar mot', 'bergväggen'], -1);
      s += steg(3, 90, 184, ['ekot färdas tillbaka']);
      s += steg(4, 22, 112, ['hör ekot']);
      const yM = yG + 18;
      s += `<g class="fig-ljud-matt" data-matt="avstand" data-fran="${xP}" data-till="${xV}"><line class="fig-krock-matt" x1="${xP}" y1="${yM}" x2="${xV}" y2="${yM}"/>` +
        `<line class="fig-krock-matt" x1="${xP}" y1="${yM - 5}" x2="${xP}" y2="${yM + 5}"/><line class="fig-krock-matt" x1="${xV}" y1="${yM - 5}" x2="${xV}" y2="${yM + 5}"/></g>`;
      s += LT((xP + xV) / 2, yM + 26, 'avståndet till berget', 'fig-mitt') + LT((xP + xV) / 2, yM + 52, 'ljudet färdas dubbla avståndet: fram och tillbaka', 'fig-mitt');
      H = yM + 52 + 12; nSteg = 4;
      beskr = 'Eko mot en bergvägg. 1: en person ropar, och ljudvågen går mot berget. 2: ljudvågen träffar bergväggen och reflekteras. 3: ekot färdas tillbaka. 4: personen hör ekot. ' +
        'Avståndet till berget är utmärkt under bilden: ljudet färdas dubbla avståndet, fram och tillbaka.';
    } else if (lage === 'ekolod-botten') {
      // II C2: ekolodet mäter djupet till botten; pulsen ned och ekot upp (som VI A7, men mot botten)
      const yY = 64, yF = 222, xs = 100, xe = 124;
      s += `<rect class="fig-ljud-vatten" x="0" y="${yY}" width="${B}" height="${yF - yY}"/><line class="fig-ljud-yta" x1="0" y1="${yY}" x2="${B}" y2="${yY}"/>`;
      s += `<path class="fig-ljud-botten" data-y="${yF}" d="M0 ${yF} Q60 ${yF - 4} 120 ${yF} T240 ${yF} T360 ${yF} T440 ${yF} L440 ${yF + 22} L0 ${yF + 22} Z"/>`;
      s += `<path class="fig-ljud-bat" d="M50 ${yY - 18} L176 ${yY - 18} L160 ${yY + 4} L66 ${yY + 4} Z"/><rect class="fig-ljud-hytt" x="84" y="${yY - 36}" width="44" height="18"/>`;
      s += `<g class="fig-ljud-klocka"><circle cx="150" cy="${yY - 32}" r="9"/><line x1="150" y1="${yY - 32}" x2="150" y2="${yY - 38}"/><line x1="150" y1="${yY - 32}" x2="155" y2="${yY - 30}"/><rect x="147" y="${yY - 45}" width="6" height="3"/></g>`;
      s += riktPil(xs, yY + 8, xs, yF - 4, 'fig-ljud-signal', 'data-vag="ned"') + riktPil(xe, yF - 4, xe, yY + 8, 'fig-ljud-eko', 'data-vag="upp"');
      [0.3, 0.55].forEach(t => { const y = yY + 8 + t * (yF - 12 - yY); s += `<path class="fig-ljud-front" d="M${xs - 9} ${f(y)} Q${xs} ${f(y + 6)} ${xs + 9} ${f(y)}"/>`; });
      s += borjaHar(214, 22, 'fig-vanster') + steg(1, 200, 48, ['ljudpulsen skickas ned,', 'klockan startar']);
      s += steg(4, 200, 104, ['ekolodet tar emot ekot,', 'klockan stoppar']);
      s += steg(3, 200, 160, ['ekot studsar tillbaka']);
      s += steg(2, 200, yF - 22, ['pulsen når botten']);
      s += steg(5, 20, yF + 52, ['sträckan ned och upp delas med 2']);
      H = yF + 52 + 16; nSteg = 5;
      beskr = 'En båt med ett ekolod. 1: ekolodet skickar en ljudpuls nedåt, och klockan startar. 2: pulsen når botten. 3: ekot studsar tillbaka uppåt. 4: ekolodet tar emot ekot, och klockan stoppar. ' +
        '5: ljudet har gått både ned och upp, så sträckan delas med 2 för att få djupet.';
    } else if (lage === 'doppler-centrum') {
      // II C3: överst står ambulansen still – cirklarna har samma centrum. Underst kör den åt höger: varje cirkel har sitt
      // centrum där ambulansen var när den förtätningen sändes ut (data-cx = ambulansens läge då, data-alder), så att
      // cirklarna ligger tätare framför och glesare bakom.
      struktur = true;
      const c = 11, u = 5.5, n = 4;
      const panel = (xn, yc, yG, v, titel, ty) => {
        let g = fet(8, ty, titel);
        for (let a = 1; a <= n; a++) { const cx = xn - v * a; g += `<circle class="fig-ljud-front" data-alder="${a}" data-cx="${f(cx)}" cx="${f(cx)}" cy="${yc}" r="${c * a}"/>`; }
        g += ambulans(xn, yc).replace('<g class="fig-ljud-ambulans"', `<g class="fig-ljud-ambulans" transform="translate(${xn} ${yc}) scale(.55) translate(${-xn} ${-yc})"`);
        if (v) g += `<g class="fig-energi-rorelse" data-rorelse="bilen">${rorelsePil(xn + 36, yc - 30, xn + 72, yc - 30)}</g>`;
        g += `<line class="fig-bord" x1="8" y1="${yG}" x2="432" y2="${yG}"/>` + gubbe(30, yG, 30) + gubbe(410, yG, 30);
        return g; };
      s += `<g class="fig-ljud-dopplerpanel" data-v="0" data-x="220">${panel(220, 50, 88, 0, 'står still', 22)}</g>`;
      s += `<line class="fig-ljud-skilje" x1="8" y1="100" x2="432" y2="100"/>`;
      s += `<g class="fig-ljud-dopplerpanel" data-v="${u}" data-x="250">${panel(250, 150, 188, u, 'kör åt höger', 124)}</g>`;
      s += `<g class="fig-ljud-etikett" data-sida="bakom">${LT(46, 168, 'mörkare ton', 'fig-vanster')}</g><g class="fig-ljud-etikett" data-sida="framfor">${LT(394, 168, 'ljusare ton', 'fig-hoger')}</g>`;
      H = 200;
      beskr = 'Dopplereffekten i två bilder. Överst står ambulansen still: ljudvågorna sprids som cirklar med samma centrum och samma avstånd åt alla håll, och personerna på båda sidorna hör samma ton. ' +
        'Underst kör ambulansen åt höger. Varje cirkel har sitt centrum där ambulansen var när den förtätningen sändes ut, så cirklarna ligger tätare framför och glesare bakom. Personen framför hör en ljusare ton, personen bakom en mörkare.';
    } else if (lage === 'ljudbang') {
      // II C4: planet och ljudvågorna i fyra rutor. Varje cirkel sändes ut när planet var i cirkelns centrum (data-cx);
      // data-v är planets fart i ljudets fart. 1: v < 1, vågorna sprids före planet; 2: v = 1, de packas ihop vid nosen;
      // 3: v > 1, de hamnar bakom och bildar en kon (förenklad modell); 4: konen sveper över marken.
      const k = 10, n = 3;
      const ruta = (x0, y0, v, nr, txt) => {
        const xn = x0 + 200, yc = y0 + 92;
        let g = stegNr(nr, x0 + 14, y0 + 16) + txt.map((t, i) => `<text x="${x0 + 32}" y="${f(y0 + 22.5 + i * LRAD)}" class="fig-text fig-kast-text fig-vanster fig-steg-text fig-halo" data-steg-text="${nr}">${esc(t)}</text>`).join('');
        for (let a = 1; a <= n; a++) { const cx = xn - v * k * a; g += `<circle class="fig-ljud-front" data-alder="${a}" data-cx="${f(cx)}" cx="${f(cx)}" cy="${yc}" r="${k * a}"/>`; }
        if (v > 1) { const al = Math.asin(1 / v), Lk = 3 * v * k + 8; [-1, 1].forEach(sg => { g += `<line class="fig-ljud-kon" data-kon="${sg}" x1="${f(xn)}" y1="${yc}" x2="${f(xn - Lk * Math.cos(al))}" y2="${f(yc + sg * Lk * Math.sin(al))}"/>`; }); }
        g += flygplan(xn, yc);
        return `<g class="fig-ljud-bangruta" data-nr="${nr}" data-v="${v}" data-xn="${f(xn)}" data-yc="${yc}">${g}</g>`; };
      s += borjaHar(8, 21, 'fig-vanster');
      s += ruta(0, 26, 0.6, 1, ['långsammare än ljudet:', 'vågorna sprids', 'före planet']);
      s += ruta(220, 26, 1, 2, ['lika fort som ljudet:', 'vågorna packas ihop']);
      s += `<line class="fig-ljud-skilje" x1="214" y1="26" x2="214" y2="282"/><line class="fig-ljud-skilje" x1="8" y1="150" x2="432" y2="150"/>`;
      s += ruta(0, 154, 1.6, 3, ['fortare än ljudet: en', 'kon (förenklad modell)']);
      // ruta 4: konen sveper över marken – personen där konens undre linje når marken hör smällen
      const x4 = 220, y4 = 154, xn4 = x4 + 204, yc4 = y4 + 80, yG4 = y4 + 126, al = Math.asin(1 / 1.6), dx = (yG4 - yc4) / Math.tan(al);
      let g4 = stegNr(4, x4 + 14, y4 + 16) + ['konen sveper över', 'marken: en smäll'].map((t, i) => `<text x="${x4 + 32}" y="${f(y4 + 22.5 + i * LRAD)}" class="fig-text fig-kast-text fig-vanster fig-steg-text fig-halo" data-steg-text="4">${esc(t)}</text>`).join('');
      g4 += `<line class="fig-bord" x1="${x4 + 10}" y1="${yG4}" x2="432" y2="${yG4}"/>`;
      const Lo = (yc4 - y4 - 62) / Math.sin(al);
      g4 += `<line class="fig-ljud-kon" data-kon="1" x1="${xn4}" y1="${yc4}" x2="${f(xn4 - dx)}" y2="${yG4}"/><line class="fig-ljud-kon" data-kon="-1" x1="${xn4}" y1="${yc4}" x2="${f(xn4 - Lo * Math.cos(al))}" y2="${f(yc4 - Lo * Math.sin(al))}"/>`;
      g4 += flygplan(xn4, yc4) + gubbe(xn4 - dx, yG4, 30);
      s += `<g class="fig-ljud-bangruta" data-nr="4" data-v="1.6" data-xn="${xn4}" data-yc="${yc4}" data-mark="${yG4}" data-traff="${f(xn4 - dx)}">${g4}</g>`;
      H = 286; nSteg = 4;
      beskr = 'Ett flygplan och ljudvågorna i fyra rutor; varje cirkel sändes ut där planet var då. 1: planet flyger långsammare än ljudet – vågorna sprids före planet. 2: planet flyger lika fort som ljudet – vågorna packas ihop framför nosen. ' +
        '3: planet flyger fortare än ljudet – vågorna hamnar bakom och bildar en kon (en förenklad modell). 4: konen sveper över marken, och en person där hör en smäll.';
    } else if (lage === 'decibel') {
      // II D1 (arbetsorder 35): decibelskalan som liggande staplar (data-db), en rad för vart och ett av källans femton ljud,
      // från 0 dB överst till 140 dB nederst, namnet till vänster om stapeln. Alla staplar i samma neutrala färg – inga
      // riskfärger. dB-axeln under staplarna, med streck var 20:e dB och tal var 40:e (talen 100, 120 och 140 skulle stå ihop).
      struktur = true;
      const V = [[0, 'hörtröskel'], [10, 'andning'], [20, 'viskning'], [30, 'tyst sovrum'], [40, 'lugn villagata'], [50, 'regn'], [60, 'vanligt samtal'], [70, 'dammsugare'], [80, 'tät trafik, skolmatsal'], [90, 'gräsklippare'],
        [100, 'motorsåg'], [110, 'rockkonsert'], [120, 'smärtgräns'], [130, 'jetplan på nära håll'], [140, 'gevärsskott']];
      const xa = 212, k = 1.46, p = 27, y0 = 16, bh = 16, yA = y0 + (V.length - 1) * p + 16;
      for (let d = 0; d <= 140; d += 20) { const x = xa + d * k;
        s += `<line class="fig-ljud-rutlinje" x1="${f(x)}" y1="${y0 - 12}" x2="${f(x)}" y2="${yA}"/><line class="fig-ljud-tick" data-db="${d}" x1="${f(x)}" y1="${yA}" x2="${f(x)}" y2="${yA + 6}"/>` + (d % 40 ? '' : LT(x, yA + 25, String(d), 'fig-mitt')); }
      V.forEach(([d, n], i) => { const yc = y0 + i * p;
        s += `<rect class="fig-ljud-db" data-db="${d}" data-namn="${n}" x="${xa}" y="${yc - bh / 2}" width="${f(Math.max(d * k, 0.01))}" height="${bh}"/>`;
        s += LT(xa - 8, yc + 6, n, 'fig-hoger'); });
      s += `<line class="fig-ljud-axel-linje" x1="${xa}" y1="${yA}" x2="${f(xa + 140 * k + 6)}" y2="${yA}"/>` + LT(xa - 8, yA + 25, 'dB', 'fig-hoger fig-ljud-axeltext');
      s += LT(220, yA + 54, 'nivåerna är ungefärliga och beror på avståndet', 'fig-mitt fig-ljus-skuggtext');
      H = yA + 64;
      beskr = 'Decibelskalan som liggande staplar i samma neutrala färg, en rad per ljud, från 0 dB överst till 140 dB nederst: 0 dB hörtröskel, 10 andning, 20 viskning, 30 tyst sovrum, 40 lugn villagata, 50 regn, 60 vanligt samtal, 70 dammsugare, 80 tät trafik och skolmatsal, 90 gräsklippare, 100 motorsåg, 110 rockkonsert, 120 smärtgräns, 130 jetplan på nära håll och 140 dB gevärsskott. ' +
        'Varje stapel är lika lång som ljudnivån på axeln under. Nivåerna är ungefärliga och beror på avståndet.';
    } else if (lage === 'exponering') {
      // II D2: samma ljudexponering vid olika ljudnivåer – liggande staplar, var och en hälften så lång som den ovanför
      // (data-db, data-min = tiden i minuter)
      struktur = true;
      const xa = 76, W8 = 280, R = [[85, 480, '8 timmar'], [88, 240, '4 timmar'], [91, 120, '2 timmar'], [94, 60, '1 timme'], [97, 30, '30 minuter'], [100, 15, '15 minuter']];
      s += LT(220, 26, 'Samma ljudexponering vid olika ljudnivåer', 'fig-mitt fig-energi-ord');
      R.forEach(([db, min, t], i) => { const y = 64 + i * 30, w = min / 480 * W8;
        s += LT(xa - 10, y + 6, db + ' dB', 'fig-hoger') + `<rect class="fig-ljud-exponering" data-db="${db}" data-min="${min}" x="${xa}" y="${y - 9}" width="${f(w)}" height="18" rx="2"/>` + LT(xa + w + 8, y + 6, t, 'fig-vanster'); });
      H = 64 + 5 * 30 + 26;
      beskr = 'Samma ljudexponering vid olika ljudnivåer, som liggande staplar: 85 dB i 8 timmar, 88 dB i 4 timmar, 91 dB i 2 timmar, 94 dB i 1 timme, 97 dB i 30 minuter och 100 dB i 15 minuter. ' +
        'För varje 3 dB högre nivå är tiden hälften så lång, och varje stapel är hälften så lång som den ovanför.';
    } else if (lage === 'bullerbekampning') {
      // II D3: bullerbekämpningens tre steg som tre rutor från vänster till höger: källa, väg, mottagare; ljudets väg
      // som en pil under rutorna
      struktur = true;
      const R = [[8, 'källa', 'kalla'], [153, 'väg', 'vag'], [298, 'mottagare', 'mottagare']], w = 136, yT = 12, yB = 208;
      R.forEach(([x, t, id]) => { s += `<g class="fig-ljud-steg3" data-del="${id}" data-x="${x}"><rect class="fig-ljud-ruta" x="${x}" y="${yT}" width="${w}" height="${yB - yT}" rx="8"/>${fet(x + w / 2, yT + 26, t, 'fig-mitt')}</g>`; });
      // källa: bilen
      const xb = 76, yb = 96;
      s += `<g class="fig-ljud-bil2"><path class="fig-ljud-bil" d="M${xb - 44} ${yb} L${xb - 40} ${yb - 14} L${xb - 22} ${yb - 16} L${xb - 12} ${yb - 30} L${xb + 18} ${yb - 30} L${xb + 30} ${yb - 16} L${xb + 44} ${yb - 12} L${xb + 44} ${yb} Z"/>` +
        `<circle class="fig-ljud-hjul" cx="${xb - 24}" cy="${yb + 2}" r="8"/><circle class="fig-ljud-hjul" cx="${xb + 24}" cy="${yb + 2}" r="8"/></g>`;
      s += rader(xb, yb + 40, ['tystare däck,', 'lägre fart'], 'fig-mitt');
      // väg: vägen, bullerplanket och huset bakom
      const xv = 153;
      s += `<rect class="fig-ljud-vagbana" x="${xv + 8}" y="${yb - 2}" width="44" height="10"/><rect class="fig-ljud-plank" data-del="bullerplank" x="${xv + 62}" y="${yb - 46}" width="12" height="54"/>`;
      s += `<path class="fig-ljud-hus" d="M${xv + 90} ${yb + 8} L${xv + 90} ${yb - 18} L${xv + 108} ${yb - 34} L${xv + 126} ${yb - 18} L${xv + 126} ${yb + 8} Z"/>`;
      s += rader(xv + w / 2, yb + 40, ['bullerplank', 'mellan väg', 'och hus'], 'fig-mitt');
      // mottagare: huset med sovrummet på baksidan (bort från vägen, till höger) och en person med hörselkåpor
      const xm = 298;
      s += `<path class="fig-ljud-hus" d="M${xm + 14} ${yb + 8} L${xm + 14} ${yb - 24} L${xm + 46} ${yb - 50} L${xm + 78} ${yb - 24} L${xm + 78} ${yb + 8} Z"/>` +
        `<rect class="fig-ljud-sovrum" data-del="sovrum" x="${xm + 48}" y="${yb - 20}" width="26" height="24"/><line class="fig-ljud-sang" x1="${xm + 52}" y1="${yb}" x2="${xm + 70}" y2="${yb}"/>`;
      const xp = xm + 108, yp = yb - 26;
      s += `<g class="fig-ljud-horselkapor"><circle class="fig-hopp-huvud" cx="${xp}" cy="${yp}" r="10"/><path class="fig-ljud-bygel" d="M${xp - 12} ${yp} Q${xp} ${yp - 22} ${xp + 12} ${yp}"/>` +
        `<rect class="fig-ljud-kapa" x="${xp - 16}" y="${yp - 7}" width="7" height="14" rx="3"/><rect class="fig-ljud-kapa" x="${xp + 9}" y="${yp - 7}" width="7" height="14" rx="3"/><path class="fig-hopp-kropp" d="M${xp} ${yp + 10} L${xp} ${yp + 34}"/></g>`;
      s += rader(xm + w / 2, yb + 40, ['sovrummet på', 'baksidan,', 'hörselkåpor'], 'fig-mitt');
      s += riktPil(20, yB + 20, 424, yB + 20, 'fig-ljud-ljudvag', 'data-vagen="hoger"') + LT(220, yB + 46, 'ljudets väg', 'fig-mitt');
      H = yB + 58;
      beskr = 'Bullerbekämpningens tre steg som tre rutor med ljudets väg från vänster till höger. Källa: en bil – tystare däck och lägre fart. Väg: ett bullerplank mellan vägen och huset. ' +
        'Mottagare: ett hus med sovrummet på baksidan, bort från vägen, och en person med hörselkåpor.';
    } else if (lage === 'avstandslagen') {
      // II D4: ljudkällan i mitten och två klot (cirklar) med radien r och 2r. Strålarna från källan genom den lilla
      // rutans hörn på det inre klotet går till en dubbelt så bred ruta på det yttre – fyra lika stora rutor.
      struktur = true;
      const cx = 118, cy = 148, r1 = 52, r2 = 104, a = 22;
      s += LT(8, 24, 'fri ljudutbredning, utan reflexer', 'fig-vanster fig-energi-ord');
      s += `<circle class="fig-ljud-klot" data-r="${r1}" cx="${cx}" cy="${cy}" r="${r1}"/><circle class="fig-ljud-klot" data-r="${r2}" cx="${cx}" cy="${cy}" r="${r2}"/>`;
      [-1, 1].forEach(sg => { s += `<line class="fig-ljud-stralgang" x1="${cx}" y1="${cy}" x2="${cx + r2}" y2="${cy + sg * a}"/>`; });
      s += `<rect class="fig-ljud-yta-liten" data-sida="${a}" x="${cx + r1 - a / 4}" y="${cy - a / 2}" width="${a / 2}" height="${a}"/>`;
      s += `<g class="fig-ljud-yta-stor" data-sida="${2 * a}" data-rutor="4"><rect x="${cx + r2 - a / 2}" y="${cy - a}" width="${a}" height="${2 * a}"/>` +
        `<line x1="${cx + r2 - a / 2}" y1="${cy}" x2="${cx + r2 + a / 2}" y2="${cy}"/><line x1="${cx + r2}" y1="${cy - a}" x2="${cx + r2}" y2="${cy + a}"/></g>`;
      s += `<circle class="fig-ljud-kalla" cx="${cx}" cy="${cy}" r="6"/>`;
      s += `<line class="fig-ljud-radie" x1="${cx}" y1="${cy}" x2="${f(cx - r1 * 0.6)}" y2="${f(cy - r1 * 0.8)}"/>` + LT(cx - r1 * 0.3 - 10, cy - r1 * 0.4 - 4, 'r', 'fig-hoger fig-halo');
      s += `<line class="fig-ljud-radie" x1="${cx}" y1="${cy}" x2="${f(cx - r2 * 0.6)}" y2="${f(cy + r2 * 0.8)}"/>` + LT(cx - r2 * 0.45 - 8, cy + r2 * 0.6 + 4, '2r', 'fig-hoger fig-halo');
      s += rader(250, 104, ['dubbla avståndet –', 'fyra gånger större yta –', 'en fjärdedel av', 'intensiteten –', 'cirka 6 dB lägre'], 'fig-vanster');
      H = cy + r2 + 14;
      beskr = 'En ljudkälla i mitten och två klot runt den, ett på avståndet r och ett på avståndet 2r, med fri ljudutbredning utan reflexer. Samma ljud som går genom en liten ruta på det inre klotet sprids ut över fyra lika stora rutor på det yttre. ' +
        'Dubbla avståndet ger fyra gånger större yta, en fjärdedel av intensiteten och cirka 6 dB lägre ljudnivå.';
    } else if (lage === 'audiogram') {
      // II D5: audiogram – frekvensen 125–8 000 Hz på den vågräta axeln (oktaver, lika avstånd), hörtröskeln i dB HL på den
      // lodräta med 0 överst och större värden nedåt. Tre kurvor (data-hz, data-db i punkterna).
      struktur = true;
      const hz = [125, 250, 500, 1000, 2000, 4000, 8000], xa = 74, dx = 54, X = i => xa + i * dx, yo = 76, ky = 2, Y = db => yo + db * ky;
      s += LT(xa + 3 * dx, 26, 'frekvens (Hz)', 'fig-mitt fig-ljud-axeltext');
      hz.forEach((h, i) => { s += `<line class="fig-ljud-rutlinje" x1="${X(i)}" y1="${yo}" x2="${X(i)}" y2="${f(Y(80))}"/>` + LT(X(i), yo - 22, String(h).replace(/(\d)(\d{3})$/, '$1 $2'), 'fig-mitt'); });
      [0, 20, 40, 60, 80].forEach(d => { s += `<line class="fig-ljud-rutlinje" x1="${xa}" y1="${f(Y(d))}" x2="${X(6)}" y2="${f(Y(d))}"/><line class="fig-ljud-tick" data-db="${d}" x1="${xa - 5}" y1="${f(Y(d))}" x2="${xa}" y2="${f(Y(d))}"/>` + LT(xa - 9, Y(d) + 6, String(d), 'fig-hoger'); });
      s += `<g class="fig-ljud-axel" data-axel="dB HL" data-noll-overst=""><line x1="${xa}" y1="${yo}" x2="${xa}" y2="${f(Y(80) + 8)}"/><polygon points="${xa},${f(Y(80) + 16)} ${xa - 5},${f(Y(80) + 5)} ${xa + 5},${f(Y(80) + 5)}"/></g>`;
      s += LT(8, f(Y(80) + 38), 'hörtröskel (dB HL)', 'fig-vanster fig-ljud-axeltext');
      const K = [['normal', 'normal hörsel', [5, 5, 0, 5, 5, 10, 10]], ['buller', 'bullerskada', [10, 10, 10, 15, 30, 55, 30]], ['alder', 'åldersnedsättning', [10, 10, 15, 20, 35, 50, 65]]];
      K.forEach(([id, n, d]) => { s += `<g class="fig-ljud-kurva" data-kurva="${id}"><polyline points="${d.map((v, i) => X(i) + ',' + f(Y(v))).join(' ')}"/>` +
        d.map((v, i) => `<circle data-hz="${hz[i]}" data-db="${v}" cx="${X(i)}" cy="${f(Y(v))}" r="3.6"/>`).join('') + '</g>'; });
      s += LT(X(5) + 27, Y(10) + 24, 'normal hörsel', 'fig-mitt fig-halo fig-ljud-kurvnamn') + LT(X(5) - 10, Y(55) + 16, 'bullerskada', 'fig-hoger fig-halo fig-ljud-kurvnamn') + LT(X(6), Y(65) + 26, 'åldersnedsättning', 'fig-hoger fig-halo fig-ljud-kurvnamn');
      H = Y(80) + 48;
      beskr = 'Ett audiogram med frekvensen från 125 till 8 000 Hz på den vågräta axeln och hörtröskeln i dB HL på den lodräta, med 0 dB HL överst och större värden nedåt – längre ned betyder sämre hörsel. ' +
        'Tre kurvor: normal hörsel ligger nära 0 dB HL hela vägen. Bullerskadan har en dipp vid 4 000 Hz och är bättre igen vid 8 000 Hz. Åldersnedsättningen blir gradvis sämre mot de höga frekvenserna.';
    } else fel('ljud: okänt läge ”' + lage + '”');
    return { svg: ljudSvg(B, H, s, 'ljud', lage, nSteg, struktur), beskrivning: d.beskrivning || beskr };
  });

  let ljusNr = 0;                                    // unika id:n för färgövergångarna (B13)
  Bok.figur('ljus', d => {
    const lage = d.lage || fel('ljus behöver lage: foremal, reflektion, spegelbild, speglar, brytning, penna, totalreflektion, linser, ogat, synfel, prisma, farg, spektrum eller jamforelse'), B = 440, nV = 1.33;
    let s = '', H, beskr, nSteg = 0, struktur = false;
    const spegel = (x1, y1, x2, y2, bak) => { const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, bx = bak[0], by = bak[1]; let h = '';
      for (let t = 6; t < L; t += 12) h += `<line class="fig-skraffer" x1="${f(x1 + ux * t)}" y1="${f(y1 + uy * t)}" x2="${f(x1 + ux * (t - 6) + bx * 10)}" y2="${f(y1 + uy * (t - 6) + by * 10)}"/>`;
      return h + `<line class="fig-ljus-spegel" x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}"/>`; };
    // <III-HJALP arbetsorder 38>
    // ---- Kapitel 2 avsnitt III Ljusets väg (arbetsorder 38): strålgången räknas, ritas inte på öga ----
    const N3 = 4 / 3, NG = 1.5, ND = 2.42;          // vatten (ljuset går 3/4 så fort som i luft), glas, diamant
    const lampa3 = (x, y, r = 10) => `<g class="fig-ljus-lampa" data-lampa="" data-x="${f(x)}" data-y="${f(y)}"><circle cx="${f(x)}" cy="${f(y)}" r="${r}"/></g>`;
    const enh = (x, y) => { const L = Math.hypot(x, y); return [x / L, y / L]; };
    const skal = (a, b) => a[0] * b[0] + a[1] * b[1];
    const spegla = (d, n) => { const k = 2 * skal(d, n); return [d[0] - k * n[0], d[1] - k * n[1]]; };
    // brytning med vektorer: d infallande (enhet), n normalen (enhet, mot den sida ljuset kommer från), n1 → n2; null = totalreflektion
    const bryt3 = (d, n, n1, n2) => { const c = -skal(d, n), r = n1 / n2, k = 1 - r * r * (1 - c * c); if (k < 0) return null;
      const t = r * c - Math.sqrt(k); return [r * d[0] + t * n[0], r * d[1] + t * n[1]]; };
    // tangeringspunkterna från P till cirkeln (C, r)
    const tangPkt = (px, py, cx, cy, r) => { const dx = px - cx, dy = py - cy, D = Math.hypot(dx, dy), a = Math.acos(r / D), b = Math.atan2(dy, dx);
      return [[cx + r * Math.cos(b + a), cy + r * Math.sin(b + a)], [cx + r * Math.cos(b - a), cy + r * Math.sin(b - a)]]; };
    // punkten på linjen genom p i riktningen d där x = X (eller y = Y), och två linjers skärning
    const vidX = (p, d, X) => [X, p[1] + d[1] * (X - p[0]) / d[0]], vidY = (p, d, Y) => [p[0] + d[0] * (Y - p[1]) / d[1], Y];
    const skarning = (p, d, q, e) => { const den = d[0] * e[1] - d[1] * e[0], t = ((q[0] - p[0]) * e[1] - (q[1] - p[1]) * e[0]) / den; return [p[0] + t * d[0], p[1] + t * d[1]]; };
    const S2 = (a, b, data = '', k = '', sp = true) => strale(a[0], a[1], b[0], b[1], data, k, sp), SB = (a, b, data = '', k = '') => skenbar(a[0], a[1], b[0], b[1], data, k);
    const NL = (a, b, data = '') => normalLinje(a[0], a[1], b[0], b[1], data);
    // ett stort öga i genomskärning som tittar åt vänster (mot = −1) eller höger (1): pupillen är en öppning med två kanter
    const ogaStort = (cx, cy, r, mot = -1, pw = 10, namn = '') => { const xi = cx + mot * r * 0.8;
      const s_ = `<g class="fig-ljus-ogastort" data-oga="${namn}" data-cx="${f(cx)}" data-cy="${f(cy)}" data-r="${r}" data-pupill="${f(xi)},${f(cy - pw / 2)},${f(cy + pw / 2)}">` +
        `<circle class="fig-ljus-ogat" cx="${f(cx)}" cy="${f(cy)}" r="${r}"/>` +
        `<path class="fig-ljus-nathinna" d="M${f(cx - mot * r * Math.cos(50 * GR))} ${f(cy - r * Math.sin(50 * GR))} A${r} ${r} 0 0 ${mot < 0 ? 1 : 0} ${f(cx - mot * r * Math.cos(50 * GR))} ${f(cy + r * Math.sin(50 * GR))}"/>` +
        `<line class="fig-ljus-iris" x1="${f(xi)}" y1="${f(cy - r * 0.58)}" x2="${f(xi)}" y2="${f(cy - pw / 2)}"/><line class="fig-ljus-iris" x1="${f(xi)}" y1="${f(cy + pw / 2)}" x2="${f(xi)}" y2="${f(cy + r * 0.58)}"/>` +
        `<ellipse class="fig-ljus-ogonlins" cx="${f(xi - mot * 7)}" cy="${f(cy)}" rx="5" ry="${f(r * 0.32)}"/></g>`;
      return { s: s_, pT: [xi, cy - pw / 2], pB: [xi, cy + pw / 2], pM: [xi, cy], c: [cx, cy], r }; };
    const trad3 = (x, yt, yf, k = '', data = '') => { const h = yf - yt; return `<g class="fig-ljus-trad ${k}" ${data}><line class="fig-ljus-stam" x1="${f(x)}" y1="${f(yf)}" x2="${f(x)}" y2="${f(yt + h * 0.45)}"/>` +
      `<path class="fig-ljus-krona" d="M${f(x)} ${f(yt)} L${f(x + Math.abs(h) * 0.28)} ${f(yt + h * 0.62)} L${f(x - Math.abs(h) * 0.28)} ${f(yt + h * 0.62)} Z"/></g>`; };
    const sol3 = (x, y, r = 13) => `<g class="fig-ljus-sol" data-x="${f(x)}" data-y="${f(y)}"><circle cx="${f(x)}" cy="${f(y)}" r="${r}"/>` +
      Array.from({ length: 8 }, (_, i) => { const a = i * 45 * GR; return `<line x1="${f(x + (r + 3) * Math.cos(a))}" y1="${f(y + (r + 3) * Math.sin(a))}" x2="${f(x + (r + 8) * Math.cos(a))}" y2="${f(y + (r + 8) * Math.sin(a))}"/>`; }).join('') + '</g>';
    // en pil (föremål eller bild) från axeln till spetsen; skenbar = streckad och ljus
    const pil3 = (x, y0, y1, k = '', data = '') => { const sg = Math.sign(y1 - y0);
      return `<g class="fig-ljus-pil ${k}" ${data} data-x="${f(x)}" data-fot="${f(y0)}" data-spets="${f(y1)}"><line x1="${f(x)}" y1="${f(y0)}" x2="${f(x)}" y2="${f(y1 - sg * 8)}"/>` +
        `<polygon points="${f(x)},${f(y1)} ${f(x - 6)},${f(y1 - sg * 11)} ${f(x + 6)},${f(y1 - sg * 11)}"/></g>`; };
    // en tunn lins i mittlinjen x (höjd h runt axeln y), konvex eller konkav
    const lins3 = (x, y, h, typ) => typ === 'konvex'
      ? `<path class="fig-ljus-lins" data-lins="konvex" data-x="${f(x)}" d="M${f(x)} ${f(y - h)} Q${f(x + 16)} ${f(y)} ${f(x)} ${f(y + h)} Q${f(x - 16)} ${f(y)} ${f(x)} ${f(y - h)} Z"/>`
      : `<path class="fig-ljus-lins" data-lins="konkav" data-x="${f(x)}" d="M${f(x - 9)} ${f(y - h)} L${f(x + 9)} ${f(y - h)} Q${f(x + 2)} ${f(y)} ${f(x + 9)} ${f(y + h)} L${f(x - 9)} ${f(y + h)} Q${f(x - 2)} ${f(y)} ${f(x - 9)} ${f(y - h)} Z"/>`;
    const axel3 = (x1, x2, y) => `<line class="fig-ljus-axel" data-axel="" x1="${f(x1)}" y1="${f(y)}" x2="${f(x2)}" y2="${f(y)}"/>`;
    const fPunkt = (x, y, t = 'F', data = '') => `<circle class="fig-ljus-brannpunkt" ${data} data-namn="${t}" cx="${f(x)}" cy="${f(y)}" r="3.2"/>` + LT(x, y + 24, t, 'fig-mitt');
    // </III-HJALP>
    // <IV-HJALP arbetsorder 40>
    // ---- Kapitel 2 avsnitt IV Ljus vi ser och ljus vi inte ser (arbetsorder 40): samma regler, och spektralfärger där
    // färgen är poängen (CSS-variablerna --spektrum-* i bok.css). Strålar som visar vägen är #c2410c som förut. ----
    // färgerna i spektrumet med en typisk våglängd (nm) och gränserna mot grannfärgen
    const SPEK4 = [['violett', 415, 380], ['blatt', 465, 450], ['cyan', 495, 485], ['gront', 530, 500], ['gult', 578, 565], ['orange', 605, 590], ['rott', 670, 620]];
    const fargAv4 = nm => { let k = SPEK4[0][0]; SPEK4.forEach(([n, , g]) => { if (nm >= g) k = n; }); return k; };
    let id4 = 0;
    // ett band i spektralfärger från lam0 till lam1 (nm) mellan x0 och x1 (vågrätt) eller y0 och y1 (lodrätt)
    const spekGrad4 = (lam0, lam1, lodrat = false) => { const id = 'fig-spek-' + (++ljusNr) + '-' + (++id4);
      const st = SPEK4.map(([n, nm]) => [n, nm]).concat([['rott', 740]]).filter(([, nm]) => nm >= lam0 - 30 && nm <= lam1 + 30);
      return { id, defs: `<defs><linearGradient id="${id}" x1="0" y1="0" x2="${lodrat ? 0 : 1}" y2="${lodrat ? 1 : 0}">` +
        st.map(([n, nm]) => `<stop offset="${f(Math.min(1, Math.max(0, (nm - lam0) / (lam1 - lam0))) * 1000) / 1000}" data-nm="${nm}" style="stop-color: var(--spektrum-${n})"/>`).join('') + '</linearGradient></defs>' }; };
    const spekBand4 = (x0, y0, w, h, lam0, lam1, data = '', lodrat = false) => { const g = spekGrad4(lam0, lam1, lodrat);
      return g.defs + `<rect class="fig-spek-band" ${data} data-lam0="${lam0}" data-lam1="${lam1}" x="${f(x0)}" y="${f(y0)}" width="${f(w)}" height="${f(h)}" style="fill: url(#${g.id})"/>`; };
    // en färgad stråle (spektralfärg) med spets
    const fStr4 = (a, b, farg, data = '', spets = true, k = '') => `<line class="fig-ljus-farg fig-spek fig-spek-${farg} ${k}" data-farg="${farg}" ${data} x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}"/>` +
      (spets && Math.hypot(b[0] - a[0], b[1] - a[1]) > 34 ? stralSpets(a[0], a[1], b[0], b[1], 'fig-spek-' + farg) : '');
    // vitt ljus: en vit stråle med tunn grå kant (färgregeln, arbetsorder 40)
    const vitt4 = (a, b, data = '', spets = true) => `<g class="fig-spek-vitt" ${data} data-x1="${f(a[0])}" data-y1="${f(a[1])}" data-x2="${f(b[0])}" data-y2="${f(b[1])}"><line class="fig-spek-vitt-kant" x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}"/>` +
      `<line class="fig-spek-vitt-inne" x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}"/>` + (spets && Math.hypot(b[0] - a[0], b[1] - a[1]) > 34 ? stralSpets(a[0], a[1], b[0], b[1], 'fig-spek-vitt-spets') : '') + '</g>';
    // en våg längs en linje från a till b (sinus, amplitud amp, våglängd lam, fas i varv); k = klass
    const vag4 = (a, b, amp, lam, fas = 0, k = 'fig-vag4', data = '') => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [-u[1], u[0]], p = [];
      for (let t = 0; t <= L + 0.01; t += Math.min(2, lam / 12)) { const y = amp * Math.sin(2 * Math.PI * (t / lam + fas)); p.push(f(a[0] + u[0] * t + n[0] * y) + ',' + f(a[1] + u[1] * t + n[1] * y)); }
      return `<polyline class="${k}" ${data} data-amp="${amp}" data-lam="${f(lam)}" data-fas="${f(fas * 1000) / 1000}" data-rikt="${f(Math.atan2(u[1], u[0]) / GR)}" points="${p.join(' ')}"/>`; };
    // en våg vars våglängd ändras från lam0 till lam1 (geometriskt) längs x
    const vagSvep4 = (x0, x1, yc, amp, lam0, lam1, k = 'fig-vag4', data = '') => { const p = []; let fas = 0;
      for (let x = x0; x <= x1 + 0.01; x += 0.5) { const lam = lam0 * Math.pow(lam1 / lam0, (x - x0) / (x1 - x0)); p.push(f(x) + ',' + f(yc - amp * Math.sin(fas))); fas += 0.5 / lam * 2 * Math.PI; }
      return `<polyline class="${k}" ${data} data-lam0="${lam0}" data-lam1="${lam1}" points="${p.join(' ')}"/>`; };
    // en vit yta (skärm, papper) och en enkel tunn pil i text (riktning)
    const pil4 = (a, b, k = '', data = '') => riktPil(a[0], a[1], b[0], b[1], k, data);
    // ögat i genomskärning sett från sidan, med framsidan åt vänster (ljuset kommer från vänster): klotet, hornhinnan,
    // regnbågshinnan, pupillen, linsen (rx: tjocklek), linsens trådar och muskeln, glaskroppen, näthinnan, gula fläcken
    // (på axeln, mitt emot linsen), blinda fläcken (där synnerven går ut) och synnerven. R: klotets radie; lang: hur
    // mycket längre (> 1) eller kortare (< 1) än vanligt ögat är (synfel). Svarar med mått som figurerna räknar med.
    const oga4 = (cx, cy, R, o = {}) => { const lang = o.lang || 1, rx = R * lang, lx = cx - rx * 0.62, lrx = o.linsRx || R * 0.11, lry = R * 0.34, pw = o.pupill || R * 0.2;
      const xC = cx - rx - R * 0.1, xI = cx - rx * 0.78, nervV = o.nervV == null ? 16 : o.nervV, bl = [cx + rx * Math.cos(nervV * GR), cy + R * Math.sin(nervV * GR)];
      const gul = [cx + rx, cy], musk = o.muskel || 'avslappnad', tradSpand = musk === 'avslappnad';
      let t = `<g class="fig-oga4" data-cx="${f(cx)}" data-cy="${f(cy)}" data-rx="${f(rx)}" data-ry="${f(R)}" data-hornhinna="${f(xC)}" data-lins="${f(lx)}" data-lins-rx="${f(lrx)}" data-nathinna="${f(cx + rx)}" ` +
        `data-gul="${f(gul[0])},${f(gul[1])}" data-blind="${f(bl[0])},${f(bl[1])}" data-muskel="${musk}">`;
      t += `<ellipse class="fig-ljus-ogat" cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(R)}"/>`;
      // synnerven ut bakåt från blinda fläcken
      if (o.nerv !== false) t += `<path class="fig-oga4-nerv" d="M${f(bl[0] - 3)} ${f(bl[1] - 7)} Q${f(bl[0] + 30)} ${f(bl[1] - 6)} ${f(bl[0] + 44)} ${f(bl[1] + 12)} L${f(bl[0] + 42)} ${f(bl[1] + 28)} Q${f(bl[0] + 24)} ${f(bl[1] + 10)} ${f(bl[0] - 3)} ${f(bl[1] + 7)} Z"/>`;
      // näthinnan längs baksidan
      t += `<path class="fig-ljus-nathinna" d="M${f(cx + rx * Math.cos(-62 * GR))} ${f(cy + R * Math.sin(-62 * GR))} A${f(rx)} ${f(R)} 0 0 1 ${f(cx + rx * Math.cos(62 * GR))} ${f(cy + R * Math.sin(62 * GR))}"/>`;
      // hornhinnan: en kraftigare buktad båge framför klotet
      const hc = [cx - rx * 0.55, cy], hr = Math.hypot(xC - hc[0], 0), ha = Math.asin(Math.min(0.95, R * 0.62 / hr));
      t += `<path class="fig-oga4-hornhinna" d="M${f(hc[0] - hr * Math.cos(ha))} ${f(cy - hr * Math.sin(ha))} A${f(hr)} ${f(hr)} 0 0 0 ${f(hc[0] - hr * Math.cos(ha))} ${f(cy + hr * Math.sin(ha))}"/>`;
      // regnbågshinnan (två bitar) och pupillen mellan dem
      t += `<line class="fig-ljus-iris" x1="${f(xI)}" y1="${f(cy - R * 0.6)}" x2="${f(xI)}" y2="${f(cy - pw / 2)}"/><line class="fig-ljus-iris" x1="${f(xI)}" y1="${f(cy + pw / 2)}" x2="${f(xI)}" y2="${f(cy + R * 0.6)}"/>`;
      // muskeln runt linsen (avslappnad: tunn och långt ut; sammandragen: tjock och närmare linsen) och trådarna
      const mY = musk === 'avslappnad' ? R * 0.74 : R * 0.6, mR = musk === 'avslappnad' ? [5, 9] : [8, 8];
      if (!o.enkel) [-1, 1].forEach(sg => { const my = cy + sg * mY;
        t += `<ellipse class="fig-oga4-muskel" data-sida="${sg}" cx="${f(lx)}" cy="${f(my)}" rx="${mR[0]}" ry="${mR[1]}"/>`;
        const y0 = cy + sg * lry * 0.92, y1 = my - sg * mR[1];
        t += tradSpand ? `<line class="fig-oga4-trad" data-spand="1" x1="${f(lx)}" y1="${f(y0)}" x2="${f(lx)}" y2="${f(y1)}"/>`
          : `<path class="fig-oga4-trad" data-spand="0" d="M${f(lx)} ${f(y0)} Q${f(lx + 6)} ${f((y0 + y1) / 2 - sg * 1)} ${f(lx - 1)} ${f((y0 + y1) / 2)} T${f(lx)} ${f(y1)}"/>`; });
      t += `<ellipse class="fig-ljus-ogonlins" cx="${f(lx)}" cy="${f(cy)}" rx="${f(lrx)}" ry="${f(lry)}"/>`;
      if (o.flackar !== false) t += `<circle class="fig-oga4-gul" cx="${f(gul[0] - 2.5)}" cy="${f(gul[1])}" r="4"/><circle class="fig-oga4-blind" cx="${f(bl[0] - 2.5)}" cy="${f(bl[1])}" r="3.6"/>`;
      return { s: t + '</g>', xC, xI, lx, lrx, lry, xN: cx + rx, gul, bl, c: [cx, cy], rx, R, muskY: mY, pw,
        nat: y => cx + rx * Math.sqrt(Math.max(0, 1 - ((y - cy) / R) ** 2)) };   // näthinnans x vid höjden y
    };
    // tunna linser i följd (paraxialt, axeln y = yA): en stråle med lutningen u (dy/dx) som träffar den första linsen i
    // höjden y0; L = [[x, f], …] (f > 0 samlande, < 0 spridande). Svarar med träffpunkterna och lutningen efter den sista.
    const genomLinser4 = (y0, u, L, yA) => { let y = y0, x = L[0][0]; const pts = [];
      L.forEach(([xl, fl], i) => { if (i) { y += u * (xl - x); x = xl; } pts.push([x, y]); u -= (y - yA) / fl; });
      return { pts, u }; };
    // en termometer (lodrät): kulan nederst vid (x, y), vätskan till höjden h (data-temp)
    const termometer4 = (x, y, h, temp, data = '') => `<g class="fig-term4" ${data} data-x="${f(x)}" data-temp="${temp}"><rect class="fig-term4-ror" x="${f(x - 3.5)}" y="${f(y - 60)}" width="7" height="56" rx="3.5"/>` +
      `<rect class="fig-term4-vatska" x="${f(x - 1.6)}" y="${f(y - 4 - h)}" width="3.2" height="${f(h)}"/><circle class="fig-term4-kula" cx="${f(x)}" cy="${f(y)}" r="6"/></g>`;
    // </IV-HJALP>
    if (lage === 'foremal') {
      // B1: tre föremål i samma ljus – svart (absorberar), spegel (reflekterar), glas (släpper igenom); skugga bakom det svarta
      const yG = 144, dx = 0.55, dy = 0.835, pw = B / 3;
      const golv = (x1, x2) => `<line class="fig-bord" x1="${f(x1)}" y1="${yG}" x2="${f(x2)}" y2="${yG}"/>`;
      // 1: svart låda, strålen tar slut på den; den strålen som snuddar hörnet visar skuggan
      { const cx = pw / 2 + 12, bx0 = cx - 18, bx1 = cx + 18, by = yG - 46;
        const yH = by + 16, sx = bx0 - (yH - 14) * dx / dy;
        s += `<g class="fig-ljus-panel" data-panel="absorberar">${golv(6, pw - 6)}`;
        s += `<polygon class="fig-ljus-skugga" points="${f(bx1)},${f(by)} ${f(bx1 + (yG - by) * dx / dy)},${yG} ${f(bx1)},${yG}"/>`;
        s += strale(sx, 14, bx0, yH, 'data-roll="in"') + strale(bx1 - (by - 14) * dx / dy, 14, bx1 + (yG - by) * dx / dy, yG, 'data-roll="snudd"', 'fig-ljus-svag');
        s += `<rect class="fig-ljus-svart" data-foremal="" x="${bx0}" y="${by}" width="36" height="46"/>`;
        s += `<path class="fig-ljus-varme" d="M${f(bx0 + 10)} ${f(by - 4)} q-5 -4 0 -9 t0 -9"/><path class="fig-ljus-varme" d="M${f(bx0 + 22)} ${f(by - 4)} q-5 -4 0 -9 t0 -9"/>`;
        s += LT(bx0 - 6, yG - 8, 'värme', 'fig-hoger fig-ljus-varme-text') + LT(cx + 30, yG - 6, 'skugga', 'fig-vanster fig-ljus-skuggtext');
        s += LT(cx, yG + 28, 'absorberar', 'fig-mitt fig-energi-ord') + '</g>'; }
      // 2: spegel på golvet, strålen studsar med samma vinkel
      { const cx = pw * 1.5, L = Math.min((yG - 14) / dy, (pw / 2 - 10) / dx);
        s += `<g class="fig-ljus-panel" data-panel="reflekterar">${golv(pw + 6, 2 * pw - 6)}${spegel(cx - 40, yG - 1, cx + 40, yG - 1, [0, 1])}`;
        s += strale(cx - L * dx, yG - 1 - L * dy, cx, yG - 1, 'data-roll="in"') + strale(cx, yG - 1, cx + L * dx, yG - 1 - L * dy, 'data-roll="ut"');
        s += LT(cx, yG + 28, 'reflekterar', 'fig-mitt fig-energi-ord') + '</g>'; }
      // 3: en glasruta, strålen fortsätter rakt
      { const cx = pw * 2.5, gx = cx - 5, gy = yG - 80, yI = gy + 26, x0 = gx - (yI - 14) * dx / dy, yU = yG - 8;
        s += `<g class="fig-ljus-panel" data-panel="genom">${golv(2 * pw + 6, B - 6)}`;
        s += strale(x0, 14, gx, yI, 'data-roll="in"', '', false) + strale(gx, yI, gx + (yU - yI) * dx / dy, yU, 'data-roll="ut"');
        s += `<rect class="fig-ljus-glas" x="${gx - 4}" y="${gy}" width="10" height="80"/>`;
        s += LT(cx, yG + 28, 'släpper igenom', 'fig-mitt fig-energi-ord') + '</g>'; }
      H = yG + 36;
      beskr = 'Tre föremål i samma ljus. Ett svart föremål tar upp ljuset, som blir värme, och bakom det blir det en skugga med föremålets form. En spegel reflekterar ljuset med samma vinkel. En glasruta släpper igenom ljuset, som fortsätter rakt fram.';
    } else if (lage === 'reflektion') {
      // B2: en stråle mot en plan spegel; normalen streckad; infallsvinkeln = reflektionsvinkeln, mätta mot normalen
      const v = 40, P = [220, 206], L = 182, a = v * GR, Q = [P[0] - L * Math.sin(a), P[1] - L * Math.cos(a)], R = [P[0] + L * Math.sin(a), P[1] - L * Math.cos(a)];
      s += spegel(50, P[1], 390, P[1], [0, 1]) + LT(392, P[1] + 34, 'spegel', 'fig-hoger');
      s += normalLinje(P[0], P[1], P[0], 42, 'data-yta="0"') + LT(P[0], 32, 'normal', 'fig-mitt fig-normal-text');
      s += strale(...Q, ...P, 'data-roll="in"') + strale(...P, ...R, 'data-roll="ut"');
      const up = -Math.PI / 2;
      s += vinkelBage(...P, 58, up, up - a, `data-vinkel="in" data-grader="${v}"`) + vinkelBage(...P, 58, up, up + a, `data-vinkel="ut" data-grader="${v}"`);
      s += vinkelText(...P, 80, up, up - a, tal(v) + '°') + vinkelText(...P, 80, up, up + a, tal(v) + '°');
      s += LT(P[0] - 22, P[1] - 8, 'infallsvinkel', 'fig-hoger fig-halo') + LT(P[0] + 22, P[1] - 8, 'reflektionsvinkel', 'fig-vanster fig-halo');
      H = P[1] + 44;
      beskr = `En ljusstråle mot en plan spegel. Normalen står vinkelrätt mot spegeln där strålen träffar och är streckad. Infallsvinkeln, mellan den inkommande strålen och normalen, är ${tal(v)}°, och reflektionsvinkeln, mellan den reflekterade strålen och normalen, är också ${tal(v)}°.`;
    } else if (lage === 'spegelbild') {
      // B3: lampan lyser på blomman; ljuset från blomman reflekteras i spegeln till ögat; ögat följer strålarna bakåt –
      // spegelbilden står lika långt bakom spegeln som blomman står framför
      const xM = 240, xB = 150, xV = 2 * xM - xB, yH = 140, yF = 222, E = [58, 204];
      const blomma = (x, k) => `<g class="fig-ljus-blomma ${k}" data-x="${x}"><path class="fig-ljus-stjalk" d="M${x} ${yF} L${x} ${yH + 10}"/>` +
        [0, 72, 144, 216, 288].map(g => `<circle class="fig-ljus-kronblad" cx="${f(x + 9 * Math.cos(g * GR))}" cy="${f(yH + 9 * Math.sin(g * GR))}" r="7"/>`).join('') + `<circle class="fig-ljus-mitt" cx="${x}" cy="${yH}" r="5"/></g>`;
      s += spegel(xM, 58, xM, 240, [1, 0]) + blomma(xB, '') + blomma(xV, 'fig-ljus-bild');
      s += `<g class="fig-ljus-lampa"><circle cx="44" cy="92" r="11"/><rect x="38" y="103" width="12" height="8"/></g>` + strale(55, 98, xB - 12, yH - 6, 'data-roll="lampa"');
      const P = y => { const t = (xM - E[0]) / (xV - E[0]); return E[1] + (y - E[1]) * t; };
      [[yH, 'topp'], [yF, 'fot']].forEach(([y, n]) => { const py = P(y);
        s += strale(xB, y, xM, py, `data-roll="till-spegeln" data-punkt="${n}"`) + strale(xM, py, E[0] + 12, E[1] + (py - E[1]) * 12 / (xM - E[0]), `data-roll="till-ogat" data-punkt="${n}"`);
        s += skenbar(xM, py, xV, y, `data-punkt="${n}"`); });
      s += ogaFig(E[0], E[1]);
      s += normalLinje(xM - 42, P(yH), xM, P(yH), 'data-yta="90"');
      // lika långt framför som bakom
      const ym = 254;
      [[xB, xM], [xM, xV]].forEach(([a, b], i) => { s += `<g class="fig-ljus-matt" data-matt="${i ? 'bakom' : 'framfor'}"><line class="fig-krock-matt" x1="${a + 2}" y1="${ym}" x2="${b - 2}" y2="${ym}"/>` +
        `<line class="fig-krock-matt" x1="${a + 2}" y1="${ym - 5}" x2="${a + 2}" y2="${ym + 5}"/><line class="fig-krock-matt" x1="${b - 2}" y1="${ym - 5}" x2="${b - 2}" y2="${ym + 5}"/></g>` + LT((a + b) / 2, ym + 24, 'lika långt', 'fig-mitt'); });
      s += borjaHar(80, 30, 'fig-hoger') + steg(1, 98, 24, ['lampan lyser på blomman']);
      s += steg(2, 262, 92, ['reflekteras i', 'spegeln']);
      s += steg(3, 40, 234, ['strålarna når ögat']);
      s += steg(4, 262, 172, ['ögat följer', 'strålarna bakåt']);
      H = ym + 34; nSteg = 4;
      beskr = 'En blomma framför en spegel. 1: en lampa lyser på blomman. 2: ljuset från blomman reflekteras i spegeln med lika stora vinklar. 3: strålarna når ögat. ' +
        '4: ögat följer strålarna bakåt i raka linjer (streckade), och spegelbilden ser ut att stå lika långt bakom spegeln som blomman står framför.';
    } else if (lage === 'speglar') {
      // B4: konkav spegel samlar parallella strålar i brännpunkten; konvex sprider dem
      struktur = true;
      const yc = 118, fv = 80, hh = [-46, -22, 22, 46];
      // konkav: x = xv − (y − yc)² / (4f), brännpunkten (xv − f, yc)
      { const xv = 196, F = [xv - fv, yc], xs = y => xv - (y - yc) * (y - yc) / (4 * fv);
        const p = []; for (let y = yc - 66; y <= yc + 66; y += 3) p.push(f(xs(y)) + ',' + f(y));
        let h = ''; for (let y = yc - 60; y <= yc + 60; y += 12) h += `<line class="fig-skraffer" x1="${f(xs(y))}" y1="${f(y)}" x2="${f(xs(y) + 10)}" y2="${f(y - 6)}"/>`;
        s += `<g class="fig-ljus-spegeltyp" data-typ="konkav" data-f="${F.join(',')}">${h}<polyline class="fig-ljus-spegel" points="${p.join(' ')}"/>`;
        hh.forEach(dh => { const y = yc + dh, x = xs(y), ux = F[0] - x, uy = F[1] - y, L = Math.hypot(ux, uy);
          s += strale(12, y, x, y, 'data-roll="in"') + strale(x, y, x + ux / L * (L + 34), y + uy / L * (L + 34), 'data-roll="ut"'); });
        s += `<circle class="fig-ljus-brannpunkt" cx="${F[0]}" cy="${F[1]}" r="4"/>` + ledare(F[0], F[1] + 6, F[0], yc + 80) + LT(F[0], yc + 100, 'brännpunkt', 'fig-mitt fig-halo');
        s += LT(110, 24, 'konkav spegel', 'fig-mitt fig-energi-ord') + '</g>'; }
      // konvex: x = xv + (y − yc)² / (4f); de reflekterade strålarna ser ut att komma från (xv + f, yc)
      { const xv = 330, Fv = [xv + fv, yc], xs = y => xv + (y - yc) * (y - yc) / (4 * fv);
        const p = []; for (let y = yc - 66; y <= yc + 66; y += 3) p.push(f(xs(y)) + ',' + f(y));
        let h = ''; for (let y = yc - 60; y <= yc + 60; y += 12) h += `<line class="fig-skraffer" x1="${f(xs(y))}" y1="${f(y)}" x2="${f(xs(y) + 10)}" y2="${f(y - 6)}"/>`;
        s += `<g class="fig-ljus-spegeltyp" data-typ="konvex" data-f="${Fv.join(',')}">${h}<polyline class="fig-ljus-spegel" points="${p.join(' ')}"/>`;
        hh.forEach(dh => { const y = yc + dh, x = xs(y), ux = x - Fv[0], uy = y - Fv[1], L = Math.hypot(ux, uy);
          s += strale(236, y, x, y, 'data-roll="in"') + strale(x, y, x + ux / L * 62, y + uy / L * 62, 'data-roll="ut"'); });
        s += LT(330, 24, 'konvex spegel', 'fig-mitt fig-energi-ord') + '</g>'; }
      H = yc + 110;
      beskr = 'Två böjda speglar. Till vänster en konkav spegel, som buktar inåt: parallella strålar reflekteras så att de samlas i en punkt, brännpunkten. Till höger en konvex spegel, som buktar utåt: parallella strålar sprids ut.';
    } else if (lage === 'brytning') {
      // B5: en bred stråle med vågfronter går snett ned i vatten; den sida som når vattnet först saktar in, fronterna
      // hamnar tätare och strålen viker av mot normalen. Varje del av strålen följs: i luft med farten 1, i vatten 1/n.
      const yY = 150, C = [250, yY], v1 = 50, v2 = snell(v1, 1, nV), a1 = v1 * GR, a2 = v2 * GR, w = 22, L0 = 168, lam = 22;
      const d1 = [Math.sin(a1), Math.cos(a1)], d2 = [Math.sin(a2), Math.cos(a2)], bx = w / Math.cos(a1);
      const E = u => [C[0] + u * bx, yY], Lu = u => L0 + u * bx * Math.sin(a1), S = u => [E(u)[0] - Lu(u) * d1[0], yY - Lu(u) * d1[1]];
      const pkt = (u, t) => t <= Lu(u) ? [S(u)[0] + t * d1[0], S(u)[1] + t * d1[1]] : [E(u)[0] + (t - Lu(u)) / nV * d2[0], yY + (t - Lu(u)) / nV * d2[1]];
      const tMax = L0 + bx * Math.sin(a1) + 150 * nV;
      s += `<rect class="fig-ljus-vatten" x="0" y="${yY}" width="${B}" height="160"/><line class="fig-ljus-yta" x1="0" y1="${yY}" x2="${B}" y2="${yY}"/>`;
      const kant = u => { const p = [S(u), E(u), pkt(u, tMax)]; return p; };
      const k0 = kant(-1), k1 = kant(1);
      s += `<polygon class="fig-ljus-stralyta" points="${[...k0, ...k1.slice().reverse()].map(p => f(p[0]) + ',' + f(p[1])).join(' ')}"/>`;
      [-1, 1].forEach(u => { const k = kant(u); s += `<polyline class="fig-ljus-kant" data-kant="${u}" points="${k.map(p => f(p[0]) + ',' + f(p[1])).join(' ')}"/>`; });
      for (let t = 24; t < tMax - 6; t += lam) {
        const us = (t - L0) / (bx * Math.sin(a1)), p = [pkt(-1, t)];
        if (us > -1 && us < 1) p.push(pkt(us, t));
        p.push(pkt(1, t));
        s += `<polyline class="fig-ljus-front" data-t="${f(t)}" points="${p.map(q => f(q[0]) + ',' + f(q[1])).join(' ')}"/>`;
      }
      s += strale(...S(0), ...C, `data-roll="in"`, 'fig-ljus-mittstrale') + strale(...C, C[0] + 150 * d2[0], yY + 150 * d2[1], 'data-roll="bruten"', 'fig-ljus-mittstrale');
      s += normalLinje(C[0], yY - 82, C[0], yY + 128, 'data-yta="0"') + LT(C[0] + 6, yY - 72, 'normal', 'fig-vanster fig-normal-text');
      const up = -Math.PI / 2, ned = Math.PI / 2, mitt = (a, b) => [C[0] + 46 * Math.cos((a + b) / 2), C[1] + 46 * Math.sin((a + b) / 2)];
      s += vinkelBage(...C, 46, up, up - a1, `data-vinkel="in" data-grader="${v1}"`) + vinkelBage(...C, 46, ned, ned - a2, `data-vinkel="bruten" data-grader="${f(v2)}"`);
      // namnen på den fria sidan om normalen, med en tunn linje till bågen
      const mi = mitt(up, up - a1), mb = mitt(ned, ned - a2);
      s += ledare(C[0] + 6, yY - 50, mi[0] + 2, mi[1]) + LT(C[0] + 8, yY - 46, 'infallsvinkel ' + tal(v1) + '°', 'fig-vanster fig-halo');
      s += ledare(C[0] - 6, yY + 46, mb[0] - 2, mb[1]) + LT(C[0] - 8, yY + 52, 'brytningsvinkel ' + tal(Math.round(v2)) + '°', 'fig-hoger fig-halo');
      s += LT(B - 6, yY - 10, 'luft', 'fig-hoger') + LT(B - 6, yY + 26, 'vatten', 'fig-hoger');
      s += `<g data-n="${nV}" class="fig-ljus-data"></g>`;
      s += borjaHar(214, 24, 'fig-hoger') + steg(1, 232, 18, ['strålen kommer snett', 'mot vattenytan']);
      s += steg(2, 150, yY - 32, ['ena sidan når', 'vattnet först och', 'saktar in'], -1);
      s += steg(3, 196, yY + 88, ['strålen viker av', 'mot normalen'], -1);
      H = yY + 138; nSteg = 3;
      beskr = `En bred ljusstråle med vågfronter (tvärgående streck) går snett ned mot en vattenyta. 1: strålen kommer snett mot ytan. 2: den ena sidan av vågfronten når vattnet först och saktar in, så vågfronterna hamnar tätare. ` +
        `3: strålen viker av mot normalen. Infallsvinkeln är ${tal(v1)}° och brytningsvinkeln ${tal(Math.round(v2))}°, båda mätta mot den streckade normalen.`;
    } else if (lage === 'penna') {
      // B6: ljuset från pennans spets under vattnet bryts från normalen vid ytan; ögat följer strålen bakåt, så spetsen
      // ser ut att ligga högre och pennan ser bruten ut
      const yY = 140, T = [200, 252], E = [404, 46], top = [110, 30];
      // punkten P på ytan där sin(luft) = n · sin(vatten)
      const fel_ = x => { const a = Math.atan2(x - T[0], T[1] - yY), b = Math.atan2(E[0] - x, yY - E[1]); return Math.sin(b) - nV * Math.sin(a); };
      let lo = T[0], hi = E[0]; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (fel_(m) > 0) lo = m; else hi = m; }
      const P = [(lo + hi) / 2, yY], va = Math.atan2(P[0] - T[0], T[1] - yY) / GR, vl = Math.atan2(E[0] - P[0], yY - E[1]) / GR;
      // den skenbara spetsen: strålen från ögat bakåt genom P, där den når lodlinjen genom spetsen
      const k = (T[0] - P[0]) / (P[0] - E[0]), Sk = [T[0], P[1] + (P[1] - E[1]) * k];
      const ytaX = top[0] + (yY - top[1]) * (T[0] - top[0]) / (T[1] - top[1]);
      s += `<rect class="fig-ljus-glaset" x="96" y="70" width="230" height="204" rx="6"/><rect class="fig-ljus-vatten" x="98" y="${yY}" width="226" height="132"/><line class="fig-ljus-yta" x1="98" y1="${yY}" x2="324" y2="${yY}"/>`;
      s += `<line class="fig-ljus-penna" data-del="verklig" x1="${top[0]}" y1="${top[1]}" x2="${T[0]}" y2="${T[1]}"/><line class="fig-ljus-penna fig-ljus-bild" data-del="skenbar" x1="${f(ytaX)}" y1="${yY}" x2="${f(Sk[0])}" y2="${f(Sk[1])}"/>`;
      s += `<circle class="fig-ljus-spets-punkt" data-spets="verklig" cx="${T[0]}" cy="${T[1]}" r="3.5"/><circle class="fig-ljus-spets-punkt fig-ljus-bild" data-spets="skenbar" cx="${f(Sk[0])}" cy="${f(Sk[1])}" r="3.5"/>`;
      s += strale(...T, ...P, 'data-roll="i-vattnet"') + strale(...P, E[0] - 10, E[1] + 10 * (P[1] - E[1]) / (E[0] - P[0]), 'data-roll="i-luften"');
      s += skenbar(...P, ...Sk, 'data-roll="bakat"');
      s += normalLinje(P[0], yY - 70, P[0], yY + 70, 'data-yta="0"');
      s += vinkelBage(...P, 40, Math.PI / 2, Math.PI / 2 + va * GR, `data-vinkel="vatten" data-grader="${f(va)}"`) + vinkelBage(...P, 40, -Math.PI / 2, -Math.PI / 2 + vl * GR, `data-vinkel="luft" data-grader="${f(vl)}"`);
      s += `<g data-n="${nV}" class="fig-ljus-data"></g>` + ogaFig(E[0], E[1], -1);
      s += borjaHar(T[0] - 8, T[1] + 28, 'fig-hoger') + steg(1, T[0] + 20, T[1] + 4, ['ljuset från spetsen'], 1);
      s += steg(2, P[0] + 16, yY + 30, ['bryts från', 'normalen'], 1);
      s += steg(3, 300, 30, ['ögat följer', 'strålen bakåt'], -1);
      s += steg(4, 150, 172, ['spetsen ser ut', 'att ligga högre'], -1);
      H = 288; nSteg = 4;
      beskr = 'En penna står snett i ett glas vatten. 1: ljuset från pennans spets går upp mot vattenytan. 2: vid ytan bryts det bort från normalen. 3: ögat följer strålen bakåt i en rak linje (streckad). ' +
        '4: spetsen ser ut att ligga högre upp än den gör, och pennan ser bruten ut.';
    } else if (lage === 'totalreflektion') {
      // B7: tre strålar mot vattenytan underifrån, allt snettare: bryts ut, går längs ytan, reflekteras tillbaka
      const yY = 84, pw = B / 3, vk = Math.asin(1 / nV) / GR, V = [30, vk, 65];
      s += `<rect class="fig-ljus-vatten" x="0" y="${yY}" width="${B}" height="150"/><line class="fig-ljus-yta" x1="0" y1="${yY}" x2="${B}" y2="${yY}"/>`;
      V.forEach((v, i) => {
        const cx = pw * (i + 0.5), a = v * GR, Li = [100, 88, 72][i], Q = [cx - Li * Math.sin(a), yY + Li * Math.cos(a)];
        let g = normalLinje(cx, yY - 62, cx, yY + 92, 'data-yta="0"') + strale(...Q, cx, yY, 'data-roll="in"');
        if (i === 0) { const b = snell(v, nV, 1) * GR; g += strale(cx, yY, cx + 72 * Math.sin(b), yY - 72 * Math.cos(b), `data-roll="ut" data-grader="${f(b / GR)}"`); }
        else if (i === 1) g += strale(cx, yY, cx + 62, yY, 'data-roll="langs"');
        else g += strale(cx, yY, cx + Li * Math.sin(a), yY + Li * Math.cos(a), 'data-roll="reflekterad"');
        g += vinkelBage(cx, yY, 34, Math.PI / 2, Math.PI / 2 + a, `data-vinkel="in" data-grader="${f(v)}"`) + vinkelText(cx, yY, 52, Math.PI / 2, Math.PI / 2 + a, tal(Math.round(v)) + '°');
        g += steg(i + 1, cx, yY + 160, [['strålen bryts', 'längs ytan', 'reflekteras ned'][i]], 0);
        s += `<g class="fig-ljus-panel" data-panel="${i + 1}" data-grader="${f(v)}">${g}</g>`;
      });
      s += LT(6, yY - 10, 'luft', 'fig-vanster') + LT(6, yY + 24, 'vatten', 'fig-vanster') + LT(pw * 2.5, yY + 136, 'totalreflektion', 'fig-mitt fig-energi-ord fig-halo');
      s += borjaHar(pw * 0.5, yY + 140, 'fig-mitt') + `<g data-n="${nV}" class="fig-ljus-data"></g>`;
      H = yY + 160 + 34 + 8; nSteg = 3;
      beskr = `Tre strålar från vattnet mot ytan, allt snettare. 1: vid 30° går strålen ut i luften och bryts bort från normalen. 2: vid ungefär ${tal(Math.round(vk))}° går den längs ytan. ` +
        '3: vid 65° kommer inget ljus ut – allt reflekteras tillbaka ned i vattnet: totalreflektion. Vinklarna är mätta mot den streckade normalen.';
    } else if (lage === 'linser') {
      // B8: konvex lins samlar parallella strålar i brännpunkten (brännvidden utmärkt); konkav lins sprider dem, och de ser
      // ut att komma från en punkt framför linsen (streckat)
      struktur = true;
      const yc = 110, fv = 74, hh = [-40, -18, 18, 40];
      { const xL = 96, F = [xL + fv, yc];
        s += `<g class="fig-ljus-linstyp" data-typ="konvex" data-lins="${xL}" data-f="${F.join(',')}"><path class="fig-ljus-lins" d="M${xL} ${yc - 58} Q${xL + 18} ${yc} ${xL} ${yc + 58} Q${xL - 18} ${yc} ${xL} ${yc - 58} Z"/>`;
        s += `<line class="fig-ljus-axel" x1="8" y1="${yc}" x2="212" y2="${yc}"/>`;
        hh.forEach(dh => { const y = yc + dh, ux = F[0] - xL, uy = F[1] - y, L = Math.hypot(ux, uy); s += strale(10, y, xL, y, 'data-roll="in"') + strale(xL, y, xL + ux / L * (L + 30), y + uy / L * (L + 30), 'data-roll="ut"'); });
        s += `<circle class="fig-ljus-brannpunkt" cx="${F[0]}" cy="${yc}" r="4"/>` + LT(F[0] + 4, yc - 52, 'brännpunkt', 'fig-mitt fig-halo') + ledare(F[0], yc - 48, F[0], yc - 6);
        const ym = yc + 78;
        s += `<g class="fig-ljus-matt" data-matt="brannvidd"><line class="fig-krock-matt" x1="${xL}" y1="${ym}" x2="${F[0]}" y2="${ym}"/><line class="fig-krock-matt" x1="${xL}" y1="${ym - 5}" x2="${xL}" y2="${ym + 5}"/><line class="fig-krock-matt" x1="${F[0]}" y1="${ym - 5}" x2="${F[0]}" y2="${ym + 5}"/></g>`;
        s += LT((xL + F[0]) / 2, ym + 24, 'brännvidd', 'fig-mitt') + LT(110, 24, 'konvex lins', 'fig-mitt fig-energi-ord') + '</g>'; }
      { const xL = 322, Fv = [xL - fv, yc];
        s += `<g class="fig-ljus-linstyp" data-typ="konkav" data-lins="${xL}" data-f="${Fv.join(',')}"><path class="fig-ljus-lins" d="M${xL - 11} ${yc - 58} L${xL + 11} ${yc - 58} Q${xL + 2} ${yc} ${xL + 11} ${yc + 58} L${xL - 11} ${yc + 58} Q${xL - 2} ${yc} ${xL - 11} ${yc - 58} Z"/>`;
        s += `<line class="fig-ljus-axel" x1="228" y1="${yc}" x2="432" y2="${yc}"/>`;
        hh.forEach(dh => { const y = yc + dh, ux = xL - Fv[0], uy = y - Fv[1], L = Math.hypot(ux, uy), t = (432 - xL) / ux;
          s += strale(232, y, xL, y, 'data-roll="in"') + strale(xL, y, xL + ux * t, y + uy * t, 'data-roll="ut"') + skenbar(xL, y, ...Fv, 'data-roll="bakat"'); });
        s += `<circle class="fig-ljus-brannpunkt" cx="${Fv[0]}" cy="${yc}" r="4"/>` + LT(330, 24, 'konkav lins', 'fig-mitt fig-energi-ord') + '</g>'; }
      H = yc + 112;
      beskr = 'Två linser. Till vänster en konvex lins, tjockast på mitten: parallella strålar bryts så att de samlas i brännpunkten, och avståndet från linsen dit är brännvidden. ' +
        'Till höger en konkav lins, tunnast på mitten: strålarna sprids ut och ser ut att komma från en punkt framför linsen (streckat).';
    } else if (lage === 'ogat') {
      // B9: ljus från ett träd bryts i hornhinnan och linsen och samlas på näthinnan – bilden blir upp och ned
      const O = [196, 150], R = 74, xT = 30, yTopp = 104, yFot = 196, xC = O[0] - R + 2, xLi = O[0] - R + 30, xN = O[0] + R - 4;
      const bild = { topp: [xN, O[1] + 34], fot: [xN, O[1] - 30] };
      s += `<circle class="fig-ljus-ogat" cx="${O[0]}" cy="${O[1]}" r="${R}"/>`;
      s += `<path class="fig-ljus-nathinna" d="M${f(O[0] + R * Math.cos(-55 * GR))} ${f(O[1] + R * Math.sin(-55 * GR))} A${R} ${R} 0 0 1 ${f(O[0] + R * Math.cos(55 * GR))} ${f(O[1] + R * Math.sin(55 * GR))}"/>`;
      s += `<path class="fig-ljus-hornhinna" d="M${f(xC + 8)} ${O[1] - 40} Q${f(xC - 18)} ${O[1]} ${f(xC + 8)} ${O[1] + 40}"/>`;
      s += `<line class="fig-ljus-iris" x1="${xC + 16}" y1="${O[1] - 36}" x2="${xC + 16}" y2="${O[1] - 16}"/><line class="fig-ljus-iris" x1="${xC + 16}" y1="${O[1] + 16}" x2="${xC + 16}" y2="${O[1] + 36}"/>`;
      s += `<ellipse class="fig-ljus-ogonlins" cx="${xLi}" cy="${O[1]}" rx="10" ry="24"/>`;
      s += `<path class="fig-ljus-synnerv" d="M${O[0] + R - 2} ${O[1] - 9} L${B - 4} ${O[1] - 9} M${O[0] + R - 2} ${O[1] + 9} L${B - 4} ${O[1] + 9}"/>`;
      const trad = (x, yt, yf, k = '') => { const h = yf - yt, sg = Math.sign(h); return `<g class="fig-ljus-trad ${k}"><line class="fig-ljus-stam" x1="${x}" y1="${f(yf)}" x2="${x}" y2="${f(yt + h * 0.45)}"/>` +
        `<path class="fig-ljus-krona" d="M${x} ${f(yt)} L${f(x + Math.abs(h) * 0.28)} ${f(yt + h * 0.62)} L${f(x - Math.abs(h) * 0.28)} ${f(yt + h * 0.62)} Z"/></g>`; };
      s += trad(xT, yTopp, yFot) + `<g data-bild="${f(bild.topp[1])},${f(bild.fot[1])}">${trad(xN - 8, bild.topp[1], bild.fot[1], 'fig-ljus-liten')}</g>`;
      // två strålar från toppen och två från foten: in genom hornhinnan, genom linsen, till bildpunkten
      [['topp', yTopp, [O[1] - 26, O[1] - 2], [O[1] - 14, O[1] + 2]], ['fot', yFot, [O[1] + 2, O[1] + 26], [O[1] - 2, O[1] + 14]]].forEach(([n, y0, yc_, yl]) => {
        yc_.forEach((yy, j) => { const yL = yl[j], mal = bild[n];
          s += strale(xT, y0, xC, yy, `data-fran="${n}"`, '', j === 0) + strale(xC, yy, xLi, yL, `data-fran="${n}"`, '', false) + strale(xLi, yL, ...mal, `data-fran="${n}" data-till="${n}"`, '', j === 0); }); });
      s += borjaHar(98, 24.5, 'fig-hoger') + steg(1, 116, 18, ['ljuset bryts i hornhinnan', 'och går in genom pupillen']);
      s += ledare(xLi, O[1] + R + 22, xLi, O[1] + 26) + steg(2, xLi, O[1] + R + 36, ['linsen bryter ljuset mer'], 1);
      s += steg(3, 294, 70, ['bilden på', 'näthinnan blir', 'upp och ned']);
      s += steg(4, 294, 178, ['synnerven till', 'hjärnan: vi ser', 'rättvänt']);
      H = O[1] + R + 36 + 20; nSteg = 4;
      beskr = 'Ett öga i genomskärning och ett träd framför det. 1: ljuset från trädet bryts i hornhinnan och går in genom pupillen. 2: linsen bryter ljuset mer. 3: strålarna samlas på näthinnan, där bilden blir upp och ned. ' +
        '4: synnerven leder signalerna till hjärnan, och vi uppfattar omgivningen rättvänd.';
    } else if (lage === 'synfel') {
      // B10: närsynt (strålarna möts framför näthinnan) och översynt (bakom); med en konkav respektive konvex lins möts de
      // på näthinnan
      const R = 34, cell = (x0, y0, typ, glas) => {
        const O = [x0 + 136, y0], xC = O[0] - R + 2, xN = O[0] + R - 2, h = 15, xG = x0 + 56;
        const mot = typ === 'nar' ? (glas ? xN : xN - 22) : (glas ? xN : xN + 26);
        let g = `<circle class="fig-ljus-ogat" cx="${O[0]}" cy="${O[1]}" r="${R}"/><path class="fig-ljus-nathinna" d="M${f(O[0] + R * Math.cos(-50 * GR))} ${f(O[1] + R * Math.sin(-50 * GR))} A${R} ${R} 0 0 1 ${f(O[0] + R * Math.cos(50 * GR))} ${f(O[1] + R * Math.sin(50 * GR))}"/>`;
        g += `<ellipse class="fig-ljus-ogonlins" cx="${xC + 12}" cy="${O[1]}" rx="6" ry="15"/>`;
        [-h, h].forEach(dh => {
          let x = x0 + 6, y = O[1] + dh;
          if (glas) { const yg = y, dy = typ === 'nar' ? dh * 0.18 : -dh * 0.22; g += strale(x, y, xG, yg, 'data-roll="in"', '', false); x = xG; y = yg; const yC = yg + dy; g += strale(xG, yg, xC + 12, yC, 'data-roll="glas"'); x = xC + 12; y = yC; }
          else { g += strale(x, y, xC + 12, y, 'data-roll="in"'); x = xC + 12; }
          const ux = mot - x, uy = O[1] - y;
          if (mot <= xN + 0.5) { g += strale(x, y, mot, O[1], 'data-roll="i-ogat"', '', false); const t = (xN - mot) / ux; if (t > 0) g += strale(mot, O[1], mot + ux * t, O[1] + uy * t, 'data-roll="efter"', '', false); }
          else { const t = (xN - 2 - x) / ux; g += strale(x, y, x + ux * t, y + uy * t, 'data-roll="i-ogat"', '', false) + skenbar(x + ux * t, y + uy * t, mot, O[1], 'data-roll="bakom"'); }
        });
        if (glas) g += typ === 'nar' ? `<path class="fig-ljus-lins" d="M${xG - 7} ${y0 - 30} L${xG + 7} ${y0 - 30} Q${xG + 1} ${y0} ${xG + 7} ${y0 + 30} L${xG - 7} ${y0 + 30} Q${xG - 1} ${y0} ${xG - 7} ${y0 - 30} Z"/>`
          : `<path class="fig-ljus-lins" d="M${xG} ${y0 - 30} Q${xG + 12} ${y0} ${xG} ${y0 + 30} Q${xG - 12} ${y0} ${xG} ${y0 - 30} Z"/>`;
        g += `<circle class="fig-ljus-motpunkt" cx="${f(mot)}" cy="${O[1]}" r="3"/>`;
        return `<g class="fig-ljus-synfel" data-typ="${typ}" data-glas="${glas ? 1 : 0}" data-nathinna="${f(xN)}" data-mot="${f(mot)}">${g}</g>`; };
      s += fet(8, 22, 'närsynt') + cell(0, 66, 'nar', false) + cell(220, 66, 'nar', true);
      s += LT(136, 126, 'möts framför näthinnan', 'fig-mitt') + LT(356, 126, 'med konkav lins', 'fig-mitt');
      s += `<line class="fig-ljud-skilje" x1="8" y1="142" x2="432" y2="142"/>`;
      s += fet(8, 166, 'översynt') + cell(0, 214, 'over', false) + cell(220, 214, 'over', true);
      s += LT(136, 274, 'möts bakom näthinnan', 'fig-mitt') + LT(356, 274, 'med konvex lins', 'fig-mitt');
      H = 286;
      beskr = 'Två synfel. Närsynt: strålarna möts framför näthinnan, och med en konkav lins framför ögat möts de på näthinnan. Översynt: strålarna skulle mötas bakom näthinnan (streckat), och med en konvex lins möts de på näthinnan.';
    } else if (lage === 'prisma') {
      // B11: vitt ljus in i ett prisma, ett spektrum ut; rött bryts minst och violett mest (brytningsindexen förstorade, så
      // att skillnaden syns)
      const A = [216, 34], Bv = [140, 196], Cv = [292, 196], N = { rott: 1.48, orange: 1.505, gult: 1.53, gront: 1.555, blatt: 1.585, violett: 1.62 };
      const sub = (p, q) => [p[0] - q[0], p[1] - q[1]], nrm = v => { const L = Math.hypot(...v); return [v[0] / L, v[1] / L]; };
      const bryt = (d, n_, r) => { const c = -(d[0] * n_[0] + d[1] * n_[1]), k = 1 - r * r * (1 - c * c); return k < 0 ? null : nrm([r * d[0] + (r * c - Math.sqrt(k)) * n_[0], r * d[1] + (r * c - Math.sqrt(k)) * n_[1]]); };
      const skar = (p, d, a, b) => { const e = sub(b, a), den = d[0] * e[1] - d[1] * e[0], t = ((a[0] - p[0]) * e[1] - (a[1] - p[1]) * e[0]) / den; return [p[0] + t * d[0], p[1] + t * d[1]]; };
      const nV1 = nrm([A[1] - Bv[1], -(A[0] - Bv[0])]), nV2 = nrm([Cv[1] - A[1], -(Cv[0] - A[0])]);   // utåtriktade normaler
      const S0 = [14, 150], P1 = [A[0] + (Bv[0] - A[0]) * 0.58, A[1] + (Bv[1] - A[1]) * 0.58], d0 = nrm(sub(P1, S0));
      s += `<polygon class="fig-ljus-prisma" points="${A.join(',')} ${Bv.join(',')} ${Cv.join(',')}"/>`;
      s += `<line class="fig-ljus-vitt-kant" x1="${S0[0]}" y1="${S0[1]}" x2="${f(P1[0])}" y2="${f(P1[1])}"/><line class="fig-ljus-vitt" x1="${S0[0]}" y1="${S0[1]}" x2="${f(P1[0])}" y2="${f(P1[1])}"/>`;
      const slut = {};
      Object.entries(N).forEach(([farg, n]) => {
        const d1 = bryt(d0, [-nV1[0], -nV1[1]].map(x => -x), 1 / n) || d0, P2 = skar(P1, d1, A, Cv), d2 = bryt(d1, [-nV2[0], -nV2[1]], n) || d1;
        const t = (B - 8 - P2[0]) / d2[0], P3 = [P2[0] + d2[0] * t, P2[1] + d2[1] * t]; slut[farg] = P3; slut[farg].y = x => P2[1] + (x - P2[0]) * d2[1] / d2[0];
        s += `<line class="fig-ljus-farg fig-farg-${farg}" data-farg="${farg}" x1="${f(P1[0])}" y1="${f(P1[1])}" x2="${f(P2[0])}" y2="${f(P2[1])}"/>` +
          `<line class="fig-ljus-farg fig-farg-${farg}" data-farg="${farg}" data-ut="" data-avvikelse="${f(Math.atan2(d2[1], d2[0]) / GR - Math.atan2(d0[1], d0[0]) / GR)}" x1="${f(P2[0])}" y1="${f(P2[1])}" x2="${f(P3[0])}" y2="${f(P3[1])}"/>`;
      });
      s += LT(20, 138, 'vitt ljus', 'fig-vanster fig-halo');
      s += LT(B - 8, slut.rott.y(B - 8 - 150) - 9, 'rött bryts minst', 'fig-hoger fig-halo fig-farg-text-rott') + LT(B - 8, slut.violett[1] + 24, 'violett bryts mest', 'fig-hoger fig-halo fig-farg-text-violett');
      H = Math.ceil(Math.max(226, slut.violett[1] + 34));
      beskr = 'Vitt ljus går in i ett prisma och delas upp i ett spektrum: rött, orange, gult, grönt, blått och violett. Rött ljus bryts minst och violett mest.';
    } else if (lage === 'farg') {
      // B12: vitt ljus träffar ett rött äpple; det röda reflekteras till ögat, de andra färgerna absorberas och blir värme
      const Ap = [222, 168], r = 40, E = [408, 58];
      const traff = [Ap[0] - r * Math.cos(50 * GR), Ap[1] - r * Math.sin(50 * GR)];
      [['rott', -6], ['gront', 0], ['blatt', 6]].forEach(([farg, o]) => { const x1 = 54 + o, y1 = 70 - o, x2 = traff[0] + o * 0.6, y2 = traff[1] - o * 0.6;
        s += `<line class="fig-ljus-farg fig-farg-${farg}" data-farg="${farg}" data-roll="in" x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}"/>`; });
      s += stralSpets(54, 70, traff[0], traff[1], 'fig-farg-gront') + LT(104, 68, 'vitt ljus', 'fig-vanster fig-energi-ord');
      s += `<line class="fig-ljus-farg fig-farg-rott" data-farg="rott" data-roll="ut" x1="${f(traff[0])}" y1="${f(traff[1])}" x2="${E[0] - 14}" y2="${E[1] + 4}"/>` + stralSpets(traff[0], traff[1], E[0] - 14, E[1] + 4, 'fig-farg-rott');
      s += `<circle class="fig-ljus-apple" cx="${Ap[0]}" cy="${Ap[1]}" r="${r}"/><path class="fig-ljus-stjalk" d="M${Ap[0]} ${Ap[1] - r + 2} q2 -10 6 -14"/><path class="fig-ljus-blad" d="M${Ap[0] + 4} ${Ap[1] - r - 6} q14 -10 22 -2 q-12 8 -22 2 Z"/>`;
      s += ogaFig(E[0], E[1], -1);
      [[-30, 20], [-14, 34]].forEach(([dx, dy]) => { s += `<path class="fig-ljus-varme" d="M${Ap[0] + dx - 18} ${Ap[1] + dy} q-5 -4 0 -9 t0 -9"/>`; });
      s += borjaHar(92, 30, 'fig-hoger') + steg(1, 110, 24, ['vitt ljus träffar äpplet']);
      s += steg(2, 300, 128, ['det röda ljuset', 'reflekteras till', 'ögat']);
      s += steg(3, 64, Ap[1] + r + 22, ['de andra färgerna absorberas', 'och blir värme']);
      H = Ap[1] + r + 22 + LRAD + 16; nSteg = 3;
      beskr = 'Vitt ljus, med alla färger, träffar ett rött äpple. 1: det vita ljuset träffar äpplet. 2: det röda ljuset reflekteras till ögat. 3: de flesta andra färgerna absorberas och blir värme.';
    } else if (lage === 'spektrum') {
      // B13: hela spektrumet från lång till kort våglängd, med exempel; pilen "mer energi per foton" mot kort våglängd
      struktur = true;
      const id = 'fig-spektrum-' + (++ljusNr), x0 = 24, bw = 36, y0 = 40, rh = 30;
      const R = [['radiovågor', 'radio och mobil'], ['mikrovågor', 'mikrovågsugn'], ['infrarött ljus', 'element, fjärrkontroll'], ['synligt ljus', 'regnbågens färger'],
        ['ultraviolett ljus', 'solen'], ['röntgenstrålning', 'röntgenbild'], ['gammastrålning', '']];
      s += `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c62828"/><stop offset=".2" stop-color="#ef6c00"/><stop offset=".4" stop-color="#f2c12e"/>` +
        `<stop offset=".6" stop-color="#2e7d32"/><stop offset=".8" stop-color="#1565c0"/><stop offset="1" stop-color="#6a1b9a"/></linearGradient></defs>`;
      R.forEach(([n, ex], i) => { const y = y0 + i * rh;
        s += `<rect class="fig-ljus-band ${i === 3 ? '' : 'fig-ljus-band-osynligt'}" data-rad="${i}" x="${x0}" y="${y}" width="${bw}" height="${rh}" ${i === 3 ? `style="fill: url(#${id})"` : ''}/>`;
        s += `<text x="${x0 + bw + 14}" y="${y + rh / 2 + 7}" class="fig-text fig-kast-text fig-vanster" data-rad="${i}"><tspan class="fig-energi-ord">${esc(n)}</tspan>${ex ? esc(': ' + ex) : ''}</text>`; });
      // vågen i bandet: våglängden krymper nedåt
      const p = []; let fas = 0; for (let y = y0 + 2; y <= y0 + 7 * rh - 2; y += 0.5) { const lam = 70 * Math.pow(6 / 70, (y - y0) / (7 * rh)); fas += 0.5 / lam * 2 * Math.PI; p.push(f(x0 + bw / 2 + 11 * Math.sin(fas)) + ',' + f(y)); }
      s += `<polyline class="fig-ljus-bandvag" points="${p.join(' ')}"/>`;
      s += riktPil(10, y0 + 6, 10, y0 + 7 * rh - 2, 'fig-ljus-energipil');
      s += LT(x0 - 18, y0 - 14, 'lång våglängd', 'fig-vanster') + LT(x0 - 18, y0 + 7 * rh + 24, 'kort våglängd – mer energi per foton', 'fig-vanster');
      H = y0 + 7 * rh + 34;
      beskr = 'Hela spektrumet som ett band, från lång våglängd överst till kort våglängd underst: radiovågor (radio och mobil), mikrovågor (mikrovågsugn), infrarött ljus (element och fjärrkontroll), synligt ljus (regnbågens färger), ' +
        'ultraviolett ljus (solen), röntgenstrålning (röntgenbild) och gammastrålning. En pil längs bandet visar att varje foton har mer energi ju kortare våglängden är.';
    } else if (lage === 'jamforelse') {
      // B14: ljud och ljus jämförda i två kolumner, med punkter under varandra och inga pilar
      const pkt = (x, y) => `<circle class="fig-ljus-punkt" cx="${f(x)}" cy="${f(y - 6)}" r="3"/>`;
      s += LT(B / 2, 20, 'gemensamt', 'fig-mitt fig-energi-ord');
      // de gemensamma punkterna på två rader, över båda kolumnerna
      [[12, 46, 'vågor'], [96, 46, 'våglängd och frekvens'], [314, 46, 'absorberas'], [12, 72, 'reflekteras (eko – spegel)'], [262, 72, 'för med sig energi']].forEach(([x, y, t]) => { s += pkt(x, y) + LT(x + 10, y, t, 'fig-vanster fig-ljus-gemensamt'); });
      s += `<line class="fig-ljud-skilje" x1="8" y1="84" x2="${B - 8}" y2="84"/>`;
      const yK = 108;
      s += LT(110, yK, 'ljud', 'fig-mitt fig-energi-ord fig-ljus-kolumn') + LT(330, yK, 'ljus', 'fig-mitt fig-energi-ord fig-ljus-kolumn');
      s += `<line class="fig-ljud-skilje" x1="${B / 2}" y1="${yK - 18}" x2="${B / 2}" y2="LODRAT_SLUT"/>`;
      const P = [[['tryckvåg i ett ämne'], ['våg som inte behöver ämne']], [['går inte genom vakuum'], ['går genom vakuum']], [['ca 340 m/s i luft'], ['ca 300 000 km/s']],
        [['snabbast i fasta ämnen'], ['snabbast i vakuum']], [['frekvensen hörs som', 'tonhöjd'], ['våglängden ses som', 'färg']]];
      let y = yK + 26;
      P.forEach(([a, b], i) => { [[a, 12, 'ljud'], [b, 228, 'ljus']].forEach(([rr, x, k]) => { s += pkt(x, y) + rader(x + 10, y, rr, `fig-vanster fig-ljus-skillnad" data-kolumn="${k}" data-rad="${i}`); });
        y += Math.max(a.length, b.length) * LRAD + 2; });
      H = Math.ceil(y - LRAD + 12); s = s.replace('LODRAT_SLUT', f(H - 4));
      beskr = 'Ljud och ljus jämförda. Gemensamt: båda är vågor med våglängd och frekvens, båda kan reflekteras (eko och spegel) och absorberas, och båda för med sig energi. ' +
        'Skillnader: ljud är en tryckvåg i ett ämne och går inte genom vakuum, ljus är en våg som inte behöver något ämne och går genom vakuum. Ljud går ca 340 m/s i luft, ljus ca 300 000 km/s. ' +
        'Ljud går snabbast i fasta ämnen, ljus i vakuum. Ljudets frekvens hörs som tonhöjd, ljusets våglängd ses som färg.';
    // <III-LAGEN arbetsorder 38>
    } else if (lage === 'se-tallrik') {
      // III A1: lampan → tallriken → ögat → synnerven. Alla pilar i ljusets riktning; ingen stråle går ut ur ögat.
      const L = [70, 92], P = [196, 226], E = ogaStort(360, 172, 32, -1, 12, 'ogat');
      s += `<line class="fig-bord" x1="130" y1="234" x2="262" y2="234"/><ellipse class="fig-ljus-tallrik" cx="${P[0]}" cy="${P[1] + 2}" rx="36" ry="6"/>`;
      [-160, -120, -75, 175, 125].forEach(g => { const a = g * GR; s += S2([L[0] + 15 * Math.cos(a), L[1] + 15 * Math.sin(a)], [L[0] + 50 * Math.cos(a), L[1] + 50 * Math.sin(a)], 'data-roll="lampa"'); });
      const d1 = enh(P[0] - L[0], P[1] - L[1]);
      s += S2([L[0] + 15 * d1[0], L[1] + 15 * d1[1]], P, 'data-roll="till-tallriken"') + lampa3(...L, 13);
      [[-150, 46], [-115, 46], [-75, 40]].forEach(([g, l]) => { const a = g * GR; s += S2([P[0] + 6 * Math.cos(a), P[1] + 6 * Math.sin(a)], [P[0] + l * Math.cos(a), P[1] + l * Math.sin(a)], 'data-roll="sprids"'); });
      s += S2(P, E.pM, 'data-roll="till-ogat"') + E.s + S2(E.pM, [E.c[0] + E.r - 3, E.c[1]], 'data-roll="i-ogat"', '', false);
      const hj = [404, 60];
      s += `<path class="fig-ljus-synnerv" d="M${f(E.c[0] + E.r)} ${E.c[1]} Q${f(hj[0] + 30)} ${f(E.c[1] - 34)} ${f(hj[0] + 10)} ${f(hj[1] + 17)}"/>`;
      s += `<ellipse class="fig-ljus-hjarna" cx="${hj[0]}" cy="${hj[1]}" rx="28" ry="18"/>`;
      s += borjaHar(128, 20) + steg(1, 128, 44, ['lampan lyser', 'åt alla håll'], 1);
      s += steg(2, 104, 196, ['ljuset når', 'tallriken'], -1);
      s += steg(3, 252, 268, ['tallriken sprider ljuset'], -1);
      s += steg(4, 316, 236, ['ljuset når', 'näthinnan'], 1);
      s += steg(5, 358, 60, ['synnerven', 'till hjärnan'], -1);
      H = 284; nSteg = 5;
      beskr = 'Hur vi ser, i fem steg. 1: en lampa skickar ut ljus åt alla håll. 2: en stråle träffar en tallrik på bordet. 3: tallriken sprider ljuset åt flera håll, och en stråle går mot ögat. ' +
        '4: ljuset kommer in i ögat och träffar näthinnan. 5: signalen går genom synnerven till hjärnan. Alla pilar pekar i ljusets riktning, och inga strålar går ut ur ögat.';
    } else if (lage === 'mus-tjuv') {
      // III A2: alla strålar heldragna modellstrålar. Lampan → musen (musen ser lampan), musen → tjuvens öga (tjuven ser
      // musen); ingen stråle går från strålen mellan lampan och musen mot tjuvens öga.
      const yG = 232, Lm = [96, 150], M = [396, 220], T = [236, yG];
      s += `<line class="fig-bord" x1="8" y1="${yG}" x2="${B - 8}" y2="${yG}"/><line class="fig-bord" x1="${B - 10}" y1="20" x2="${B - 10}" y2="${yG}"/>`;
      s += `<rect class="fig-ljus-bord3" x="40" y="${Lm[1] + 12}" width="90" height="6"/><line class="fig-bord" x1="50" y1="${Lm[1] + 18}" x2="50" y2="${yG}"/><line class="fig-bord" x1="120" y1="${Lm[1] + 18}" x2="120" y2="${yG}"/>`;
      s += `<g class="fig-ljus-ficklampa" data-x="${Lm[0]}" data-y="${Lm[1]}"><rect x="${Lm[0] - 34}" y="${Lm[1] - 7}" width="28" height="14" rx="3"/><path d="M${Lm[0] - 6} ${Lm[1] - 7} L${Lm[0]} ${Lm[1] - 11} L${Lm[0]} ${Lm[1] + 11} L${Lm[0] - 6} ${Lm[1] + 7} Z"/></g>`;
      // musen vid väggen, nosen åt vänster; ögat i (mx, my)
      const mOga = [M[0] - 14, M[1] - 7];
      s += `<g class="fig-ljus-mus" data-x="${M[0]}"><ellipse cx="${M[0]}" cy="${M[1]}" rx="18" ry="11"/><circle cx="${M[0] - 4}" cy="${M[1] - 12}" r="6"/><path d="M${M[0] + 17} ${M[1] + 4} q14 4 18 -6" fill="none"/></g>`;
      s += `<circle class="fig-ljus-ogpunkt" data-oga="mus" cx="${mOga[0]}" cy="${mOga[1]}" r="2.4"/>`;
      // tjuven: en stor gubbe; ögat i huvudet, mot musen
      const k = 2.8, tO = [T[0] + 4, yG - 50 * k];
      s += gubbe(T[0], yG, 50 * k).replace('class="fig-ljud-person"', 'class="fig-ljud-person fig-ljus-tjuv"') + `<circle class="fig-ljus-ogpunkt" data-oga="tjuv" cx="${f(tO[0])}" cy="${f(tO[1])}" r="2.4"/>`;
      // strålarna (alla heldragna): lampan → musens öga; ljus som träffat musen → tjuvens öga; strålens ljus går vidare framåt
      s += S2([Lm[0] + 2, Lm[1]], mOga, 'data-roll="lampa-mus" data-fran="lampa" data-till="mus"');
      s += S2([M[0] - 10, M[1] - 14], tO, 'data-roll="mus-tjuv" data-fran="mus" data-till="tjuv"');
      [[-60, 34], [200, 30]].forEach(([g, l]) => { const a = g * GR; s += S2([M[0] + 2 + 12 * Math.cos(a), M[1] - 14 + 12 * Math.sin(a)], [M[0] + 2 + (12 + l) * Math.cos(a), M[1] - 14 + (12 + l) * Math.sin(a)], 'data-roll="mus-sprids" data-fran="mus"', 'fig-ljus-svag'); });
      s += borjaHar(42, 80, 'fig-vanster') + steg(1, 24, 104, ['musen ser lampan'], 1);
      s += steg(2, 300, 66, ['tjuven ser', 'musen'], 1);
      s += steg(3, 24, 34, ['tjuven ser inte strålen'], 1);
      H = yG + 10; nSteg = 3;
      beskr = 'Musen och tjuven i ett mörkt rum, sett från sidan. En ficklampa på bordet lyser mot en mus vid väggen. 1: musen ser lampan, eftersom ljus från lampan går rakt in i musens ögon. ' +
        '2: tjuven ser musen, eftersom ljus som har träffat musen studsar mot tjuvens ögon. 3: tjuven ser inte strålen mellan lampan och musen, eftersom inget ljus från den strålen går åt hans håll. Alla strålar är ritade heldragna som modell.';
    } else if (lage === 'tre-ytor') {
      // III A3: samma inkommande ljus mot tre ytor – mörk (absorberas, värme), ljus matt (reflekteras åt många håll), glas (går igenom)
      struktur = true;
      const yY = 118, pw = B / 3, d = enh(0.6, 0.8);
      [0, 1, 2].forEach(i => { const cx = pw * i + pw / 2, tr = [cx, yY], fr = [cx - 72 * d[0], yY - 72 * d[1]];
        s += `<g class="fig-ljus-panel" data-panel="${['absorberas', 'reflekteras', 'igenom'][i]}">`;
        if (i === 0) s += `<rect class="fig-ljus-svart" x="${f(cx - 58)}" y="${yY}" width="116" height="16"/>` + S2(fr, tr, 'data-roll="in"') +
          [-16, 0, 16].map(dx => `<path class="fig-ljus-varme" d="M${f(cx + dx + 18)} ${yY - 6} q-5 -5 0 -10 t0 -10"/>`).join('');
        if (i === 1) { s += `<rect class="fig-ljus-matt" x="${f(cx - 58)}" y="${yY}" width="116" height="16"/>` + S2(fr, tr, 'data-roll="in"');
          [-160, -125, -90, -55, -20].forEach(g => { const a = g * GR; s += S2([cx + 4 * Math.cos(a), yY + 4 * Math.sin(a)], [cx + 46 * Math.cos(a), yY + 46 * Math.sin(a)], 'data-roll="ut"'); }); }
        if (i === 2) { const t = 14, n = [0, -1], dg = bryt3(d, n, 1, NG), ut = [cx + t * dg[0] / dg[1], yY + t];
          s += S2(fr, tr, 'data-roll="in"') + S2(tr, ut, 'data-roll="i-glaset"', '', false) + S2(ut, [ut[0] + 46 * d[0], ut[1] + 46 * d[1]], 'data-roll="ut"');
          s += `<rect class="fig-ljus-glas" x="${f(cx - 58)}" y="${yY}" width="116" height="${t}"/>`; }
        s += LT(cx, yY + 84, ['absorberas', 'reflekteras', 'går igenom'][i], 'fig-mitt') + '</g>'; });
      H = 214;
      beskr = 'Tre ytor sida vid sida med samma inkommande ljus. Den mörka ytan absorberar ljuset, och små värmevågor stiger. Den ljusa matta ytan reflekterar ljuset åt många håll. Ljuset går igenom glasskivan och fortsätter på andra sidan.';
    } else if (lage === 'skuggor') {
      // III A4: skarp skugga (liten lampa) och helskugga + halvskugga (stor lampa); raka linjer från lampans kanter förbi bollens kanter
      struktur = true;
      const yc = 128, rb = 22, panel = (x0, lamp, xb, xv, namn) => { let t = `<g class="fig-ljus-panel" data-panel="${namn}" data-vagg="${xv}">`;
        const kanter = lamp[0] === lamp[1] ? [lamp[0]] : lamp, L = [];
        kanter.forEach(ly => tangPkt(x0, ly, xb, yc, rb).forEach(tp => { const d = enh(tp[0] - x0, tp[1] - ly), v = vidX([x0, ly], d, xv); L.push([ly, tp, v]);
          t += S2([x0, ly], v, `data-roll="kant" data-lampa="${f(ly)}"`, 'fig-ljus-svag', false); }));
        const vy = L.map(x => x[2][1]).sort((a, b) => a - b);
        if (kanter.length === 1) t += `<rect class="fig-ljus-helskugga" data-y1="${f(vy[0])}" data-y2="${f(vy[1])}" x="${xv}" y="${f(vy[0])}" width="8" height="${f(vy[1] - vy[0])}"/>`;
        else t += `<rect class="fig-ljus-halvskugga" data-y1="${f(vy[0])}" data-y2="${f(vy[1])}" x="${xv}" y="${f(vy[0])}" width="8" height="${f(vy[1] - vy[0])}"/>` +
          `<rect class="fig-ljus-helskugga" data-y1="${f(vy[1])}" data-y2="${f(vy[2])}" x="${xv}" y="${f(vy[1])}" width="8" height="${f(vy[2] - vy[1])}"/>` +
          `<rect class="fig-ljus-halvskugga" data-y1="${f(vy[2])}" data-y2="${f(vy[3])}" x="${xv}" y="${f(vy[2])}" width="8" height="${f(vy[3] - vy[2])}"/>`;
        t += `<line class="fig-ljus-vagg3" x1="${xv}" y1="46" x2="${xv}" y2="${2 * yc - 46}"/><circle class="fig-ljus-boll" data-cx="${xb}" data-cy="${yc}" data-r="${rb}" cx="${xb}" cy="${yc}" r="${rb}"/>`;
        t += kanter.length === 1 ? lampa3(x0, yc, 6) : `<rect class="fig-ljus-storlampa" data-y1="${lamp[0]}" data-y2="${lamp[1]}" x="${x0 - 8}" y="${lamp[0]}" width="8" height="${lamp[1] - lamp[0]}" rx="3"/>`;
        return [t + '</g>', vy]; };
      const [p1, v1] = panel(22, [yc, yc], 96, 200, 'liten'), [p2, v2] = panel(246, [yc - 32, yc + 32], 330, 424, 'stor');
      s += p1 + p2;
      s += LT(22, 2 * yc - 18, 'liten lampa', 'fig-vanster') + LT(246, 2 * yc - 18, 'stor lampa', 'fig-vanster');
      s += ledare(200, (v1[0] + v1[1]) / 2, 186, 2 * yc - 2) + LT(196, 2 * yc + 16, 'helskugga', 'fig-hoger');
      s += ledare(424, (v2[1] + v2[2]) / 2, 404, 2 * yc - 2) + LT(414, 2 * yc + 16, 'helskugga', 'fig-hoger');
      s += ledare(428, (v2[0] + v2[1]) / 2, 432, 30) + LT(436, 24, 'halvskugga', 'fig-hoger');
      H = 2 * yc + 26;
      beskr = 'En skarp och en suddig skugga sedda från sidan. Till vänster lyser en liten lampa på en boll framför en vägg: två raka linjer från lampan förbi bollens kanter avgränsar en mörk skugga med skarpa kanter. ' +
        'Till höger lyser en stor lampa på samma boll: linjer från lampans övre och nedre kant förbi bollens kanter ger en helskugga i mitten och halvskugga vid kanterna.';
    } else if (lage === 'halkamera') {
      // III A5: solljus reflekteras från trädets topp och fot; strålarna korsar varandra i hålet; bilden blir upp och ned
      const xT = 52, yTo = 74, yFo = 214, hole = [206, 144], xP = 336, ylada = [74, 214];
      s += sol3(24, 26, 11);
      s += S2([36, 34], [xT - 6, yTo + 8], 'data-roll="sol" data-till="topp"', 'fig-ljus-svag') + S2([32, 40], [xT - 4, yFo - 26], 'data-roll="sol" data-till="fot"', 'fig-ljus-svag');
      s += trad3(xT, yTo, yFo, '', 'data-trad="verkligt"');
      s += `<line class="fig-bord" x1="8" y1="${yFo}" x2="120" y2="${yFo}"/>`;
      s += `<path class="fig-ljus-lada" d="M${hole[0]} ${ylada[0]} L${xP + 8} ${ylada[0]} L${xP + 8} ${ylada[1]} L${hole[0]} ${ylada[1]} L${hole[0]} ${hole[1] + 4} M${hole[0]} ${hole[1] - 4} L${hole[0]} ${ylada[0]}"/>`;
      s += `<line class="fig-ljus-papper" x1="${xP}" y1="${ylada[0] + 6}" x2="${xP}" y2="${ylada[1] - 6}"/><circle class="fig-ljus-hal" data-x="${hole[0]}" data-y="${hole[1]}" cx="${hole[0]}" cy="${hole[1]}" r="1.6"/>`;
      const bt = vidX([xT, yTo], enh(hole[0] - xT, hole[1] - yTo), xP), bf = vidX([xT, yFo], enh(hole[0] - xT, hole[1] - yFo), xP);
      s += S2([xT, yTo], bt, 'data-roll="topp"') + S2([xT, yFo], bf, 'data-roll="fot"');
      s += trad3(xP - 8, bt[1], bf[1], 'fig-ljus-bild', `data-trad="bild" data-topp="${f(bt[1])}" data-fot="${f(bf[1])}"`);
      s += borjaHar(84, 20, 'fig-vanster') + steg(1, 96, 40, ['solljus studsar på trädet'], 1);
      s += steg(2, 150, 84, ['från toppen', 'snett nedåt'], 1);
      s += steg(3, 110, 240, ['från foten', 'snett uppåt'], -1);
      s += steg(4, 206, 240, ['de korsar', 'varandra i hålet'], 1);
      s += steg(5, 380, 112, ['bilden', 'är upp', 'och ned'], 0);
      H = 284; nSteg = 5;
      beskr = 'Hålkameran i fem steg. 1: solljus träffar ett träd utanför lådan och reflekteras från trädets topp och fot. 2: strålen från toppen går snett nedåt genom det lilla hålet. ' +
        '3: strålen från foten går snett uppåt genom samma hål. 4: strålarna korsar varandra i hålet. 5: på papperet längst bak syns en upp och nedvänd bild av trädet.';
    } else if (lage === 'fizeau') {
      // III A7: Fizeaus kugghjul (12 kuggar, 15° kugg och 15° lucka). Överst: ljuset går genom luckan högst upp, ca 8,6 km
      // till spegeln och tillbaka. Nederst: hjulet har vridit sig en halv kugg (en kugg skymmer) och, fortare, en hel (nästa lucka).
      const kugg = (cx, cy, r, vrid, nr) => { let p = '';
        for (let i = 0; i < 12; i++) { const a0 = (i * 30 + vrid) * GR, a1 = (i * 30 + 15 + vrid) * GR;
          p += `<path class="fig-ljus-kugg" d="M${f(cx + (r - 8) * Math.cos(a0))} ${f(cy + (r - 8) * Math.sin(a0))} L${f(cx + r * Math.cos(a0))} ${f(cy + r * Math.sin(a0))} A${r} ${r} 0 0 1 ${f(cx + r * Math.cos(a1))} ${f(cy + r * Math.sin(a1))} L${f(cx + (r - 8) * Math.cos(a1))} ${f(cy + (r - 8) * Math.sin(a1))}"/>`; }
        // överst (−90°) står en lucka eller en kugg
        const v = (((-90 - vrid) % 30) + 30) % 30;
        return `<g class="fig-ljus-kugghjul" data-hjul="${nr}" data-overst="${v < 15 ? 'kugg' : 'lucka'}"><circle class="fig-ljus-hjulskiva" cx="${f(cx)}" cy="${f(cy)}" r="${r - 8}"/>${p}</g>`; };
      const y = 64, R = 40, xH = 90, xS = 424;
      s += kugg(xH, y + R - 4, R, -82.5, 'forst') + lampa3(20, y, 10);
      s += S2([32, y - 3.5], [xH + 30, y - 3.5], 'data-roll="in"') + S2([xH + 30, y - 3.5], [226, y - 3.5], 'data-roll="ut"', '', false);
      s += `<path class="fig-ljus-bryt" d="M228 ${y - 14} l7 26 M238 ${y - 14} l7 26"/>` + S2([246, y - 3.5], [xS - 4, y - 3.5], 'data-roll="ut2"');
      s += `<line class="fig-ljus-spegel" x1="${xS}" y1="${y - 24}" x2="${xS}" y2="${y + 30}"/>`;
      s += S2([xS - 4, y + 3.5], [246, y + 3.5], 'data-roll="tillbaka"') + S2([226, y + 3.5], [xH - 30, y + 3.5], 'data-roll="tillbaka2"', '', false) + ogaFig(30, y + 24, 1);
      s += `<g data-matt="avstand"><line class="fig-ledare" x1="${xH + R + 4}" y1="${y + 42}" x2="${xS}" y2="${y + 42}"/><line class="fig-ledare" x1="${xH + R + 4}" y1="${y + 36}" x2="${xH + R + 4}" y2="${y + 48}"/><line class="fig-ledare" x1="${xS}" y1="${y + 36}" x2="${xS}" y2="${y + 48}"/></g>` + LT(382, y + 66, 'ca 8,6 km', 'fig-mitt');
      s += borjaHar(140, y + 98, 'fig-vanster') + steg(1, 150, y + 66, ['genom en lucka'], 1);
      s += steg(2, 196, 26, ['till spegeln'], 1) + steg(3, 330, 26, ['tillbaka'], 1);
      const y2 = 200, r2 = 28;
      s += kugg(100, y2 + r2 - 4, r2, -97.5, 'kugg') + S2([196, y2], [106, y2], 'data-roll="mot-kugg"') + ogaFig(34, y2, 1);
      s += steg(4, 150, 238, ['en kugg', 'skymmer'], 1);
      s += kugg(330, y2 + r2 - 4, r2, -82.5 - 30, 'lucka') + S2([420, y2], [336, y2], 'data-roll="mot-lucka"') + S2([324, y2], [276, y2], 'data-roll="igenom"') + ogaFig(262, y2, 1);
      s += steg(5, 372, 166, ['nästa lucka'], -1);
      H = 286; nSteg = 5;
      beskr = 'Fizeaus försök i fem steg. 1: en lampa lyser genom en lucka mellan två kuggar på ett kugghjul. 2: ljuset går ungefär 8,6 km till en spegel (avståndet är ritat förkortat). 3: spegeln skickar ljuset tillbaka samma väg. ' +
        '4: hjulet har hunnit vrida sig, och ljuset träffar en kugg och syns inte. 5: snurrar hjulet ännu fortare hinner nästa lucka fram, och ljuset syns igen.';
    } else if (lage === 'solformorkelse') {
      // III A8: inte i skala. Raka linjer från solens övre och nedre kant förbi månens kanter: helskuggan (från samma sidas
      // kanter, smalnar av) når en liten fläck på jorden, halvskuggan (korsade kanter, vidgas) ett större område.
      struktur = true;
      const yc = 140, S0 = [6, yc], RS = 88, Mn = [236, yc], rm = 12, J = [424, yc], RJ = 150;
      const Tt = [S0[0], yc - RS], Tb = [S0[0], yc + RS];
      const jordyta = (p, d) => { const px = p[0] - J[0], py = p[1] - J[1], b = px * d[0] + py * d[1], c = px * px + py * py - RJ * RJ, u = -b - Math.sqrt(b * b - c); return [p[0] + u * d[0], p[1] + u * d[1]]; };
      const linje = (T, uppe) => { const t = tangPkt(T[0], T[1], Mn[0], Mn[1], rm).sort((a, b) => a[1] - b[1])[uppe ? 0 : 1], d = enh(t[0] - T[0], t[1] - T[1]); return { T, t, e: jordyta(T, d) }; };
      const hT = linje(Tt, true), hB = linje(Tb, false), pT = linje(Tb, true), pB = linje(Tt, false);
      const P = a => a.map(p => f(p[0]) + ',' + f(p[1])).join(' ');
      s += `<circle class="fig-ljus-solen" cx="${S0[0]}" cy="${yc}" r="${RS}"/>`;
      s += `<polygon class="fig-ljus-halvskugga" points="${P([pT.t, pT.e, pB.e, pB.t])}"/><polygon class="fig-ljus-helskugga" points="${P([hT.t, hT.e, hB.e, hB.t])}"/>`;
      s += `<circle class="fig-ljus-jorden" cx="${J[0]}" cy="${yc}" r="${RJ}"/><circle class="fig-ljus-manen" cx="${Mn[0]}" cy="${yc}" r="${rm}"/>`;
      const bage = (a, b, k, data) => `<path class="${k}" ${data} d="M${f(a[0])} ${f(a[1])} A${RJ} ${RJ} 0 0 1 ${f(b[0])} ${f(b[1])}"/>`;
      s += bage(pB.e, pT.e, 'fig-ljus-partiell', `data-y1="${f(pT.e[1])}" data-y2="${f(pB.e[1])}"`);
      s += bage(hB.e, hT.e, 'fig-ljus-total', `data-y1="${f(hT.e[1])}" data-y2="${f(hB.e[1])}"`);
      [[hT, 'hel'], [hB, 'hel'], [pT, 'halv'], [pB, 'halv']].forEach(([l, r]) => { s += S2(l.T, l.e, `data-roll="${r}" data-tx="${f(l.t[0])}" data-ty="${f(l.t[1])}"`, 'fig-ljus-svag', false); });
      s += LT(40, yc + 6, 'solen', 'fig-mitt') + LT(Mn[0], yc - 24, 'månen', 'fig-mitt') + LT(386, 268, 'jorden', 'fig-mitt');
      s += ledare(hT.e[0] - 2, (hT.e[1] + hB.e[1]) / 2 - 2, 262, 40) + LT(262, 30, 'total solförmörkelse', 'fig-hoger');
      s += ledare(pB.e[0] - 1, pB.e[1] - 4, 250, 236) + LT(250, 258, 'partiell solförmörkelse', 'fig-hoger');
      H = 278;
      beskr = 'En solförmörkelse sedd från sidan, inte i skala: solen till vänster, månen i mitten och jorden till höger. Raka linjer från solens övre och nedre kant förbi månens kanter avgränsar skuggorna. ' +
        'Helskuggan smalnar av och når bara en liten fläck på jorden: där blir solförmörkelsen total. Halvskuggan täcker ett större område: där blir den partiell.';
    } else if (lage === 'reflektionslagen') {
      // III B1: infallsvinkel = reflektionsvinkel = 40°, mätt mot normalen (streckad, vinkelrät mot spegeln i träffpunkten)
      struktur = true;
      const T = [220, 176], v = 40, L = 150, n = [0, -1], din = [Math.sin(v * GR), Math.cos(v * GR)], dut = spegla(din, n);
      const A = [T[0] - L * din[0], T[1] - L * din[1]], U = [T[0] + L * dut[0], T[1] + L * dut[1]];
      s += spegel(70, T[1], 370, T[1], [0, 1]) + NL(T, [T[0], 30], 'data-normal=""');
      s += S2(A, T, 'data-roll="in"') + S2(T, U, 'data-roll="ut"');
      const aN = -90 * GR, aA = Math.atan2(A[1] - T[1], A[0] - T[0]), aU = Math.atan2(U[1] - T[1], U[0] - T[0]);
      s += vinkelBage(T[0], T[1], 52, aN, aA, `data-vinkel="in" data-grader="${v}"`) + vinkelBage(T[0], T[1], 58, aN, aU, `data-vinkel="ut" data-grader="${v}"`);
      s += vinkelText(T[0], T[1], 76, aN, aA, v + '°') + vinkelText(T[0], T[1], 82, aN, aU, v + '°');
      s += LT(T[0], 22, 'normal', 'fig-mitt fig-normal-text') + LT(370, T[1] + 30, 'spegel', 'fig-hoger');
      s += ledare(184, 132, 132, 116) + LT(128, 112, 'infallsvinkel', 'fig-hoger');
      s += ledare(258, 128, 306, 112) + LT(312, 110, 'reflektionsvinkel', 'fig-vanster').replace('x="312"', 'x="290"').replace('fig-vanster', 'fig-vanster');
      H = 216;
      beskr = 'Reflektionslagen: en stråle snett uppifrån vänster träffar en plan spegel och reflekteras snett uppåt höger. Normalen är streckad och vinkelrät mot spegeln i träffpunkten. Infallsvinkeln och reflektionsvinkeln mäts mot normalen, och båda är 40°.';
    } else if (lage === 'slat-skrovlig') {
      // III B2: samma knippe med fem parallella strålar mot en slät och en skrovlig yta; normalerna i varje träffpunkt
      struktur = true;
      const yY = 156, d = enh(1, 1), X = [34, 66, 98, 130, 162];
      s += `<g class="fig-ljus-panel" data-panel="slat">` + spegel(14, yY, 206, yY, [0, 1]);
      X.forEach(x => { const T = [x + 6, yY], u = spegla(d, [0, -1]);
        s += S2([T[0] - 96 * d[0], T[1] - 96 * d[1]], T, 'data-roll="in"') + S2(T, [T[0] + 64 * u[0], T[1] + 64 * u[1]], 'data-roll="ut"') + NL(T, [T[0], T[1] - 26], 'data-normal=""'); });
      s += LT(110, yY + 40, 'slät yta', 'fig-mitt') + '</g>';
      // skrovlig: små ytor med olika lutning (grader) i varje träffpunkt
      const lut = [10, -28, 18, -12, -40], x0 = 234;
      s += `<g class="fig-ljus-panel" data-panel="skrovlig">`;
      let yta = `M${x0 - 8} ${yY}`;
      X.forEach((x, i) => { const T = [x0 + x - 14 + 6, yY], a = lut[i] * GR, t = [Math.cos(a), Math.sin(a)], nn = [Math.sin(a), -Math.cos(a)], u = spegla(d, nn);
        yta += ` L${f(T[0] - 9 * t[0])} ${f(T[1] - 9 * t[1])} L${f(T[0] + 9 * t[0])} ${f(T[1] + 9 * t[1])}`;
        s += S2([T[0] - 96 * d[0], T[1] - 96 * d[1]], T, 'data-roll="in"') + S2(T, [T[0] + 56 * u[0], T[1] + 56 * u[1]], 'data-roll="ut"') + NL(T, [T[0] + 26 * nn[0], T[1] + 26 * nn[1]], 'data-normal=""'); });
      s += `<path class="fig-ljus-skrovlig" d="${yta} L${x0 + 196} ${yY} L${x0 + 196} ${yY + 10} L${x0 - 8} ${yY + 10} Z"/>`;
      s += LT(x0 + 96, yY + 40, 'skrovlig yta', 'fig-mitt') + '</g>';
      H = yY + 52;
      beskr = 'Två ytor sida vid sida med samma knippe av fem parallella strålar. Den släta spegeln till vänster: de korta streckade normalerna pekar åt samma håll, och strålarna studsar parallellt. ' +
        'Den skrovliga ytan till höger i förstoring: normalerna pekar åt olika håll, och strålarna studsar åt olika håll.';
    } else if (lage === 'spegelbild-steg') {
      // III B3: blomman 50 cm framför spegeln, bilden 50 cm bakom. Två strålar från blommans topp reflekteras (lagen i båda
      // punkterna) och når pupillens övre och nedre kant; förlängda bakåt möts de i bildpunkten. 1 cm = 2,08 enheter.
      const xm = 290, D = 104, xb = xm - D, xi = xm + D, yT = 128, yG = 214, E = ogaStort(46, 104, 38, 1, 22, 'ogat');
      const blomma3 = (x, k, data) => `<g class="fig-ljus-blomma ${k}" ${data}><path class="fig-ljus-stjalk" d="M${x} ${yG} L${x} ${yT + 8}"/>` +
        [0, 72, 144, 216, 288].map(g => `<ellipse class="fig-ljus-kronblad" cx="${f(x + 8 * Math.cos(g * GR))}" cy="${f(yT + 8 * Math.sin(g * GR))}" rx="6" ry="4.4" transform="rotate(${g} ${f(x + 8 * Math.cos(g * GR))} ${f(yT + 8 * Math.sin(g * GR))})"/>`).join('') +
        `<circle class="fig-ljus-mitt" cx="${x}" cy="${yT}" r="4"/></g>`;
      s += spegel(xm, 40, xm, yG + 6, [1, 0]) + `<line class="fig-bord" x1="120" y1="${yG}" x2="${xm}" y2="${yG}"/>`;
      s += blomma3(xb, '', `data-blomma="verklig" data-x="${xb}" data-y="${yT}"`) + blomma3(xi, 'fig-ljus-bild', `data-blomma="bild" data-x="${xi}" data-y="${yT}"`);
      const Lp = [148, 56]; s += lampa3(...Lp, 10) + S2([Lp[0] + 6, Lp[1] + 9], [xb - 6, yT - 12], 'data-roll="lampa"');
      [['ovre', E.pT], ['nedre', E.pB]].forEach(([k, pp]) => { const d = enh(pp[0] - xi, pp[1] - yT), M = vidX([xi, yT], d, xm);
        s += S2([xb, yT], M, `data-roll="till-spegeln" data-kant="${k}"`, 'fig-ljus-tunn', false) + S2(M, pp, `data-roll="till-ogat" data-kant="${k}"`, 'fig-ljus-tunn', k === 'ovre') + SB(M, [xi, yT], `data-kant="${k}"`); });
      s += E.s;
      s += `<g data-matt="fram"><line class="fig-ledare" x1="${xb}" y1="${yG + 22}" x2="${xm}" y2="${yG + 22}"/></g>` + LT((xb + xm) / 2, yG + 44, '50 cm', 'fig-mitt');
      s += `<g data-matt="bak"><line class="fig-ledare" x1="${xm}" y1="${yG + 22}" x2="${xi}" y2="${yG + 22}"/></g>` + LT((xm + xi) / 2, yG + 44, '50 cm', 'fig-mitt');
      s += borjaHar(158, 28, 'fig-hoger') + steg(1, 176, 22, ['lampan lyser på blomman'], 1);
      s += steg(2, 252, 142, ['reflekteras'], -1);
      s += steg(3, 52, 176, ['når pupillens', 'kanter'], 1);
      s += steg(4, 308, 186, ['bilden bakom', 'spegeln'], 1);
      H = yG + 54; nSteg = 4;
      beskr = 'Spegelbilden i fyra steg. 1: en lampa lyser på en blomma som står 50 cm framför en plan spegel. 2: två strålar från blommans topp går till två närliggande punkter på spegeln och reflekteras, med infallsvinkeln lika med reflektionsvinkeln. ' +
        '3: de reflekterade strålarna når pupillens övre och nedre kant i ett stort öga. 4: förlängda streckat bakåt genom spegeln möts strålarna i en punkt 50 cm bakom spegeln, där spegelbilden syns.';
    } else if (lage === 'fonster') {
      // III B4: dag och kväll. Rutan reflekterar alltid lite av lampans ljus (lika vinklar mot rutan); på dagen kommer starkt ljus utifrån.
      struktur = true;
      const panel = (x0, dag) => { const xp = x0 + 168, Ey = 118, Eye = [x0 + 30, Ey], Lp = [x0 + 72, 40], Lb = [2 * xp - Lp[0], Lp[1]];
        const d = enh(Eye[0] - Lb[0], Eye[1] - Lb[1]), M = vidX(Lb, d, xp);
        let t = `<g class="fig-ljus-panel" data-panel="${dag ? 'dag' : 'kvall'}" data-ruta="${xp}">`;
        if (dag) [92, 118, 144].forEach(y => { t += S2([x0 + 214, y + (y - Ey) * 0.25], [Eye[0] + 16, Ey + (y - Ey) * 0.08], 'data-roll="utifran"', 'fig-ljus-tjock'); });
        t += S2(Lp, M, 'data-roll="lampa"', 'fig-ljus-tunn') + S2(M, [Eye[0] + 14, Eye[1] + (M[1] - Eye[1]) * 14 / (M[0] - Eye[0])], 'data-roll="reflex"', 'fig-ljus-tunn');
        t += `<line class="fig-ljus-ruta" x1="${xp}" y1="24" x2="${xp}" y2="196"/>` + lampa3(...Lp, 9) + ogaFig(Eye[0], Eye[1], 1);
        if (!dag) t += `<rect class="fig-ljus-natt" x="${xp + 3}" y="24" width="${x0 + 218 - xp - 3}" height="172"/>`;
        return t + LT(x0 + 110, 228, dag ? 'dag – du ser ut' : 'kväll – du ser rummet', 'fig-mitt') + '</g>'; };
      s += panel(0, true) + panel(222, false);
      H = 240;
      beskr = 'Ett fönster på dagen och på kvällen. Till vänster, dag: starkt ljus utifrån går in genom rutan till ögat, och en tunn stråle från en lampa inne reflekteras i rutan. Du ser ut. ' +
        'Till höger, kväll: inget ljus utifrån, och samma tunna reflekterade stråle från lampan når ögat. Du ser rummet.';
    } else if (lage === 'reflex') {
      // III B5: förenklad tvådimensionell modell – två ytor i rät vinkel; två reflektioner skickar ljuset tillbaka parallellt
      const V = [384, 148], k = 74, yIn = 118;
      const A = [V[0] - k, V[1] - k], Bp = [V[0] - k, V[1] + k], nA = enh(-1, 1), nB = enh(-1, -1);
      s += spegel(A[0], A[1], V[0], V[1], [0.7, -0.7]) + spegel(V[0], V[1], Bp[0], Bp[1], [0.7, 0.7]);
      // in vågrätt (1, 0) → efter A rakt ned (0, 1) → efter B vågrätt tillbaka (−1, 0)
      const P1 = [V[0] - (V[1] - yIn), yIn], P2r = [P1[0], P1[1] + 2 * (V[1] - yIn)];
      s += `<g class="fig-ljus-bil" data-x="58"><rect x="12" y="104" width="70" height="${f(2 * (V[1] - yIn) + 28)}" rx="10"/><circle class="fig-ljus-lykta" cx="80" cy="${yIn}" r="5"/></g>`;
      s += S2([86, yIn], P1, 'data-roll="in"') + S2(P1, P2r, 'data-roll="mellan"') + S2(P2r, [88, P2r[1]], 'data-roll="ut"');
      s += NL(P1, [P1[0] + 30 * nA[0], P1[1] + 30 * nA[1]], 'data-normal=""') + NL(P2r, [P2r[0] + 30 * nB[0], P2r[1] + 30 * nB[1]], 'data-normal=""');
      s += borjaHar(110, 84, 'fig-vanster') + steg(1, 130, 104, ['ljus från lyktan'], 1);
      s += steg(2, 330, 64, ['första ytan'], -1) + steg(3, 330, 236, ['andra ytan'], -1);
      s += steg(4, 130, 210, ['tillbaka parallellt'], 1);
      H = 256; nSteg = 4;
      beskr = 'Reflexens hörn som en förenklad tvådimensionell modell med två ytor i rät vinkel. 1: ljus från en billykta går in i hörnet. 2: strålen reflekteras mot den första ytan. 3: strålen reflekteras mot den andra ytan. ' +
        '4: strålen går ut parallellt med den inkommande strålen, tillbaka mot bilen. Normalerna är streckade i båda träffpunkterna.';
    } else if (lage === 'buktiga-speglar') {
      // III B6: paraboliska speglar. Konkav: x = xv − (y − yc)²/(4f), strålarna reflekteras mot den verkliga ytan och går genom
      // F framför spegeln. Konvex: x = xv + (y − yc)²/(4f), de reflekterade strålarna ser ut att komma från F bakom spegeln.
      struktur = true;
      const yc = 96, H5 = [-40, -20, 0, 20, 40];
      const panel = (typ, x0, xv, fb) => { const sg = typ === 'konkav' ? -1 : 1, F = [xv + sg * fb, yc];
        const X = y => xv + sg * (y - yc) * (y - yc) / (4 * fb), nrm = y => { const dx = sg * (y - yc) / (2 * fb); return enh(-1, dx); };
        let t = `<g class="fig-ljus-spegeltyp" data-typ="${typ}" data-f="${f(F[0])},${f(F[1])}" data-xv="${xv}" data-fb="${fb}">`;
        let yta = ''; for (let y = yc - 52; y <= yc + 52.01; y += 4) yta += (yta ? ' L' : 'M') + f(X(y)) + ' ' + f(y);
        t += `<path class="fig-ljus-spegel" d="${yta}"/>`;
        H5.forEach(h => { const y = yc + h, T = [X(y), y], n = nrm(y), u = spegla([1, 0], n);
          t += S2([x0, y], T, `data-roll="in" data-h="${h}"`, 'fig-ljus-tunn');
          if (typ === 'konkav') { const l = (F[0] - T[0]) / u[0] * 1.2; t += S2(T, [T[0] + l * u[0], T[1] + l * u[1]], `data-roll="ut" data-h="${h}"`, 'fig-ljus-tunn'); }
          else { t += S2(T, [T[0] + 54 * u[0], T[1] + 54 * u[1]], `data-roll="ut" data-h="${h}"`, 'fig-ljus-tunn'); if (h) t += SB(T, F, `data-h="${h}"`); } });
        t += `<circle class="fig-ljus-brannpunkt" cx="${f(F[0])}" cy="${yc}" r="3.4"/>` + LT(F[0] + (typ === 'konkav' ? -2 : 14), yc - 12, 'F', typ === 'konkav' ? 'fig-mitt' : 'fig-vanster');
        if (typ === 'konkav') t += `<g data-matt="brannvidd"><line class="fig-ledare" x1="${f(F[0])}" y1="${yc + 66}" x2="${xv}" y2="${yc + 66}"/><line class="fig-ledare" x1="${f(F[0])}" y1="${yc + 60}" x2="${f(F[0])}" y2="${yc + 72}"/><line class="fig-ledare" x1="${xv}" y1="${yc + 60}" x2="${xv}" y2="${yc + 72}"/></g>` + LT((F[0] + xv) / 2, yc + 90, 'brännvidd', 'fig-mitt');
        return t + LT(typ === 'konkav' ? x0 + 4 : x0 + 4, 22, typ === 'konkav' ? 'konkav spegel' : 'konvex spegel', 'fig-vanster') + '</g>'; };
      s += panel('konkav', 6, 206, 92) + panel('konvex', 236, 296, 70);
      s += LT(330, yc + 90, 'F: brännpunkt', 'fig-vanster');
      H = yc + 100;
      beskr = 'En konkav och en konvex spegel sida vid sida. Till vänster går fem parallella strålar mot en konkav spegel, reflekteras och möts i brännpunkten F framför spegeln; brännvidden är avståndet från spegeln till F. ' +
        'Till höger går fem parallella strålar mot en konvex spegel och reflekteras utåt; förlängda streckat bakom spegeln ser de ut att komma från en brännpunkt F där.';
    } else if (lage === 'stralkastare') {
      // III B7: lampan i den konkava (paraboliska) spegelns brännpunkt; varje stråle reflekteras enligt lagen och går ut parallellt
      const yc = 128, xv = 40, fb = 56, F = [xv + fb, yc], X = y => xv + (y - yc) * (y - yc) / (4 * fb);
      let yta = ''; for (let y = yc - 96; y <= yc + 96.01; y += 4) yta += (yta ? ' L' : 'M') + f(X(y)) + ' ' + f(y);
      s += `<path class="fig-ljus-spegel" data-xv="${xv}" data-fb="${fb}" d="${yta}"/>`;
      [-90, -60, -30, 30, 60, 90].forEach(h => { const y = yc + h, T = [X(y), y], n = enh(1, -(y - yc) / (2 * fb)), din = enh(T[0] - F[0], T[1] - F[1]), u = spegla(din, n);
        s += S2([F[0] + 11 * din[0], F[1] + 11 * din[1]], T, `data-roll="till-spegeln" data-h="${h}"`, 'fig-ljus-tunn') + S2(T, [400, T[1] + (400 - T[0]) * u[1] / u[0]], `data-roll="ut" data-h="${h}"`, 'fig-ljus-tunn'); });
      s += lampa3(...F, 9);
      s += borjaHar(F[0] + 16, yc + 34, 'fig-vanster') + steg(1, F[0] + 30, yc, ['lampan i brännpunkten'], 1);
      s += steg(2, 150, 246, ['ljuset mot spegeln'], 1) + steg(3, 120, 20, ['reflekteras'], 1) + steg(4, 292, 20, ['parallellt ut'], 1);
      H = 262; nSteg = 4;
      beskr = 'Strålkastaren i fyra steg. 1: en lampa sitter i den konkava spegelns brännpunkt. 2: ljuset från lampan går åt alla håll mot spegeln. 3: varje stråle reflekteras enligt reflektionslagen. 4: de reflekterade strålarna går ut nästan parallellt framåt som en smal ljuskägla.';
    } else if (lage === 'vagspegel') {
      // III B8: sett uppifrån. Bilen vid utfarten, huset skymmer vägen åt vänster; strålar från cyklisten reflekteras i den
      // konvexa spegeln (en cirkelbåge) mot föraren – reflektionslagen mot den verkliga ytan.
      struktur = true;
      const yV1 = 104, yV2 = 180, Mc = [176, 40], R = 52, oga = [196, 222], cyk = [44, 150];
      s += `<rect class="fig-ljus-vag" x="0" y="${yV1}" width="${B}" height="${yV2 - yV1}"/><rect class="fig-ljus-vag" x="168" y="${yV2}" width="56" height="90"/>`;
      s += `<rect class="fig-ljus-hus" x="0" y="${yV2 + 8}" width="152" height="82"/>` + LT(76, yV2 + 56, 'hus', 'fig-mitt');
      // spegeln: en båge av cirkeln (Mc, R), konvex nedåt mot vägen
      const P = a => [Mc[0] + R * Math.cos(a), Mc[1] + R * Math.sin(a)];
      s += `<path class="fig-ljus-spegel" data-cx="${Mc[0]}" data-cy="${Mc[1]}" data-r="${R}" d="M${f(P(55 * GR)[0])} ${f(P(55 * GR)[1])} A${R} ${R} 0 0 1 ${f(P(125 * GR)[0])} ${f(P(125 * GR)[1])}"/><line class="fig-ljus-stolpe" x1="${Mc[0]}" y1="${Mc[1] + R}" x2="${Mc[0]}" y2="${yV1 - 2}"/>`;
      // punkten på bågen där strålen från Q reflekteras mot ögat: normalen delar vinkeln mellan riktningarna till Q och ögat
      const traff = Q => { let bast = null; for (let a = 55; a <= 125; a += 0.01) { const T = P(a * GR), n = enh(T[0] - Mc[0], T[1] - Mc[1]), u1 = enh(Q[0] - T[0], Q[1] - T[1]), u2 = enh(oga[0] - T[0], oga[1] - T[1]);
        const fel_ = Math.abs(skal(u1, n) - skal(u2, n)) + Math.abs((u1[0] * n[1] - u1[1] * n[0]) + (u2[0] * n[1] - u2[1] * n[0])); if (!bast || fel_ < bast[0]) bast = [fel_, T]; } return bast[1]; };
      [[cyk[0] + 10, cyk[1] - 4], [cyk[0] - 10, cyk[1] + 4]].forEach((Q, i) => { const T = traff(Q); s += S2(Q, T, `data-roll="till-spegeln" data-i="${i}"`, 'fig-ljus-tunn') + S2(T, oga, `data-roll="till-foraren" data-i="${i}"`, 'fig-ljus-tunn'); });
      s += `<g class="fig-ljus-cyklist" data-x="${cyk[0]}" data-y="${cyk[1]}"><line x1="${cyk[0] - 16}" y1="${cyk[1] + 6}" x2="${cyk[0] + 16}" y2="${cyk[1] - 6}"/><circle cx="${cyk[0]}" cy="${cyk[1]}" r="6"/></g>`;
      s += `<g class="fig-ljus-bil3" data-x="${oga[0]}"><rect x="${oga[0] - 16}" y="${oga[1] - 14}" width="32" height="54" rx="7"/></g>` + `<circle class="fig-ljus-ogpunkt" data-oga="foraren" cx="${oga[0]}" cy="${oga[1]}" r="2.6"/>`;
      s += ledare(Mc[0] + 46, Mc[1] + 34, 270, 50) + LT(276, 56, 'konvex spegel', 'fig-vanster');
      s += LT(10, yV1 + 26, 'skymd väg', 'fig-vanster');
      H = yV2 + 90;
      beskr = 'En skymd korsning sedd uppifrån. En bil står vid utfarten, och ett hus skymmer vägen åt vänster. På andra sidan vägen sitter en konvex spegel. Strålar från en cyklist som kommer på den skymda vägen träffar spegeln och reflekteras mot föraren.';
    } else if (lage === 'hel-kropp') {
      // III B9: personen framför en plan spegel på väggen. Strålen från fötterna träffar spegeln mitt emellan ögonen och golvet,
      // strålen från hjässan mitt emellan ögonen och hjässan; den använda delen är hälften så lång som personen.
      const xp = 110, xm = 262, yF = 250, yH = 60, yO = 74;
      s += `<line class="fig-bord" x1="20" y1="${yF}" x2="${xm + 10}" y2="${yF}"/>` + spegel(xm, 36, xm, 222, [1, 0]);
      s += `<g class="fig-ljud-person fig-ljus-person" data-x="${xp}" data-hjassa="${yH}" data-fotter="${yF}"><circle class="fig-hopp-huvud" cx="${xp}" cy="${yH + 14}" r="14"/>` +
        `<path class="fig-hopp-kropp" d="M${xp} ${yH + 28} L${xp} ${yF - 84}"/><path class="fig-hopp-lem" d="M${xp} ${yF - 84} L${xp - 12} ${yF} M${xp} ${yF - 84} L${xp + 12} ${yF} M${xp} ${yH + 44} L${xp - 18} ${yH + 92} M${xp} ${yH + 44} L${xp + 18} ${yH + 92}"/></g>`;
      s += `<circle class="fig-ljus-ogpunkt" data-oga="person" cx="${xp}" cy="${yO}" r="2.6"/>`;
      const Mf = [xm, (yO + yF) / 2], Mh = [xm, (yO + yH) / 2];
      s += `<line class="fig-ljus-anvand" data-y1="${f(Mh[1])}" data-y2="${f(Mf[1])}" x1="${xm + 6}" y1="${f(Mh[1])}" x2="${xm + 6}" y2="${f(Mf[1])}"/>`;
      s += S2([xp, yF], Mf, 'data-roll="fran-fotterna"', 'fig-ljus-tunn') + S2(Mf, [xp, yO], 'data-roll="till-ogat-f"', 'fig-ljus-tunn') + NL(Mf, [xm - 64, Mf[1]], 'data-normal=""');
      s += S2([xp, yH], Mh, 'data-roll="fran-hjassan"', 'fig-ljus-tunn') + S2(Mh, [xp, yO], 'data-roll="till-ogat-h"', 'fig-ljus-tunn') + NL(Mh, [xm - 64, Mh[1]], 'data-normal=""');
      s += borjaHar(168, 242, 'fig-hoger') + steg(1, 186, 236, ['från fötterna'], 1);
      s += steg(2, 288, 166, ['mitt emellan', 'ögon och golv'], 1);
      s += steg(3, 288, 30, ['mitt emellan', 'ögon och hjässa'], 1);
      s += steg(4, 288, 104, ['halva', 'längden'], 1);
      H = 262; nSteg = 4;
      beskr = 'En person framför en plan spegel på väggen, sedd från sidan. 1: en stråle från fötterna går till spegeln och reflekteras in i ögat. 2: den träffar spegeln på höjden mitt emellan ögonen och golvet; normalen är streckad. ' +
        '3: en stråle från hjässan träffar spegeln mitt emellan ögonen och hjässan. 4: den del av spegeln som används är markerad och är hälften så lång som personen.';
    } else if (lage === 'periskop') {
      // III B10: två parallella speglar som lutar 45°: vågrätt in → rakt ned → vågrätt ut; normalerna streckade
      const xr = 196, yo = 74, yu = 214, w = 22;
      s += `<path class="fig-ljus-ror" d="M${xr - w} ${yo - 30} L${xr + w} ${yo - 30} L${xr + w} ${yu - w} M${xr - w} ${yo + w} L${xr - w} ${yu + 30} L${xr + w} ${yu + 30}"/>`;
      s += spegel(xr - w, yo - w, xr + w, yo + w, [0.7, -0.7]) + spegel(xr - w, yu - w, xr + w, yu + w, [-0.7, 0.7]);
      s += trad3(40, 40, 112, '', 'data-trad="foremal"');
      const P1 = [xr, yo], P2 = [xr, yu];
      s += S2([56, yo], P1, 'data-roll="in"') + S2(P1, P2, 'data-roll="ned"') + S2(P2, [362, yu], 'data-roll="ut"') + ogaFig(378, yu, -1);
      const n1 = enh(-1, 1), n2 = enh(1, -1);
      s += NL(P1, [P1[0] + 30 * n1[0], P1[1] + 30 * n1[1]], 'data-normal=""') + NL(P2, [P2[0] + 30 * n2[0], P2[1] + 30 * n2[1]], 'data-normal=""');
      s += borjaHar(100, 94) + steg(1, 84, 118, ['vågrätt in'], 1) + steg(2, 240, 64, ['45°: rakt ned'], 1) + steg(3, 240, 180, ['45°: vågrätt ut'], 1) + steg(4, 330, 246, ['till ögat'], -1);
      H = 262; nSteg = 4;
      beskr = 'Periskopet i fyra steg. 1: ljus från ett föremål kommer vågrätt in i rörets övre öppning. 2: strålen träffar den övre spegeln, som lutar 45°, och reflekteras rakt nedåt. 3: strålen träffar den nedre spegeln, som lutar 45°, och reflekteras vågrätt ut. 4: strålen når ögat. Normalerna är streckade.';
    } else if (lage === 'vagfront') {
      // III C1: vågfronter (vinkelräta mot strålen) snett ned mot vattenytan. Vid tiden τ: i luften (p − O)·d1 = τ, i vattnet
      // (p − O)·d2 = 3τ/4 – fronterna ligger 3/4 så tätt i vattnet och knäcks vid ytan. d2 ur Snells lag med n = 4/3.
      const yY = 146, O = [214, yY], v1 = 50 * GR, d1 = [Math.sin(v1), Math.cos(v1)], d2 = bryt3(d1, [0, -1], 1, N3), v2 = Math.asin(d2[0]);
      const e1 = [Math.cos(v1), -Math.sin(v1)], e2 = [Math.cos(v2), -Math.sin(v2)], w = 96, w2 = w * Math.cos(v2) / Math.cos(v1), lam = 30;
      s += `<rect class="fig-ljus-vatten" x="0" y="${yY}" width="${B}" height="${280 - yY}"/><line class="fig-ljus-yta" x1="0" y1="${yY}" x2="${B}" y2="${yY}"/>`;
      s += NL([O[0], yY - 70], [O[0], yY + 92], 'data-normal=""');
      const P = (a, d, e, t, u) => [a[0] + t * d[0] + u * e[0], a[1] + t * d[1] + u * e[1]];
      // varje front: helt i luften, helt i vattnet, eller knäckt i ytan (luftdelen till punkten O + τ/sin v1 på ytan, sedan vattendelen)
      for (let k = -3; k <= 4; k++) { const t = k * lam, uK = t / Math.tan(v1), Pa = u => P(O, d1, e1, t, u), Pw = u => P(O, d2, e2, 0.75 * t, u);
        const pts = uK <= -w / 2 ? [Pa(w / 2), Pa(-w / 2)] : uK >= w / 2 ? [Pw(w2 / 2), Pw(-w2 / 2)] : [Pa(w / 2), [O[0] + t / Math.sin(v1), yY], Pw(-w2 / 2)];
        s += `<polyline class="fig-ljus-front" data-tid="${k}" points="${pts.map(p => f(p[0]) + ',' + f(p[1])).join(' ')}"/>`; }
      // kanterna (tunna) och strålen genom fronternas mitt
      [-1, 1].forEach(sg => { const a = P(O, d1, e1, -3.6 * lam, sg * w / 2), b = [O[0] + sg * w / 2 / Math.cos(v1), yY];
        s += S2(a, b, 'data-roll="kant"', 'fig-ljus-tunn fig-ljus-svag', false) + S2(b, [b[0] + 3.7 * lam * d2[0], b[1] + 3.7 * lam * d2[1]], 'data-roll="kant"', 'fig-ljus-tunn fig-ljus-svag', false); });
      s += S2(P(O, d1, e1, -3.6 * lam, 0), O, 'data-roll="in"') + S2(O, [O[0] + 3.7 * lam * d2[0], O[1] + 3.7 * lam * d2[1]], 'data-roll="bruten"');
      s += LT(8, yY - 10, 'luft', 'fig-vanster') + LT(8, yY + 26, 'vatten', 'fig-vanster');
      s += borjaHar(8, 22, 'fig-vanster') + steg(1, 16, 46, ['vågfronterna', 'snett mot ytan'], 1);
      s += steg(2, 24, yY + 64, ['vänstra kanten', 'går långsammare'], 1);
      s += steg(3, 314, 40, ['högra kanten', 'går fortare'], 1);
      s += steg(4, 322, 214, ['strålen går', 'brantare'], 1);
      H = 280; nSteg = 4;
      beskr = 'En bred ljusvåg kommer snett ned mot en vattenyta, sedd från sidan, i fyra steg. 1: vågfronterna, som är vinkelräta mot strålen, kommer snett mot ytan. 2: den vänstra kanten når vattnet först och går långsammare, så fronterna ligger tätare i vattnet. ' +
        '3: den högra kanten är fortfarande i luften och går fortare. 4: vågfronten har vridits, och strålen går brantare nedåt i vattnet. Avståndet mellan fronterna i vattnet är 3/4 av avståndet i luften.';
    } else if (lage === 'brytning-tva') {
      // III C2: luft → vatten mot normalen (och en svag reflekterad stråle), vatten → luft från normalen; n = 4/3
      struktur = true;
      const yY = 138, v = 46, L = 112;
      const panel = (x0, uppifran) => { const T = [x0 + 110, yY], va = v * GR, vw = Math.asin(Math.sin(va) / N3);
        let t = `<g class="fig-ljus-panel" data-panel="${uppifran ? 'luft-vatten' : 'vatten-luft'}">` + NL([T[0], yY - 104], [T[0], yY + 104], 'data-normal=""');
        if (uppifran) { const A = [T[0] - L * Math.sin(va), yY - L * Math.cos(va)], W = [T[0] + L * Math.sin(vw), yY + L * Math.cos(vw)], R = [T[0] + 0.7 * L * Math.sin(va), yY - 0.7 * L * Math.cos(va)];
          t += S2(A, T, 'data-roll="in"') + S2(T, W, 'data-roll="bruten"') + S2(T, R, 'data-roll="reflekterad"', 'fig-ljus-svag');
          t += vinkelBage(T[0], yY, 40, -90 * GR, Math.atan2(A[1] - yY, A[0] - T[0]), `data-vinkel="in" data-grader="${v}"`) + vinkelBage(T[0], yY, 40, 90 * GR, Math.atan2(W[1] - yY, W[0] - T[0]), `data-vinkel="bruten" data-grader="${f(vw / GR)}"`);
          t += ledare(T[0] - 22, yY - 46, x0 + 24, yY - 60) + LT(x0 + 4, yY - 66, 'infallsvinkel', 'fig-vanster');
          t += ledare(T[0] + 16, yY + 44, x0 + 150, yY + 76) + LT(x0 + 112, yY + 96, 'brytningsvinkel', 'fig-mitt');
          t += LT(x0 + 214, yY - 82, 'reflekterat', 'fig-hoger') + LT(x0 + 214, yY - 56, 'ljus', 'fig-hoger');
        } else { const W = [T[0] - L * Math.sin(vw), yY + L * Math.cos(vw)], A = [T[0] + L * Math.sin(va), yY - L * Math.cos(va)];
          t += S2(W, T, 'data-roll="in"') + S2(T, A, 'data-roll="bruten"');
          t += vinkelBage(T[0], yY, 40, 90 * GR, Math.atan2(W[1] - yY, W[0] - T[0]), `data-vinkel="in" data-grader="${f(vw / GR)}"`) + vinkelBage(T[0], yY, 40, -90 * GR, Math.atan2(A[1] - yY, A[0] - T[0]), `data-vinkel="bruten" data-grader="${v}"`);
          t += LT(x0 + 214, yY - 82, 'normal', 'fig-hoger fig-normal-text').replace(`x="${x0 + 214}"`, `x="${x0 + 104}"`).replace('fig-hoger', 'fig-hoger');
        }
        return t + '</g>'; };
      s += `<rect class="fig-ljus-vatten" x="0" y="${yY}" width="${B}" height="${120}"/><line class="fig-ljus-yta" x1="0" y1="${yY}" x2="${B}" y2="${yY}"/><line class="fig-ljud-skilje" x1="${B / 2}" y1="10" x2="${B / 2}" y2="${yY + 112}"/>`;
      s += panel(0, true) + panel(220, false);
      s += LT(8, yY - 12, 'luft', 'fig-vanster') + LT(8, yY + 30, 'vatten', 'fig-vanster');
      s += LT(330, 22, 'vatten → luft', 'fig-mitt') + LT(110, 22, 'luft → vatten', 'fig-mitt');
      H = yY + 120;
      beskr = 'Brytning i två fall sida vid sida. Till vänster, luft till vatten: en stråle snett uppifrån bryts mot normalen i vattnet, och en svag reflekterad stråle går uppåt åt höger. Till höger, vatten till luft: en stråle snett nedifrån bryts från normalen i luften. Normalerna är streckade.';
    } else if (lage === 'penna-steg') {
      // III C3: två strålar från spetsen under vattnet bryts från normalen vid ytan och når pupillens övre och nedre kant.
      // Varje stråle räknas (Fermat: den kortaste tiden genom ytan); förlängda bakåt möts de i en punkt högre upp.
      const yY = 150, yB = 274, Sp = [132, 250], In = [182, yY], E = ogaStort(352, 40, 32, -1, 20, 'ogat');
      const genomYta = (P, Q) => { let b = null; for (let x = Math.min(P[0], Q[0]); x <= Math.max(P[0], Q[0]); x += 0.02) { const t = N3 * Math.hypot(x - P[0], yY - P[1]) + Math.hypot(Q[0] - x, Q[1] - yY); if (!b || t < b[0]) b = [t, x]; } return [b[1], yY]; };
      s += `<rect class="fig-ljus-vatten" x="120" y="${yY}" width="120" height="${yB - yY}"/><path class="fig-ljus-glaset" d="M120 ${yY - 50} L120 ${yB} L240 ${yB} L240 ${yY - 50}"/><line class="fig-ljus-yta" x1="120" y1="${yY}" x2="240" y2="${yY}"/>`;
      const S1 = genomYta(Sp, E.pT), S3 = genomYta(Sp, E.pB), dA = enh(S1[0] - E.pT[0], S1[1] - E.pT[1]), dB = enh(S3[0] - E.pB[0], S3[1] - E.pB[1]), A = skarning(S1, dA, S3, dB);
      // pennan: verklig del heldragen, den skenbara delen under ytan ljus och streckad (från där den går in i vattnet till den skenbara spetsen)
      const upp = [In[0] + (In[0] - Sp[0]) * 0.75, In[1] + (In[1] - Sp[1]) * 0.75];
      s += `<line class="fig-ljus-penna" data-del="verklig" x1="${f(upp[0])}" y1="${f(upp[1])}" x2="${Sp[0]}" y2="${Sp[1]}"/>`;
      s += `<line class="fig-ljus-penna fig-ljus-skenpenna" data-del="skenbar" x1="${In[0]}" y1="${yY}" x2="${f(A[0])}" y2="${f(A[1])}"/>`;
      [[S1, E.pT, 'ovre'], [S3, E.pB, 'nedre']].forEach(([Sx, pp, k]) => { s += S2(Sp, Sx, `data-roll="i-vattnet" data-kant="${k}"`, 'fig-ljus-tunn', k === 'ovre') + S2(Sx, pp, `data-roll="i-luften" data-kant="${k}"`, 'fig-ljus-tunn', k === 'ovre') +
        SB(Sx, A, `data-kant="${k}"`) + NL([Sx[0], yY - 30], [Sx[0], yY + 30], 'data-normal=""'); });
      s += `<circle class="fig-ljus-spets-punkt" data-spets="verklig" cx="${Sp[0]}" cy="${Sp[1]}" r="3.4"/><circle class="fig-ljus-spets-punkt fig-ljus-bild" data-spets="skenbar" cx="${f(A[0])}" cy="${f(A[1])}" r="3.4"/>` + E.s;
      s += borjaHar(8, 184, 'fig-vanster') + steg(1, 20, 208, ['två strålar', 'från spetsen'], 1);
      s += steg(2, 252, 176, ['bryts från', 'normalen'], 1);
      s += steg(3, 300, 128, ['når pupillens kanter'], -1);
      s += steg(4, 252, 236, ['spetsen ser ut', 'att ligga högre'], 1);
      s += steg(5, 20, 92, ['pennan ser', 'bruten ut'], 1);
      H = yB + 12; nSteg = 5;
      beskr = 'Pennan i vattenglaset i fem steg, sedd från sidan. 1: två strålar går från pennans spets under vattnet upp mot ytan. 2: vid ytan bryts båda från normalen. 3: strålarna når pupillens övre och nedre kant i ett stort öga. ' +
        '4: förlängda rakt bakåt, streckat, möts strålarna i en punkt högre upp, där spetsen ser ut att ligga. 5: pennan ser bruten ut vid vattenytan. Den verkliga pennan är heldragen, den skenbara delen ljus och streckad.';
    } else if (lage === 'fisk') {
      // III C4: två strålar från fiskens nos bryts vid ytan och når pupillens kanter; förlängda bakåt möts de vid den skenbara
      // fisken, högre upp och närmare ytan (Fermat, n = 4/3)
      struktur = true;
      const yY = 118, E = ogaStort(70, 52, 30, 1, 18, 'ogat'), N = [300, 228];
      const genomYta = (P, Q) => { let b = null; for (let x = Math.min(P[0], Q[0]); x <= Math.max(P[0], Q[0]); x += 0.02) { const t = N3 * Math.hypot(x - P[0], yY - P[1]) + Math.hypot(Q[0] - x, Q[1] - yY); if (!b || t < b[0]) b = [t, x]; } return [b[1], yY]; };
      s += `<rect class="fig-ljus-vatten" x="0" y="${yY}" width="${B}" height="${150}"/><line class="fig-ljus-yta" x1="120" y1="${yY}" x2="${B}" y2="${yY}"/>`;
      s += `<rect class="fig-ljus-brygga" x="0" y="${yY - 10}" width="124" height="12"/><line class="fig-ljus-stolpe" x1="20" y1="${yY}" x2="20" y2="262"/><line class="fig-ljus-stolpe" x1="104" y1="${yY}" x2="104" y2="262"/>`;
      const fisk = (nx, ny, k, data) => `<g class="fig-ljus-fisk ${k}" ${data}><path d="M${f(nx)} ${f(ny)} Q${f(nx + 26)} ${f(ny - 15)} ${f(nx + 50)} ${f(ny)} Q${f(nx + 26)} ${f(ny + 15)} ${f(nx)} ${f(ny)} Z M${f(nx + 48)} ${f(ny)} L${f(nx + 64)} ${f(ny - 10)} L${f(nx + 64)} ${f(ny + 10)} Z"/></g>`;
      const S1 = genomYta(N, E.pT), S3 = genomYta(N, E.pB), A = skarning(S1, enh(S1[0] - E.pT[0], S1[1] - E.pT[1]), S3, enh(S3[0] - E.pB[0], S3[1] - E.pB[1]));
      s += fisk(N[0], N[1], '', `data-fisk="verklig" data-x="${N[0]}" data-y="${N[1]}"`) + fisk(A[0], A[1], 'fig-ljus-bild', `data-fisk="skenbar" data-x="${f(A[0])}" data-y="${f(A[1])}"`);
      [[S1, E.pT, 'ovre'], [S3, E.pB, 'nedre']].forEach(([Sx, pp, k]) => { s += S2(N, Sx, `data-roll="i-vattnet" data-kant="${k}"`, 'fig-ljus-tunn', k === 'ovre') + S2(Sx, pp, `data-roll="i-luften" data-kant="${k}"`, 'fig-ljus-tunn', k === 'ovre') +
        SB(Sx, A, `data-kant="${k}"`) + NL([Sx[0], yY - 26], [Sx[0], yY + 26], 'data-normal=""'); });
      s += E.s + LT(30, 98, 'personen på bryggan', 'fig-vanster').replace('personen på bryggan', 'på bryggan');
      s += ledare(N[0] + 40, N[1] + 12, 360, 254) + LT(366, 260, 'verklig fisk', 'fig-vanster').replace('x="366"', 'x="330"');
      s += ledare(A[0] + 40, A[1] - 10, 366, 140) + LT(B - 4, 142, 'skenbar fisk', 'fig-hoger');
      H = 270;
      beskr = 'En person på en brygga tittar snett ned i vattnet, sett från sidan. Två strålar från fiskens nos bryts vid ytan och når pupillens övre och nedre kant. Förlängda streckat bakåt möts de vid en skenbar fisk som ligger högre upp och närmare ytan än den verkliga.';
    } else if (lage === 'glasskiva') {
      // III C5: en stråle genom en tjock glasskiva (n = 1,5): mot normalen in, lika mycket från normalen ut, parallell förskjuten
      struktur = true;
      const y1 = 104, y2 = 176, v = 52 * GR, d0 = [Math.sin(v), Math.cos(v)], dg = bryt3(d0, [0, -1], 1, NG), d3 = bryt3(dg, [0, -1], NG, 1);
      const P1 = [150, y1], P2 = [P1[0] + (y2 - y1) * dg[0] / dg[1], y2], A = [P1[0] - 110 * d0[0], y1 - 110 * d0[1]];
      s += `<rect class="fig-ljus-glas" x="20" y="${y1}" width="${B - 40}" height="${y2 - y1}"/>`;
      s += S2(A, P1, 'data-roll="in"') + S2(P1, P2, 'data-roll="i-glaset"') + S2(P2, [P2[0] + 110 * d3[0], P2[1] + 110 * d3[1]], 'data-roll="ut"');
      s += SB(P1, [P1[0] + 170 * d0[0], P1[1] + 170 * d0[1]], 'data-roll="forlangning"');
      s += NL([P1[0], y1 - 44], [P1[0], y1 + 30], 'data-normal=""') + NL([P2[0], y2 - 30], [P2[0], y2 + 44], 'data-normal=""');
      s += LT(B - 26, y1 + 44, 'glas', 'fig-hoger') + LT(372, 286 - 12, 'förskjutningen', 'fig-hoger').replace('x="372"', 'x="430"');
      s += ledare(P2[0] + 70 * d3[0] + 10, P2[1] + 70 * d3[1] + 8, 360, 256);
      H = 286;
      beskr = 'En stråle genom en tjock glasskiva. Strålen kommer snett in, bryts mot normalen i glaset och lika mycket från normalen när den går ut, och fortsätter parallellt med den inkommande strålen. Den inkommande strålens förlängning är streckad och visar förskjutningen. Normalerna är streckade.';
    } else if (lage === 'pool') {
      // III C6: fem lampor på botten, allt snettare: 0°, 25°, 40°, gränsvinkeln (48,6°: brytningsvinkeln 90°) och 54° (totalreflektion).
      // En svag reflekterad stråle i steg 2–4. Normalerna streckade.
      const yY = 74, yB = 152, gv = Math.asin(1 / N3) / GR, V = [0, 25, 40, gv, 54], XL = [26, 84, 150, 226, 288];
      s += `<rect class="fig-ljus-vatten" x="0" y="${yY}" width="${B}" height="${yB - yY}"/><line class="fig-ljus-yta" x1="0" y1="${yY}" x2="${B}" y2="${yY}"/><line class="fig-bord" x1="0" y1="${yB}" x2="${B}" y2="${yB}"/>`;
      V.forEach((v, i) => { const L = [XL[i], yB - 6], d = [Math.sin(v * GR), -Math.cos(v * GR)], T = [L[0] + (L[1] - yY) * d[0] / -d[1], yY], ut = bryt3(d, [0, 1], N3, 1), r = spegla(d, [0, 1]);
        let t = `<g class="fig-ljus-panel" data-panel="${i + 1}" data-vinkel="${f(v)}">` + NL([T[0], yY - 40], [T[0], yY + 40], 'data-normal=""') + S2(L, T, 'data-roll="in"');
        if (i === 3) t += S2(T, [T[0] + 62, yY], 'data-roll="ut"');
        else if (ut) t += S2(T, [T[0] + 64 * ut[0], T[1] + 64 * ut[1]], 'data-roll="ut"');
        if (i >= 1 && i <= 3) t += S2(T, [T[0] + 40 * r[0], T[1] + 40 * r[1]], 'data-roll="reflekterad"', 'fig-ljus-svag');
        if (i === 4) { const l = Math.min((yB - yY) / r[1], (B - 2 - T[0]) / r[0]); t += S2(T, [T[0] + l * r[0], T[1] + l * r[1]], 'data-roll="reflekterad"'); }
        s += t + `<circle class="fig-ljus-poollampa" cx="${L[0]}" cy="${yB - 3}" r="6"/></g>`; });
      s += borjaHar(8, 214, 'fig-vanster') + steg(1, XL[0], 176, ['rakt ut'], 1) + steg(3, XL[2], 176, ['bryts mer'], 1) + steg(5, XL[4], 176, ['totalreflektion'], 1);
      s += steg(2, XL[1] + 12, 228, ['bryts från normalen'], 1) + steg(4, XL[3] - 6, 268, ['ca 49°: längs ytan'], 1).replace(/x="238"/, 'x="238"');
      H = 286; nSteg = 5;
      beskr = 'Fem lampor på botten av en pool, från vänster till höger allt snettare. 1: rakt upp går strålen rakt ut. 2: snett bryts strålen från normalen. 3: ännu snettare bryts den mer. 4: vid infallsvinkeln ca 49° är brytningsvinkeln 90°, och strålen går längs ytan. ' +
        '5: vid mer än 49° reflekteras allt ljus tillbaka ned i vattnet, totalreflektion. En svag reflekterad stråle finns också i steg 2–4. Normalerna är streckade.';
    } else if (lage === 'fiber') {
      // III C7: en måttligt böjd fiber (cirkelbåge) med kärna och mantel; strålen totalreflekteras mot kärnans gräns hela vägen,
      // räknad med reflektionslagen mot de krökta gränserna. Infallsvinklarna (i data) är större än gränsvinkeln 70°
      // (kärna n = 1,5, mantel n = 1,41).
      struktur = true;
      const C = [220, 342], Ri = 266, Ru = 290, Mi = 258, Mu = 298, a0 = -140 * GR, a1 = -40 * GR;
      const pt = (r, a) => f(C[0] + r * Math.cos(a)) + ' ' + f(C[1] + r * Math.sin(a));
      const band = (ru, ri, k) => `<path class="${k}" d="M${pt(ru, a0)} A${ru} ${ru} 0 0 1 ${pt(ru, a1)} L${pt(ri, a1)} A${ri} ${ri} 0 0 0 ${pt(ri, a0)} Z"/>`;
      s += band(Mu, Mi, 'fig-ljus-mantel') + band(Ru, Ri, 'fig-ljus-karna');
      const rIn = (Ri + Ru) / 2, tg = a => [-Math.sin(a), Math.cos(a)], vr = (v, g) => [v[0] * Math.cos(g) - v[1] * Math.sin(g), v[0] * Math.sin(g) + v[1] * Math.cos(g)];
      let p = [C[0] + rIn * Math.cos(a0), C[1] + rIn * Math.sin(a0)], d = vr(tg(a0), -11 * GR); const inV = [];
      s += S2([p[0] - 44 * d[0], p[1] - 44 * d[1]], p, 'data-roll="in"');
      const traffa = r => { const ox = p[0] - C[0], oy = p[1] - C[1], b = ox * d[0] + oy * d[1], c = ox * ox + oy * oy - r * r, D = b * b - c; if (D < 0) return null; const t = [-b - Math.sqrt(D), -b + Math.sqrt(D)].filter(x => x > 0.5); return t.length ? Math.min(...t) : null; };
      for (let k = 0; k < 20; k++) { const t = [traffa(Ru), traffa(Ri)].filter(x => x != null).sort((a, b) => a - b)[0], q = [p[0] + t * d[0], p[1] + t * d[1]];
        if (Math.atan2(q[1] - C[1], q[0] - C[0]) > a1) { const e = [Math.cos(a1), Math.sin(a1)], q2 = skarning(p, d, C, e);
          s += S2(p, q2, 'data-roll="i-karnan"', 'fig-ljus-tunn', false) + S2(q2, [q2[0] + 40 * d[0], q2[1] + 40 * d[1]], 'data-roll="ut"'); break; }
        const n = enh(q[0] - C[0], q[1] - C[1]), vin = Math.acos(Math.abs(skal(d, n))) / GR; inV.push(vin);
        s += S2(p, q, `data-roll="i-karnan" data-infall="${f(vin)}"`, 'fig-ljus-tunn', k % 2 === 0); d = spegla(d, n); p = q; }
      s += `<g class="fig-ljus-fiberdata" data-gransvinkel="70" data-infallsvinklar="${inV.map(v => f(v)).join(',')}"></g>`;
      s += ledare(C[0] - 40, C[1] - rIn + 4, 150, 120) + LT(150, 138, 'kärna', 'fig-mitt');
      s += ledare(C[0] - 210, C[1] - Mu * 0.64 - 4, 40, 40) + LT(16, 30, 'mantel', 'fig-vanster');
      s += ledare(C[0] + 150, C[1] - Ru * 0.83 + 2, 330, 22) + LT(B - 4, 22, 'totalreflektion', 'fig-hoger');
      H = 206;
      beskr = 'Ljus i en optisk fiber: en måttligt böjd glastråd i genomskärning med kärna och mantel. En stråle går in i ena änden och totalreflekteras i sicksack mot gränsen mellan kärnan och manteln hela vägen till andra änden.';
    } else if (lage === 'hagring') {
      // III C8: strålen från himlen böjs gradvis uppåt i en jämn båge (en parabel – ingen knäck) och når ögat; ögat förlänger
      // den rakt bakåt (längs tangenten), och himlen syns som en blank fläck på vägen
      const yV = 232, xm = 236, yL = 224, P0 = [18, 44], c = (yL - P0[1]) / ((xm - P0[0]) * (xm - P0[0])), Y = x => yL - c * (x - xm) * (x - xm), O = [406, Y(406)];
      [[0, 'fig-ljus-skikt1'], [1, 'fig-ljus-skikt2'], [2, 'fig-ljus-skikt3'], [3, 'fig-ljus-skikt4']].forEach(([i, k]) => { s += `<rect class="${k}" x="0" y="${yV - 64 + i * 16}" width="${B}" height="16"/>`; });
      s += `<rect class="fig-ljus-asfalt" x="0" y="${yV}" width="${B}" height="12"/>`;
      const pts = []; for (let x = P0[0]; x <= O[0] + 0.01; x += 2) pts.push([x, Y(x)]);
      s += `<polyline class="fig-ljus-strale fig-ljus-bana" data-roll="bana" points="${pts.map(p => f(p[0]) + ',' + f(p[1])).join(' ')}"/>`;
      [0.18, 0.62, 0.9].forEach(t => { const i = Math.round(t * (pts.length - 1)); s += stralSpets(pts[i - 1][0], pts[i - 1][1], pts[i + 1][0], pts[i + 1][1], '', 0.5); });
      const dO = enh(1, -2 * c * (O[0] - xm)), F = vidY(O, dO, yV);
      s += SB(O, F, 'data-roll="forlangning"') + `<ellipse class="fig-ljus-blank" data-x="${f(F[0])}" cx="${f(F[0])}" cy="${yV + 2}" rx="26" ry="4"/>`;
      s += `<g class="fig-ljus-bil3"><rect x="${O[0] - 4}" y="${O[1] - 10}" width="36" height="${yV - O[1] + 6}" rx="8"/></g><circle class="fig-ljus-ogpunkt" data-oga="bilist" cx="${f(O[0])}" cy="${f(O[1])}" r="2.6"/>`;
      s += borjaHar(58, 20, 'fig-vanster') + steg(1, 70, 44, ['ljus från himlen'], 1);
      s += steg(2, 26, 152, ['varmast närmast', 'asfalten'], 1);
      s += steg(3, 236, 206, ['böjs uppåt'], 1);
      s += steg(4, 386, 84, ['bilistens', 'öga'], -1);
      s += steg(5, 290, 150, ['himlen syns', 'på vägen'], 1);
      H = 252; nSteg = 5;
      beskr = 'En hägring på en varm väg i fem steg, sedd från sidan. 1: ljus från himlen går snett nedåt mot vägen långt fram. 2: närmast asfalten är luften varmast, markerad med allt ljusare skikt. 3: strålen böjs gradvis uppåt i en jämn båge. ' +
        '4: strålen når bilistens öga. 5: ögat förlänger strålen rakt bakåt, streckat, och himlen syns som en blank fläck på vägen.';
    } else if (lage === 'diamant') {
      // III C9: diamant (n = 2,42, gränsvinkel 24,4°) i genomskärning. Ljuset in genom den plana toppen (bryts), totalreflekteras mot
      // två sneda nedre ytor och går ut genom toppen. Strålen räknas; infallsvinklarna mot de sneda ytorna skrivs i data.
      const yT = 70, yG = 104, xL = 70, xR = 370, cx = 220, yC = yG + 150 * Math.tan(44 * GR), tL = 150, tR = 290;
      s += `<path class="fig-ljus-diamant" d="M${tL} ${yT} L${tR} ${yT} L${xR} ${yG} L${cx} ${f(yC)} L${xL} ${yG} Z"/>`;
      const v0 = 8 * GR, d0 = [Math.sin(v0), Math.cos(v0)], P0 = [252, yT], A0 = [P0[0] - 60 * d0[0], yT - 60 * d0[1]];
      let d = bryt3(d0, [0, -1], 1, ND); s += S2(A0, P0, 'data-roll="in"');
      const ytor = [[[xR, yG], [cx, yC]], [[xL, yG], [cx, yC]]]; let p = P0; const vin = [];
      ytor.forEach(([a, b], i) => { const e = enh(b[0] - a[0], b[1] - a[1]), q = skarning(p, d, a, e); let n = [-e[1], e[0]]; if (skal(n, d) > 0) n = [-n[0], -n[1]];
        const v = Math.acos(-skal(d, n)) / GR; vin.push(v);
        s += S2(p, q, `data-roll="i-diamanten" data-yta="${i + 1}" data-infall="${f(v)}"`, 'fig-ljus-tunn', i === 0) + NL(q, [q[0] + 28 * n[0], q[1] + 28 * n[1]], 'data-normal=""');
        d = spegla(d, n); p = q; });
      const q = vidY(p, d, yT), ut = bryt3(d, [0, 1], ND, 1);
      s += S2(p, q, 'data-roll="i-diamanten" data-yta="ut"', 'fig-ljus-tunn') + S2(q, [q[0] + 50 * ut[0], q[1] + 50 * ut[1]], 'data-roll="ut"') + ogaFig(q[0] + 58 * ut[0] - 4, q[1] + 58 * ut[1], 1).replace('<g class="fig-oga"', '<g class="fig-oga" data-betraktare=""');
      s += `<g data-ut-x="${f(q[0])}" data-tL="${tL}" data-tR="${tR}" data-infall="${vin.map(v => f(v)).join(',')}"></g>`;
      s += borjaHar(306, 60, 'fig-vanster') + steg(1, 290, 24, ['in genom toppen'], 1);
      s += steg(2, 390, 214, ['totalreflektion'], -1) + steg(3, 64, 190, ['och igen'], 1) + steg(4, 26, 30, ['ut mot ögat'], 1);
      H = 268; nSteg = 4;
      beskr = 'En slipad diamant i genomskärning i fyra steg. 1: ljus kommer in genom den plana toppen och bryts. 2: strålen träffar en av de sneda nedre ytorna med större infallsvinkel än 24° och totalreflekteras. ' +
        '3: strålen träffar den motsatta sneda ytan och totalreflekteras igen. 4: strålen går ut genom toppen mot betraktarens öga.';
    } else if (lage === 'prisma-vander') {
      // III C10: rätvinkligt prisma (n = 1,5, gränsvinkel 41,8°) med den långa sidan lodrät. Två vågräta strålar in vinkelrätt,
      // totalreflektion mot båda korta sidorna med exakt 45°, ut åt samma håll – den övre har blivit den nedre.
      const xl = 160, yo = 60, yu = 236, xs = xl + (yu - yo) / 2, ym = (yo + yu) / 2;
      s += `<path class="fig-ljus-prisma" d="M${xl} ${yo} L${xs} ${ym} L${xl} ${yu} Z"/>`;
      [['ovre', ym - 34], ['nedre', ym - 14]].forEach(([k, y]) => { const P1 = [xs - (ym - y), y], P2 = [P1[0], ym + (ym - y)];
        s += S2([20, y], [xl, y], `data-roll="in" data-stråle="${k}"`.replace('stråle', 'strale'), '', k === 'ovre') + S2([xl, y], P1, `data-roll="i-prismat" data-strale="${k}"`, '', false) + S2(P1, P2, `data-roll="ned" data-strale="${k}"`, '', k === 'ovre') +
          S2(P2, [xl, P2[1]], `data-roll="tillbaka" data-strale="${k}"`, '', false) + S2([xl, P2[1]], [20, P2[1]], `data-roll="ut" data-strale="${k}"`, '', k === 'ovre');
        if (k === 'ovre') s += NL(P1, [P1[0] - 30 / Math.SQRT2, P1[1] + 30 / Math.SQRT2], 'data-normal=""') + NL(P2, [P2[0] - 30 / Math.SQRT2, P2[1] - 30 / Math.SQRT2], 'data-normal=""'); });
      s += borjaHar(6, 26, 'fig-vanster') + steg(1, 24, 50, ['in genom den långa sidan'], 1);
      s += steg(2, xs + 22, ym - 50, ['totalreflektion,', 'infallsvinkel 45°'], 1) + steg(3, xs + 22, ym + 44, ['och igen'], 1) + steg(4, 24, 222, ['tillbaka: den övre', 'är nu den nedre'], 1);
      H = 262; nSteg = 4;
      beskr = 'Ett rätvinkligt prisma i fyra steg. 1: två parallella strålar, en övre och en nedre, går rakt in genom prismats långa sida. 2: de totalreflekteras mot den första korta sidan, med infallsvinkeln 45°. 3: de totalreflekteras mot den andra korta sidan. ' +
        '4: de går ut genom den långa sidan tillbaka åt samma håll, och den övre strålen har blivit den nedre.';
    } else if (lage === 'linskant') {
      // III D2: förstorad detalj av en konvex lins (n = 1,5) – två riktiga brytningar: mot normalen in, från normalen ut;
      // båda böjer strålen in mot axeln. Ytorna är cirkelbågar, normalerna går genom bågarnas medelpunkter.
      const yA = 200, R = 200, C1 = [330, yA], C2 = [-10, yA], h = 84, y0 = yA - h;
      const xF = y => C1[0] - Math.sqrt(R * R - (y - yA) * (y - yA)), xB = y => C2[0] + Math.sqrt(R * R - (y - yA) * (y - yA)), hk = Math.sqrt(R * R - 170 * 170);
      let lins = `M${f(xF(yA - hk))} ${f(yA - hk)}`; for (let y = yA - hk; y <= yA + 0.01; y += 3) lins += ` L${f(xF(y))} ${f(y)}`;
      for (let y = yA; y >= yA - hk - 0.01; y -= 3) lins += ` L${f(xB(y))} ${f(y)}`;
      s += `<path class="fig-ljus-lins" data-lins="konvex-detalj" d="${lins} Z"/>` + axel3(8, B - 8, yA);
      const P1 = [xF(y0), y0], n1 = enh(P1[0] - C1[0], P1[1] - C1[1]), d1 = bryt3([1, 0], n1, 1, NG);
      const ox = P1[0] - C2[0], oy = P1[1] - C2[1], bb = ox * d1[0] + oy * d1[1], t = -bb + Math.sqrt(bb * bb - (ox * ox + oy * oy - R * R)), P2 = [P1[0] + t * d1[0], P1[1] + t * d1[1]];
      const n2 = enh(C2[0] - P2[0], C2[1] - P2[1]), d2 = bryt3(d1, n2, NG, 1), ut = vidY(P2, d2, yA - 6);
      s += S2([10, y0], P1, 'data-roll="in"') + S2(P1, P2, 'data-roll="i-glaset"') + S2(P2, ut, 'data-roll="ut"');
      s += NL([P1[0] - 46 * n1[0], P1[1] - 46 * n1[1]], [P1[0] + 40 * n1[0], P1[1] + 40 * n1[1]], 'data-normal="in"') + NL([P2[0] + 46 * n2[0], P2[1] + 46 * n2[1]], [P2[0] - 40 * n2[0], P2[1] - 40 * n2[1]], 'data-normal="ut"');
      s += `<g class="fig-ljus-linsdata" data-n="${NG}" data-c1="${C1.join(',')}" data-c2="${C2.join(',')}" data-r="${R}"></g>` + LT(B - 8, yA - 10, 'optisk axel', 'fig-hoger');
      s += borjaHar(8, 66, 'fig-vanster') + steg(1, 20, 90, ['parallell med axeln'], 1);
      s += steg(2, 52, 150, ['mot normalen in'], 1);
      s += steg(3, 260, 70, ['från normalen ut'], 1);
      s += steg(4, 300, 146, ['in mot axeln'], 1);
      H = yA + 12; nSteg = 4;
      beskr = 'En förstorad detalj av kanten på en konvex lins i fyra steg. 1: en stråle parallell med den optiska axeln träffar linsens framsida nära kanten. 2: strålen bryts mot normalen när den går in i glaset. 3: strålen bryts från normalen när den går ut ur glaset. ' +
        '4: båda brytningarna har böjt strålen åt samma håll, in mot axeln. Normalerna är streckade i båda träffpunkterna.';
    } else if (lage === 'linstyper') {
      // III D1: brytningen förenklad i linsens mittlinje. Konvex: parallella strålar samlas i F; konkav: de sprids, och de
      // streckade förlängningarna går till F på den sida ljuset kommer från.
      struktur = true;
      const yc = 112, H5 = [-44, -22, 0, 22, 44];
      const konvex = (xl, fb) => { const F = [xl + fb, yc]; let t = `<g class="fig-ljus-linstyp" data-typ="konvex" data-lins="${xl}" data-f="${F[0]},${yc}">` + lins3(xl, yc, 56, 'konvex');
        H5.forEach(h => { const L = [xl, yc + h], d = enh(F[0] - L[0], F[1] - L[1]); t += S2([8, yc + h], L, `data-roll="in"`, 'fig-ljus-tunn') + S2(L, [L[0] + d[0] * (fb + 36) / d[0], L[1] + d[1] * (fb + 36) / d[0]], 'data-roll="ut"', 'fig-ljus-tunn'); });
        t += fPunkt(xl - fb, yc, 'F') + fPunkt(F[0], yc, 'F');
        t += `<g data-matt="brannvidd"><line class="fig-ledare" x1="${xl}" y1="${yc + 82}" x2="${F[0]}" y2="${yc + 82}"/><line class="fig-ledare" x1="${xl}" y1="${yc + 76}" x2="${xl}" y2="${yc + 88}"/><line class="fig-ledare" x1="${F[0]}" y1="${yc + 76}" x2="${F[0]}" y2="${yc + 88}"/></g>` + LT((xl + F[0]) / 2, yc + 106, 'brännvidd', 'fig-mitt');
        return t + '</g>'; };
      const konkav = (xl, fb) => { const F = [xl - fb, yc]; let t = `<g class="fig-ljus-linstyp" data-typ="konkav" data-lins="${xl}" data-f="${F[0]},${yc}">` + lins3(xl, yc, 56, 'konkav');
        H5.forEach(h => { const L = [xl, yc + h], d = enh(L[0] - F[0], L[1] - F[1]); t += S2([xl - 92, yc + h], L, 'data-roll="in"', 'fig-ljus-tunn') + S2(L, [L[0] + 70 * d[0], L[1] + 70 * d[1]], 'data-roll="ut"', 'fig-ljus-tunn'); if (h) t += SB(L, F, `data-h="${h}"`); });
        return t + fPunkt(F[0], yc, 'F') + '</g>'; };
      s += axel3(4, B - 4, yc) + konvex(104, 70) + konkav(338, 64);
      s += LT(56, 24, 'konvex lins', 'fig-mitt') + LT(338, 24, 'konkav lins', 'fig-mitt') + LT(B - 4, yc + 106, 'brännpunkt F', 'fig-hoger');
      H = yc + 118;
      beskr = 'En konvex och en konkav lins sida vid sida, med den optiska axeln streckad. Till vänster går fem parallella strålar genom en konvex lins och samlas i brännpunkten F; F är markerad på båda sidor, och brännvidden är utsatt. ' +
        'Till höger går fem parallella strålar genom en konkav lins och sprids; förlängda streckat bakåt går de till brännpunkten F på den sida ljuset kommer från. Brytningen är ritad förenklat i linsens mitt.';
    } else if (lage === 'verklig-bild') {
      // III D3: ljuset längre bort än F; strålen parallell med axeln bryts genom F, strålen genom mitten går rakt; de korsar
      // varandra bakom linsen, nedanför axeln – där står papperet, och ljuset syns upp och ned (1/a + 1/b = 1/f)
      const yc = 150, xl = 218, fb = 60, a = 110, h = 50, b = 1 / (1 / fb - 1 / a), hb = -h * b / a, xo = xl - a, xb = xl + b, T = [xo, yc - h], Bt = [xb, yc - hb];
      const ljus3 = (x, yTopp, k = '', data = '') => { const up = yTopp < yc, hh = Math.abs(yc - yTopp), sg = up ? 1 : -1;
        return `<g class="fig-ljus-stearin ${k}" ${data}><rect x="${x - 7}" y="${f(Math.min(yc, yc - sg * (hh - 12)))}" width="14" height="${f(hh - 12)}"/><path class="fig-ljus-laga" d="M${x} ${f(yTopp)} Q${x + 7} ${f(yTopp + sg * 8)} ${x} ${f(yTopp + sg * 13)} Q${x - 7} ${f(yTopp + sg * 8)} ${x} ${f(yTopp)} Z"/></g>`; };
      s += axel3(6, B - 6, yc) + lins3(xl, yc, 70, 'konvex') + fPunkt(xl - fb, yc, 'F') + fPunkt(xl + fb, yc, 'F');
      s += `<rect class="fig-ljus-papper3" data-x="${f(xb)}" x="${f(xb - 1)}" y="${yc - 30}" width="8" height="${f(-hb + 50)}"/>`;
      s += ljus3(xo, T[1], '', `data-foremal="" data-x="${xo}" data-topp="${f(T[1])}"`) + ljus3(xb - 8, Bt[1], 'fig-ljus-bild', `data-bild="" data-x="${f(xb)}" data-topp="${f(Bt[1])}"`);
      const Lp = [xl, T[1]], dP = enh(xl + fb - Lp[0], yc - Lp[1]);
      s += S2(T, Lp, 'data-roll="parallell"') + S2(Lp, [Bt[0] + 30 * dP[0], Bt[1] + 30 * dP[1]], 'data-roll="genom-f"');
      const dM = enh(Bt[0] - T[0], Bt[1] - T[1]); s += S2(T, [Bt[0] + 30 * dM[0], Bt[1] + 30 * dM[1]], 'data-roll="mitten"');
      s += borjaHar(8, 40, 'fig-vanster') + steg(1, 20, 64, ['bortom F'], 1);
      s += steg(2, 150, 26, ['parallellt, sedan genom F'], 1);
      s += steg(3, 20, 214, ['rakt genom mitten'], 1);
      s += steg(4, 300, 248, ['korsar varandra'], -1);
      s += steg(5, 400, 60, ['upp och', 'ned på', 'papperet'], 0);
      H = 270; nSteg = 5;
      beskr = 'En verklig bild med en konvex lins i fem steg. 1: ett ljus står till vänster om linsen, längre bort än brännpunkten. 2: en stråle från lågans topp går parallellt med axeln och bryts genom brännpunkten F på andra sidan. 3: en stråle från lågans topp går rakt genom linsens mitt. ' +
        '4: strålarna korsar varandra till höger om linsen, nedanför axeln. 5: där står ett papper, och på det syns ljuset upp och ned. Den optiska axeln är streckad och F markerad på båda sidor. Brytningen är ritad förenklat i linsens mitt.';
    } else if (lage === 'tre-lagen') {
      // III D4: tre lägen ovanför varandra (f = 40): bortom 2F – liten upp och nedvänd bild nära F (kamera); mellan F och 2F –
      // stor upp och nedvänd bild långt bort (projektor); innanför F – skenbild, stor och rättvänd på samma sida (förstoringsglas)
      struktur = true;
      const xl = 214, fb = 40, ho = 14, rader = [[130, 'kamera', 44], [56, 'projektor', 130], [24, 'förstoringsglas', 240]];
      rader.forEach(([a, namn, yc], i) => { const b = 1 / (1 / fb - 1 / a), hb = -ho * b / a, xo = xl - a, xb = xl + b, T = [xo, yc - ho], Bt = [xb, yc - hb];
        let t = `<g class="fig-ljus-rad" data-rad="${namn}" data-a="${a}" data-f="${fb}" data-lins="${xl}" data-axel="${yc}">` + axel3(4, B - 4, yc) + lins3(xl, yc, 32, 'konvex');
        [-2, -1, 1, 2].forEach(k => { const x = xl + k * fb; t += `<circle class="fig-ljus-brannpunkt" data-namn="${Math.abs(k) === 2 ? '2F' : 'F'}" cx="${x}" cy="${yc}" r="2.8"/>` + LT(x, yc - 8, Math.abs(k) === 2 ? '2F' : 'F', 'fig-mitt'); });
        t += pil3(xo, yc, T[1], '', `data-foremal=""`);
        const Lp = [xl, T[1]];
        if (b > 0) { t += pil3(xb, yc, Bt[1], 'fig-ljus-bildpil', `data-bild="verklig"`);
          t += S2(T, Lp, 'data-roll="parallell"', 'fig-ljus-tunn', false) + S2(Lp, Bt, 'data-roll="genom-f"', 'fig-ljus-tunn') + S2(T, Bt, 'data-roll="mitten"', 'fig-ljus-tunn'); }
        else { t += pil3(xb, yc, Bt[1], 'fig-ljus-skenpil', `data-bild="skenbar"`);
          const dP = enh(xl + fb - Lp[0], yc - Lp[1]), dM = enh(xl - T[0], yc - T[1]);
          t += S2(T, Lp, 'data-roll="parallell"', 'fig-ljus-tunn', false) + S2(Lp, [Lp[0] + 70 * dP[0], Lp[1] + 70 * dP[1]], 'data-roll="genom-f"', 'fig-ljus-tunn') + S2(T, [xl + 70 * dM[0], yc + 70 * dM[1]], 'data-roll="mitten"', 'fig-ljus-tunn');
          t += SB(Lp, Bt, 'data-roll="forlangning"') + SB(T, Bt, 'data-roll="forlangning"'); }
        t += `<g data-bildlage="${f(xb)},${f(Bt[1])}"></g>`;
        s += t + LT(4, yc + 30, namn, 'fig-vanster fig-energi-ord') + '</g>'; });
      H = 282;
      beskr = 'Var föremålet står avgör bilden, i tre lägen ovanför varandra med F och 2F markerade på axeln. Överst står föremålet, en pil, längre bort än 2F: bilden blir liten och upp och ned nära F på andra sidan – en kamera. ' +
        'I mitten står föremålet mellan F och 2F: bilden blir stor och upp och ned långt bort – en projektor. Nederst står föremålet innanför F: ingen verklig bild, men streckade förlängningar bakåt ger en stor rättvänd skenbild på samma sida som föremålet – ett förstoringsglas.';
    } else if (lage === 'forstoringsglas') {
      // III D5: pilen mellan linsen och F. Konstruktionsstrålarna (parallell → genom F, genom mitten → rakt) bestämmer var
      // skenbilden ligger; de strålar från pilens topp som når pupillen ritas tunnare, och deras förlängningar går till samma punkt.
      const xl = 236, yc = 176, fb = 96, a = 52, h = 30, b = 1 / (1 / fb - 1 / a), hb = -h * b / a, xo = xl - a, xb = xl + b, T = [xo, yc - h], I = [xb, yc - hb];
      const E = ogaStort(404, 150, 26, -1, 16, 'ogat');
      s += axel3(6, B - 6, yc) + lins3(xl, yc, 76, 'konvex') + fPunkt(xl - fb, yc, 'F') + fPunkt(xl + fb, yc, 'F');
      s += pil3(xo, yc, T[1], '', 'data-foremal=""') + pil3(I[0], yc, I[1], 'fig-ljus-skenpil', `data-bild="skenbar"`);
      // konstruktionsstrålarna
      const Lp = [xl, T[1]], dP = enh(xl + fb - Lp[0], yc - Lp[1]), dM = enh(xl - T[0], yc - T[1]);
      s += S2(T, Lp, 'data-roll="parallell"', '', false) + S2(Lp, [Lp[0] + 120 * dP[0], Lp[1] + 120 * dP[1]], 'data-roll="genom-f"') + S2(T, [xl + 80 * dM[0], yc + 80 * dM[1]], 'data-roll="mitten"');
      s += SB(Lp, I, 'data-roll="forlangning" data-konstruktion=""') + SB([xl, yc], I, 'data-roll="forlangning" data-konstruktion=""');
      // strålarna till pupillen: efter linsen på linjen från skenbilden genom linsen till pupillens kant
      [['ovre', E.pT], ['nedre', E.pB]].forEach(([k, pp]) => { const yL = I[1] + (pp[1] - I[1]) * (xl - I[0]) / (pp[0] - I[0]);
        s += S2(T, [xl, yL], `data-roll="till-pupillen" data-kant="${k}"`, 'fig-ljus-tunn', false) + S2([xl, yL], pp, `data-roll="till-pupillen" data-kant="${k}"`, 'fig-ljus-tunn', k === 'ovre') + SB([xl, yL], I, `data-roll="pupill-forlangning" data-kant="${k}"`, 'fig-ljus-tunn'); });
      s += E.s;
      s += borjaHar(8, 260, 'fig-vanster') + steg(1, 24, 226, ['innanför F'], 1);
      s += steg(2, 250, 30, ['parallell,', 'sedan genom F'], 1);
      s += steg(3, 186, 238, ['rakt genom mitten'], 1);
      s += steg(4, 410, 200, ['sprids'], 0);
      s += steg(5, 24, 30, ['skenbilden:', 'större, rättvänd'], 1);
      s += steg(6, 404, 92, ['ögat'], -1);
      H = 272; nSteg = 6;
      beskr = 'Förstoringsglaset i sex steg. 1: en liten pil står mellan linsen och brännpunkten. 2: en stråle från pilens topp parallell med axeln bryts genom F på andra sidan. 3: en stråle från pilens topp går rakt genom linsens mitt. 4: efter linsen sprids de två strålarna. ' +
        '5: förlängda streckat bakåt möts de i en större, rättvänd pil bakom den verkliga, skenbilden. 6: ögat bakom linsen: de strålar från pilens topp som når pupillen är tunnare, och deras streckade förlängningar går till samma punkt i skenbilden. Brytningen är ritad förenklat i linsens mitt.';
    } else if (lage === 'konkav-lins') {
      // III D6: pilen framför en konkav lins: strålen parallell med axeln sprids som om den kom från F på samma sida, strålen
      // genom mitten går rakt; förlängningarna möts i en mindre rättvänd skenbild närmare linsen (1/a + 1/b = −1/f)
      struktur = true;
      const xl = 262, yc = 160, fb = 76, a = 136, h = 60, b = 1 / (-1 / fb - 1 / a), hb = -h * b / a, xo = xl - a, xb = xl + b, T = [xo, yc - h], I = [xb, yc - hb], F = [xl - fb, yc];
      s += axel3(6, B - 6, yc) + lins3(xl, yc, 76, 'konkav') + fPunkt(F[0], yc, 'F');
      s += pil3(xo, yc, T[1], '', 'data-foremal=""') + pil3(I[0], yc, I[1], 'fig-ljus-skenpil', 'data-bild="skenbar"');
      const Lp = [xl, T[1]], dP = enh(Lp[0] - F[0], Lp[1] - F[1]), dM = enh(xl - T[0], yc - T[1]);
      s += S2(T, Lp, 'data-roll="parallell"') + S2(Lp, [Lp[0] + 120 * dP[0], Lp[1] + 120 * dP[1]], 'data-roll="sprids"') + SB(Lp, F, 'data-roll="forlangning"');
      s += S2(T, [xl + 130 * dM[0], yc + 130 * dM[1]], 'data-roll="mitten"');
      s += `<g data-bildlage="${f(I[0])},${f(I[1])}" data-f="${F[0]}"></g>`;
      s += LT(xo, yc + 30, 'föremål', 'fig-mitt') + LT(xl, 24, 'konkav lins', 'fig-mitt') + ledare(I[0] - 2, I[1] + 8, 190, 228) + LT(190, 246, 'skenbild', 'fig-mitt');
      H = 262;
      beskr = 'En pil framför en konkav lins. En stråle parallell med axeln sprids ut så att den ser ut att komma från F på samma sida, och en stråle genom mitten går rakt. De streckade förlängningarna möts i en mindre, rättvänd skenbild närmare linsen än pilen. Brytningen är ritad förenklat i linsens mitt.';
    } else if (lage === 'halkamera-lins') {
      // III D7: utan lins går tre strålar från trädets topp genom olika delar av det stora hålet och träffar papperet på tre
      // ställen (suddigt); med en konvex lins (f = 45: 1/90 + 1/90) samlas de i en punkt (skarpt)
      struktur = true;
      const panel = (x0, medLins) => { const yc = 140, T = [x0 + 22, 100], xh = x0 + 112, xp = x0 + 202, hh = [-14, 0, 14];
        let t = `<g class="fig-ljus-panel" data-panel="${medLins ? 'med' : 'utan'}" data-papper="${xp}">` + trad3(T[0], T[1], 196, '', 'data-trad=""');
        t += `<path class="fig-ljus-lada" d="M${xh} ${yc - 18} L${xh} 74 L${xp + 8} 74 L${xp + 8} 214 L${xh} 214 L${xh} ${yc + 18}"/><line class="fig-ljus-papper" x1="${xp}" y1="80" x2="${xp}" y2="208"/>`;
        if (medLins) t += lins3(xh, yc, 20, 'konvex');
        const Bt = [xp, yc + (yc - T[1])];
        hh.forEach(dy => { const H_ = [xh, yc + dy], d = medLins ? enh(Bt[0] - H_[0], Bt[1] - H_[1]) : enh(H_[0] - T[0], H_[1] - T[1]), e = vidX(H_, d, xp);
          t += S2(T, H_, 'data-roll="in"', 'fig-ljus-tunn', false) + S2(H_, e, `data-roll="till-papperet" data-y="${f(e[1])}"`, 'fig-ljus-tunn'); });
        return t + LT(x0 + 112, 244, medLins ? 'med lins: skarpt' : 'utan lins: suddigt', 'fig-mitt') + '</g>'; };
      s += panel(0, false) + panel(222, true);
      H = 256;
      beskr = 'En hålkamera utan och med lins sida vid sida. Till vänster, ett stort hål: tre strålar från trädets topp går genom olika delar av hålet och träffar papperet på tre olika ställen, och bilden blir en suddig fläck. ' +
        'Till höger, samma hål med en konvex lins: de tre strålarna bryts och samlas i en punkt på papperet, och bilden blir skarp. Brytningen är ritad förenklat i linsens mitt.';
    } else if (lage === 'linsformel') {
      // III D8: räkneexemplet i skala (1 cm = 8 enheter): f = 10 cm, a = 15 cm, b = 30 cm; de två strålarna från Standard
      struktur = true;
      const k = 8, yc = 112, fb = 10 * k, a = 15 * k, b = 1 / (1 / fb - 1 / a), xo = 18, xl = xo + a, xb = xl + b, h = 30, T = [xo, yc - h], Bt = [xb, yc + h * b / a];
      const ljus3 = (x, yTopp, kl = '', data = '') => { const up = yTopp < yc, hh = Math.abs(yc - yTopp), sg = up ? 1 : -1;
        return `<g class="fig-ljus-stearin ${kl}" ${data}><rect x="${x - 6}" y="${f(Math.min(yc, yc - sg * (hh - 11)))}" width="12" height="${f(hh - 11)}"/><path class="fig-ljus-laga" d="M${x} ${f(yTopp)} Q${x + 6} ${f(yTopp + sg * 7)} ${x} ${f(yTopp + sg * 12)} Q${x - 6} ${f(yTopp + sg * 7)} ${x} ${f(yTopp)} Z"/></g>`; };
      s += axel3(4, B - 4, yc) + lins3(xl, yc, 64, 'konvex') + fPunkt(xl + fb, yc, 'F');
      s += ljus3(xo, T[1], '', `data-foremal="" data-x="${xo}"`) + ljus3(xb, Bt[1], 'fig-ljus-bild', `data-bild="" data-x="${f(xb)}"`);
      const Lp = [xl, T[1]], dP = enh(xl + fb - Lp[0], yc - Lp[1]);
      s += S2(T, Lp, 'data-roll="parallell"', '', false) + S2(Lp, Bt, 'data-roll="genom-f"') + S2(T, Bt, 'data-roll="mitten"');
      const matt = (x1, x2, y, namn, txt) => `<g data-matt="${namn}" data-langd="${f(x2 - x1)}"><line class="fig-ledare" x1="${f(x1)}" y1="${y}" x2="${f(x2)}" y2="${y}"/><line class="fig-ledare" x1="${f(x1)}" y1="${y - 6}" x2="${f(x1)}" y2="${y + 6}"/><line class="fig-ledare" x1="${f(x2)}" y1="${y - 6}" x2="${f(x2)}" y2="${y + 6}"/></g>` + LT((x1 + x2) / 2, y + 24, txt, 'fig-mitt');
      s += matt(xo, xl, 196, 'a', 'a = 15 cm') + matt(xl, xb, 196, 'b', 'b = 30 cm') + matt(xl, xl + fb, 238, 'f', 'f = 10 cm');
      s += `<g data-skala="${k}"></g>`;
      H = 270;
      beskr = 'Linsformelns avstånd i skala: ett ljus till vänster om en konvex lins och en upp och nedvänd bild till höger, med de två strålarna från Standard. Under axeln: a = 15 cm från ljuset till linsen, b = 30 cm från linsen till bilden och f = 10 cm från linsen till F.';
    // </III-LAGEN>
    // <IV-LAGEN arbetsorder 40>
    } else if (lage === 'ogat-delar') {
      // IV A1: ögat i genomskärning med elva namn. Gula fläcken ligger på axeln mitt emot linsen, blinda fläcken där
      // synnerven går ut (oga4 räknar ut båda).
      struktur = true;
      const E = oga4(214, 150, 74);
      s += E.s;
      const namn = [
        ['hornhinna', 112, 118, 'fig-hoger', [E.xC + 1.5, E.c[1] - 22]],
        ['pupill', 112, 164, 'fig-hoger', [E.xI + 1, E.c[1] + 2]],
        ['regnbågshinna', 112, 74, 'fig-hoger', [E.xI, E.c[1] - E.R * 0.45]],
        ['muskeln runt linsen', 8, 26, 'fig-vanster', [E.lx, E.c[1] - E.muskY - 9]],
        ['linsens trådar', 196, 52, 'fig-vanster', [E.lx + 1, E.c[1] - (E.lry + E.muskY) / 2]],
        ['lins', 112, 210, 'fig-hoger', [E.lx - E.lrx + 1, E.c[1] + 14]],
        ['glaskropp', 318, 26, 'fig-vanster', [E.c[0] + 26, E.c[1] - 34]],
        ['näthinna', 334, 92, 'fig-vanster', [E.c[0] + E.rx * Math.cos(-38 * GR), E.c[1] + E.R * Math.sin(-38 * GR)]],
        ['gula fläcken', 330, 140, 'fig-vanster', [E.gul[0] - 2, E.gul[1]]],
        ['blinda fläcken', 190, 262, 'fig-vanster', [E.bl[0] - 3, E.bl[1] + 4]],
        ['synnerv', 344, 222, 'fig-vanster', [E.bl[0] + 40, E.bl[1] + 16]]];
      namn.forEach(([t, x, y, k, p]) => { const w = t.length * 8.4, x0 = k === 'fig-hoger' ? x - w : x, x1 = x0 + w, bx = p[0] > x1 ? x1 + 4 : p[0] < x0 ? x0 - 4 : (x0 + x1) / 2, by = p[0] >= x0 && p[0] <= x1 ? (p[1] > y ? y + 6 : y - 20) : y - 7;
        s += `<g class="fig-oga4-namn" data-namn="${t}" data-x="${f(p[0])}" data-y="${f(p[1])}">` + ledare(bx, by, p[0], p[1]) + `<circle class="fig-oga4-ledpunkt" cx="${f(p[0])}" cy="${f(p[1])}" r="2"/></g>` + LT(x, y, t, k + ' fig-halo'); });
      H = 274;
      beskr = 'Ögat i genomskärning sett från sidan, med framsidan åt vänster. Längst fram den buktade hornhinnan, bakom den regnbågshinnan med pupillen, hålet i mitten. Bakom pupillen linsen, som hålls av tunna trådar fästa i muskeln runt linsen. ' +
        'Resten av ögat är glaskroppen. Längst bak näthinnan, med gula fläcken mitt emot linsen och blinda fläcken där synnerven går ut från ögat.';
    } else if (lage === 'ogat-bild') {
      // IV A2: tre strålar från trädets topp och tre från foten bryts i hornhinnan och i linsen och samlas i var sin punkt
      // på näthinnan (paraxialt: hornhinnan och linsen som två tunna linser). Strålarna korsar varandra inne i ögat, och
      // bilden blir upp och ned. Synnerven för signaler till hjärnan.
      const E = oga4(300, 146, 54), yA = E.c[1], xT = 42, yTop = 70, yFot = 214;
      const fc = 132, dL = E.lx - E.xC;
      s += trad3(xT, yTop, yFot, '', 'data-trad="verkligt"') + `<line class="fig-bord" x1="8" y1="${yFot}" x2="96" y2="${yFot}"/>` + E.s;
      const bild = {};
      [['topp', yTop, [-26, -8, 12]], ['fot', yFot, [-12, 8, 24]]].forEach(([n, y0, hh]) => {
        // hornhinnans bild (Q) och den slutliga bilden (I) på näthinnan
        const a1 = E.xC - xT, b1 = 1 / (1 / fc - 1 / a1), hQ = -(y0 - yA) * b1 / a1, Q = [E.xC + b1, yA + hQ];
        const a2 = -(b1 - dL), b2 = E.xN - E.lx, hI = hQ * b2 / (-a2), yI = yA + hI, I = [E.nat(yI), yI]; bild[n] = I;
        hh.forEach((h, j) => { const C = [E.xC, yA + h], uQ = (Q[1] - C[1]) / (Q[0] - C[0]), Lp = [E.lx, C[1] + uQ * dL];
          s += S2([xT, y0], C, `data-fran="${n}" data-roll="in"`, 'fig-ljus-tunn', j === 1) + S2(C, Lp, `data-fran="${n}" data-roll="i-ogat"`, 'fig-ljus-tunn', false) +
            S2(Lp, I, `data-fran="${n}" data-roll="till-bilden"`, 'fig-ljus-tunn', false); }); });
      s += trad3(bild.topp[0] - 6, bild.topp[1], bild.fot[1], 'fig-ljus-liten fig-ljus-bild', `data-trad="bild" data-topp="${f(bild.topp[1])}" data-fot="${f(bild.fot[1])}"`);
      s += `<g class="fig-oga4-bildpunkter" data-topp="${f(bild.topp[0])},${f(bild.topp[1])}" data-fot="${f(bild.fot[0])},${f(bild.fot[1])}"></g>`;
      // signalerna längs synnerven (små pulser), inte någon bild som vänds
      const n0 = [E.bl[0] + 44, E.bl[1] + 20];
      [0, 1, 2].forEach(i => { const p = [n0[0] + 12 + i * 14, n0[1] + 10 + i * 9]; s += `<path class="fig-oga4-signal" data-signal="${i}" d="M${f(p[0] - 5)} ${f(p[1] - 3)} l4 -7 l3 12 l4 -7"/>`; });
      s += pil4([n0[0] + 52, n0[1] + 36], [n0[0] + 74, n0[1] + 50], 'fig-oga4-signalpil');
      s += borjaHar(70, 30, 'fig-vanster') + steg(1, 56, 52, ['ljus från toppen', 'och foten'], 1);
      s += steg(2, 228, 40, ['hornhinnan och', 'linsen bryter'], 1);
      s += steg(3, 278, 224, ['strålarna korsar', 'varandra'], -1);
      s += steg(4, 390, 92, ['liten bild,', 'upp och ned'], 0);
      s += steg(5, 312, 236, ['signaler till', 'hjärnan'], 1);
      H = 280; nSteg = 5;
      beskr = 'Hur bilden bildas i ögat, i fem steg. 1: ljus går från toppen och foten av ett träd mot ögat. 2: hornhinnan och linsen bryter strålarna. 3: strålarna från toppen och strålarna från foten korsar varandra inne i ögat. ' +
        '4: strålarna från toppen samlas i en punkt längst ned på näthinnan och strålarna från foten i en punkt högst upp, så att det blir en liten bild av trädet som är upp och ned. 5: synnerven skickar signaler till hjärnan.';
    } else if (lage === 'ackommodation') {
      // IV A3: samma öga för långt och nära. Hornhinnan bryter lika i båda; linsen (tunn eller rundare) gör att strålarna
      // möts på näthinnan. Långt bort: muskeln avslappnad och trådarna spända; nära: muskeln sammandragen och trådarna slaka.
      struktur = true;
      const fc = 120;
      const panel = (x0, nara) => { const E = oga4(x0 + 140, 122, 46, { linsRx: nara ? 9.5 : 4, muskel: nara ? 'sammandragen' : 'avslappnad', flackar: false, nerv: false }), yA = E.c[1], dL = E.lx - E.xC, Lb = E.xN - E.lx;
        const xo = x0 + 12, a1 = E.xC - xo, b1 = nara ? 1 / (1 / fc - 1 / a1) : fc, fl = 1 / (1 / Lb - 1 / (b1 - dL));
        let t = `<g class="fig-ljus-panel" data-panel="${nara ? 'nara' : 'langt'}" data-fl="${f(fl)}">` + E.s;
        [-14, 0, 14].forEach(h => { const C = [E.xC, yA + h], P = nara ? [xo, yA] : [x0 + 4, yA + h], Q = [E.xC + b1, yA], uQ = (Q[1] - C[1]) / (Q[0] - C[0]), Lp = [E.lx, C[1] + uQ * dL];
          t += S2(P, C, 'data-roll="in"', 'fig-ljus-tunn', h !== 0 && !nara || h === -14) + S2(C, Lp, 'data-roll="i-ogat"', 'fig-ljus-tunn', false) + S2(Lp, [E.xN, yA], 'data-roll="till-nathinnan"', 'fig-ljus-tunn', false); });
        if (nara) t += `<circle class="fig-ljus-punkt" data-foremal="" cx="${f(xo)}" cy="${f(yA)}" r="3.5"/>`;
        t += LT(x0 + 110, 204, nara ? 'nära: linsen rundare' : 'långt bort: linsen tunn', 'fig-mitt fig-energi-ord');
        t += LT(x0 + 110, 230, nara ? 'muskeln sammandragen,' : 'muskeln avslappnad,', 'fig-mitt') + LT(x0 + 110, 256, nara ? 'trådarna slaka' : 'trådarna spända', 'fig-mitt');
        return t + '</g>'; };
      s += panel(0, false) + panel(220, true) + `<line class="fig-ljud-skilje" x1="220" y1="16" x2="220" y2="262"/>`;
      H = 268;
      beskr = 'Samma öga sida vid sida. Till vänster tittar ögat på något långt bort: strålarna kommer in parallella, muskeln runt linsen är avslappnad, trådarna är spända och linsen är tunn. Strålarna möts på näthinnan. ' +
        'Till höger tittar ögat på något nära: strålarna sprider sig mer, muskeln är sammandragen, trådarna är slaka och linsen är rundare och bryter mer. Strålarna möts ändå på näthinnan.';
    } else if (lage === 'pupillen') {
      // IV A4: samma öga framifrån, med liten pupill i starkt ljus och stor pupill i svagt ljus
      struktur = true;
      const oga = (cx, rp, namn) => `<g class="fig-ljus-panel" data-panel="${namn}"><path class="fig-oga4-vita" d="M${cx - 84} 96 Q${cx} 24 ${cx + 84} 96 Q${cx} 168 ${cx - 84} 96 Z"/>` +
        `<circle class="fig-oga4-iris" cx="${cx}" cy="96" r="34"/><circle class="fig-oga4-pupill" data-r="${rp}" cx="${cx}" cy="96" r="${rp}"/></g>` + LT(cx, 186, namn, 'fig-mitt fig-energi-ord');
      s += oga(112, 6, 'starkt ljus') + oga(328, 22, 'svagt ljus');
      H = 198;
      beskr = 'Samma öga framifrån två gånger. I starkt ljus är pupillen, det svarta hålet mitt i den färgade regnbågshinnan, liten. I svagt ljus är pupillen stor.';
    } else if (lage === 'blinda-flacken') {
      // IV A5: provet för blinda fläcken: krysset till vänster och pricken 393 enheter till höger, det är ca 8 cm i en
      // Chromebooks fönster (53 px/cm, spalten 476 px för 440 enheter). Instruktionen under.
      struktur = true;
      const xK = 24, xP = xK + 393, y = 50;
      s += `<rect class="fig-oga4-vitt" x="4" y="6" width="432" height="88"/>`;
      s += `<g class="fig-oga4-kryss" data-x="${xK}" data-y="${y}"><line x1="${xK - 12}" y1="${y - 12}" x2="${xK + 12}" y2="${y + 12}"/><line x1="${xK - 12}" y1="${y + 12}" x2="${xK + 12}" y2="${y - 12}"/></g>`;
      s += `<circle class="fig-oga4-prick" data-x="${xP}" data-y="${y}" cx="${xP}" cy="${y}" r="12"/>`;
      s += rader(6, 124, ['Blunda med vänster öga. Börja med ögat ungefär en', 'halv meter från skärmen. Titta på krysset med höger', 'öga och för långsamt skärmen närmare. På ett visst', 'avstånd försvinner pricken.'], 'fig-vanster');
      H = 212;
      beskr = 'Ett test för blinda fläcken: ett kryss till vänster och en svart prick långt till höger på vit bakgrund. Under står: Blunda med vänster öga. Börja med ögat ungefär en halv meter från skärmen. Titta på krysset med höger öga och för långsamt skärmen närmare. På ett visst avstånd försvinner pricken.';
    } else if (lage === 'synfel-fyra') {
      // IV A6: fyra ögon (2 × 2). Hornhinnan och linsen är desamma i alla; det närsynta ögat är lite för långt (parallella
      // strålar möts framför näthinnan), det översynta lite för kort (skulle mötas bakom, streckat). En konkav respektive
      // konvex lins framför (brännvidden uträknad) flyttar mötet till näthinnan.
      struktur = true;
      const fc = 100, cell = (x0, y0, typ, glas) => { const lang = typ === 'nar' ? 1.13 : 0.86, R = 34, E = oga4(x0 + 150, y0, R, { lang, flackar: false, nerv: false, enkel: true }), yA = y0;
        const dL = E.lx - E.xC, xG = x0 + 52;
        // ögats egen optik: ett normalt öga (lang = 1) ser skarpt på långt håll
        const N = oga4(0, 0, R), Ln = N.xN - N.lx, dn = N.lx - N.xC, fl = 1 / (1 / Ln - 1 / (fc - dn));
        // glasögonlinsen: brännvidd så att mötet hamnar på näthinnan (ögats bild av glasets brännpunkt)
        const fokus = a0 => { // a0: avståndet framför hornhinnan till den punkt strålarna kommer från (Infinity: parallella), < 0: mot
          const b1 = a0 === Infinity ? fc : 1 / (1 / fc - 1 / a0), a2 = dL - b1; return E.lx + 1 / (1 / fl - 1 / a2); };
        let fg = null;
        if (glas) { let lo = typ === 'nar' ? -2000 : 30, hi = typ === 'nar' ? -30 : 2000;
          for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2, x = fokus(E.xC - xG - m); if (x > E.xN) hi = m; else lo = m; } fg = (lo + hi) / 2; }
        let g = `<g class="fig-ljus-synfel4" data-typ="${typ}" data-glas="${glas ? 1 : 0}" data-nathinna="${f(E.xN)}" data-fg="${fg == null ? '' : f(fg)}">` + E.s;
        let mot = null;
        [-12, 12].forEach(h => { let p = [x0 + 6, yA + h], u = 0;
          if (glas) { const G = [xG, yA + h]; g += S2(p, G, 'data-roll="in"', 'fig-ljus-tunn', false); u = -h / fg; p = G; }
          const C = [E.xC, p[1] + u * (E.xC - p[0])]; g += S2(p, C, 'data-roll="fram"', 'fig-ljus-tunn', !glas);
          const r1 = genomLinser4(C[1], u, [[E.xC, fc], [E.lx, fl]], yA), Lp = r1.pts[1], u2 = r1.u, xm = Lp[0] - (Lp[1] - yA) / u2;
          g += S2(C, Lp, 'data-roll="i-ogat"', 'fig-ljus-tunn', false);
          if (xm <= E.xN + 0.3) { const Pm = [xm, yA];
            g += S2(Lp, Pm, 'data-roll="till-motet"', 'fig-ljus-tunn', false);
            if (xm < E.xN - 0.5) { const xe = E.xN - 1.5; g += S2(Pm, [xe, yA + u2 * (xe - xm)], 'data-roll="efter"', 'fig-ljus-tunn', false); } }
          else { const xe = E.nat(yA + u2 * (E.xN - Lp[0])) - 0.5, Pe = [xe, Lp[1] + u2 * (xe - Lp[0])]; g += S2(Lp, Pe, 'data-roll="till-nathinnan"', 'fig-ljus-tunn', false) + SB(Pe, [xm, yA], 'data-roll="bakom"'); }
          mot = xm; });
        if (glas) g += lins3(xG, yA, 26, fg < 0 ? 'konkav' : 'konvex').replace('data-lins=', 'data-glas="" data-lins=');
        g += `<circle class="fig-ljus-motpunkt" cx="${f(mot)}" cy="${f(yA)}" r="2.6"/>`;
        return g.replace('data-fg=', `data-mot="${f(mot)}" data-fg=`) + '</g>'; };
      s += fet(8, 22, 'närsynt') + cell(0, 70, 'nar', false) + cell(220, 70, 'nar', true);
      s += LT(110, 128, 'möts framför näthinnan', 'fig-mitt') + LT(330, 128, 'med konkav lins', 'fig-mitt');
      s += `<line class="fig-ljud-skilje" x1="8" y1="142" x2="432" y2="142"/>`;
      s += fet(8, 166, 'översynt') + cell(0, 212, 'over', false) + cell(220, 212, 'over', true);
      s += LT(110, 272, 'skulle mötas bakom', 'fig-mitt') + LT(330, 272, 'med konvex lins', 'fig-mitt');
      H = 284;
      beskr = 'Fyra ögon i ett rutnät två gånger två. Överst ett närsynt öga, som är lite för långt: parallella strålar möts framför näthinnan. Bredvid samma öga med en konkav lins framför: strålarna möts på näthinnan. ' +
        'Nederst ett översynt öga, som är lite för kort: strålarna skulle mötas bakom näthinnan (streckat). Bredvid samma öga med en konvex lins framför: strålarna möts på näthinnan.';
    } else if (lage === 'hornhinnan-vatten') {
      // IV A7: hornhinnans brytning beror på skillnaden mot det som är framför: luft (n = 1) eller vatten (1,33) mot ögats
      // 1,336. Under vatten bryter hornhinnan nästan inget (1 %), och strålarna skulle mötas långt bakom näthinnan.
      struktur = true;
      const fcL = 83, kV = 0.01, panel = (x0, typ) => { const E = oga4(x0 + 92, 116, 30, { flackar: false, nerv: false, enkel: true }), yA = E.c[1];
        const N = oga4(0, 0, 30), fl = 1 / (1 / (N.xN - N.lx) - 1 / (fcL - (N.lx - N.xC))), fc = typ === 'vatten' ? fcL / kV : fcL;
        let t = `<g class="fig-ljus-panel" data-panel="${typ}" data-nathinna="${f(E.xN)}">`;
        if (typ !== 'luft') t += `<rect class="fig-ljus-vatten" x="${x0 + 2}" y="44" width="142" height="148"/>`;
        if (typ === 'glasogon') t += `<rect class="fig-oga4-luftficka" x="${x0 + 34}" y="${yA - 26}" width="${f(E.xC - x0 - 34)}" height="52"/><line class="fig-oga4-glasogon" x1="${x0 + 34}" y1="${yA - 28}" x2="${x0 + 34}" y2="${yA + 28}"/>`;
        t += E.s;
        [-11, 11].forEach(h => { const C = [E.xC, yA + h], r1 = genomLinser4(C[1], 0, [[E.xC, fc], [E.lx, fl]], yA), Lp = r1.pts[1], u2 = r1.u, xm = Lp[0] - (Lp[1] - yA) / u2;
          t += S2([x0 + 6, yA + h], C, 'data-roll="in"', 'fig-ljus-tunn', true) + S2(C, Lp, `data-roll="i-ogat" data-knack="${f(Math.abs(Math.atan(-(h) / fc) / GR) * 100) / 100}"`, 'fig-ljus-tunn', false);
          if (xm <= E.xN + 0.3) t += S2(Lp, [xm, yA], 'data-roll="till-motet"', 'fig-ljus-tunn', false);
          else { const xe = E.nat(yA + u2 * (E.xN - Lp[0])) - 0.5, Pe = [xe, Lp[1] + u2 * (xe - Lp[0])], xs = x0 + 144; t += S2(Lp, Pe, 'data-roll="till-nathinnan"', 'fig-ljus-tunn', false) + SB(Pe, [xs, Lp[1] + u2 * (xs - Lp[0])], `data-roll="bakom" data-mot="${f(xm)}"`); } });
        const nm = { luft: ['i luft:', 'skarpt'], vatten: ['under vatten:', 'suddigt'], glasogon: ['med simglasögon:', 'skarpt'] }[typ];
        return t + LT(x0 + 73, 222, nm[0], 'fig-mitt fig-energi-ord') + LT(x0 + 73, 248, nm[1], 'fig-mitt') + '</g>'; };
      s += panel(0, 'luft') + panel(147, 'vatten') + panel(294, 'glasogon');
      H = 262;
      beskr = 'Samma öga tre gånger. Till vänster i luft: parallella strålar bryts kraftigt i hornhinnan och möts på näthinnan, skarpt. I mitten under vatten: strålarna bryts knappt i hornhinnan och skulle mötas långt bakom näthinnan (streckat), suddigt. ' +
        'Till höger med simglasögon: det finns luft framför ögat, och strålarna möts på näthinnan igen, skarpt.';
    } else if (lage === 'tappar') {
      // IV A8: de tre tapparnas känslighet mot våglängden (400–700 nm): kurvor med topp vid 420, 530 och 560 nm, i
      // spektralfärger (färgregeln), och färgerna under axeln
      struktur = true;
      const x0 = 46, x1 = 420, yB = 204, yT = 48, X = nm => x0 + (nm - 400) / 300 * (x1 - x0), Y = v => yB - v * (yB - yT);
      const kurvor = [['blatt', 420, 28, 'blåkänsliga'], ['gront', 530, 48, 'grönkänsliga'], ['rott', 560, 52, 'rödkänsliga']];
      s += `<line class="fig-ljud-axel-linje" x1="${x0}" y1="${yB}" x2="${x1 + 6}" y2="${yB}"/><line class="fig-ljud-axel-linje" x1="${x0}" y1="${yB}" x2="${x0}" y2="${yT - 12}"/>`;
      s += spekBand4(x0, yB + 6, x1 - x0, 12, 400, 700, 'data-roll="fargerna"');
      [400, 500, 600, 700].forEach(nm => { s += `<line class="fig-ljud-tick" data-nm="${nm}" x1="${f(X(nm))}" y1="${yB}" x2="${f(X(nm))}" y2="${yB + 4}"/>` + LT(X(nm), yB + 42, String(nm), 'fig-mitt'); });
      s += LT(x1, yB + 68, 'våglängd (nm)', 'fig-hoger fig-ljud-axeltext') + LT(x0 - 6, yT - 22, 'känslighet', 'fig-vanster fig-ljud-axeltext');
      kurvor.forEach(([farg, top, sg, namn]) => { const p = []; for (let nm = 400; nm <= 700; nm += 2) p.push(f(X(nm)) + ',' + f(Y(Math.exp(-((nm - top) ** 2) / (2 * sg * sg)))));
        s += `<polyline class="fig-tapp4 fig-spek-${farg}" data-farg="${farg}" data-topp="${top}" points="${p.join(' ')}"/>`; });
      s += LT(X(436), Y(0.8), 'blåkänsliga', 'fig-vanster fig-halo fig-spek-text-blatt') + LT(X(470) + 6, Y(0.55), 'grönkänsliga', 'fig-hoger fig-halo fig-spek-text-gront') + LT(X(610), Y(0.72), 'rödkänsliga', 'fig-vanster fig-halo fig-spek-text-rott');
      s += LT(X(560) + 6, Y(1.02) - 6, 'tappar', 'fig-mitt fig-halo');
      H = yB + 78;
      beskr = 'Ett diagram över hur känsliga de tre sorternas tappar är för ljus med olika våglängd, från 400 till 700 nm, med färgerna från violett till rött under axeln. ' +
        'Den blåkänsliga kurvan har sin topp vid ungefär 420 nm, den grönkänsliga vid 530 nm och den rödkänsliga vid 560 nm. De grönkänsliga och rödkänsliga kurvorna överlappar mycket.';
    } else if (lage === 'stereo') {
      // IV A9: sett uppifrån. En penna står mitt framför två ögon; linjen från pennan genom varje ögas lins träffar näthinnan
      // på olika ställen i de två ögonen (bilderna skiljer sig åt). Hjärnan jämför bilderna.
      const P = [220, 66], ogon = [[160, 'vanster'], [280, 'hoger']], yO = 196, r = 26;
      const ogonS = ogon.map(([x, n]) => `<g class="fig-oga4-uppifran-bak" data-oga="${n}"><circle class="fig-ljus-ogat" cx="${x}" cy="${yO}" r="${r}"/>` +
        `<path class="fig-ljus-nathinna" d="M${f(x - r * Math.sin(55 * GR))} ${f(yO + r * Math.cos(55 * GR))} A${r} ${r} 0 0 0 ${f(x + r * Math.sin(55 * GR))} ${f(yO + r * Math.cos(55 * GR))}"/>` +
        `<ellipse class="fig-ljus-ogonlins" cx="${x}" cy="${yO - r + 7}" rx="11" ry="4"/></g>`).join('');
      s += ogonS + `<g class="fig-oga4-penna" data-x="${P[0]}" data-y="${P[1]}"><polygon points="${[0, 60, 120, 180, 240, 300].map(a => f(P[0] + 9 * Math.cos(a * GR)) + ',' + f(P[1] + 9 * Math.sin(a * GR))).join(' ')}"/><circle cx="${P[0]}" cy="${P[1]}" r="3"/></g>`;
      ogon.forEach(([x, n]) => { const L = [x, yO - r + 7], d = enh(L[0] - P[0], L[1] - P[1]), t = (() => { let lo = 0, hi = 80; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2, q = [L[0] + d[0] * m, L[1] + d[1] * m]; if (Math.hypot(q[0] - x, q[1] - yO) < r - 1.5) lo = m; else hi = m; } return lo; })();
        const N = [L[0] + d[0] * t, L[1] + d[1] * t];
        s += `<g class="fig-oga4-uppifran" data-oga="${n}" data-x="${x}" data-y="${yO}" data-bild="${f(N[0] - x)}"></g>`;
        s += S2(P, L, `data-roll="till-ogat" data-oga="${n}"`) + S2(L, N, `data-roll="i-ogat" data-oga="${n}"`, '', false) + `<circle class="fig-oga4-bildpunkt" data-oga="${n}" cx="${f(N[0])}" cy="${f(N[1])}" r="3.2"/>`;
        s += `<path class="fig-ljus-synnerv" d="M${x} ${yO + r} Q${x} ${yO + r + 18} ${f(220 + (x - 220) * 0.3)} ${yO + r + 29}"/>`; });
      s += `<ellipse class="fig-ljus-hjarna" cx="220" cy="${yO + r + 40}" rx="34" ry="13"/>`;
      s += borjaHar(240, 26, 'fig-vanster') + steg(1, 226, 48, ['en penna'], 1);
      s += steg(2, 88, 82, ['vänster öga ser', 'pennan från vänster'], 0);
      s += steg(3, 352, 82, ['höger öga ser', 'pennan från höger'], 0);
      s += steg(4, 96, 236, ['bilderna', 'skiljer sig'], -1) + steg(5, 350, 236, ['hjärnan', 'jämför'], 1);
      H = yO + r + 58; nSteg = 5;
      beskr = 'Stereoseende sett uppifrån, i fem steg. 1: en penna står framför två ögon. 2: vänster öga ser pennan något från vänster. 3: höger öga ser pennan något från höger. 4: bilderna på de två näthinnorna hamnar på olika ställen och skiljer sig åt. ' +
        '5: hjärnan jämför bilderna och upplever avståndet till pennan.';
    } else if (lage === 'lupp-vinkel') {
      // IV B1: samma frimärke (2,5 cm) utan lupp på 25 cm och med en lupp (f = 5 cm) som står 2 cm framför ögat, med
      // frimärket i luppens brännpunkt. Skala 7 enheter/cm. Vinkeln vid ögat: 2·atan(1,25/25) ≈ 5,7° och 2·atan(1,25/5) ≈ 28°.
      // Brytningen förenklat i linsens mittlinje.
      struktur = true;
      const k = 7, hS = 2.5 * k, yc = 104;
      const frim = (x, data) => `<rect class="fig-lupp4-frimarke" ${data} data-x="${f(x)}" data-y1="${f(yc - hS / 2)}" data-y2="${f(yc + hS / 2)}" x="${f(x - 3)}" y="${f(yc - hS / 2)}" width="6" height="${f(hS)}"/>`;
      const panel = (x0, lupp) => { const E = oga4(x0 + 186, yc, 24, { flackar: false, nerv: false, enkel: true }), P = [E.xI, yc];
        const inne = (Q, kant) => { const d = enh(P[0] - Q[0], P[1] - Q[1]), t = (E.nat(P[1]) - P[0]) / d[0] * 0.97, N = [P[0] + d[0] * t, P[1] + d[1] * t];
          return { s: S2(P, N, `data-roll="i-ogat" data-kant="${kant}"`, 'fig-ljus-tunn', false), N }; };
        let t = `<g class="fig-ljus-panel" data-panel="${lupp ? 'med' : 'utan'}" data-pupill="${f(P[0])},${f(P[1])}">` + E.s;
        if (!lupp) { const xs = P[0] - 25 * k; t += frim(xs, 'data-frimarke=""');
          const N = [];
          [-1, 1].forEach(sg => { const Q = [xs, yc + sg * hS / 2], ii = inne(Q, sg < 0 ? 'ovre' : 'nedre'); N.push(ii.N);
            t += S2(Q, P, `data-roll="till-ogat" data-kant="${sg < 0 ? 'ovre' : 'nedre'}"`, 'fig-ljus-tunn') + ii.s; });
          t += `<line class="fig-kikare4-bild" data-nathinnebild="${f(Math.abs(N[1][1] - N[0][1]))}" x1="${f(N[0][0] - 2)}" y1="${f(N[0][1])}" x2="${f(N[1][0] - 2)}" y2="${f(N[1][1])}"/>`;
          t += vinkelBage(P[0], P[1], 46, Math.atan2(-hS / 2, xs - P[0]), Math.atan2(hS / 2, xs - P[0]), 'data-vinkel="utan"').replace('class="fig-vinkel"', 'class="fig-lupp4-vinkel"');
          t += `<g data-matt="25" data-langd="${f(25 * k)}"><line class="fig-ledare" x1="${f(xs)}" y1="${yc + 40}" x2="${f(P[0])}" y2="${yc + 40}"/><line class="fig-ledare" x1="${f(xs)}" y1="${yc + 34}" x2="${f(xs)}" y2="${yc + 46}"/><line class="fig-ledare" x1="${f(P[0])}" y1="${yc + 34}" x2="${f(P[0])}" y2="${yc + 46}"/></g>` + LT((xs + P[0]) / 2, yc + 34, '25 cm', 'fig-mitt fig-halo'); }
        else { const fl = 5 * k, xL = P[0] - 2 * k, xs = xL - fl; t += frim(xs, 'data-frimarke=""') + lins3(xL, yc, 30, 'konvex');
          const N = [], L = [];
          [-1, 1].forEach(sg => { const y0 = yc + sg * hS / 2, u = (yc - y0) / fl, yL = yc - u * (P[0] - xL), ii = inne([xL, yL], sg < 0 ? 'ovre' : 'nedre'); N.push(ii.N); L.push([xL, yL]);
            t += S2([xs, y0], [xL, yL], `data-roll="till-luppen" data-kant="${sg < 0 ? 'ovre' : 'nedre'}"`, 'fig-ljus-tunn', false) + S2([xL, yL], P, `data-roll="till-ogat" data-kant="${sg < 0 ? 'ovre' : 'nedre'}"`, 'fig-ljus-tunn', false) + ii.s; });
          t += `<line class="fig-kikare4-bild" data-nathinnebild="${f(Math.abs(N[1][1] - N[0][1]))}" x1="${f(N[0][0] - 2)}" y1="${f(N[0][1])}" x2="${f(N[1][0] - 2)}" y2="${f(N[1][1])}"/>`;
          t += vinkelBage(P[0], P[1], 12, Math.atan2(L[0][1] - yc, L[0][0] - P[0]), Math.atan2(L[1][1] - yc, L[1][0] - P[0]), 'data-vinkel="med"').replace('class="fig-vinkel"', 'class="fig-lupp4-vinkel"'); }
        return t + '</g>'; };
      s += panel(0, false) + panel(220, true) + `<line class="fig-ljud-skilje" x1="220" y1="20" x2="220" y2="214"/>`;
      s += LT(110, 196, 'utan lupp, på 25 cm', 'fig-mitt fig-energi-ord') + LT(330, 196, 'med lupp: större vinkel,', 'fig-mitt fig-energi-ord') + LT(330, 222, 'fler detaljer', 'fig-mitt fig-energi-ord');
      H = 234;
      beskr = 'Samma frimärke sett utan och med lupp. Till vänster ligger frimärket 25 cm från ögat, och strålarna från frimärkets kanter bildar en liten vinkel vid ögat. ' +
        'Till höger ligger frimärket några centimeter från ögat bakom en lupp. Luppen bryter strålarna, och de bildar en mycket större vinkel vid ögat, så att man ser fler detaljer. Brytningen är ritad förenklat i linsens mitt.';
    } else if (lage === 'mikroskop') {
      // IV B2: lodrätt, ljuset nedifrån. Objektivet (f = 18) gör en förstorad verklig bild, upp och ned (a = 22,5, b = 90,
      // fyra gånger); den ligger 28 innanför okularets brännvidd 36, så okularet (en lupp) ger en skenbild 126 under sig,
      // 4,5 gånger större (streckade förlängningar). Brytningen förenklat i linsens mittlinje.
      const xA = 220, yOk = 62, fOk = 36, yB = yOk + 28, fOb = 18, yOb = yB + 90, yP = yOb + 22.5, hP = 8;
      const bOb = 1 / (1 / fOb - 1 / (yP - yOb)), hB = -hP * bOb / (yP - yOb), aOk = yB - yOk, bOk = 1 / (1 / fOk - 1 / aOk), hS = hB * (-bOk) / aOk, yS = yOk - bOk;
      // pilarna ligger på tvären (vågräta) mot den lodräta axeln
      const tvar = (y, h, k, data) => `<g class="fig-ljus-pil ${k}" ${data} data-y="${f(y)}" data-fot="${xA}" data-spets="${f(xA + h)}"><line x1="${xA}" y1="${f(y)}" x2="${f(xA + h - Math.sign(h) * 8)}" y2="${f(y)}"/>` +
        `<polygon points="${f(xA + h)},${f(y)} ${f(xA + h - Math.sign(h) * 11)},${f(y - 6)} ${f(xA + h - Math.sign(h) * 11)},${f(y + 6)}"/></g>`;
      const linsL = (y, b) => `<path class="fig-ljus-lins" data-lins="konvex" data-y="${y}" d="M${xA - b} ${y} Q${xA} ${y - 14} ${xA + b} ${y} Q${xA} ${y + 14} ${xA - b} ${y} Z"/>`;
      s += `<path class="fig-mikro4-ror" d="M${xA - 46} ${yOk + 6} L${xA - 46} ${yOb - 8} M${xA + 46} ${yOk + 6} L${xA + 46} ${yOb - 8}"/>`;
      s += `<line class="fig-ljus-axel" x1="${xA}" y1="10" x2="${xA}" y2="${yP + 40}"/>` + linsL(yOb, 34) + linsL(yOk, 40);
      s += `<rect class="fig-mikro4-preparat" x="${xA - 36}" y="${yP + 2}" width="72" height="5"/>` + `<g class="fig-ljus-lampa"><circle cx="${xA}" cy="${yP + 34}" r="10"/></g>`;
      s += `<g class="fig-mikro4-data" data-ob="${yOb}" data-fob="${fOb}" data-ok="${yOk}" data-fok="${fOk}" data-yp="${yP}" data-hp="${hP}" data-yb="${f(yB)}" data-hb="${f(hB)}" data-ys="${f(yS)}" data-hs="${f(hS)}"></g>`;
      s += tvar(yP, hP, '', 'data-foremal=""') + tvar(yB, hB, 'fig-ljus-bildpil', 'data-bild="verklig"') + tvar(yS, hS, 'fig-ljus-skenpil', 'data-bild="skenbar"');
      // objektivet: strålen parallell med axeln (genom F ovanför) och strålen genom mitten, till bildens spets
      const T = [xA + hP, yP], Bt = [xA + hB, yB], St = [xA + hS, yS];
      s += S2(T, [T[0], yOb], 'data-roll="ob-parallell"', 'fig-ljus-tunn', false) + S2([T[0], yOb], Bt, 'data-roll="ob-genom-f"', 'fig-ljus-tunn') + S2(T, Bt, 'data-roll="ob-mitten"', 'fig-ljus-tunn', false);
      // okularet: från bildens spets parallellt (bryts mot F ovanför) och genom mitten; förlängningarna bakåt till skenbilden
      const Lp = [Bt[0], yOk], dP = enh(xA - Lp[0], yOk - fOk - yOk), dM = enh(xA - Bt[0], yOk - Bt[1]);
      s += S2(Bt, Lp, 'data-roll="ok-parallell"', 'fig-ljus-tunn', false) + S2(Lp, [Lp[0] + 46 * dP[0], Lp[1] + 46 * dP[1]], 'data-roll="ok-genom-f"', 'fig-ljus-tunn') +
        S2(Bt, [xA + 40 * dM[0], yOk + 40 * dM[1]], 'data-roll="ok-mitten"', 'fig-ljus-tunn');
      s += SB(Lp, St, 'data-roll="forlangning"') + SB([xA, yOk], St, 'data-roll="forlangning"');
      s += ogaFig(xA + 26, 14, -1);
      s += LT(xA + 42, yOb + 10, 'objektiv', 'fig-vanster fig-halo') + LT(xA - 56, yOk + 7, 'okular', 'fig-hoger fig-halo') + ledare(Bt[0] - 2, Bt[1] + 4, xA - 96, yB + 22) + LT(xA - 98, yB + 40, 'första bilden', 'fig-hoger fig-halo');
      s += borjaHar(282, yP + 14, 'fig-mitt') + steg(1, 282, yP + 38, ['lampan lyser', 'genom preparatet'], 1);
      s += steg(2, 282, yOb - 80, ['objektivet:', 'stor bild,', 'upp och ned'], 1);
      s += steg(3, 282, yOk - 24, ['okularet', 'förstorar den'], 1);
      s += steg(4, 40, yS + 32, ['mycket stor', 'skenbild'], 1);
      H = yP + 84; nSteg = 4;
      beskr = 'Mikroskopet i fyra steg, ljuset går nedifrån och upp. 1: en lampa lyser underifrån genom ett tunt preparat. 2: objektivet, som har kort brännvidd, gör en stor bild uppe i röret som är upp och ned. ' +
        '3: den bilden ligger strax innanför okularets brännpunkt, och okularet fungerar som en lupp och förstorar den. 4: ögat ser en mycket stor skenbild, där de streckade förlängningarna möts. Brytningen är ritad förenklat i linsens mitt.';
    } else if (lage === 'kikare') {
      // IV B3: två knippen med parallella strålar (från trädets topp och fot, ±5°). Objektivet (f = 150) samlar varje knippe i en
      // punkt i brännplanet – en liten bild, upp och ned. Okularet (f = 40) står så att bilden ligger 38 framför det, strax
      // innanför dess brännpunkt; knippena går ut nästan parallella och med större vinkel. Brytningen förenklat i mitten.
      const yA = 140, xOb = 120, fOb = 150, xF = xOb + fOb, fOk = 40, xOk = xF + 38, u0 = Math.tan(5 * GR);
      s += `<line class="fig-ljus-axel" x1="8" y1="${yA}" x2="${B - 8}" y2="${yA}"/>` + lins3(xOb, yA, 46, 'konvex') + lins3(xOk, yA, 30, 'konvex');
      s += trad3(26, 40, 74, '', 'data-trad=""') + LT(48, 66, 'långt bort', 'fig-vanster fig-ljus-skuggtext');
      const pkt = {};
      [['topp', u0], ['fot', -u0]].forEach(([n, u]) => { const P = [xF, yA + fOb * u]; pkt[n] = P;
        [-30, 0, 30].forEach((h, j) => { const L = [xOb, yA + h], A = [8 + 70, L[1] - u * (xOb - 78)], dir = enh(P[0] - L[0], P[1] - L[1]);
          const O = [xOk, L[1] + (P[1] - L[1]) * (xOk - L[0]) / (P[0] - L[0])], uIn = (P[1] - L[1]) / (P[0] - L[0]), uUt = uIn - (O[1] - yA) / fOk, E = [B - 10, O[1] + uUt * (B - 10 - xOk)];
          s += S2(A, L, `data-knippe="${n}" data-roll="in"`, `fig-ljus-tunn ${n === 'fot' ? 'fig-ljus-knippe2' : ''}`, j === 1) + S2(L, O, `data-knippe="${n}" data-roll="mellan"`, `fig-ljus-tunn ${n === 'fot' ? 'fig-ljus-knippe2' : ''}`, false) +
            S2(O, E, `data-knippe="${n}" data-roll="ut"`, `fig-ljus-tunn ${n === 'fot' ? 'fig-ljus-knippe2' : ''}`, j === 1); }); });
      s += `<g data-bild="" data-topp="${f(pkt.topp[1])}" data-fot="${f(pkt.fot[1])}" data-x="${xF}" data-fob="${fOb}" data-fok="${fOk}" data-xob="${xOb}" data-xok="${xOk}"><line class="fig-kikare4-bild" x1="${xF}" y1="${f(pkt.fot[1])}" x2="${xF}" y2="${f(pkt.topp[1])}"/></g>`;
      s += fPunkt(xF, yA + 32, 'F', `data-f="objektivet" data-x="${xF}"`).replace(`cy="${yA + 32}"`, `cy="${yA}"`);
      s += ogaFig(B - 14, yA, -1);
      s += LT(xOb, yA + 72, 'objektiv', 'fig-mitt fig-halo') + LT(xOk + 4, yA + 56, 'okular', 'fig-mitt fig-halo');
      s += borjaHar(178, 28, 'fig-mitt') + steg(1, 160, 52, ['två knippen'], 1);
      s += ledare(xF - 2, pkt.topp[1] + 4, xF - 8, yA + 78) + steg(2, xF - 8, yA + 92, ['objektivet: liten bild,', 'upp och ned, nära F'], -1);
      s += steg(3, 330, 40, ['okularet', 'nära bilden'], 1);
      s += steg(4, 420, yA + 92, ['ögat ser', 'förstorat'], -1);
      H = yA + 150; nSteg = 4;
      beskr = 'En kikare med två konvexa linser i fyra steg. 1: ljus från ett avlägset träd kommer in som två knippen med parallella strålar, ett från toppen och ett från foten, från lite olika riktningar. ' +
        '2: objektivet, som har lång brännvidd, samlar varje knippe i var sin punkt nära brännpunkten F. Där blir det en liten bild som är upp och ned. 3: okularet, som har kort brännvidd, står så att bilden ligger strax innanför dess brännpunkt. ' +
        '4: knippena går ut ur okularet med större vinkel mellan sig, och ögat ser bilden förstorad. Brytningen är ritad förenklat i linsens mitt.';
    } else if (lage === 'prismakikare') {
      // IV B4: ena halvan av en fältkikare i genomskärning: objektivet, två rätvinkliga prismor och okularet. Ljuset går in
      // vinkelrätt mot hypotenusan och totalreflekteras fyra gånger, med infallsvinkeln 45° (gränsvinkeln i glas ca 42°).
      // Förenklat: de två prismorna ligger i samma plan (i en riktig kikare är den andra vriden ett kvarts varv).
      struktur = true;
      const p1 = { x: 300, y0: 36, y1: 164 }, p2 = { x: 150, y0: 116, y1: 244 };
      const prisma = (p, hoger) => { const h = (p.y1 - p.y0) / 2, vx = p.x + (hoger ? h : -h); return `<polygon class="fig-ljus-prisma" data-prisma="" points="${p.x},${p.y0} ${f(vx)},${f(p.y0 + h)} ${p.x},${p.y1}"/>`; };
      s += prisma(p1, true) + prisma(p2, false);
      // vägen: in vid y = 60, ned, tillbaka åt vänster vid y = 140, ned, ut åt höger vid y = 220
      const yIn = 60, pts = [[8, yIn], [p1.x + (yIn - p1.y0), yIn]];
      pts.push([pts[1][0], p1.y0 + (p1.y1 - p1.y0) / 2 + ((p1.y0 + (p1.y1 - p1.y0) / 2) - yIn)]);
      const yM = pts[2][1];
      pts.push([p2.x - (yM - p2.y0), yM]);
      pts.push([pts[3][0], p2.y0 + (p2.y1 - p2.y0) / 2 + ((p2.y0 + (p2.y1 - p2.y0) / 2) - yM)]);
      const yUt = pts[4][1]; pts.push([B - 14, yUt]);
      const roll = ['in', 'ned1', 'tillbaka', 'ned2', 'ut'];
      pts.slice(0, -1).forEach((p, i) => { s += S2(p, pts[i + 1], `data-roll="${roll[i]}" data-i="${i}"`, '', i !== 1 && i !== 3); });
      [1, 2, 3, 4].forEach(i => { s += `<circle class="fig-prisma4-reflex" data-reflex="${i}" data-infall="45" cx="${f(pts[i][0])}" cy="${f(pts[i][1])}" r="2.6"/>`; });
      s += lins3(40, yIn, 30, 'konvex') + lins3(392, yUt, 22, 'konvex');
      s += LT(40, yIn + 54, 'objektiv', 'fig-mitt fig-halo') + LT(392, yUt - 30, 'okular', 'fig-mitt fig-halo') + ledare(318, 150, 248, 182) + ledare(166, 184, 222, 182) + LT(235, 205, 'prismor', 'fig-mitt fig-halo');
      H = 262;
      beskr = 'Ena halvan av en prismakikare i genomskärning: längst till vänster objektivet, i mitten två prismor och längst till höger okularet. Ljusets väg är en linje som går in genom objektivet, ' +
        'totalreflekteras två gånger i det första prismat och vänder tillbaka, totalreflekteras två gånger i det andra prismat och vänder igen, och går ut genom okularet. Prismorna är ritade i samma plan, förenklat.';
    } else if (lage === 'spegelteleskop') {
      // IV B5: Newtons spegelteleskop, lodrätt: parallellt ljus in uppifrån, en paraboloidisk huvudspegel längst ned (brännvidd
      // 180, reflektionen räknad mot ytans normal) mot brännpunkten F, en plan spegel i 45° före F som för ljuset ut åt sidan,
      // till F' utanför röret och okularet på rörets sida.
      const xA = 214, yS = 262, Fp = 180, F = [xA, yS - Fp], tv = [xA - 62, xA + 62], yT = 22;
      const Y = x => yS - (x - xA) * (x - xA) / (4 * Fp), M = [xA, 156], dM = enh(1, -1);
      const sp = []; for (let x = tv[0] + 4; x <= tv[1] - 4; x += 2) sp.push(f(x) + ',' + f(Y(x)));
      s += `<path class="fig-tele4-ror" d="M${tv[0]} ${yT} L${tv[0]} ${yS + 8} L${tv[1]} ${yS + 8} L${tv[1]} ${M[1] + 18} M${tv[1]} ${M[1] - 18} L${tv[1]} ${yT}"/>`;
      s += `<polyline class="fig-ljus-spegel" data-huvudspegel="" data-f="${f(F[0])},${f(F[1])}" points="${sp.join(' ')}"/>`;
      const m0 = [M[0] - 38 * dM[0], M[1] - 38 * dM[1]], m1 = [M[0] + 38 * dM[0], M[1] + 38 * dM[1]];
      s += `<line class="fig-ljus-spegel" data-planspegel="" x1="${f(m0[0])}" y1="${f(m0[1])}" x2="${f(m1[0])}" y2="${f(m1[1])}"/>`;
      const Fb = (() => { const v = [F[0] - M[0], F[1] - M[1]], k = 2 * skal(v, dM); return [M[0] + k * dM[0] - v[0], M[1] + k * dM[1] - v[1]]; })(), fOk = 30, xOk = Fb[0] + fOk;
      s += `<g data-fprim="${f(Fb[0])},${f(Fb[1])}" data-vagg="${tv[1]}" data-okular="${f(xOk)}"></g>`;
      [-50, -36, 36, 50].forEach((dx, i) => { const x = xA + dx, Ps = [x, Y(x)], n = enh(-(x - xA) / (2 * Fp), -1), d1 = spegla([0, 1], n);
        // efter okularet (F' i dess brännpunkt, på dess axel) går strålarna vågrätt
        const Q = skarning(Ps, d1, M, dM), d2 = spegla(d1, [dM[1], -dM[0]]), O = [xOk, Q[1] + d2[1] / d2[0] * (xOk - Q[0])];
        s += S2([x, 8], Ps, `data-roll="in" data-i="${i}"`, 'fig-ljus-tunn', i === 0 || i === 3) + S2(Ps, Q, `data-roll="mot-f" data-i="${i}"`, 'fig-ljus-tunn', i === 0) +
          S2(Q, O, `data-roll="at-sidan" data-i="${i}"`, 'fig-ljus-tunn', false) + S2(O, [O[0] + 40, O[1]], `data-roll="till-ogat" data-i="${i}"`, 'fig-ljus-tunn', i === 0); });
      s += lins3(xOk, Fb[1], 18, 'konvex') + ogaFig(xOk + 56, Fb[1], -1);
      s += `<circle class="fig-ljus-brannpunkt" data-namn="F" cx="${f(Fb[0])}" cy="${f(Fb[1])}" r="2.8"/>`;
      s += borjaHar(80, 26, 'fig-mitt') + steg(1, 66, 50, ['parallellt ljus', 'från en stjärna'], 0);
      s += steg(2, 72, 206, ['konkav spegel', 'längst ned'], 0);
      s += steg(3, 72, 132, ['plan spegel i 45°'], 0);
      s += steg(4, xOk + 22, Fb[1] + 40, ['okularet', 'på sidan'], 0);
      H = yS + 20; nSteg = 4;
      beskr = 'Newtons spegelteleskop i fyra steg. 1: parallellt ljus från en stjärna kommer in i röret uppifrån. 2: den konkava spegeln längst ned reflekterar ljuset mot sin brännpunkt. ' +
        '3: innan ljuset når brännpunkten träffar det en liten plan spegel som lutar 45°. 4: den för ljuset ut genom en öppning i rörets sida, till okularet och vidare till ögat.';
    } else if (lage === 'kamera') {
      // IV B6: kameran i genomskärning. Ett träd 300 framför objektivet (f = 60) ger en bild 75 bakom det (1/300 + 1/75 = 1/60),
      // på sensorn, upp och ned. Två strålar från toppen och två från foten: genom mitten och genom bländarens kant.
      struktur = true;
      const yA = 130, xL = 312, fL = 60, a = 300, b = 1 / (1 / fL - 1 / a), xS = xL + b, xT = xL - a, hT = 92, hB = -hT * b / a;
      s += `<rect class="fig-kamera4-hus" x="${xL - 20}" y="${yA - 62}" width="${f(b + 34)}" height="124" rx="8"/>`;
      s += `<rect class="fig-kamera4-sensor" data-x="${f(xS)}" x="${f(xS)}" y="${yA - 44}" width="6" height="88"/>`;
      s += `<line class="fig-kamera4-slutare" x1="${f(xS - 10)}" y1="${yA - 50}" x2="${f(xS - 10)}" y2="${yA - 34}"/><line class="fig-kamera4-slutare" x1="${f(xS - 10)}" y1="${yA + 34}" x2="${f(xS - 10)}" y2="${yA + 50}"/>`;
      s += trad3(xT, yA - hT, yA + 20, '', `data-trad="verkligt"`).replace('data-trad', `data-x="${xT}" data-trad`);
      s += `<line class="fig-bord" x1="8" y1="${yA + 20}" x2="76" y2="${yA + 20}"/>`;
      const Tt = [xT, yA - hT], Tf = [xT, yA + 20], It = [xS, yA - hB], If = [xS, yA - 20 * b / a];
      [[Tt, It, 'topp'], [Tf, If, 'fot']].forEach(([P, I, n]) => { const yk = n === 'topp' ? yA - 22 : yA + 22;
        s += S2(P, [xL, yA], `data-fran="${n}" data-roll="mitten"`, 'fig-ljus-tunn') + S2([xL, yA], I, `data-fran="${n}" data-roll="mitten-ut"`, 'fig-ljus-tunn', false);
        s += S2(P, [xL, yk], `data-fran="${n}" data-roll="kant"`, 'fig-ljus-tunn', false) + S2([xL, yk], I, `data-fran="${n}" data-roll="kant-ut"`, 'fig-ljus-tunn', false); });
      s += lins3(xL, yA, 40, 'konvex') + `<line class="fig-kamera4-blandare" x1="${xL + 10}" y1="${yA - 46}" x2="${xL + 10}" y2="${yA - 26}"/><line class="fig-kamera4-blandare" x1="${xL + 10}" y1="${yA + 26}" x2="${xL + 10}" y2="${yA + 46}"/>`;
      s += trad3(xS - 8, It[1], If[1], 'fig-ljus-liten fig-ljus-bild', `data-trad="bild" data-topp="${f(It[1])}" data-fot="${f(If[1])}"`);
      s += `<g data-kamera="" data-a="${a}" data-b="${f(b)}" data-f="${fL}" data-lins="${xL}" data-sensor="${f(xS)}" data-axel="${yA}"></g>`;
      s += ledare(xL, yA - 42, xL - 40, 30) + LT(xL - 40, 24, 'objektiv', 'fig-mitt fig-halo') + ledare(xL + 10, yA - 46, xL + 40, 30) + LT(xL + 64, 24, 'bländare', 'fig-mitt fig-halo');
      s += ledare(xS - 10, yA + 50, xS - 30, yA + 86) + LT(xS - 36, yA + 104, 'slutare', 'fig-mitt fig-halo') + ledare(xS + 3, yA + 44, xS + 20, yA + 86) + LT(xS + 26, yA + 134, 'bildsensor', 'fig-hoger fig-halo');
      H = yA + 146;
      beskr = 'En kamera i genomskärning. Längst fram objektivet, en lins, och strax bakom den bländaren, en öppning som kan göras större eller mindre. Längst bak bildsensorn, med slutaren framför. ' +
        'Strålar från toppen och foten av ett träd framför kameran går genom objektivet och korsar varandra, och på sensorn bildas en bild av trädet som är upp och ned.';
    } else if (lage === 'oppningar') {
      // IV B8: öppningens diameter (objektivlins eller spegel) som liggande staplar i samma skala (36 enheter per meter),
      // i neutral färg som II D1, och en människa (1,7 m) som jämförelse
      struktur = true;
      const V = [['Galileis kikare', 0.04, 'ca 0,04 m'], ['Newtons teleskop', 0.03, 'ca 0,03 m'], ['Hubble', 2.4, '2,4 m'], ['James Webb', 6.5, '6,5 m']], xa = 156, k = 36, p = 34, y0 = 30, bh = 18;
      V.forEach(([n, v, t], i) => { const yc = y0 + i * p;
        s += `<rect class="fig-ljud-db" data-varde="${v}" data-namn="${n}" x="${xa}" y="${yc - bh / 2}" width="${f(Math.max(v * k, 0.6))}" height="${bh}"/>` + LT(xa - 8, yc + 6, n, 'fig-hoger') + LT(xa + v * k + 8, yc + 6, t, 'fig-vanster'); });
      const yM = y0 + V.length * p + 8;
      s += `<line class="fig-ljud-skilje" x1="16" y1="${yM - 20}" x2="${B - 16}" y2="${yM - 20}"/>`;
      s += `<rect class="fig-oppn4-manniska" data-varde="1.7" data-namn="en människa" x="${xa}" y="${yM - bh / 2}" width="${f(1.7 * k)}" height="${bh}"/>` + LT(xa - 8, yM + 6, 'en människa', 'fig-hoger') + LT(xa + 1.7 * k + 8, yM + 6, '1,7 m', 'fig-vanster');
      const yA = yM + 26;
      for (let m = 0; m <= 7; m++) { const x = xa + m * k; s += `<line class="fig-ljud-tick" data-m="${m}" x1="${x}" y1="${yA}" x2="${x}" y2="${yA + 6}"/>` + (m % 2 ? '' : LT(x, yA + 26, String(m), 'fig-mitt')); }
      s += `<line class="fig-ljud-axel-linje" x1="${xa}" y1="${yA}" x2="${xa + 7 * k + 6}" y2="${yA}"/>` + LT(xa - 8, yA + 26, 'm', 'fig-hoger fig-ljud-axeltext');
      s += `<g data-skala="${k}" data-xa="${xa}"></g>`;
      H = yA + 38;
      beskr = 'Ett stapeldiagram över hur stor öppningen är, objektivlinsen eller spegeln, i samma skala: Galileis kikare ungefär 0,04 m och Newtons teleskop ungefär 0,03 m, så små att staplarna knappt syns, Hubble 2,4 m och James Webb 6,5 m. ' +
        'Under dem, som jämförelse, en människa på 1,7 m.';
    } else if (lage === 'prisma-steg') {
      // IV C1: vitt ljus genom ett prisma i fyra steg. Snells lag med förstorade brytningsindex (rött 1,48 … violett 1,62),
      // så att skillnaden syns: vid första ytan mot normalen, vid andra från normalen, violett mest. Färgerna i spektralfärger.
      const A = [190, 34], Bv = [104, 214], Cv = [276, 214], N = [['rott', 1.48], ['orange', 1.505], ['gult', 1.53], ['gront', 1.555], ['blatt', 1.585], ['violett', 1.62]];
      const ut1 = enh(A[1] - Bv[1], -(A[0] - Bv[0])), ut2 = enh(Cv[1] - A[1], -(Cv[0] - A[0]));       // utåtriktade normaler
      const S0 = [10, 178], P1 = [A[0] + (Bv[0] - A[0]) * 0.56, A[1] + (Bv[1] - A[1]) * 0.56], d0 = enh(P1[0] - S0[0], P1[1] - S0[1]), xSk = 418;
      s += `<polygon class="fig-ljus-prisma" points="${A.join(',')} ${Bv.join(',')} ${Cv.join(',')}"/>`;
      s += `<line class="fig-skarm4" x1="${xSk + 4}" y1="60" x2="${xSk + 4}" y2="250"/>`;
      s += NL([P1[0] + 46 * ut1[0], P1[1] + 46 * ut1[1]], [P1[0] - 40 * ut1[0], P1[1] - 40 * ut1[1]], 'data-yta="1"');
      s += vitt4(S0, P1, 'data-roll="in"');
      const slut = {};
      N.forEach(([farg, n]) => { const d1 = bryt3(d0, ut1, 1, n), P2 = skarning(P1, d1, A, enh(Cv[0] - A[0], Cv[1] - A[1])), d2 = bryt3(d1, [-ut2[0], -ut2[1]], n, 1), P3 = vidX(P2, d2, xSk);
        slut[farg] = { P2, P3 };
        s += fStr4(P1, P2, farg, `data-roll="i-prismat" data-n="${n}"`, false) + fStr4(P2, P3, farg, `data-roll="ut" data-n="${n}"`, farg === 'gult'); });
      const Pm = slut.gult.P2; s += NL([Pm[0] + 40 * ut2[0], Pm[1] + 40 * ut2[1]], [Pm[0] - 40 * ut2[0], Pm[1] - 40 * ut2[1]], 'data-yta="2"');
      s += `<g data-prisma4="" data-n1="${f(ut1[0] * 1000) / 1000},${f(ut1[1] * 1000) / 1000}" data-n2="${f(ut2[0] * 1000) / 1000},${f(ut2[1] * 1000) / 1000}"></g>`;
      s += borjaHar(40, 196, 'fig-mitt') + steg(1, 40, 218, ['vitt ljus'], 1);
      s += steg(2, 96, 66, ['mot normalen,', 'lite olika mycket'], 0);
      s += steg(3, 300, 40, ['från normalen,', 'färgerna skiljs åt'], 1);
      s += steg(4, 386, 236, ['spektrum:', 'rött överst'], -1);
      H = 280; nSteg = 4;
      beskr = 'Ett prisma delar upp vitt ljus, i fyra steg. 1: en smal stråle vitt ljus går mot prismats ena sida. 2: vid första ytan bryts ljuset mot normalen, och färgerna bryts lite olika mycket. ' +
        '3: vid andra ytan bryts ljuset igen, från normalen, och färgerna skiljs åt mer. 4: på skärmen syns ett spektrum, med rött överst och violett nederst. Violett bryts mest och rött minst. Strålarna i prismat och efter det är ritade i sina färger.';
    } else if (lage === 'synligt-band') {
      // IV C2: det synliga spektrumet 380–750 nm som ett band i spektralfärger, med våglängdsaxeln under och namnen där
      // färgerna ligger; ovanför en våg vars våglängd växer från violett till rött (i proportion: 380 nm ↔ 19 enheter)
      struktur = true;
      const x0 = 30, x1 = 410, X = nm => x0 + (nm - 380) / 370 * (x1 - x0), yB = 128, hB = 30;
      s += vagSvep4(x0, x1, 46, 16, 19, 37.5, 'fig-vag4', 'data-roll="vag"');
      s += spekBand4(x0, yB, x1 - x0, hB, 380, 750, 'data-roll="bandet"');
      const namn = [['violett', 415, 0], ['blått', 465, 1], ['grönt', 530, 0], ['gult', 578, 1], ['orange', 605, 0], ['rött', 670, 1]];
      namn.forEach(([n, nm, r]) => { const x = X(nm), y = r ? 114 : 84; s += `<line class="fig-ledare" x1="${f(x)}" y1="${y + 4}" x2="${f(x)}" y2="${yB - 2}"/>` + `<text x="${f(x)}" y="${y}" class="fig-text fig-kast-text fig-mitt fig-halo" data-farg-namn="${n}" data-nm="${nm}">${n}</text>`; });
      s += `<line class="fig-ljud-axel-linje" x1="${x0}" y1="${yB + hB + 4}" x2="${x1}" y2="${yB + hB + 4}"/>`;
      [400, 500, 600, 700].forEach(nm => { s += `<line class="fig-ljud-tick" data-nm="${nm}" x1="${f(X(nm))}" y1="${yB + hB + 4}" x2="${f(X(nm))}" y2="${yB + hB + 10}"/>` + LT(X(nm), yB + hB + 32, String(nm), 'fig-mitt'); });
      s += LT(x1, yB + hB + 58, 'våglängd (nm)', 'fig-hoger fig-ljud-axeltext') + `<g data-x0="${x0}" data-x1="${x1}" data-nm0="380" data-nm1="750"></g>`;
      H = yB + hB + 68;
      beskr = 'Det synliga spektrumet som ett färgband från violett till rött, med en våglängdsaxel under som visar 400, 500, 600 och 700 nanometer. Färgernas namn står där de ligger: violett, blått, grönt, gult, orange och rött. ' +
        'Ovanför bandet en våg som har kort våglängd vid violett och lång vid rött.';
    } else if (lage === 'regnbage') {
      // IV C3: schematisk sidovy, inte i skala. Solen bakom betraktaren (20° över horisonten); riktningen rakt mitt emot solen
      // går genom huvudets skugga (streckad). Rött når ögat från droppar 42° från den linjen, violett från droppar 40° från den.
      // Förstorad droppe: in (bryts), mot baksidan (reflekteras), ut (bryts), i 59° infallsvinkel; skillnaden mellan
      // färgerna är förstorad i droppen (n = 1,333 och 1,44), så att den syns.
      const yG = 268, ogo = [64, 218], e = 20 * GR, dS = [Math.cos(e), Math.sin(e)];
      s += `<line class="fig-bord" x1="8" y1="${yG}" x2="214" y2="${yG}"/>` + gubbe(60, yG, 56);
      s += `<circle class="fig-ljus-ogpunkt" data-oga="" cx="${ogo[0]}" cy="${ogo[1]}" r="2.4"/>`;
      // linjen mitt emot solen
      const tG = (yG - ogo[1]) / dS[1], mot = [ogo[0] + dS[0] * tG, yG];
      s += `<line class="fig-regn4-mot" data-roll="mot-solen" x1="${ogo[0]}" y1="${ogo[1]}" x2="${f(mot[0])}" y2="${f(mot[1])}"/>`;
      // dropparna och strålarna: solljus in längs dS, färgat ljus ut mot ögat
      const dropp = {};
      [['rott', 42], ['violett', 40]].forEach(([farg, v]) => { const a = e - v * GR, D = [ogo[0] + 248 * Math.cos(a), ogo[1] + 248 * Math.sin(a)]; dropp[farg] = D;
        s += vitt4([D[0] - 150 * dS[0], D[1] - 150 * dS[1]], [D[0] - 5 * dS[0], D[1] - 5 * dS[1]], `data-roll="sol" data-till="${farg}"`, farg === 'rott');
        s += `<circle class="fig-regn4-droppe" data-farg="${farg}" cx="${f(D[0])}" cy="${f(D[1])}" r="5"/>` + fStr4([D[0] - 5 * Math.cos(a), D[1] - 5 * Math.sin(a)], ogo, farg, `data-roll="till-ogat" data-vinkel="${v}"`, true);
        s += vinkelBage(ogo[0], ogo[1], farg === 'rott' ? 96 : 70, e, a, `data-vinkel="${v}" data-farg="${farg}"`).replace('class="fig-vinkel"', `class="fig-regn4-vinkel fig-spek-${farg}"`); });
      s += LT(ogo[0] + 106, ogo[1] - 34, '42°', 'fig-vanster fig-halo fig-spek-text-rott') + LT(ogo[0] + 78, ogo[1] - 10, '40°', 'fig-vanster fig-halo fig-spek-text-violett');
      s += sol3(28, 28, 12);
      // den förstorade droppen
      const C = [360, 72], R = 42, nF = { rott: 1.333, violett: 1.44 }, iv = 59 * GR;
      s += `<line class="fig-regn4-lupp" x1="${f(dropp.violett[0] + 3)}" y1="${f(dropp.violett[1] - 4)}" x2="${f(C[0] - R * 0.5)}" y2="${f(C[1] + R * 0.86)}"/>`;
      s += `<circle class="fig-regn4-stor" cx="${C[0]}" cy="${C[1]}" r="${R}"/>`;
      // ingångspunkten: normalen (utåt) vriden 59° från −dS, åt det håll som ger utgång nedåt vänster
      const rot = (v, a) => [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)];
      const n1 = rot([-dS[0], -dS[1]], iv), E1 = [C[0] + R * n1[0], C[1] + R * n1[1]];
      s += vitt4([E1[0] - 44 * dS[0], E1[1] - 44 * dS[1]], E1, 'data-roll="in-droppen"');
      const ut = {};
      ['rott', 'violett'].forEach(farg => { const d1 = bryt3(dS, n1, 1, nF[farg]);
        const t1 = -2 * skal([E1[0] - C[0], E1[1] - C[1]], d1), E2 = [E1[0] + d1[0] * t1, E1[1] + d1[1] * t1];
        const n2 = enh(C[0] - E2[0], C[1] - E2[1]), d2 = spegla(d1, n2), t2 = -2 * skal([E2[0] - C[0], E2[1] - C[1]], d2), E3 = [E2[0] + d2[0] * t2, E2[1] + d2[1] * t2];
        const n3 = enh(E3[0] - C[0], E3[1] - C[1]), d3 = bryt3(d2, [-n3[0], -n3[1]], nF[farg], 1); ut[farg] = d3;
        s += fStr4(E1, E2, farg, `data-roll="i-droppen" data-n="${nF[farg]}"`, false) + fStr4(E2, E3, farg, `data-roll="reflekterad" data-n="${nF[farg]}"`, false) +
          fStr4(E3, [E3[0] + 50 * d3[0], E3[1] + 50 * d3[1]], farg, `data-roll="ut-droppen" data-n="${nF[farg]}"`, farg === 'rott'); });
      s += `<g data-droppe="" data-cx="${C[0]}" data-cy="${C[1]}" data-r="${R}"></g>`;
      s += borjaHar(80, 22, 'fig-vanster') + steg(1, 66, 46, ['solljus bakifrån'], 1);
      s += steg(2, 300, 24, ['bryts in'], -1) + steg(3, 424, 130, ['reflekteras'], -1) + steg(4, 300, 78, ['bryts ut'], -1);
      s += steg(5, 236, 242, ['42° och 40° från', 'huvudets skugga'], 1);
      s += steg(6, 306, 182, ['rött ytterst,', 'violett innerst'], 1);
      H = 282; nSteg = 6;
      beskr = 'Regnbågen i sex steg, en schematisk sidovy som inte är i skala. 1: solljus kommer in bakifrån, över betraktarens huvud. 2: i en regndroppe, ritad förstorad, bryts ljuset när det går in, och färgerna skiljs åt. 3: ljuset reflekteras mot droppens baksida. 4: ljuset bryts igen när det går ut. ' +
        '5: vinklarna mäts vid ögat från riktningen rakt mitt emot solen, genom huvudets skugga: rött ungefär 42°, violett ungefär 40°. 6: rött ljus når ögat från droppar högre upp och violett från droppar längre ned, så regnbågen har rött ytterst och violett innerst. ' +
        'I den förstorade droppen är skillnaden mellan färgerna överdriven, och strålarna efter droppen är ritade i sina färger.';
    } else if (lage === 'rod-yta') {
      // IV C4: samma röda yta i vitt och i blått ljus. Vitt ljus: bara rött reflekteras mot ögat. Blått ljus: inget
      // reflekteras, och ytan ser svart ut.
      struktur = true;
      const panel = (x0, vitt) => { const T = [x0 + 104, 150], E = [x0 + 196, 62];
        let t = `<g class="fig-ljus-panel" data-panel="${vitt ? 'vitt' : 'blatt'}">`;
        t += `<rect class="${vitt ? 'fig-farg4-rodyta' : 'fig-farg4-svartyta'}" data-yta="" x="${x0 + 40}" y="${T[1]}" width="128" height="24"/>`;
        t += vitt ? vitt4([x0 + 14, 50], T, 'data-roll="in"') : fStr4([x0 + 14, 50], T, 'blatt', 'data-roll="in"');
        if (vitt) t += fStr4(T, [E[0] - 14, E[1] + 6], 'rott', 'data-roll="ut"');
        t += ogaFig(E[0], E[1], -1);
        return t + '</g>'; };
      s += panel(0, true) + panel(220, false) + `<line class="fig-ljud-skilje" x1="220" y1="20" x2="220" y2="246"/>`;
      s += LT(110, 206, 'vitt ljus:', 'fig-mitt fig-energi-ord') + LT(110, 232, 'ytan ser röd ut', 'fig-mitt') + LT(330, 206, 'blått ljus:', 'fig-mitt fig-energi-ord') + LT(330, 232, 'ytan ser svart ut', 'fig-mitt');
      H = 246;
      beskr = 'Samma röda yta två gånger. Till vänster träffas den av vitt ljus, och bara en röd stråle reflekteras mot ögat: ytan ser röd ut. Till höger träffas den av blått ljus, och inget ljus reflekteras: ytan ser svart ut.';
    } else if (lage === 'rott-filter') {
      // IV C5: vitt ljus genom ett prisma (förstorade brytningsindex, som C1); ett rött filter står i vägen för hela
      // spektrumet, och bara den röda delen når skärmen bakom
      struktur = true;
      const A = [128, 46], Bv = [64, 206], Cv = [192, 206], N = [['rott', 1.48], ['orange', 1.505], ['gult', 1.53], ['gront', 1.555], ['blatt', 1.585], ['violett', 1.62]];
      const ut1 = enh(A[1] - Bv[1], -(A[0] - Bv[0])), ut2 = enh(Cv[1] - A[1], -(Cv[0] - A[0])), S0 = [8, 170], P1 = [A[0] + (Bv[0] - A[0]) * 0.56, A[1] + (Bv[1] - A[1]) * 0.56], d0 = enh(P1[0] - S0[0], P1[1] - S0[1]);
      const xF = 316, xSk = 410;
      s += `<polygon class="fig-ljus-prisma" points="${A.join(',')} ${Bv.join(',')} ${Cv.join(',')}"/>` + vitt4(S0, P1, 'data-roll="in"');
      N.forEach(([farg, n]) => { const d1 = bryt3(d0, ut1, 1, n), P2 = skarning(P1, d1, A, enh(Cv[0] - A[0], Cv[1] - A[1])), d2 = bryt3(d1, [-ut2[0], -ut2[1]], n, 1), P3 = vidX(P2, d2, xF);
        s += fStr4(P1, P2, farg, 'data-roll="i-prismat"', false) + fStr4(P2, P3, farg, 'data-roll="till-filtret"', farg === 'gult');
        if (farg === 'rott') s += fStr4(P3, vidX(P2, d2, xSk), farg, 'data-roll="genom-filtret"'); });
      s += `<rect class="fig-farg4-filter" data-filter="rott" x="${xF}" y="60" width="10" height="200"/><line class="fig-skarm4" x1="${xSk + 4}" y1="60" x2="${xSk + 4}" y2="260"/>`;
      s += LT(xF + 5, 50, 'rött filter', 'fig-mitt') + LT(xSk + 4, 284, 'skärm', 'fig-hoger') + LT(40, 270, 'vitt ljus', 'fig-vanster');
      H = 292;
      beskr = 'Vitt ljus går in i ett prisma, och spektrumet sprids ut. Ett rött filter står i vägen för alla färgerna, och bara den röda delen kommer igenom och når skärmen bakom. Strålarna är ritade i sina färger.';
    } else if (lage === 'fargblandning') {
      // IV C6: additiv blandning (rött, grönt och blått ljus på svart) och subtraktiv (cyan, magenta och gul färg på vitt).
      // Varje överlapp är en egen yta (cirkeln klippt av de andra), med den blandning den får.
      struktur = true;
      const r = 42, uid = 'fig-bl4-' + (++ljusNr);
      const panel = (x0, add) => { const c0 = [x0 + 110, 104], P = [[c0[0], c0[1] - 26], [c0[0] - 24, c0[1] + 16], [c0[0] + 24, c0[1] + 16]];
        const F = add ? ['rott', 'gront', 'blatt'] : ['cyan', 'magenta', 'gult'], id = k => `${uid}-${add ? 'a' : 's'}-${k}`;
        const mix = add ? { 'rott+gront': 'gult', 'gront+blatt': 'cyan', 'rott+blatt': 'magenta', 'rott+gront+blatt': 'vitt' } : { 'cyan+magenta': 'blatt', 'magenta+gult': 'rott', 'cyan+gult': 'gront', 'cyan+magenta+gult': 'svart' };
        let t = `<g class="fig-ljus-panel" data-panel="${add ? 'additiv' : 'subtraktiv'}"><defs>` + P.map((p, k) => `<clipPath id="${id(k)}"><circle cx="${f(p[0])}" cy="${f(p[1])}" r="${r}"/></clipPath>`).join('') + '</defs>';
        t += `<rect class="${add ? 'fig-farg4-svart-bg' : 'fig-farg4-vit-bg'}" x="${x0 + 12}" y="22" width="196" height="166" rx="4"/>`;
        P.forEach((p, k) => { t += `<circle class="fig-bl4-${F[k]}" data-cirkel="${F[k]}" data-blandning="${F[k]}" cx="${f(p[0])}" cy="${f(p[1])}" r="${r}"/>`; });
        // överlappen två och två, sedan alla tre; en punkt inne i varje yta (för grinden)
        const inne = idx => { let best = null; for (let y = c0[1] - 80; y <= c0[1] + 80; y += 2) for (let x = c0[0] - 80; x <= c0[0] + 80; x += 2) {
          const ok = P.every((p, k) => (Math.hypot(x - p[0], y - p[1]) < r - 3) === idx.includes(k)); if (ok) { const m = Math.min(...P.map(p => Math.abs(Math.hypot(x - p[0], y - p[1]) - r))); if (!best || m > best[2]) best = [x, y, m]; } } return best; };
        [[0, 1], [1, 2], [0, 2], [0, 1, 2]].forEach(idx => { const namn = idx.map(k => F[k]).join('+'), farg = mix[namn], p = P[idx[idx.length - 1]], pk = inne(idx);
          let el = `<circle class="fig-bl4-${farg}" data-blandning="${namn}" data-farg="${farg}" data-punkt="${f(pk[0])},${f(pk[1])}" cx="${f(p[0])}" cy="${f(p[1])}" r="${r}"/>`;
          idx.slice(0, -1).forEach(k => { el = `<g clip-path="url(#${id(k)})">${el}</g>`; }); t += el; });
        return t + '</g>'; };
      s += panel(0, true) + panel(220, false);
      s += LT(110, 214, 'ljus: additiv', 'fig-mitt fig-energi-ord') + LT(330, 214, 'målarfärg: subtraktiv', 'fig-mitt fig-energi-ord');
      H = 226;
      beskr = 'Två sorters färgblandning sida vid sida. Till vänster tre överlappande cirklar av ljus på svart bakgrund, i rött, grönt och blått: där rött och grönt överlappar blir det gult, grönt och blått ger cyan, rött och blått ger magenta, och i mitten, där alla tre möts, blir det vitt. ' +
        'Till höger tre överlappande cirklar av målarfärg på vit bakgrund, i cyan, magenta och gult: cyan och magenta ger blått, magenta och gult ger rött, cyan och gult ger grönt, och i mitten blir det nästan svart.';
    } else if (lage === 'fargade-skuggor') {
      // IV C7: sett uppifrån. En röd, en grön och en blå lampa lyser mot en vit vägg; en hand skymmer en lampa i taget på
      // tre ställen (skuggan räknad som handens kanter projicerade från varje lampa). Där en lampa skyms får väggen de två
      // andras ljus: rött skymt ger cyan, grönt magenta, blått gult.
      const xL = 40, xH = 196, xV = 350, hand = [102, 116], L = [['rott', 70], ['gront', 104], ['blatt', 138]];
      const blandat = { rott: 'cyan', gront: 'magenta', blatt: 'gult' }, namn = { cyan: 'cyan', magenta: 'magenta', gult: 'gul' };
      s += `<rect class="fig-farg4-vagg" x="${xV}" y="20" width="12" height="194"/>`;
      L.forEach(([farg, y]) => { [hand[0], hand[1]].forEach(yh => { const yv = y + (yh - y) * (xV - xL) / (xH - xL); s += fStr4([xL + 8, y], [xV, yv], farg, `data-roll="kant" data-lampa="${farg}"`, false, 'fig-farg4-tunn'); }); });
      L.forEach(([farg, y]) => { const y1 = y + (hand[0] - y) * (xV - xL) / (xH - xL), y2 = y + (hand[1] - y) * (xV - xL) / (xH - xL), b = blandat[farg];
        s += `<rect class="fig-bl4-${b}" data-skugga="${farg}" data-farg="${b}" data-y1="${f(y1)}" data-y2="${f(y2)}" x="${xV}" y="${f(y1)}" width="12" height="${f(y2 - y1)}"/>`;
        s += LT(xV + 20, (y1 + y2) / 2 + 7, namn[b], 'fig-vanster');
        s += `<circle class="fig-bl4-${farg} fig-farg4-lampa" data-lampa="${farg}" data-y="${y}" cx="${xL}" cy="${y}" r="9"/>`; });
      s += `<rect class="fig-farg4-hand" data-hand="" data-y1="${hand[0]}" data-y2="${hand[1]}" data-x="${xH}" x="${xH - 5}" y="${hand[0]}" width="10" height="${hand[1] - hand[0]}" rx="4"/>`;
      s += `<g data-lamporna="${xL}" data-vaggen="${xV}"></g>`;
      s += borjaHar(40, 180, 'fig-mitt') + steg(1, 40, 202, ['tre lampor, väggen vit'], 1);
      s += steg(2, xH, 168, ['en hand'], 1) + steg(3, 226, 28, ['skymmer en', 'lampa i taget'], 1);
      s += steg(4, 424, 228, ['skuggorna blir färgade'], -1);
      H = 244; nSteg = 4;
      beskr = 'Färgade skuggor sedda uppifrån, i fyra steg. 1: en röd, en grön och en blå lampa bredvid varandra lyser mot en vit vägg, och där alla tre når blir väggen vit. 2: en hand står framför lamporna. 3: handen skymmer en lampa i taget, på tre olika ställen på väggen. ' +
        '4: där den röda lampan skyms blir skuggan cyan, där den gröna skyms blir den magenta och där den blå skyms blir den gul.';
    } else if (lage === 'solnedgang') {
      // IV C8: inte i skala. Jorden (en båge) med ett tunt luftlager. Mitt på dagen: solljuset går en kort väg genom
      // luften, lite blått sprids åt sidan. Solnedgång: solljuset går längs jordytan, en lång väg genom luften, och nästan
      // allt blått sprids bort längs vägen; rött ljus når betraktaren. Vägen genom luften räknas.
      struktur = true;
      const RJ = 300, h = 40, panel = (x0, dag) => { const C = [x0 + 62, 140 + RJ], O = [C[0], 140], yTopp = C[1] - RJ - h;
        let t = `<g class="fig-ljus-panel" data-panel="${dag ? 'dag' : 'kvall'}">`;
        t += `<path class="fig-farg4-luft" d="M${x0 + 2} ${f(C[1] - Math.sqrt((RJ + h) ** 2 - (x0 + 2 - C[0]) ** 2))} A${RJ + h} ${RJ + h} 0 0 1 ${x0 + 216} ${f(C[1] - Math.sqrt((RJ + h) ** 2 - (x0 + 216 - C[0]) ** 2))} L${x0 + 216} ${f(C[1] - Math.sqrt(RJ ** 2 - (x0 + 216 - C[0]) ** 2))} A${RJ} ${RJ} 0 0 0 ${x0 + 2} ${f(C[1] - Math.sqrt(RJ ** 2 - (x0 + 2 - C[0]) ** 2))} Z"/>`;
        t += `<path class="fig-farg4-jord" d="M${x0 + 2} ${f(C[1] - Math.sqrt(RJ ** 2 - (x0 + 2 - C[0]) ** 2))} A${RJ} ${RJ} 0 0 1 ${x0 + 216} ${f(C[1] - Math.sqrt(RJ ** 2 - (x0 + 216 - C[0]) ** 2))} L${x0 + 216} 250 L${x0 + 2} 250 Z"/>`;
        // solljuset: in i luftlagret och till betraktaren
        const d = dag ? enh(0.26, 1) : enh(-1, 0.012), Pin = (() => { const v = [O[0] - C[0], O[1] - C[1]], b = skal(v, d), c = skal(v, v) - (RJ + h) ** 2, u = -b - Math.sqrt(b * b - c); return [O[0] + u * d[0], O[1] + u * d[1]]; })();
        const vag = Math.hypot(O[0] - Pin[0], O[1] - Pin[1]), S = [Pin[0] - (dag ? 70 : 8) * d[0], Pin[1] - (dag ? 70 : 8) * d[1]];
        t += `<circle class="fig-farg4-sol" cx="${f(S[0] - 8 * d[0])}" cy="${f(S[1] - 8 * d[1])}" r="12"/>`;
        t += vitt4(S, Pin, 'data-roll="sol"', false);
        if (dag) t += vitt4(Pin, O, `data-roll="genom-luften" data-vag="${f(vag)}" data-farg-fram="vitt"`, true);
        else { const M = [(Pin[0] + O[0]) / 2, (Pin[1] + O[1]) / 2]; t += `<g data-roll="genom-luften" data-vag="${f(vag)}" data-farg-fram="rott">` + vitt4(Pin, [Pin[0] + (O[0] - Pin[0]) * 0.25, Pin[1] + (O[1] - Pin[1]) * 0.25], '', false) +
          fStr4([Pin[0] + (O[0] - Pin[0]) * 0.25, Pin[1] + (O[1] - Pin[1]) * 0.25], M, 'orange', '', false) + fStr4(M, O, 'rott', '', true) + '</g>'; }
        // blått som sprids åt sidan längs vägen
        const nSp = dag ? 1 : 5;
        for (let i = 0; i < nSp; i++) { const tt = (i + 0.6) / (nSp + 0.4), P = [Pin[0] + (O[0] - Pin[0]) * tt, Pin[1] + (O[1] - Pin[1]) * tt], a = (dag ? -20 : -110 + (i % 2) * 40) * GR;
          t += fStr4(P, [P[0] + 26 * Math.cos(a), P[1] + 26 * Math.sin(a)], 'blatt', 'data-roll="sprids"', false, 'fig-farg4-tunn') + `<circle class="fig-bl4-blatt" cx="${f(P[0] + 26 * Math.cos(a))}" cy="${f(P[1] + 26 * Math.sin(a))}" r="2"/>`; }
        t += gubbe(O[0], O[1], 22).replace('class="fig-ljud-person"', 'class="fig-ljud-person" data-betraktare=""');
        return t + '</g>'; };
      s += panel(0, true) + panel(220, false) + `<line class="fig-ljud-skilje" x1="220" y1="16" x2="220" y2="256"/>`;
      s += LT(110, 222, 'mitt på dagen', 'fig-mitt fig-energi-ord') + LT(330, 222, 'solnedgång', 'fig-mitt fig-energi-ord') + LT(220, 254, 'inte i skala', 'fig-mitt fig-ljus-skuggtext');
      H = 264;
      beskr = 'Solljus mitt på dagen och vid solnedgång, sida vid sida, inte i skala: jorden med ett tunt luftlager. Till vänster står solen högt, och ljuset går en kort väg genom luften. Lite blått ljus sprids åt sidan, solen ser vit eller gul ut och himlen blå. ' +
        'Till höger står solen vid horisonten, och ljuset går en lång väg genom luften. Nästan allt blått ljus sprids bort längs vägen, och det som når betraktaren är rött ljus.';
    } else if (lage === 'spektrallinjer') {
      // IV C9: principbild med ett påhittat grundämne (linjer vid 434, 486, 589 och 656 nm): kontinuerligt spektrum,
      // emissionsspektrum (ljusa linjer på mörkt) och absorptionsspektrum (mörka linjer på exakt samma våglängder)
      struktur = true;
      const x0 = 20, x1 = 420, X = nm => x0 + (nm - 380) / 370 * (x1 - x0), hB = 24, linjer = [434, 486, 589, 656];
      const rad = (y, typ, namn) => { let t = `<g data-rad="${typ}">`;
        if (typ === 'emission') { t += `<rect class="fig-farg4-svart-bg" x="${x0}" y="${y}" width="${x1 - x0}" height="${hB}"/>`;
          linjer.forEach(nm => { t += `<rect class="fig-spek-${fargAv4(nm)}" data-linje="${nm}" data-x="${f(X(nm))}" x="${f(X(nm) - 2)}" y="${y}" width="4" height="${hB}"/>`; }); }
        else { t += spekBand4(x0, y, x1 - x0, hB, 380, 750, 'data-roll="kontinuerligt"');
          if (typ === 'absorption') linjer.forEach(nm => { t += `<rect class="fig-farg4-svartlinje" data-linje="${nm}" data-x="${f(X(nm))}" x="${f(X(nm) - 2)}" y="${y}" width="4" height="${hB}"/>`; }); }
        return t + '</g>' + rader(x0, y + hB + 24, namn, 'fig-vanster'); };
      s += rad(10, 'kontinuerligt', ['kontinuerligt spektrum: glödande fast ämne']);
      s += rad(80, 'emission', ['emissionsspektrum: lysande tunn gas']);
      s += rad(150, 'absorption', ['absorptionsspektrum: samma gas framför', 'ett glödande ämne']);
      H = 236;
      beskr = 'Tre spektrum under varandra, en principbild med ett påhittat grundämne. Överst ett kontinuerligt spektrum från violett till rött, från ett glödande fast ämne. I mitten ett nästan svart band med några skarpa ljusa linjer, emissionsspektrumet från en lysande tunn gas. ' +
        'Nederst ett kontinuerligt spektrum med mörka linjer på exakt samma ställen som de ljusa linjerna, absorptionsspektrumet när samma gas står framför ett glödande ämne.';
    } else if (lage === 'em-spektrum') {
      // IV D1: våglängden på logaritmisk skala från 10⁻¹² m till 10³ m, lika långt mellan tiopotenserna (26,7 enheter).
      // Områdena (gränserna ungefärliga) i neutrala toner, synligt ljus (380–750 nm) smalt i spektralfärger. Namnen med
      // exempel ovanför och under axeln, så att ledarna inte korsar något namn. Pilarna överst pekar mot kort våglängd.
      struktur = true;
      const x0 = 20, x1 = 420, X = lg => x0 + (lg + 12) / 15 * (x1 - x0), AX = 178, hA = 14, lg = Math.log10;
      const omr = [['gamma', -12, -11], ['rontgen', -11, -8], ['uv', -8, lg(380e-9)], ['synligt', lg(380e-9), lg(750e-9)], ['ir', lg(750e-9), -3], ['mikro', -3, 0], ['radio', 0, 3]];
      s += pil4([196, 34], [x0, 34], 'fig-em4-pil', 'data-pil="frekvens"') + LT(108, 24, 'högre frekvens', 'fig-mitt fig-halo');
      s += pil4([x1, 34], [236, 34], 'fig-em4-pil', 'data-pil="energi"') + LT(328, 24, 'mer energi per foton', 'fig-mitt fig-halo');
      s += vagSvep4(x0, x1, 57, 9, 5, 64, 'fig-vag4', 'data-roll="vag"');
      omr.forEach(([n, a, b], i) => { s += n === 'synligt' ? spekBand4(X(a), AX, X(b) - X(a), hA, 380, 750, `data-omrade="synligt" data-lg0="${f(a * 1000) / 1000}" data-lg1="${f(b * 1000) / 1000}"`)
        : `<rect class="fig-em4-omrade fig-em4-ton${i % 2}" data-omrade="${n}" data-lg0="${f(a * 1000) / 1000}" data-lg1="${f(b * 1000) / 1000}" x="${f(X(a))}" y="${AX}" width="${f(X(b) - X(a))}" height="${hA}"/>`; });
      for (let e = -12; e <= 3; e++) s += `<line class="fig-ljud-tick" data-exp="${e}" x1="${f(X(e))}" y1="${AX + hA}" x2="${f(X(e))}" y2="${AX + hA + 5}"/>`;
      // namnen: [område, rader, x (ankare), ankare, över/under, rad (0 närmast)]
      const mitt = n => { const o = omr.find(x => x[0] === n); return X((o[1] + o[2]) / 2); };
      const N = [['gamma', ['gammastrålning', 'strålbehandling'], 8, 'fig-vanster', -1, 0], ['ir', ['infrarött', 'värmekamera'], mitt('ir'), 'fig-mitt', -1, 0],
        ['uv', ['ultraviolett', 'solbränna'], mitt('uv'), 'fig-mitt', -1, 1], ['radio', ['radiovågor', 'radio'], 432, 'fig-hoger', -1, 1],
        ['rontgen', ['röntgenstrålning', 'röntgenbild'], 30, 'fig-vanster', 1, 0], ['mikro', ['mikrovågor', 'mikrovågsugn och wifi'], mitt('mikro') - 6, 'fig-mitt', 1, 0],
        ['synligt', ['synligt ljus', 'ögat, 380–750 nm'], mitt('synligt'), 'fig-mitt', 1, 1]];
      N.forEach(([n, rr, x, k, sida, rad]) => { const xm = mitt(n);
        if (sida < 0) { const yN = AX - 40 - rad * 52; s += ledare(xm, AX - 2, xm, yN + 34) + `<text x="${f(x)}" y="${yN}" class="fig-text fig-kast-text ${k} fig-energi-ord fig-halo" data-namn="${n}">${esc(rr[0])}</text>` + LT(x, yN + 26, rr[1], k + ' fig-halo'); }
        else { const yN = AX + hA + 30 + rad * 52; s += ledare(xm, AX + hA + 6, xm, yN - 20) + `<text x="${f(x)}" y="${yN}" class="fig-text fig-kast-text ${k} fig-energi-ord fig-halo" data-namn="${n}">${esc(rr[0])}</text>` + rr.slice(1).map((r, j) => LT(x, yN + 26 * (j + 1), r, k + ' fig-halo')).join(''); } });
      const yS = AX + hA + 30 + 52 + 26 + 30;
      s += `<line class="fig-em4-kant" x1="${x0}" y1="${AX + hA + 6}" x2="${x0}" y2="${yS - 20}"/><line class="fig-em4-kant" x1="${x1}" y1="${AX + hA + 6}" x2="${x1}" y2="${yS - 20}"/>`;
      s += LT(x0, yS, '0,000 000 000 001 m', 'fig-vanster') + LT(x1, yS, '1 000 m', 'fig-hoger') + LT(296, yS, 'våglängd', 'fig-mitt fig-ljud-axeltext');
      s += `<g data-axel="" data-x0="${x0}" data-x1="${x1}" data-lg0="-12" data-lg1="3"></g>`;
      H = yS + 12;
      beskr = 'Det elektromagnetiska spektrumet längs en vågrät axel med våglängden på logaritmisk skala, från 0,000 000 000 001 m till vänster till 1 000 m till höger, med lika långt mellan varje tiopotens. Ovanför axeln en våg som har kort våglängd till vänster och lång till höger, och överst två pilar mot vänster: högre frekvens och mer energi per foton. ' +
        'Områdena från vänster: gammastrålning (strålbehandling), röntgenstrålning (röntgenbild), ultraviolett (solbränna), ett smalt band synligt ljus i regnbågens färger från 380 till 750 nm (ögat), infrarött (värmekamera), mikrovågor (mikrovågsugn och wifi) och radiovågor (radio).';
    } else if (lage === 'foton-energi') {
      // IV D2: samma amplitud; energistapeln i proportion till frekvensen (våglängderna 80 och 16: fem gånger)
      struktur = true;
      const rad = (y, lam, stapel, namn) => `<g data-rad="${lam > 40 ? 'lang' : 'kort'}">` + vag4([20, y], [256, y], 16, lam, 0, 'fig-vag4', `data-roll="vag"`) +
        `<rect class="fig-em4-energi" data-energi="${f(stapel)}" x="${300}" y="${f(y + 24 - stapel)}" width="34" height="${f(stapel)}"/><line class="fig-ljud-axel-linje" x1="292" y1="${y + 24}" x2="344" y2="${y + 24}"/></g>` +
        rader(20, y + 54, namn, 'fig-vanster');
      s += rad(52, 80, 12, ['lång våglängd, låg frekvens:', 'lite energi per foton']);
      s += rad(188, 16, 60, ['kort våglängd, hög frekvens:', 'mycket energi per foton']);
      s += LT(317, 26, 'energi', 'fig-mitt fig-ljud-axeltext');
      H = 282;
      beskr = 'Två vågor med samma amplitud. Överst en lång våg, med lång våglängd och låg frekvens, och en liten stapel: lite energi per foton. Nederst en kort, tät våg, med kort våglängd och hög frekvens, och en stor stapel: mycket energi per foton.';
    } else if (lage === 'herschel') {
      // IV D3: sett från sidan. Solljus genom en springa i en mörk skärm till ett prisma; spektrumet faller på bordet.
      // Prismat räknas som i C1 (förstorade brytningsindex) och hela uppställningen vrids 38°, så att ljuset faller brant mot
      // bordet. Infrarött (n = 1,455, streckat: inget syns) hamnar strax utanför det röda. Termometrar i det blå, gula och
      // röda, strax utanför det röda och en kontrolltermometer i skuggan vid sidan av, utanför allt ljus.
      const yB = 240, N = [['rott', 1.48], ['orange', 1.505], ['gult', 1.53], ['gront', 1.555], ['blatt', 1.585], ['violett', 1.62], ['ir', 1.455]];
      const vr = 38 * GR, cs = Math.cos(vr), sn = Math.sin(vr), Q = [118, 92], rp = p => [Q[0] + p[0] * cs - p[1] * sn, Q[1] + p[0] * sn + p[1] * cs], rv = v => [v[0] * cs - v[1] * sn, v[0] * sn + v[1] * cs];
      const A = [0, -44], Bv = [-38, 26], Cv = [38, 26], P1 = [A[0] + (Bv[0] - A[0]) * 0.56, A[1] + (Bv[1] - A[1]) * 0.56], S0 = [-130, 40], d0 = enh(P1[0] - S0[0], P1[1] - S0[1]);
      const ut1 = enh(A[1] - Bv[1], -(A[0] - Bv[0])), ut2 = enh(Cv[1] - A[1], -(Cv[0] - A[0]));
      s += `<rect class="fig-ljus-bord3" x="8" y="${yB}" width="${B - 16}" height="7"/>`;
      const Sg = rp(S0);
      s += `<polygon class="fig-ljus-prisma" points="${[A, Bv, Cv].map(rp).map(p => f(p[0]) + ',' + f(p[1])).join(' ')}"/>`;
      s += vitt4(Sg, rp(P1), 'data-roll="sol"');
      const traff = {};
      N.forEach(([farg, n]) => { const d1 = bryt3(d0, ut1, 1, n), P2 = skarning(P1, d1, A, enh(Cv[0] - A[0], Cv[1] - A[1])), d2 = bryt3(d1, [-ut2[0], -ut2[1]], n, 1);
        const a = rp(P1), b = rp(P2), dv = rv(d2), T = vidY(b, dv, yB); traff[farg] = T[0];
        s += farg === 'ir' ? `<line class="fig-herschel4-ir" data-roll="ir" x1="${f(b[0])}" y1="${f(b[1])}" x2="${f(T[0])}" y2="${f(T[1])}"/>`
          : fStr4(a, b, farg, '', false) + fStr4(b, T, farg, 'data-roll="spektrum"', false); });
      // den mörka skärmen med springan (solljuset kommer bara in där)
      const sp = [Sg[0] + (rp(P1)[0] - Sg[0]) * 0.3, Sg[1] + (rp(P1)[1] - Sg[1]) * 0.3];
      s += `<line class="fig-herschel4-skarm" x1="${f(sp[0])}" y1="8" x2="${f(sp[0])}" y2="${f(sp[1] - 5)}"/><line class="fig-herschel4-skarm" x1="${f(sp[0])}" y1="${f(sp[1] + 5)}" x2="${f(sp[0])}" y2="${yB}"/>`;
      // termometrarna (vätskans höjd i proportion till temperaturen över 18 °C); kontrollen i skuggan längst till höger
      const xK = 404, term = [['blatt', traff.blatt, 22], ['gult', traff.gult, 23], ['rott', traff.rott, 24.5], ['ir', traff.ir + 3, 26], ['kontroll', xK, 21]];
      s += `<rect class="fig-herschel4-skugga" data-x1="${xK - 26}" data-x2="${xK + 26}" x="${xK - 26}" y="${yB - 78}" width="52" height="78"/><line class="fig-herschel4-skarm" x1="${xK - 30}" y1="${yB - 80}" x2="${xK + 30}" y2="${yB - 80}"/>`;
      term.forEach(([n, x, tt]) => { s += termometer4(x, yB - 7, (tt - 18) * 7, tt, `data-term="${n}"`); });
      s += `<g data-traff="${['violett', 'blatt', 'gult', 'rott', 'ir'].map(k => k + ':' + f(traff[k])).join(',')}"></g>`;
      s += ledare(traff.ir + 4, yB - 70, traff.ir + 40, 192) + LT(traff.ir + 42, 186, 'infrarött', 'fig-vanster fig-ljus-skuggtext');
      s += borjaHar(36, 186, 'fig-vanster') + steg(1, 50, 210, ['solljus genom', 'ett prisma'], 1);
      s += steg(2, 230, 40, ['termometrar i blått,', 'gult och rött'], 1);
      s += steg(3, 300, 100, ['utanför det röda', 'och i skuggan'], 1);
      s += steg(4, 240, 268, ['högst: utanför det röda'], 1);
      H = 290; nSteg = 4;
      beskr = 'Herschels försök i fyra steg, sett från sidan. 1: solljus går genom ett prisma och bildar ett spektrum på ett bord. 2: termometrar läggs i det blå, gula och röda ljuset. 3: en termometer läggs strax utanför det röda, där inget ljus syns, och en kontrolltermometer i skuggan vid sidan av. ' +
        '4: termometern utanför det röda visar högst temperatur, högre än kontrolltermometern. Där finns osynlig infraröd strålning. Färgerna är ritade i sina färger.';
    } else if (lage === 'fluorescens') {
      // IV D4: osynlig UV (kort våg, streckad) träffar en vit tröja; ämnena i tyget tar upp den och skickar ut synligt
      // blått ljus med längre våglängd (12 mot 26), som ögat ser
      const T = [216, 150];
      s += `<g class="fig-fluor4-lampa"><rect x="18" y="34" width="54" height="22" rx="4"/><text x="45" y="51" class="fig-text fig-kast-text fig-mitt fig-fluor4-uv">UV</text></g>`;
      s += vag4([76, 56], [T[0] - 40, T[1] - 36], 7, 12, 0, 'fig-fluor4-uvvag', 'data-roll="uv"');
      s += `<path class="fig-fluor4-troja" data-troja="" d="M${T[0] - 34} ${T[1] - 44} L${T[0] - 12} ${T[1] - 52} Q${T[0]} ${T[1] - 44} ${T[0] + 12} ${T[1] - 52} L${T[0] + 34} ${T[1] - 44} L${T[0] + 52} ${T[1] - 22} L${T[0] + 38} ${T[1] - 12} L${T[0] + 30} ${T[1] - 20} L${T[0] + 30} ${T[1] + 50} L${T[0] - 30} ${T[1] + 50} L${T[0] - 30} ${T[1] - 20} L${T[0] - 38} ${T[1] - 12} L${T[0] - 52} ${T[1] - 22} Z"/>`;
      [[-10, -8], [8, 6], [-6, 24], [14, 30], [2, -24]].forEach(([dx, dy]) => { s += `<circle class="fig-fluor4-amne" cx="${T[0] + dx}" cy="${T[1] + dy}" r="2.4"/>`; });
      s += vag4([T[0] + 44, T[1] - 30], [356, 74], 7, 26, 0, 'fig-fluor4-blavag fig-spek-blatt', 'data-roll="blatt"') + ogaFig(380, 62, -1);
      s += borjaHar(80, 186, 'fig-mitt') + steg(1, 80, 210, ['osynlig UV', '(kort våg)'], 1);
      s += steg(2, T[0] + 20, 236, ['tyget tar upp UV'], 0);
      s += steg(3, 330, 128, ['synligt blått', '(längre våg)'], 1);
      s += steg(4, 340, 26, ['ögat ser', 'tröjan lysa'], -1);
      H = 290; nSteg = 4;
      beskr = 'Fluorescens i fyra steg. 1: osynlig ultraviolett strålning, ritad som en kort, streckad våg, träffar en vit tröja. 2: ämnen i tyget tar upp UV-strålningen. 3: tyget skickar ut synligt blått ljus, med längre våglängd. 4: ögat ser tröjan lysa.';
    } else if (lage === 'rontgen') {
      // IV D5: röntgenröret skickar strålning mot en hand; i mjuk vävnad går det mesta igenom, i benen stoppas mer;
      // detektorn bakom mäter, och en dator gör om mätningen till en bild (två olika steg)
      const yR = [64, 76, 88, 100, 112, 124, 136, 148, 160], xH = [168, 232], ben = [[92, 108], [124, 136]];
      s += `<g class="fig-rontgen4-ror"><rect x="14" y="80" width="52" height="64" rx="8"/></g>` + LT(6, 172, 'röntgenrör', 'fig-vanster');
      s += `<path class="fig-rontgen4-hand" d="M${xH[0]} 54 Q${xH[0] - 6} 112 ${xH[0]} 170 L${xH[1]} 170 Q${xH[1] + 6} 112 ${xH[1]} 54 Z"/>`;
      ben.forEach(([a, b]) => { s += `<rect class="fig-rontgen4-ben" data-ben="" data-y1="${a}" data-y2="${b}" x="${xH[0] + 6}" y="${a}" width="${xH[1] - xH[0] - 12}" height="${b - a}" rx="5"/>`; });
      const xD = 316;
      s += `<rect class="fig-rontgen4-detektor" data-detektor="" x="${xD}" y="44" width="10" height="136"/>`;
      yR.forEach(y => { const iBen = ben.some(([a, b]) => y > a - 1 && y < b + 1);
        s += `<line class="fig-rontgen4-stral" data-roll="in" data-y="${y}" x1="66" y1="${y}" x2="${xH[0]}" y2="${y}"/>`;
        if (!iBen) s += `<line class="fig-rontgen4-stral" data-roll="igenom" data-y="${y}" x1="${xH[0]}" y1="${y}" x2="${xD}" y2="${y}"/><polygon class="fig-rontgen4-spets" points="${xD},${y} ${xD - 8},${y - 3.5} ${xD - 8},${y + 3.5}"/>`;
        else s += `<line class="fig-rontgen4-stopp" data-roll="stoppas" data-y="${y}" x1="${xH[0]}" y1="${y}" x2="${xH[0] + 14}" y2="${y}"/>`; });
      // datorn och bilden (ben ljusa, mjuk vävnad mörk)
      s += `<path class="fig-rontgen4-kabel" d="M${xD + 5} 180 Q${xD + 5} 184 380 184"/><rect class="fig-rontgen4-dator" data-dator="" x="378" y="172" width="30" height="22" rx="3"/>`;
      s += `<rect class="fig-rontgen4-bild" data-bild="" x="352" y="44" width="80" height="112" rx="3"/><path class="fig-rontgen4-bildhand" d="M370 50 Q366 100 370 150 L414 150 Q418 100 414 50 Z"/>`;
      ben.forEach(([a, b]) => { const k = 100 / 126; s += `<rect class="fig-rontgen4-bildben" data-bildben="" x="374" y="${f(50 + (a - 54) * k)}" width="36" height="${f((b - a) * k)}" rx="3"/>`; });
      s += borjaHar(40, 22, 'fig-mitt') + steg(1, 40, 44, ['strålning'], 1);
      s += steg(2, 120, 214, ['mjuk vävnad:', 'det mesta går igenom'], 0);
      s += steg(3, 250, 22, ['benen stoppar mer'], 1);
      s += steg(4, 300, 214, ['detektor'], -1);
      s += steg(5, 424, 214, ['datorn gör', 'en bild'], -1);
      H = 290; nSteg = 5;
      beskr = 'En röntgenbild i fem steg. 1: ett röntgenrör skickar strålning mot en hand. 2: i den mjuka vävnaden går det mesta av strålningen igenom. 3: i benen stoppas mer av strålningen. 4: en detektor bakom handen mäter hur mycket strålning som har kommit igenom. ' +
        '5: en dator gör om mätningen till en bild, där benen är ljusa och den mjuka vävnaden mörk.';
    } else if (lage === 'jonisering-grans') {
      // IV D6: samma axel som D1, förenklad; den ungefärliga gränsen (streckad) vid ca 100 nm, i den kortvågiga delen av UV
      struktur = true;
      const x0 = 20, x1 = 420, X = lg => x0 + (lg + 12) / 15 * (x1 - x0), AX = 122, hA = 14, xG = X(-7);
      const omr = [['gamma', -12, -11], ['rontgen', -11, -8], ['uv', -8, Math.log10(380e-9)], ['synligt', Math.log10(380e-9), Math.log10(750e-9)], ['ir', Math.log10(750e-9), -3], ['mikro', -3, 0], ['radio', 0, 3]];
      omr.forEach(([n, a, b], i) => { s += `<rect class="fig-em4-omrade fig-em4-ton${i % 2}" data-omrade="${n}" data-lg0="${f(a * 1000) / 1000}" data-lg1="${f(b * 1000) / 1000}" x="${f(X(a))}" y="${AX}" width="${f(X(b) - X(a))}" height="${hA}"/>`; });
      for (let e = -12; e <= 3; e++) s += `<line class="fig-ljud-tick" data-exp="${e}" x1="${f(X(e))}" y1="${AX + hA}" x2="${f(X(e))}" y2="${AX + hA + 5}"/>`;
      s += `<line class="fig-em4-grans" data-grans="" data-lg="-7" x1="${f(xG)}" y1="${AX - 66}" x2="${f(xG)}" y2="${AX + hA + 44}"/>` + LT(xG, AX - 74, 'ungefärlig gräns', 'fig-mitt fig-halo');
      s += LT(x0, AX + hA + 30, 'kort våglängd', 'fig-vanster fig-ljus-skuggtext') + LT(x1, AX + hA + 30, 'lång våglängd', 'fig-hoger fig-ljus-skuggtext');
      s += rader(8, AX + hA + 70, ['joniserande:', 'kortvågig UV,', 'röntgen, gamma'], 'fig-vanster') + rader(xG + 14, AX + hA + 70, ['icke-joniserande:', 'det mesta av UV, synligt ljus,', 'infrarött, mikrovågor, radiovågor'], 'fig-vanster');
      H = AX + hA + 70 + 2 * LRAD + 14;
      beskr = 'Samma spektrumaxel som i figuren över hela spektrumet, förenklad, med kort våglängd till vänster och lång till höger. En lodrät streckad linje i den kortvågiga delen av UV är märkt ungefärlig gräns. ' +
        'Till vänster om den: joniserande strålning, kortvågig UV, röntgen och gamma. Till höger: icke-joniserande strålning, det mesta av UV, synligt ljus, infrarött, mikrovågor och radiovågor.';
    } else if (lage === 'laser-vagor') {
      // IV D7: vitt ljus (olika våglängd, riktning och fas), enfärgat ljus (samma våglängd, olika fas) och laserljus
      // (samma våglängd, samma riktning, i takt)
      struktur = true;
      const panel = (x0, typ) => { let t = `<g class="fig-ljus-panel" data-panel="${typ}">`;
        const V = typ === 'vitt' ? [[18, -12, 0, 62], [28, 6, 0.3, 92], [12, -8, 0.6, 140], [22, 10, 0.85, 160]] : typ === 'enfarg' ? [[20, 0, 0], [20, 0, 0.35], [20, 0, 0.6], [20, 0, 0.85]] : [[20, 0, 0], [20, 0, 0], [20, 0, 0], [20, 0, 0]];
        V.forEach(([lam, v, fas, y0], i) => { const y = y0 || 56 + i * 34, a = [x0 + 12, y], L = 118, b = [a[0] + L * Math.cos(v * GR), a[1] + L * Math.sin(v * GR)];
          t += vag4(a, b, 8, lam, fas, 'fig-vag4', `data-vag="${i}"`); });
        return t + '</g>'; };
      s += panel(0, 'vitt') + panel(147, 'enfarg') + panel(294, 'laser');
      s += LT(73, 210, 'vitt ljus', 'fig-mitt fig-energi-ord') + LT(220, 210, 'enfärgat ljus', 'fig-mitt fig-energi-ord') + LT(367, 210, 'laserljus', 'fig-mitt fig-energi-ord');
      s += `<line class="fig-ljud-skilje" x1="146" y1="30" x2="146" y2="190"/><line class="fig-ljud-skilje" x1="293" y1="30" x2="293" y2="190"/>`;
      H = 222;
      beskr = 'Tre sorters ljus som vågor sida vid sida. Vitt ljus: vågor med olika våglängd, åt olika håll och i otakt. Ljus av en färg: vågor med samma våglängd men i otakt. Laserljus: vågor med samma våglängd, åt samma håll och i takt.';
    } else if (lage === 'dubbelspalt') {
      // IV D8: sett uppifrån. Raka vågfronter (λ = 16) mot en skiva med två springor (avstånd 80); från varje springa sprids
      // halvcirkelformade vågor. På skärmen ljusa band där vägskillnaden är hela våglängder och mörka där den är halva.
      struktur = true;
      const lam = 16, xS = 96, yc = 112, d = 80, xSk = 322, sp = [yc - d / 2, yc + d / 2];
      for (let x = 14; x < xS - 2; x += lam) s += `<line class="fig-ljus-front" data-front="rak" x1="${x}" y1="${yc - 62}" x2="${x}" y2="${yc + 62}"/>`;
      s += pil4([20, yc - 76], [80, yc - 76], 'fig-ljud-riktning');
      s += `<path class="fig-dubbel4-skiva" d="M${xS} 20 L${xS} ${sp[0] - 3} M${xS} ${sp[0] + 3} L${xS} ${sp[1] - 3} M${xS} ${sp[1] + 3} L${xS} ${2 * yc - 20}"/>`;
      sp.forEach((y, j) => { for (let r = lam; r < xSk - xS - 4; r += lam) { const p = []; for (let g = -88; g <= 88; g += 4) { const x = xS + r * Math.cos(g * GR), yy = y + r * Math.sin(g * GR); if (x < xSk - 2 && yy > 16 && yy < 2 * yc - 16) p.push(f(x) + ',' + f(yy)); }
        if (p.length > 1) s += `<polyline class="fig-ljus-front fig-dubbel4-cirkel" data-springa="${j}" points="${p.join(' ')}"/>`; } });
      // skärmens band: intensiteten cos²(π·Δ/λ), Δ = vägskillnaden från springorna
      const I = y => { const D = Math.hypot(xSk - xS, y - sp[0]) - Math.hypot(xSk - xS, y - sp[1]); return Math.cos(Math.PI * D / lam) ** 2; };
      s += `<rect class="fig-dubbel4-mork" x="${xSk}" y="20" width="14" height="${2 * yc - 40}"/>`;
      for (let y = 20; y < 2 * yc - 20; y += 2) { const v = I(y + 1); s += `<rect class="fig-dubbel4-band" data-y="${y + 1}" data-i="${f(v * 100) / 100}" x="${xSk}" y="${y}" width="14" height="2.2" style="fill-opacity: ${f((0.1 + 0.9 * v) * 100) / 100}"/>`; }
      s += `<rect class="fig-dubbel4-skarm" x="${xSk}" y="20" width="14" height="${2 * yc - 40}"/>`;
      s += `<g data-dubbel="" data-springor="${sp.join(',')}" data-x="${xS}" data-skarm="${xSk}" data-lam="${lam}" data-mitt="${yc}"></g>`;
      // ett ljust och ett mörkt band (räknade) med namn
      const ljust = yc, mork = (() => { let y = yc; while (I(y) > 0.02) y++; return y; })();
      s += ledare(xSk + 16, ljust, 344, 40) + rader(344, 30, ['ljusa band:', 'vågorna', 'förstärker', 'varandra'], 'fig-vanster');
      s += ledare(xSk + 16, mork, 344, 150) + rader(344, 164, ['mörka band:', 'de tar ut', 'varandra'], 'fig-vanster');
      s += LT(xS, 2 * yc + 10, 'två springor', 'fig-mitt');
      H = 2 * yc + 22;
      beskr = 'Youngs dubbelspaltförsök sett uppifrån. Ljus av en färg kommer från vänster, med raka vågfronter, mot en skiva med två smala springor. Från varje springa sprids halvcirkelformade vågor, som överlappar. ' +
        'På skärmen till höger blir det ett mönster med flera ljusa och mörka band: ljusa band där vågorna förstärker varandra, mörka band där de tar ut varandra. Mitt på skärmen är bandet ljust.';
    } else if (lage === 'fotoeffekt') {
      // IV D9: rött ljus (många fotoner) mot en metallplatta: inga elektroner; UV-ljus (några få fotoner): elektroner
      // flyger ut. Fotonerna som vågiga pilar, UV streckad i violett (osynligt).
      struktur = true;
      const foton = (a, b, farg, uv) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
        return vag4(a, [b[0] - u[0] * 8, b[1] - u[1] * 8], 4, uv ? 7 : 14, 0, `fig-foton4 fig-spek-${farg} ${uv ? 'fig-foton4-uv' : ''}`, `data-foton="${uv ? 'uv' : 'rott'}"`) +
          `<polygon class="fig-spek-${farg}" points="${f(b[0])},${f(b[1])} ${f(b[0] - 9 * u[0] - 4 * u[1])},${f(b[1] - 9 * u[1] + 4 * u[0])} ${f(b[0] - 9 * u[0] + 4 * u[1])},${f(b[1] - 9 * u[1] - 4 * u[0])}"/>`; };
      const panel = (x0, uv) => { let t = `<g class="fig-ljus-panel" data-panel="${uv ? 'uv' : 'rott'}"><rect class="fig-foton4-metall" x="${x0 + 20}" y="150" width="180" height="22"/>`;
        const fx = uv ? [80, 140] : [34, 62, 90, 118, 146, 174];
        fx.forEach((x, i) => { t += foton([x0 + x - 30, 40 + (i % 2) * 14], [x0 + x, 146], uv ? 'violett' : 'rott', uv); });
        if (uv) [[86, -60], [146, -40]].forEach(([x, v]) => { const a = [x0 + x + 6, 146], e = [a[0] + 46 * Math.cos(v * GR), a[1] + 46 * Math.sin(v * GR)];
          t += `<g class="fig-foton4-elektron" data-elektron=""><line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(e[0])}" y2="${f(e[1])}"/><circle cx="${f(e[0])}" cy="${f(e[1])}" r="5"/></g>`; });
        return t + '</g>'; };
      s += panel(0, false) + panel(220, true) + `<line class="fig-ljud-skilje" x1="220" y1="20" x2="220" y2="254"/>`;
      s += LT(110, 204, 'rött ljus:', 'fig-mitt fig-energi-ord') + LT(110, 230, 'för lite energi per foton', 'fig-mitt') + LT(330, 204, 'UV-ljus:', 'fig-mitt fig-energi-ord') + rader(330, 230, ['tillräckligt med', 'energi per foton'], 'fig-mitt');
      s += LT(330, 34, 'elektroner', 'fig-vanster fig-ljus-skuggtext').replace('x="330"', 'x="356"');
      H = 266;
      beskr = 'Den fotoelektriska effekten, sida vid sida. Till vänster träffar många fotoner av rött ljus en metallplatta, men inga elektroner lossnar: varje foton har för lite energi. Till höger träffar några få fotoner av UV-ljus samma platta, och elektroner flyger ut: varje foton har tillräckligt med energi.';
    // </IV-LAGEN>
    } else fel('ljus: okänt läge ”' + lage + '”');
    return { svg: ljudSvg(B, H, s, 'ljus', lage, nSteg, struktur), beskrivning: d.beskrivning || beskr };
  });
  // <V-UNIVERSUM arbetsorder 41>
  /* ---------- Universum (Kraft och rörelse V Repetition: universum, arbetsorder 41, 2026-11-26) ----------
   * En ny figurtyp, ritad som ljud och ljus (VI): text 19 enheter, förlopp med numrerade steg ("börja här", en kort mening
   * intill), strukturer bara namn, och varje figur skriver sina mått i elementen (data-*), så att grinden mäter det figuren
   * påstår (verktyg/bok-grind.js, figurKoll: lj, svg[data-universum]).
   *   universum, lage: A 'skalor' (A1) | 'big-bang' (A2, steg 1–7) | 'ballong' (A3, steg 1–3) | 'livscykel' (A4, steg 1–3,
   *     4a–6a, 4b–6b) | 'passage' (A5, steg 1–4) | 'stjarna-balans' (A7) | 'rotationskurva' (A8) | 'vickar' (A9);
   *     B 'planeter' (B1) | 'varldsbilder' (B3) | 'manfaser8' (B4) | 'arstider4' (B5) | 'solvinkel' (B6) | 'jordens-skydd'
   *     (B7) | 'polarsken' (B8, steg 1–4) | 'formorkelser' (B9) | 'kanon5' (B10, steg 1–5) | 'tidvatten' (B11) | 'raket' (B12).
   *   A6 och B2 är tabeller (blocktypen tabell). Data: bara lage, bildtext? och beskrivning?.
   * Färgerna (ordern): kraftpilar guld (pil, som i hela kapitlet), solljus som strålar #c2410c (fig-ljus-strale), UV som en
   * streckad violett våg (som IV D4), himlakropparna i neutrala toner. Det som inte är i skala säger bildtexten. */
  Bok.figur('universum', d => {
    const lage = d.lage || fel('universum behöver lage: skalor, big-bang, ballong, livscykel, passage, stjarna-balans, rotationskurva, vickar, planeter, varldsbilder, manfaser8, arstider4, solvinkel, jordens-skydd, polarsken, formorkelser, kanon5, tidvatten eller raket');
    const B = 440;
    let s = '', H, beskr, nSteg = 0, struktur = false;
    const C = (x, y, r, k, data = '') => `<circle class="${k}" ${data} cx="${f(x)}" cy="${f(y)}" r="${f(r)}"/>`;
    const kraft5 = (a, b, data = '') => `<g class="fig-u5-kraft" ${data} data-fran="${f(a[0])},${f(a[1])}" data-till="${f(b[0])},${f(b[1])}">${pil(a[0], a[1], b[0], b[1], 9)}</g>`;
    const kText = (x, y, t, k = 'fig-mitt') => LT(x, y, t, k + ' fig-kast-pil-text fig-halo');
    const sol5 = (a, b, data = '', sp = true) => strale(a[0], a[1], b[0], b[1], data, 'fig-u5-solljus', sp);
    const tunnPil = (a, b, k = '', data = '') => riktPil(a[0], a[1], b[0], b[1], k, data);
    // en våg längs en linje (UV: streckad violett), amplitud och våglängd i elementet
    const vag5 = (a, b, amp, lam, k, data = '') => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [-u[1], u[0]], p = [];
      for (let t = 0; t <= L + 0.01; t += 1.5) { const w = amp * Math.sin(2 * Math.PI * t / lam); p.push(f(a[0] + u[0] * t + n[0] * w) + ',' + f(a[1] + u[1] * t + n[1] * w)); }
      return `<polyline class="${k}" ${data} data-fran="${f(a[0])},${f(a[1])}" data-till="${f(b[0])},${f(b[1])}" points="${p.join(' ')}"/>`; };
    // ett steg med en egen etikett i ringen (4a, 5b …): data-steg är ordningstalet, data-etikett det som står i ringen
    const stegE = (n, et, x, y, rr, sida = 1) => `<g class="fig-steg" data-steg="${n}" data-etikett="${et}" data-cx="${f(x)}" data-cy="${f(y)}"><circle class="fig-steg-ring" cx="${f(x)}" cy="${f(y)}" r="14"/>` +
      `<text x="${f(x)}" y="${f(y + 6.5)}" class="fig-text fig-kast-text fig-mitt fig-steg-nr fig-u5-etikett">${et}</text></g>` + [].concat(rr).map((r, i) => {
        const tx = sida > 0 ? x + 20 : sida < 0 ? x - 20 : x, ty = sida ? y + 6.5 + i * LRAD : y + 36 + i * LRAD;
        return `<text x="${f(tx)}" y="${f(ty)}" class="fig-text fig-kast-text ${sida > 0 ? 'fig-vanster' : sida < 0 ? 'fig-hoger' : 'fig-mitt'} fig-steg-text fig-halo" data-steg-text="${n}">${esc(r)}</text>`; }).join('');
    const stjarna = (x, y, r, k = 'fig-u5-stjarna', data = '') => C(x, y, r, k, data);
    const galax = (x, y, rx, ry, vr = 0, data = '') => { let g = `<g class="fig-u5-galax" ${data} transform="rotate(${vr} ${f(x)} ${f(y)})"><ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}"/>`;
      [0, 180].forEach(a0 => { const p = []; for (let t = 0; t <= 1.001; t += 0.05) { const a = (a0 + t * 300) * GR, r = 0.18 + 0.8 * t; p.push(f(x + rx * r * Math.cos(a)) + ',' + f(y + ry * r * Math.sin(a))); }
        g += `<polyline class="fig-u5-arm" points="${p.join(' ')}"/>`; });
      return g + C(x, y, Math.min(rx, ry) * 0.22, 'fig-u5-karna') + '</g>'; };
    // jorden med natthalvan bort från solen (u: riktningen mot solen)
    const jorden5 = (x, y, r, u = null, data = '') => { let g = `<g class="fig-u5-jordklot" ${data} data-cx="${f(x)}" data-cy="${f(y)}" data-r="${f(r)}">` + C(x, y, r, 'fig-jorden');
      if (u) { const p = Array.from({ length: 19 }, (_, i) => { const b = Math.atan2(-u[1], -u[0]) - Math.PI / 2 + i * Math.PI / 18; return f(x + r * Math.cos(b)) + ',' + f(y + r * Math.sin(b)); }); g += `<polygon class="fig-jorden-natt" points="${p.join(' ')}"/>`; }
      return g + '</g>'; };
    const manen5 = (x, y, r, data = '') => C(x, y, r, 'fig-u5-manen', data);

    if (lage === 'skalor') {
      // A1: fem rader under varandra, från jorden till det observerbara universum; en ritning, namnet och storleken
      struktur = true;
      const R = [['jorden', ['12 700 km']], ['solsystemet', ['ca 4 ljustimmar från solen till Neptunus']], ['Vintergatan', ['ca 100 000 ljusår']],
        ['Lokala gruppen', ['ca 10 miljoner ljusår']], ['det observerbara universum', ['ca 93 miljarder ljusår']]];
      let y0 = 6;
      R.forEach(([namn, matt], i) => {
        const h = 56, cy = y0 + 26, cx = 40;
        let g = `<g class="fig-u5-rad" data-rad="${i}" data-namn="${namn}" data-matt="${matt.join(' ')}">`;
        if (i === 0) g += jorden5(cx, cy, 15);
        else if (i === 1) { g += C(cx - 6, cy, 6, 'fig-u5-sol'); [11, 18, 25, 33].forEach((rx, j) => { g += `<ellipse class="fig-u5-bana" cx="${f(cx - 6)}" cy="${f(cy)}" rx="${rx}" ry="${f(rx * 0.5)}"/>` + C(cx - 6 + rx * Math.cos((40 + j * 70) * GR), cy + rx * 0.5 * Math.sin((40 + j * 70) * GR), j > 1 ? 3.4 : 2.4, 'fig-u5-planet'); }); }
        else if (i === 2) { g += galax(cx, cy, 34, 20, -12) + `<g class="fig-u5-solmarkor" data-x="${f(cx + 17)}" data-y="${f(cy + 6)}">` + C(cx + 17, cy + 6, 5.5, 'fig-u5-markor') + C(cx + 17, cy + 6, 1.8, 'fig-u5-markor-prick') + '</g>'; }
        else if (i === 3) { g += galax(cx - 16, cy - 6, 15, 8, -20) + galax(cx + 18, cy + 8, 17, 9, 25); [[cx - 30, cy + 14], [cx + 2, cy - 16], [cx + 32, cy - 10], [cx - 4, cy + 18]].forEach(p => { g += C(p[0], p[1], 2.4, 'fig-u5-dvarggalax'); }); }
        else { const r = slump(41); for (let k = 0; k < 9; k++) { const a = r() * 6.3, rr = 8 + (r() + 0.5) * 16, hx = cx + rr * Math.cos(a) * 1.5, hy = cy + rr * Math.sin(a) * 0.9;
          for (let m = 0; m < 5; m++) g += C(hx + r() * 7, hy + r() * 5, 1.4, 'fig-u5-dvarggalax'); } }
        g += LT(80, y0 + 21, namn, 'fig-vanster fig-u5-namn') + matt.map((m, j) => LT(80, y0 + 47 + j * LRAD, m, 'fig-vanster fig-u5-matt')).join('') + '</g>';
        if (i === 2) g += C(330, y0 + 16, 5.5, 'fig-u5-markor') + C(330, y0 + 16, 1.8, 'fig-u5-markor-prick') + LT(342, y0 + 22, 'solen', 'fig-vanster fig-u5-matt');
        if (i) s += `<line class="fig-u5-skiljelinje" x1="8" y1="${f(y0 - 3)}" x2="432" y2="${f(y0 - 3)}"/>`;
        s += g; y0 += h;
      });
      H = y0 + 2;
      beskr = 'Fem rader under varandra, från det minsta till det största. Jorden, 12 700 km. Solsystemet med solen och planeterna, ca 4 ljustimmar från solen till Neptunus. ' +
        'Vintergatan, en spiralgalax, ca 100 000 ljusår, med solens läge markerat. Lokala gruppen med Vintergatan, Andromedagalaxen och mindre galaxer, ca 10 miljoner ljusår. ' +
        'Det observerbara universum med många galaxhopar, ca 93 miljarder ljusår.';
    } else if (lage === 'big-bang') {
      // A2: en tidslinje snett nedåt åt höger, sju steg i tidsordning, inte i skala
      const T = [['13,8 miljarder år sedan: utvidgas'], ['första sekunden: protoner, neutroner'], ['några minuter: heliumkärnor'], ['380 000 år: atomer, fritt ljus'],
        ['den mörka tiden: gasmoln'], ['100–200 miljoner år: stjärnor'], ['första miljarden år: galaxer']];
      const P = T.map((_, i) => [26 + i * 17, 54 + i * 32]);
      s += `<g class="fig-u5-tidslinje" data-skala="inte"><line x1="${f(P[0][0] - 10)}" y1="${f(P[0][1] - 19)}" x2="${f(P[6][0] + 8)}" y2="${f(P[6][1] + 30)}"/></g>` + tunnPil([P[6][0] + 5, P[6][1] + 22], [P[6][0] + 9, P[6][1] + 32], 'fig-u5-tidpil');
      s += LT(432, 24, 'tidslinjen är inte i skala', 'fig-hoger fig-u5-matt');
      s += borjaHar(10, 26, 'fig-vanster');
      T.forEach((t, i) => { s += steg(i + 1, P[i][0], P[i][1], t, 1); });
      nSteg = 7; H = P[6][1] + 36;
      beskr = 'Big Bang till de första galaxerna i sju steg längs en tidslinje, som inte är i skala. 1: för 13,8 miljarder år sedan är universum extremt varmt och tätt och börjar utvidgas. ' +
        '2: under första sekunden bildas protoner och neutroner. 3: efter några minuter bildar protoner och neutroner heliumkärnor; vätekärnorna är ensamma protoner. ' +
        '4: efter ca 380 000 år bildas de första atomerna och ljuset kan färdas fritt. 5: under den mörka tiden drar gravitationen ihop gasen till moln. ' +
        '6: efter ca 100–200 miljoner år tros de första stjärnorna tändas. 7: under den första miljarden år bildas de första galaxerna.';
    } else if (lage === 'ballong') {
      // A3: samma prickar på en liten och en stor ballong (ytan skalas med radien); avståndet mellan två prickar utmärkt;
      // i steg 3 pilar från en prick: alla flyttar sig bort, och pilens längd växer med avståndet
      const PR = [[-0.55, -0.35], [0.05, -0.6], [0.5, -0.15], [-0.2, 0.15], [0.3, 0.45], [-0.6, 0.35], [0.62, 0.3]], A = 0, Bp = 2;
      const ballong = (cx, cy, r, nr) => { let g = `<g class="fig-u5-ballong" data-ballong="${nr}" data-cx="${f(cx)}" data-cy="${f(cy)}" data-r="${f(r)}">` + C(cx, cy, r, 'fig-u5-ballongyta') +
        `<path class="fig-u5-knut" d="M${f(cx - 5)} ${f(cy + r + 7)} L${f(cx)} ${f(cy + r - 1)} L${f(cx + 5)} ${f(cy + r + 7)} Z"/>`;
        PR.forEach((p, i) => { g += C(cx + p[0] * r, cy + p[1] * r, 4.2, 'fig-u5-prick', `data-prick="${i}" data-u="${p[0]}" data-v="${p[1]}"`); });
        const a = [cx + PR[A][0] * r, cy + PR[A][1] * r], b = [cx + PR[Bp][0] * r, cy + PR[Bp][1] * r];
        g += `<line class="fig-u5-matt-linje" data-avstand="${f(Math.hypot(b[0] - a[0], b[1] - a[1]))}" x1="${f(a[0])}" y1="${f(a[1] - 9)}" x2="${f(b[0])}" y2="${f(b[1] - 9)}"/>`;
        return g + '</g>'; };
      const c1 = [80, 124], r1 = 46, c2 = [300, 124], r2 = 90;
      s += ballong(c1[0], c1[1], r1, 1) + ballong(c2[0], c2[1], r2, 2);
      s += tunnPil([136, 124], [196, 124], 'fig-u5-tunn');
      // steg 3: från pricken 3 (mitt på den stora ballongen) pilar ut till de andra, längd ∝ avståndet
      const O = [c2[0] + PR[3][0] * r2, c2[1] + PR[3][1] * r2];
      PR.forEach((p, i) => { if (i === 3) return; const q = [c2[0] + p[0] * r2, c2[1] + p[1] * r2], dx = q[0] - O[0], dy = q[1] - O[1], k = 0.28;
        s += tunnPil([q[0] + dx * 0.06, q[1] + dy * 0.06], [q[0] + dx * (0.06 + k), q[1] + dy * (0.06 + k)], 'fig-u5-bort', `data-bort="${i}" data-avstand="${f(Math.hypot(dx, dy))}" data-langd="${f(Math.hypot(dx, dy) * k)}"`); });
      s += C(O[0], O[1], 6.5, 'fig-u5-prick-vald');
      s += borjaHar(6, 22, 'fig-vanster') + steg(1, 22, 46, ['prickar på ytan'], 1);
      s += steg(2, 166, 150, ['blåses upp'], 0);
      s += steg(3, 300, 236, ['alla flyttar sig bort'], 0);
      nSteg = 3; H = 280;
      beskr = 'Ballongmodellen i tre steg. 1: en ballong med prickar som föreställer galaxer, och avståndet mellan två prickar är utmärkt. 2: ballongen blåses upp, och alla avstånd blir större. ' +
        '3: från en prick ser det ut som om alla andra flyttar sig bort, och de som är längst bort flyttar sig snabbast: pilarna är längre ju längre bort pricken är.';
    } else if (lage === 'livscykel') {
      // A4: den gemensamma början (1–3) i en kolumn till vänster, sedan två vägar åt höger: den övre (stjärnor som solen)
      // 4a–6a och den nedre (mer än ca 8 gånger solens massa) 4b–6b. Ringen till vänster om föremålet, namnet under det.
      const xK = 58, yK = [40, 128, 214], yO = 58, yN = 194, xO = [170, 276, 384], xN = [160, 262, 372];
      const namn = (x, y, n, rr) => [].concat(rr).map((r, i) => `<text x="${f(x)}" y="${f(y + i * LRAD)}" class="fig-text fig-kast-text fig-mitt fig-steg-text fig-halo" data-steg-text="${n}">${esc(r)}</text>`).join('');
      const ring = (n, et, x, y) => `<g class="fig-steg" data-steg="${n}" data-etikett="${et}" data-cx="${f(x)}" data-cy="${f(y)}"><circle class="fig-steg-ring" cx="${f(x)}" cy="${f(y)}" r="14"/>` +
        `<text x="${f(x)}" y="${f(y + 6.5)}" class="fig-text fig-kast-text fig-mitt fig-steg-nr fig-u5-etikett">${et}</text></g>`;
      const etapp = (n, et, x, y, rr, obj, dy = 44) => obj + ring(n, et, x - 38, y) + namn(x, y + dy, n, rr);
      // den gemensamma början
      s += etapp(1, '1', xK, yK[0], ['nebulosa'], `<path class="fig-u5-moln" d="M${xK - 24} ${yK[0] + 4} q4 -14 16 -10 q10 -12 20 0 q14 -2 10 12 q2 10 -12 8 q-10 8 -20 0 q-16 2 -14 -10 Z"/>`, 40);
      s += etapp(2, '2', xK, yK[1], ['tänds'], stjarna(xK, yK[1], 9, 'fig-u5-stjarna fig-u5-ung'), 38);
      s += etapp(3, '3', xK, yK[2], ['lyser stabilt'], stjarna(xK, yK[2], 14, 'fig-u5-stjarna'), 42);
      s += tunnPil([xK, yK[0] + 20], [xK, yK[1] - 26], 'fig-u5-tunn') + tunnPil([xK, yK[1] + 30], [xK, yK[2] - 30], 'fig-u5-tunn');
      // förgreningen: från stjärnan till båda vägarna
      s += `<path class="fig-u5-gren" d="M${xK + 18} ${yK[2]} H100 V${yO}"/><path class="fig-u5-gren" d="M100 ${yN} V${yK[2]}"/>` + tunnPil([100, yO], [xO[0] - 54, yO], 'fig-u5-tunn') + tunnPil([100, yN], [xN[0] - 54, yN], 'fig-u5-tunn');
      s += `<g class="fig-u5-vag" data-vag="ovre" data-y="${yO}">` +
        etapp(4, '4a', xO[0], yO, ['röd jätte'], stjarna(xO[0], yO, 20, 'fig-u5-rodjatte')) +
        etapp(5, '5a', xO[1], yO, ['planetarisk', 'nebulosa'], C(xO[1], yO, 16, 'fig-u5-planneb') + C(xO[1], yO, 3.5, 'fig-u5-vitdvarg')) +
        etapp(6, '6a', xO[2], yO, ['vit dvärg'], C(xO[2], yO, 5, 'fig-u5-vitdvarg')) +
        tunnPil([xO[0] + 24, yO], [xO[1] - 54, yO], 'fig-u5-tunn') + tunnPil([xO[1] + 20, yO], [xO[2] - 54, yO], 'fig-u5-tunn') + '</g>';
      s += `<g class="fig-u5-vag" data-vag="nedre" data-y="${yN}">` +
        etapp(7, '4b', xN[0], yN, ['röd', 'superjätte'], stjarna(xN[0], yN, 24, 'fig-u5-superjatte'), 46) +
        etapp(8, '5b', xN[1], yN, ['supernova'], `<path class="fig-u5-supernova" d="${Array.from({ length: 16 }, (_, i) => { const a = i * Math.PI / 8, r = i % 2 ? 8 : 20; return (i ? 'L' : 'M') + f(xN[1] + r * Math.cos(a)) + ' ' + f(yN + r * Math.sin(a)); }).join(' ')} Z"/>`, 46) +
        etapp(9, '6b', xN[2], yN, ['neutronstjärna', 'eller svart hål'], C(xN[2] - 14, yN, 4, 'fig-u5-neutron') + C(xN[2] + 16, yN, 9, 'fig-u5-svarthal'), 46) +
        tunnPil([xN[0] + 28, yN], [xN[1] - 54, yN], 'fig-u5-tunn') + tunnPil([xN[1] + 24, yN], [xN[2] - 54, yN], 'fig-u5-tunn') + '</g>';
      s += LT(xO[0] - 40, 20, 'som solen', 'fig-vanster fig-u5-matt fig-halo') + LT(436, yN - 38, 'mer än ca 8 gånger solens massa', 'fig-hoger fig-u5-matt fig-halo');
      s += borjaHar(4, 20, 'fig-vanster');
      nSteg = 9; H = yN + 46 + LRAD + 8;
      beskr = 'En stjärnas livscykel i steg, med en gemensam början och två vägar. 1: en nebulosa. 2: gravitationen drar ihop gasen, fusionen startar och stjärnan tänds. 3: stjärnan lyser stabilt. ' +
        'Den övre vägen, stjärnor som solen: 4a: en röd jätte, 5a: de yttre lagren blåses av som en planetarisk nebulosa, 6a: kvar blir en vit dvärg. ' +
        'Den nedre vägen, stjärnor med mer än ca 8 gånger solens massa: 4b: en röd superjätte, 5b: kärnan störtar ihop och stjärnan exploderar ofta som en supernova, 6b: kvar blir en neutronstjärna eller ett svart hål.';
    } else if (lage === 'passage') {
      // A5: stjärnan och planeten i tre lägen överst (planeten går från vänster till höger framför stjärnan), ögat till vänster i
      // banans plan; under, stjärnans ljus mot tiden med tre lika dippar med lika långt mellan
      const yS = 70, xS = 236, rS = 40, yB = 168, x0 = 46, x1 = 424, dj = 14, per = 116, X2 = xS, dips = [X2 - per, X2, X2 + per], bw = 30, yA = yB + 40;
      s += `<line class="fig-u5-banplan" data-y="${yS}" x1="70" y1="${yS}" x2="420" y2="${yS}"/>`;
      s += `<g class="fig-u5-oga" data-y="${yS}">` + ogaFig(30, yS, 1) + '</g>';
      s += stjarna(xS, yS, rS, 'fig-u5-stjarna', `data-stjarna=""`);
      const PL = [[xS - per / 2 - 6, 'fore'], [xS, 'framfor'], [xS + per / 2 + 6, 'efter']];
      PL.forEach(([x, n]) => { s += C(x, yS, 7, 'fig-u5-planet-mork', `data-lage="${n}" data-x="${f(x)}"`); });
      // ljuskurvan
      s += `<g class="fig-u5-axel"><line x1="${x0}" y1="${yA}" x2="${x1}" y2="${yA}"/><line x1="${x0}" y1="${yA}" x2="${x0}" y2="${yB - 34}"/></g>` +
        tunnPil([x1 - 10, yA], [x1 + 6, yA], 'fig-u5-axelpil') + tunnPil([x0, yB - 26], [x0, yB - 42], 'fig-u5-axelpil');
      s += LT(x1 + 4, yA + 26, 'tid', 'fig-hoger fig-u5-matt') + LT(x0 + 10, yB - 30, 'stjärnans ljus', 'fig-vanster fig-u5-matt');
      const yv = x => { for (const c of dips) { const dx = Math.abs(x - c); if (dx < bw / 2) return yB + dj; if (dx < bw / 2 + 8) return yB + dj * (1 - (dx - bw / 2) / 8); } return yB; };
      const pts = []; for (let x = x0 + 4; x <= x1 - 14; x += 1) pts.push(f(x) + ',' + f(yv(x)));
      s += `<polyline class="fig-u5-ljuskurva" data-dippar="${dips.map(f).join(',')}" data-djup="${dj}" points="${pts.join(' ')}"/>`;
      PL.forEach(([x]) => { s += `<line class="fig-u5-hjalplinje" x1="${f(x)}" y1="${yS + 12}" x2="${f(x)}" y2="${f(yv(x) - 4)}"/>`; });
      s += borjaHar(110, 20, 'fig-mitt') + steg(1, PL[0][0], 42, ['bredvid'], -1);
      s += steg(2, xS + 30, 16, ['framför:', 'lite mindre ljus'], 1);
      s += steg(3, PL[2][0] + 16, yS + 30, ['har passerat'], 1);
      s += steg(4, dips[2], yA + 26, ['samma dipp varje varv'], -1);
      nSteg = 4; H = yA + 48;
      beskr = 'Passagemetoden i fyra steg. Överst en stjärna och en planet i tre lägen; ett öga till vänster tittar från sidan, i planetbanans plan. Under ett diagram över stjärnans ljus mot tiden. ' +
        '1: planeten är bredvid stjärnan, och ljuset är oförändrat. 2: planeten passerar framför stjärnan och skymmer en liten del av ljuset, så kurvan går ned lite. 3: planeten har passerat, och ljuset är som förut. ' +
        '4: samma dipp kommer igen varje gång planeten har gått ett varv; diagrammet visar tre lika dippar med lika långt mellan.';
    } else if (lage === 'stjarna-balans') {
      // A7: två åtskilda rutor. Vänster: stjärnan i genomskärning, gasbiten halvvägs ut med gravitationen inåt och den
      // resulterande tryckkraften utåt, lika långa. Höger: gasbiten förstorad med trycket inifrån (större) och utifrån (mindre).
      struktur = true;
      const R1 = [6, 30, 206, 226], R2 = [228, 30, 206, 226], cx = 96, cy = 132, rS = 82, gx = cx + rS / 2, L = 46;
      s += `<rect class="fig-u5-ruta" data-ruta="stjarnan" x="${R1[0]}" y="${R1[1]}" width="${R1[2]}" height="${R1[3]}" rx="6"/><rect class="fig-u5-ruta" data-ruta="forstorad" x="${R2[0]}" y="${R2[1]}" width="${R2[2]}" height="${R2[3]}" rx="6"/>`;
      s += stjarna(cx, cy, rS, 'fig-u5-stjarna fig-u5-genomskarning') + C(cx, cy, 2.5, 'fig-u5-mitt');
      s += `<rect class="fig-u5-gasbit" x="${f(gx - 6)}" y="${f(cy - 6)}" width="12" height="12"/>`;
      s += kraft5([gx - 6, cy], [gx - 6 - L, cy], 'data-kraft="gravitationen" data-ruta="stjarnan"') + kraft5([gx + 6, cy], [gx + 6 + L, cy], 'data-kraft="tryck-utat" data-ruta="stjarnan"');
      s += kText(gx - 30, cy - 50, 'gravitationen') + kText(gx + 26, cy + 30, 'resulterande') + kText(gx + 26, cy + 56, 'tryckkraft');
      s += `<line class="fig-u5-hjalplinje" x1="${f(gx - 30)}" y1="${f(cy - 44)}" x2="${f(gx - 30)}" y2="${f(cy - 6)}"/>`;
      s += LT(R1[0] + R1[2] / 2, 22, 'resulterande kraft = 0', 'fig-mitt fig-u5-matt');
      // förstoringen
      const bx = 330, by = 132, a = 30;
      s += `<rect class="fig-u5-gasbit fig-u5-stor" x="${bx - a}" y="${by - a}" width="${2 * a}" height="${2 * a}"/>`;
      s += `<g class="fig-u5-tryck" data-tryck="inifran" data-langd="44">${pil(bx - a - 46, by - 12, bx - a - 2, by - 12, 7, 'fig-u5-tryckpil')}</g>`;
      s += `<g class="fig-u5-tryck" data-tryck="utifran" data-langd="22">${pil(bx + a + 24, by - 12, bx + a + 2, by - 12, 7, 'fig-u5-tryckpil')}</g>`;
      s += kraft5([bx, by + 14], [bx + 22 + 36, by + 14], 'data-kraft="resulterande" data-ruta="forstorad"');
      s += LT(R2[0] + R2[2] / 2, R2[1] + 30, 'trycket är högre inåt', 'fig-mitt');
      s += LT(R2[0] + 10, by + a + 34, '← mot mitten', 'fig-vanster fig-u5-matt');
      s += kText(R2[0] + R2[2] / 2, by + a + 62, 'resulterande', 'fig-mitt') + kText(R2[0] + R2[2] / 2, by + a + 88, 'tryckkraft utåt', 'fig-mitt');
      H = 262;
      beskr = 'Två rutor. Till vänster en stjärna i genomskärning med en liten bit gas halvvägs ut. På gasbiten två lika långa kraftpilar: gravitationen inåt mot mitten och den resulterande tryckkraften utåt. Den resulterande kraften är 0. ' +
        'Till höger samma gasbit förstorad: gasen innanför trycker utåt med en större pil, gasen utanför trycker inåt med en mindre. Trycket är högre inåt, och det ger en resulterande tryckkraft utåt.';
    } else if (lage === 'rotationskurva') {
      // A8: farten mot avståndet från galaxens mitt. Uppmätt: stiger och ligger kvar. Förväntat utifrån den vanliga materian:
      // stiger och sjunker (som 1/√r långt ut). Skillnaden skuggad: mörk materia behövs.
      struktur = true;
      const x0 = 44, y0 = 244, W = 380, Hh = 196, X = r => x0 + r / 10 * W, Y = v => y0 - v / 1.25 * Hh;
      const vu = r => 1 - Math.exp(-r / 0.9), ve = r => vu(r) / Math.pow(1 + (r / 2.4) ** 2, 0.25);
      const pu = [], pe = [], yta = [];
      for (let r = 0; r <= 10.001; r += 0.1) { pu.push(f(X(r)) + ',' + f(Y(vu(r)))); pe.push(f(X(r)) + ',' + f(Y(ve(r)))); }
      for (let r = 2.2; r <= 10.001; r += 0.1) yta.push(f(X(r)) + ',' + f(Y(vu(r))));
      for (let r = 10; r >= 2.199; r -= 0.1) yta.push(f(X(r)) + ',' + f(Y(ve(r))));
      s += `<polygon class="fig-u5-morkyta" points="${yta.join(' ')}"/>`;
      s += `<g class="fig-u5-axel"><line x1="${x0}" y1="${y0}" x2="${x0 + W + 4}" y2="${y0}"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 - Hh - 14}"/></g>` +
        tunnPil([x0 + W - 4, y0], [x0 + W + 12, y0], 'fig-u5-axelpil') + tunnPil([x0, y0 - Hh - 6], [x0, y0 - Hh - 22], 'fig-u5-axelpil');
      s += `<polyline class="fig-u5-kurva-forvantad" data-kurva="forvantad" points="${pe.join(' ')}"/><polyline class="fig-u5-kurva-uppmatt" data-kurva="uppmatt" points="${pu.join(' ')}"/>`;
      s += LT(x0 + 12, y0 - Hh - 6, 'fart', 'fig-vanster fig-u5-matt') + LT(x0 + W + 10, y0 + 28, 'avstånd från galaxens mitt', 'fig-hoger fig-u5-matt');
      s += LT(X(7.2), Y(vu(7.2)) - 14, 'uppmätt', 'fig-mitt fig-halo');
      s += LT(X(6.6), Y(ve(6.6)) + 40, 'förväntat utifrån den', 'fig-mitt fig-halo') + LT(X(6.6), Y(ve(6.6)) + 66, 'vanliga materian', 'fig-mitt fig-halo');
      s += LT(X(4.6), Y((vu(4.6) + ve(4.6)) / 2) + 7, 'mörk materia behövs', 'fig-mitt fig-halo fig-u5-mork-text');
      H = y0 + 36;
      beskr = 'Ett diagram över hur fort stjärnorna i en galax rör sig. Vågrätt avståndet från galaxens mitt, lodrätt farten. Den heldragna kurvan, uppmätt, stiger och ligger sedan kvar på samma höjd långt ut. ' +
        'Den streckade kurvan, förväntat utifrån den vanliga materian, stiger och sjunker sedan långt ut. Ytan mellan kurvorna är markerad: där behövs mörk materia.';
    } else if (lage === 'vickar') {
      // A9: sedd uppifrån. Den gemensamma tyngdpunkten (krysset) ligger närmare stjärnan; planeten går i en stor bana och
      // stjärnan i en liten (förstorad). Två lika långa guldpilar, var och en på det föremål som påverkas.
      struktur = true;
      const T = [190, 136], ds = 30, dp = 128, S = [T[0] - ds, T[1]], P = [T[0] + dp, T[1]], rs = 24, rp = 8, L = 54;
      s += C(T[0], T[1], dp, 'fig-u5-bana', 'data-bana="planeten"') + C(T[0], T[1], ds, 'fig-u5-bana fig-u5-bana-liten', 'data-bana="stjarnan"');
      s += stjarna(S[0], S[1], rs, 'fig-u5-stjarna', `data-foremal="stjarnan" data-cx="${S[0]}" data-cy="${S[1]}" data-r="${rs}"`) + C(P[0], P[1], rp, 'fig-u5-planet-mork', `data-foremal="planeten" data-cx="${P[0]}" data-cy="${P[1]}" data-r="${rp}"`);
      s += kraft5(S, [S[0] + L, S[1]], 'data-kraft="kraft" data-pa="stjarnan"') + kraft5(P, [P[0] - L, P[1]], 'data-kraft="motkraft" data-pa="planeten"');
      const kryss = k => `<line class="${k}" x1="${T[0] - 6}" y1="${T[1] - 6}" x2="${T[0] + 6}" y2="${T[1] + 6}"/><line class="${k}" x1="${T[0] - 6}" y1="${T[1] + 6}" x2="${T[0] + 6}" y2="${T[1] - 6}"/>`;
      s += `<g class="fig-u5-tyngdpunkt" data-x="${T[0]}" data-y="${T[1]}">${kryss('fig-u5-tp-kant')}${kryss('fig-u5-tp')}</g>`;
      s += kText(S[0] + 34, S[1] - 14, 'kraft') + kText(P[0] - 30, P[1] - 14, 'motkraft');
      s += ledare(T[0] + 4, T[1] + 8, T[0] + 30, T[1] + 52) + LT(T[0] + 34, T[1] + 62, 'gemensam tyngdpunkt', 'fig-vanster fig-halo');
      s += LT(S[0], S[1] + 48, 'stjärnan', 'fig-mitt fig-halo') + LT(P[0] + 12, P[1] + 32, 'planeten', 'fig-hoger fig-halo');
      H = T[1] + dp + 6;
      beskr = 'En stjärna och en planet sedda uppifrån, på var sin sida om ett kryss, den gemensamma tyngdpunkten, som ligger närmare stjärnan. Planeten går i en stor bana runt krysset, stjärnan i en liten bana, ritad förstorad. ' +
        'Två lika långa kraftpilar: kraften på stjärnan pekar mot planeten, och motkraften på planeten pekar mot stjärnan. Krafterna verkar på olika föremål och tar inte ut varandra.';
    } else if (lage === 'planeter') {
      // B1: solens kant till vänster och planeterna på rad, diametrarna i samma skala (km); avstånden inte i skala
      struktur = true;
      const D = [['Merkurius', 4879], ['Venus', 12104], ['Jorden', 12742], ['Mars', 6779], ['Jupiter', 139820], ['Saturnus', 116460], ['Uranus', 50724], ['Neptunus', 49244]];
      const k = 82 / 139820, yc = 126, X = [54, 74, 96, 116, 186, 288, 362, 414];
      s += `<path class="fig-u5-sol" d="M0 ${yc - 110} A300 300 0 0 1 0 ${yc + 110} Z"/>` + LT(2, 254, 'solen', 'fig-vanster fig-u5-matt');
      const rng = slump(7); for (let i = 0; i < 14; i++) s += C(134 + rng() * 14, yc + rng() * 40, 1.2, 'fig-u5-asteroid');
      D.forEach(([n, dk], i) => { const r = dk * k / 2, x = X[i];
        if (n === 'Saturnus') s += `<ellipse class="fig-u5-ring" cx="${x}" cy="${yc}" rx="${f(r * 1.6)}" ry="${f(r * 0.4)}"/>`;
        s += C(x, yc, Math.max(r, 1.4), 'fig-u5-planet fig-u5-p-' + i, `data-planet="${n}" data-diameter="${dk}" data-r="${f(r)}" data-cx="${x}"`); });
      // namnen: de små planeterna växelvis över och under med ledare, de stora över
      const N = [[54, 40, 'fig-mitt', -1], [74, 212, 'fig-mitt', 1], [104, 70, 'fig-mitt', -1], [118, 190, 'fig-vanster', 1], [186, 30, 'fig-mitt', -1], [288, 30, 'fig-mitt', -1], [362, 186, 'fig-mitt', 1], [414, 72, 'fig-hoger', -1]];
      D.forEach(([n], i) => { const [tx, ty, ank] = N[i], r = D[i][1] * k / 2, x = X[i], ya = ty < yc ? yc - r - 3 : yc + r + 3, yb = ty < yc ? ty + 6 : ty - 19;
        if (Math.abs(yb - ya) > 6) s += ledare(x, ya, tx === x || ank !== 'fig-mitt' ? x : tx, yb);
        s += LT(tx, ty, n, ank + ' fig-halo', `data-namn="${n}"`); });
      s += LT(141, 240, '(asteroidbältet)', 'fig-mitt fig-u5-matt fig-halo');
      s += `<path class="fig-u5-klammer" d="M48 250 v8 h76 v-8"/><path class="fig-u5-klammer" d="M140 250 v8 h292 v-8"/>`;
      s += LT(86, 282, 'stenplaneter', 'fig-mitt') + LT(286, 282, 'jätteplaneter', 'fig-mitt');
      H = 290;
      beskr = 'Solens kant till vänster och de åtta planeterna på rad åt höger, med storlekarna ungefär rätt i förhållande till varandra: Merkurius, Venus, Jorden och Mars är små stenplaneter, ' +
        'sedan asteroidbältet, och sedan jätteplaneterna Jupiter (störst), Saturnus med ringarna, och Uranus och Neptunus, som är nästan lika stora. Avstånden är inte i skala.';
    } else if (lage === 'varldsbilder') {
      // B3: två världsbilder under varandra (namnen ryms inte i två halva bredder): bågar runt kroppen i mitten
      struktur = true;
      const panel = (y0, namn, mitt, kroppar) => { const cx = 30, cy = y0 + 70; let g = `<g class="fig-u5-varldsbild" data-varldsbild="${namn}" data-mitt="${mitt}">`;
        g += LT(8, y0 + 21, namn, 'fig-vanster fig-u5-rubrik');
        kroppar.forEach(([n, k], i) => { const R = 46 + i * (kroppar.length > 6 ? 46 : 62), x = cx + R; const ang = Math.asin(Math.min(1, 46 / R));
          g += `<path class="fig-u5-bana" d="M${f(cx + R * Math.cos(ang))} ${f(cy - R * Math.sin(ang))} A${R} ${R} 0 0 1 ${f(cx + R * Math.cos(ang))} ${f(cy + R * Math.sin(ang))}"/>`;
          g += k === 'stjarnor' ? [-36, -18, 0, 18].map(dy => `<path class="fig-u5-stjarnsymbol" d="M${f(cx + Math.sqrt(R * R - dy * dy))} ${f(cy + dy - 5)} l1.6 3.4 3.6 .5 -2.6 2.5 .6 3.6 -3.2 -1.7 -3.2 1.7 .6 -3.6 -2.6 -2.5 3.6 -.5 Z"/>`).join('')
            : C(x, cy, k === 'sol' ? 9 : 5.5, k === 'sol' ? 'fig-u5-sol' : k === 'jord' ? 'fig-jorden' : 'fig-u5-planet', `data-kropp="${n}" data-r-bana="${R}"`);
          if (k === 'jord' && namn === 'heliocentrisk') g += `<ellipse class="fig-u5-bana" cx="${x}" cy="${cy}" rx="12" ry="12"/>` + C(x + 12, cy - 1, 2.6, 'fig-u5-manen');
          g += k === 'stjarnor' ? LT(436, cy + 40, n, 'fig-hoger fig-halo') : LT(x, i % 2 ? cy + 40 : cy - 16, n, 'fig-mitt fig-halo'); });
        g += mitt === 'jorden' ? jorden5(cx, cy, 11) : C(cx, cy, 14, 'fig-u5-sol');
        g += LT(cx, cy + 34, mitt, 'fig-mitt fig-halo');
        return g + '</g>'; };
      s += panel(0, 'geocentrisk', 'jorden', [['månen', 'mane'], ['Merkurius', 'p'], ['Venus', 'p'], ['solen', 'sol'], ['Mars', 'p'], ['Jupiter', 'p'], ['Saturnus', 'p'], ['stjärnorna', 'stjarnor']].slice(0, 8));
      s += `<line class="fig-u5-skiljelinje" x1="8" y1="134" x2="432" y2="134"/>`;
      s += panel(136, 'heliocentrisk', 'solen', [['Merkurius', 'p'], ['Venus', 'p'], ['jorden', 'jord'], ['Mars', 'p'], ['Jupiter', 'p'], ['Saturnus', 'p']]);
      H = 272;
      beskr = 'Två världsbilder. Överst den geocentriska: jorden i mitten, och runt den i cirklar månen, Merkurius, Venus, solen, Mars, Jupiter, Saturnus och ytterst stjärnorna. ' +
        'Nederst den heliocentriska: solen i mitten, och runt den Merkurius, Venus, jorden med månen, Mars, Jupiter och Saturnus.';
    } else if (lage === 'manfaser8') {
      // B4: sedd ovanifrån, solljuset från vänster. Månen i åtta lägen runt jorden, den solbelysta halvan alltid åt vänster;
      // utanför varje läge hur månen ser ut från norra halvklotet (fasIkon, samma räkning som manfaser), med namn
      struktur = true;
      const cx = 232, cy = 140, rB = 58, rY = 92, rm = 9, ri = 12;
      [cy - 70, cy - 8, cy + 54].forEach(y => { s += sol5([4, y], [62, y], 'data-roll="solljus"'); });
      s += LT(6, cy - 34, 'solljus', 'fig-vanster fig-u5-matt');
      s += `<circle class="fig-u5-bana" cx="${cx}" cy="${cy}" r="${rB}"/>` + jorden5(cx, cy, 15, [-1, 0]);
      const POS = { 0: [344, 147, 'fig-vanster'], 45: [317, 88, 'fig-vanster'], 90: [254, 30, 'fig-vanster'], 135: [147, 64, 'fig-hoger'], 180: [120, 147, 'fig-hoger'],
        225: [147, 204, 'fig-hoger'], 270: [254, 236, 'fig-vanster'], 315: [317, 210, 'fig-vanster'] };
      const NAMN = { 180: ['nymåne'], 225: ['växande', 'skära'], 270: ['första kvarteret', '(halvmåne)'], 315: ['växande'], 0: ['fullmåne'], 45: ['avtagande'], 90: ['sista kvarteret', '(halvmåne)'], 135: ['avtagande', 'skära'] };
      [0, 45, 90, 135, 180, 225, 270, 315].forEach(v => { const a = v * GR, x = cx + rB * Math.cos(a), y = cy - rB * Math.sin(a), X = cx + rY * Math.cos(a), Y = cy - rY * Math.sin(a);
        s += `<g class="fig-mane" data-vinkel="${v}" data-x="${f(x)}" data-y="${f(y)}">` + C(x, y, rm, 'fig-mane-mork') + `<path class="fig-mane-ljus" d="M${f(x)} ${f(y - rm)} A${rm} ${rm} 0 0 0 ${f(x)} ${f(y + rm)} Z"/></g>`;
        s += fasIkon(X, Y, ri, v);
        const n = NAMN[v], [tx, ty, ank] = POS[v];
        s += `<g class="fig-u5-fasnamn" data-vinkel="${v}">` + n.map((r, i) => LT(tx, ty + i * LRAD, r, ank + ' fig-halo')).join('') + '</g>'; });
      H = 282;
      beskr = 'Månens faser sedda ovanifrån. Jorden i mitten och solljuset från vänster. Månen i åtta lägen runt jorden, alltid belyst på den halva som är vänd mot solen. Utanför varje läge hur månen ser ut från norra halvklotet: ' +
        'nymåne, växande skära, första kvarteret (halvmåne), växande, fullmåne, avtagande, sista kvarteret (halvmåne) och avtagande skära.';
    } else if (lage === 'arstider4') {
      // B5: solen i mitten, jorden i fyra lägen på banan (sedd snett), axeln lutad 23,5° åt samma håll i alla fyra; namnen för
      // norra halvklotet. Där norra halvklotet lutar mot solen är det sommarsolstånd (juni).
      struktur = true;
      const t = 23.5 * GR, cx = 220, cy = 138, rx = 150, ry = 62, rj = 16, n = [Math.sin(t), -Math.cos(t)];
      s += `<ellipse class="fig-u5-bana" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`;
      const jord = (v, namn) => { const a = v * GR, x = cx + rx * Math.cos(a), y = cy - ry * Math.sin(a), u0 = [cx - x, cy - y], ul = Math.hypot(...u0), u = [u0[0] / ul, u0[1] / ul];
        return `<g class="fig-u5-arstid" data-vinkel="${v}" data-namn="${namn}">` + jorden5(x, y, rj, u) +
          `<line class="fig-u5-jordaxel" data-lutning="23.5" x1="${f(x - n[0] * 26)}" y1="${f(y - n[1] * 26)}" x2="${f(x + n[0] * 26)}" y2="${f(y + n[1] * 26)}"/>` + LT(x + n[0] * 34, y + n[1] * 34 + 6, 'N', 'fig-mitt fig-u5-matt') + '</g>'; };
      s += jord(90, 'vårdagjämning') + C(cx, cy, 24, 'fig-u5-sol') + LT(cx, cy + 7, 'solen', 'fig-mitt fig-u5-pa-solen') + jord(180, 'sommarsolstånd') + jord(0, 'vintersolstånd') + jord(270, 'höstdagjämning');
      s += LT(cx, 24, 'vårdagjämning (mars)', 'fig-mitt fig-halo');
      s += LT(8, cy + 44, 'sommarsolstånd', 'fig-vanster fig-halo') + LT(8, cy + 70, '(juni)', 'fig-vanster fig-halo');
      s += LT(432, cy + 44, 'vintersolstånd', 'fig-hoger fig-halo') + LT(432, cy + 70, '(december)', 'fig-hoger fig-halo');
      s += LT(cx, cy + ry + 52, 'höstdagjämning (september)', 'fig-mitt fig-halo');
      H = cy + ry + 60;
      beskr = 'Solen i mitten och jorden i fyra lägen runt den. Jordaxeln lutar lika mycket och åt samma håll i alla fyra lägena. För norra halvklotet: till vänster sommarsolstånd (juni), där norra halvklotet lutar mot solen, ' +
        'framtill höstdagjämning (september), till höger vintersolstånd (december), där norra halvklotet lutar bort från solen, och bakom solen vårdagjämning (mars).';
    } else if (lage === 'solvinkel') {
      // B6: samma knippe (lika brett vinkelrätt mot strålarna) rakt och snett mot marken; den belysta ytan är b/sin(höjd)
      struktur = true;
      const b = 52, yM = 196, hojd = 36 * GR;
      const panel = (x0, namn, rubrik, vinkel) => { const xm = x0 + (vinkel > 1.5 ? 104 : 146), u = [Math.cos(vinkel), Math.sin(vinkel)], w = b / Math.sin(vinkel), n = [-u[1], u[0]];   // u: nedåt längs strålarna (riktningen från himlen)
        let g = `<g class="fig-u5-knippe" data-panel="${namn}" data-bredd="${b}" data-yta="${f(w)}">`;
        g += `<line class="fig-bord" x1="${x0 + 4}" y1="${yM}" x2="${x0 + 204}" y2="${yM}"/>` + `<rect class="fig-u5-mark" x="${x0 + 4}" y="${yM}" width="200" height="10"/>`;
        g += `<line class="fig-u5-belyst" data-belyst="${f(w)}" x1="${f(xm - w / 2)}" y1="${yM}" x2="${f(xm + w / 2)}" y2="${yM}"/>`;
        [0, 1, 2, 3].forEach(i => { const off = -b / 2 + i * b / 3, P = [xm + n[0] * off, yM + n[1] * off], L = (vinkel > 1.5 ? 150 : 92) / u[1], A = [P[0] - u[0] * L, P[1] - u[1] * L];
          // strålen slutar på marken: punkten där linjen genom A i riktning u når y = yM
          const t = (yM - A[1]) / u[1]; g += sol5(A, [A[0] + u[0] * t, yM], `data-roll="stråle" data-i="${i}"`); });
        g += `<line class="fig-u5-mattstreck" x1="${f(xm - u[0] * 70 - n[0] * b / 2)}" y1="${f(yM - u[1] * 70 - n[1] * b / 2)}" x2="${f(xm - u[0] * 70 + n[0] * b / 2)}" y2="${f(yM - u[1] * 70 + n[1] * b / 2)}" data-bredd="${b}"/>`;
        g += LT(xm, yM + 38, rubrik[0], 'fig-mitt') + LT(xm, yM + 64, rubrik[1], 'fig-mitt');
        return g + '</g>'; };
      s += panel(4, 'rakt', ['sommar: energin', 'på en liten yta'], 90 * GR) + panel(228, 'snett', ['vinter: energin', 'sprids ut'], hojd);
      H = yM + 72;
      beskr = 'Två lika breda knippen solstrålar. Till vänster träffar knippet marken rakt och lyser upp en liten yta: sommar, energin på en liten yta. Till höger träffar samma knippe marken snett och lyser upp en större yta: vinter, energin sprids ut.';
    } else if (lage === 'jordens-skydd') {
      // B7: solen till vänster, jorden till höger. Magnetfältets linjer sammantryckta på solsidan och utdragna på bortsidan;
      // solvindens partiklar böjs av runt magnetfältet. Atmosfären ett tunt skal; UV går rakt genom magnetfältet och det mesta
      // stoppas i atmosfären.
      struktur = true;
      const E = [290, 140], rE = 26, rA = 33, mp = 70;
      s += `<path class="fig-u5-sol" d="M0 ${E[1] - 120} A150 150 0 0 1 0 ${E[1] + 120} Z"/>` + LT(6, E[1] + 7, 'solen', 'fig-vanster fig-u5-pa-solen');
      // fältlinjerna: dipol r = L sin²θ, på solsidan pressade (skalas ned), på bortsidan utdragna
      [1.5, 2.2, 3.1].forEach((Lx, j) => { [-1, 1].forEach(sida => { const p = []; for (let th = 8; th <= 172; th += 4) { const r = Lx * rE * Math.pow(Math.sin(th * GR), 2), x = r * Math.sin(th * GR), y = r * Math.cos(th * GR);
        const sx = sida < 0 ? Math.min(1, (mp - 4) / (Lx * rE)) * (0.92 - 0.04 * j) : 1 + 0.35 * j; p.push(f(E[0] + sida * x * sx) + ',' + f(E[1] - y)); }
        s += `<polyline class="fig-u5-faltlinje" data-sida="${sida < 0 ? 'sol' : 'bort'}" points="${p.join(' ')}"/>`; }); });
      // magnetopausen (gränsen) och solvindens partiklar som böjs av runt den
      const mpPkt = th => { const r = mp * Math.pow(2 / (1 + Math.cos(th)), 0.6); return [E[0] - r * Math.cos(th), E[1] - r * Math.sin(th)]; };
      [-1, 1].forEach(sg => [0, 1].forEach(j => { const d0 = 24 + j * 30, rg = mp + 12 + j * 14, p = [];
        for (let x = 74; x < 432; x += 4) { const dx = x - E[0], ut = dx < 0 ? Math.sqrt(Math.max(rg * rg - dx * dx, 0)) : rg; p.push(f(x) + ',' + f(E[1] + sg * Math.max(d0, ut))); }
        s += `<polyline class="fig-u5-solvind" data-solvind="${sg}${j}" points="${p.join(' ')}"/>`;
        [0.18, 0.45].forEach(t => { const q = p[Math.floor(p.length * t)].split(',').map(Number); s += C(q[0], q[1], 2.6, 'fig-u5-partikel'); }); }));
      s += C(E[0], E[1], rA, 'fig-u5-atmosfar', `data-r="${rA}"`) + jorden5(E[0], E[1], rE, [-1, 0], 'data-jorden=""');
      s += vag5([84, E[1] - 4], [E[0] - rA + 2, E[1] - 4], 5, 13, 'fig-u5-uv', 'data-roll="uv"') + LT(84, E[1] - 16, 'UV', 'fig-vanster fig-u5-uv-text fig-halo');
      s += LT(150, 24, 'magnetfältet: leder bort', 'fig-mitt fig-halo') + LT(150, 50, 'laddade partiklar', 'fig-mitt fig-halo') + ledare(196, 54, 252, 108);
      s += LT(220, 234, 'atmosfären med ozonlagret: stoppar', 'fig-mitt fig-halo') + LT(220, 260, 'röntgen och det mesta av UV', 'fig-mitt fig-halo') + ledare(270, 220, E[0] - 10, E[1] + rA - 2);
      s += LT(140, 206, 'solvinden', 'fig-mitt fig-u5-matt fig-halo');
      H = 268;
      beskr = 'Solen till vänster och jorden till höger. Runt jorden magnetfältets linjer, sammantryckta på solsidan och utdragna på bortsidan. Solvindens laddade partiklar böjs av runt magnetfältet. ' +
        'Närmast jorden ett tunt skal, atmosfären med ozonlagret. UV-strålningen, en streckad violett våg, går rakt genom magnetfältet, och det mesta stoppas i atmosfären.';
    } else if (lage === 'polarsken') {
      // B8: solvinden från vänster, partiklarna följer magnetfältets linjer (dipol r = L sin²θ) ned mot områdena kring polerna
      const E = [250, 150], rE = 24, Lf = 4;
      s += `<path class="fig-u5-sol" d="M0 ${E[1] - 90} A120 120 0 0 1 0 ${E[1] + 90} Z"/>` + LT(2, E[1] + 7, 'solen', 'fig-vanster fig-u5-pa-solen');
      const falt = (L, sida, data = '') => { const p = []; for (let th = 10; th <= 170; th += 3) { const r = L * rE * Math.pow(Math.sin(th * GR), 2); if (r < rE) continue; p.push(f(E[0] + sida * r * Math.sin(th * GR)) + ',' + f(E[1] - r * Math.cos(th * GR))); }
        return `<polyline class="fig-u5-faltlinje" ${data} points="${p.join(' ')}"/>`; };
      [2.5, Lf, 5.4].forEach(L => { s += falt(L, -1) + falt(L, 1); });
      s += jorden5(E[0], E[1], rE, [-1, 0]);
      // partikelbanan: från solvinden till fältlinjen L = Lf på solsidan, längs den mot nordpolen
      const banP = []; for (let th = 90; th >= 32; th -= 2) { const r = Lf * rE * Math.pow(Math.sin(th * GR), 2); banP.push([E[0] - r * Math.sin(th * GR), E[1] - r * Math.cos(th * GR)]); }
      const sl = banP[banP.length - 1];
      s += `<polyline class="fig-u5-partikelbana" data-faltlinje="${Lf}" data-r0="${rE}" data-cx="${E[0]}" data-cy="${E[1]}" points="${[[56, E[1]], ...banP].map(p => f(p[0]) + ',' + f(p[1])).join(' ')}"/>`;
      [banP[4], banP[12], banP[22]].forEach(p => { s += C(p[0], p[1], 3, 'fig-u5-partikel'); });
      // norrsken kring polerna: gröna bågar strax ovanför ytan
      [[-1, 'norr'], [1, 'soder']].forEach(([sg, n]) => { const a0 = (sg < 0 ? -90 : 90) - 36, a1 = (sg < 0 ? -90 : 90) + 36, r = rE + 5;
        s += `<path class="fig-u5-norrsken" data-pol="${n}" d="M${f(E[0] + r * Math.cos(a0 * GR))} ${f(E[1] + r * Math.sin(a0 * GR))} A${r} ${r} 0 0 1 ${f(E[0] + r * Math.cos(a1 * GR))} ${f(E[1] + r * Math.sin(a1 * GR))}"/>`; });
      s += borjaHar(92, 116, 'fig-mitt') + steg(1, 92, E[1], ['solvinden'], 0);
      s += steg(2, 70, 28, ['partiklarna leds', 'mot polerna'], 1);
      s += steg(3, 426, 28, ['100–300 km upp:', 'krockar med atomer'], -1);
      s += steg(4, 426, 236, ['syre lyser grönt och rött,', 'kväve blått och lila'], -1);
      nSteg = 4; H = 280;
      beskr = 'Polarsken i fyra steg. 1: solvinden når jordens magnetfält. 2: laddade partiklar leds längs magnetfältets linjer ned mot områdena kring polerna. 3: 100–300 km upp krockar partiklarna med atomer och molekyler i atmosfären. ' +
        '4: atomerna och molekylerna får energi och skickar ut den som ljus: syre lyser grönt och rött, kväve blått och lila.';
    } else if (lage === 'formorkelser') {
      // B9: två rader. Skuggorna räknas ur solens och kroppens radier: kärnskuggan mellan de yttre tangenterna (smalnar av),
      // halvskuggan mellan de inre (vidgas). Överst jorden i mitten och månen i jordens kärnskugga (månförmörkelse, fullmåne);
      // nederst månen i mitten och dess kärnskugga når en liten del av jorden (solförmörkelse, nymåne).
      struktur = true;
      const rad = (y0, namn, kropp, mal) => { const yc = y0 + 54, S = [0, yc], RS = 46, K = kropp, M = mal; let g = `<g class="fig-u5-formorkelse" data-formorkelse="${namn}" data-yc="${yc}">`;
        // yttre tangenter (kärnskuggan) och inre (halvskuggan) från solen (S, RS) till kroppen (K.x, K.r)
        const d = K.x - S[0], aY = Math.asin((RS - K.r) / d), aI = Math.asin((RS + K.r) / d), Lk = K.r / Math.tan(aY);   // kärnskuggans längd bakom kroppen
        const tip = [K.x + K.r / Math.sin(aY), yc], band = namn === 'mane' ? [8, 127] : [129, 258];
        g += `<clipPath id="fu5-skugga-${namn}"><rect x="0" y="${band[0]}" width="440" height="${band[1] - band[0]}"/></clipPath><g clip-path="url(#fu5-skugga-${namn})">`;
        const tY = sg => [K.x - K.r * Math.sin(aY), yc + sg * K.r * Math.cos(aY)], sY = sg => [S[0] - RS * Math.sin(aY), yc + sg * RS * Math.cos(aY)];
        const tI = sg => [K.x + K.r * Math.sin(aI), yc - sg * K.r * Math.cos(aI)], sI = sg => [S[0] + RS * Math.sin(aI), yc + sg * RS * Math.cos(aI)];
        const xE = 440, halvY = sg => { const p = tI(sg), q = sI(sg), k = (p[1] - q[1]) / (p[0] - q[0]); return [xE, p[1] + k * (xE - p[0])]; };
        g += `<polygon class="fig-u5-halvskugga" data-skugga="halv" points="${f(tI(1)[0])},${f(tI(1)[1])} ${f(halvY(1)[0])},${f(halvY(1)[1])} ${f(halvY(-1)[0])},${f(halvY(-1)[1])} ${f(tI(-1)[0])},${f(tI(-1)[1])}"/>`;
        g += `<polygon class="fig-u5-karnskugga" data-skugga="karn" data-spets="${f(tip[0])}" points="${f(tY(1)[0])},${f(tY(1)[1])} ${f(tip[0])},${yc} ${f(tY(-1)[0])},${f(tY(-1)[1])}"/></g>`;
        // solljuset: strålarna längs tangenterna (#c2410c)
        [1, -1].forEach(sg => { g += sol5(sY(sg), tY(sg), 'data-roll="tangent"', false) + sol5(sI(sg), tI(sg), 'data-roll="tangent-inre"', false); });
        g += `<path class="fig-u5-sol" d="M0 ${yc - RS} A${RS} ${RS} 0 0 1 0 ${yc + RS} Z"/>` + LT(4, yc + 7, 'solen', 'fig-vanster fig-u5-pa-solen');
        g += (K.namn === 'jorden' ? jorden5(K.x, yc, K.r, [-1, 0], `data-kropp="jorden" data-x="${K.x}" data-r="${K.r}"`) : manen5(K.x, yc, K.r, `data-kropp="manen" data-x="${K.x}" data-r="${K.r}"`));
        g += (M.namn === 'jorden' ? jorden5(M.x, yc, M.r, [-1, 0], `data-kropp="jorden" data-x="${M.x}" data-r="${M.r}"`) : manen5(M.x, yc, M.r, `data-kropp="manen" data-x="${M.x}" data-r="${M.r}" data-mal=""`));
        return g + '</g>'; };
      s += rad(14, 'mane', { namn: 'jorden', x: 220, r: 22 }, { namn: 'manen', x: 300, r: 7 });
      s += LT(286, 30, 'kärnskugga', 'fig-mitt fig-halo') + ledare(300, 36, 300, 58) + LT(436, 26, 'halvskugga', 'fig-hoger fig-halo');
      s += LT(220, 118, 'månförmörkelse: vid fullmåne', 'fig-mitt fig-halo');
      s += `<line class="fig-u5-skiljelinje" x1="8" y1="128" x2="432" y2="128"/>`;
      s += rad(136, 'sol', { namn: 'manen', x: 300, r: 8 }, { namn: 'jorden', x: 380, r: 30 });
      s += LT(318, 154, 'kärnskugga', 'fig-mitt fig-halo') + LT(436, 244, 'halvskugga', 'fig-hoger fig-halo') + ledare(418, 228, 418, 212);
      s += LT(220, 250, 'solförmörkelse: vid nymåne', 'fig-mitt fig-halo');
      H = 258;
      beskr = 'Två förmörkelser. Överst solen, jorden och månen på rad med jorden i mitten: jordens skugga faller på månen, en månförmörkelse vid fullmåne. ' +
        'Nederst solen, månen och jorden på rad med månen i mitten: månens skugga faller på en liten del av jorden, en solförmörkelse vid nymåne. I båda är kärnskuggan och halvskuggan utmärkta.';
    } else if (lage === 'kanon5') {
      // B10: Newtons kanon, utan luftmotstånd. Banorna är räknade ur gravitationen (kägelsnitt med kanonen i en apsid):
      // v = k · v_cirkel; k < 1 landar, k = 1 cirkel, 1 < k < √2 ellips, k ≥ √2 lämnar jorden.
      const cx = 200, cy = 150, R = 74, r0 = 96, K = [0.5, 0.9, 1, 1.08, 1.5];
      s += C(cx, cy, R, 'fig-jorden', 'data-jorden=""') + `<path class="fig-u5-berg" d="M${cx - 18} ${f(cy - R + 2)} L${cx} ${cy - r0} L${cx + 18} ${f(cy - R + 2)} Z"/>`;
      s += `<rect class="fig-u5-kanon" x="${cx - 4}" y="${cy - r0 - 6}" width="20" height="7" rx="2"/>`;
      K.forEach((k, i) => { const e = Math.abs(k * k - 1), p = r0 * k * k, pts = [];
        for (let th = 0; th <= 359.5; th += 1) { const c = Math.cos(th * GR), r = k < 1 ? p / (1 - e * c) : p / (1 + e * c);
          if (!(r > 0) || r > 640) break; const x = cx + r * Math.sin(th * GR), y = cy - r * Math.cos(th * GR);
          if (k < 1 && r < R) { pts.push([x, y]); break; } pts.push([x, y]); if (x > 446 || y > 330 || x < -6) break; }
        s += `<polyline class="fig-u5-bana-kula ${k === 1 ? 'fig-u5-cirkelbana' : ''}" data-k="${k}" data-bana="${i + 1}" data-r0="${r0}" data-R="${R}" data-cx="${cx}" data-cy="${cy}" points="${pts.map(p => f(p[0]) + ',' + f(p[1])).join(' ')}"/>`; });
      s += borjaHar(216, 140, 'fig-mitt');
      s += steg(1, 222, 104, ['nära'], -1) + steg(2, 246, 166, ['längre bort'], -1);
      s += steg(3, 52, 150, ['runt', 'jorden'], 0) + steg(4, 318, 252, ['ellips'], 1) + steg(5, 420, 196, ['lämnar', 'jorden'], -1);
      s += LT(8, 22, 'luftmotståndet', 'fig-vanster fig-u5-matt') + LT(8, 48, 'bortses från', 'fig-vanster fig-u5-matt');
      nSteg = 5; H = 290;
      beskr = 'Newtons kanon i fem steg, utan luftmotstånd. Jorden är en cirkel med ett högt berg överst, och kanonen skjuter vågrätt. 1: med låg fart faller kulan ned nära berget. 2: med högre fart landar den längre bort. ' +
        '3: med ännu högre fart kröker marken bort lika fort som kulan faller, och kulan går runt hela jorden i en bana. 4: med lite högre fart blir banan en ellips. 5: med för hög fart lämnar kulan jorden.';
    } else if (lage === 'tidvatten') {
      // B11: sedd ovanifrån. Vattenskalet är en oval med en upphöjning mot månen och en på andra sidan. Tre guldpilar på
      // jordens mittlinje för månens dragningskraft, längden ∝ 1/avståndet² (räknat i figuren, förstärkt).
      struktur = true;
      const E = [170, 146], rE = 56, M = [404, 146], rM = 14, D = M[0] - E[0], L0 = 40;
      s += `<ellipse class="fig-u5-vatten" data-rx="94" data-ry="66" cx="${E[0]}" cy="${E[1]}" rx="94" ry="66"/>` + C(E[0], E[1], rE, 'fig-u5-land') + manen5(M[0], M[1], rM, 'data-mane=""');
      s += LT(M[0], M[1] + 42, 'månen', 'fig-mitt');
      [[-rE, 'bortre'], [0, 'mitt'], [rE, 'narmast']].forEach(([dx, n]) => { const d_ = D - dx, L = L0 * (D * D) / (d_ * d_), x = E[0] + dx + (n === 'bortre' ? 4 : n === 'narmast' ? 4 : 0);
        s += kraft5([x, E[1]], [x + L, E[1]], `data-kraft="${n}" data-avstand="${f(d_)}" data-langd="${f(L)}"`); });
      s += LT(E[0] + 108, 48, 'flod', 'fig-mitt fig-halo') + LT(E[0] + 108, 74, '(upphöjning)', 'fig-mitt fig-halo') + ledare(E[0] + 100, 80, E[0] + 90, E[1] - 18);
      s += LT(E[0] - 108, 228, 'flod', 'fig-mitt fig-halo') + LT(E[0] - 108, 254, '(upphöjning)', 'fig-mitt fig-halo') + ledare(E[0] - 100, 208, E[0] - 90, E[1] + 18);
      s += LT(E[0], E[1] - 76, 'ebb', 'fig-mitt fig-halo') + LT(E[0], E[1] + 94, 'ebb', 'fig-mitt fig-halo');
      H = 262;
      beskr = 'Ebb och flod sedda ovanifrån. Jorden i mitten med ett vattenskal som är utdraget till en oval: en upphöjning mot månen och en på andra sidan, flod, och lägre vatten på sidorna, ebb. Månen till höger. ' +
        'Tre kraftpilar på jordens mittlinje för månens dragningskraft: längst på sidan närmast månen, mellan i jordens mitt och kortast på bortre sidan.';
    } else if (lage === 'raket') {
      // B12: en raket som pekar åt höger, gaserna strömmar ut baktill. Två lika långa guldpilar på olika föremål.
      struktur = true;
      const y = 104, L = 70;
      s += `<path class="fig-u5-gas" data-foremal="gaserna" d="M150 ${y - 16} Q110 ${y - 34} 40 ${y - 30} Q22 ${y} 40 ${y + 30} Q110 ${y + 34} 150 ${y + 16} Z"/>`;
      s += `<g class="fig-u5-raketkropp" data-foremal="raketen"><path d="M150 ${y - 20} L330 ${y - 20} Q380 ${y - 18} 404 ${y} Q380 ${y + 18} 330 ${y + 20} L150 ${y + 20} Z"/>` +
        `<path class="fig-u5-fena" d="M150 ${y - 20} L136 ${y - 42} L184 ${y - 20} Z"/><path class="fig-u5-fena" d="M150 ${y + 20} L136 ${y + 42} L184 ${y + 20} Z"/></g>`;
      s += kraft5([270, y], [270 + L, y], 'data-kraft="framat" data-pa="raketen"') + kraft5([104, y], [104 - L, y], 'data-kraft="bakat" data-pa="gaserna"');
      s += kText(282, y - 52, 'gaserna trycker raketen framåt', 'fig-mitt') + kText(150, y + 66, 'raketen trycker gaserna bakåt', 'fig-mitt');
      H = y + 80;
      beskr = 'En raket som pekar åt höger, med gaser som strömmar ut baktill. Två lika långa kraftpilar på två olika föremål: på gaserna en pil bakåt, raketen trycker gaserna bakåt, och på raketen en pil framåt, gaserna trycker raketen framåt.';
    } else fel('universum: okänt läge ' + lage);
    return { svg: ljudSvg(B, H, s, 'universum', lage, nSteg, struktur), beskrivning: d.beskrivning || beskr };
  });
  // </V-UNIVERSUM>

})();
