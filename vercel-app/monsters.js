/* ---------- Slayer: alle taken van Duradel, met zoekbalk ---------- */
// Bron: OSRS Wiki. Outfit, stappen, plekken en drops staan in monsters-data.js.
// [id, naam, plaatje, Slayer-level, kills van Duradel, eis, verplicht mee, tip, plek, zo kom je er, kaart [kaart-id, x, y, verdieping], extra zoekwoorden]
const MONS = [
  ["aberrant", "Aberrant spectres", "Aberrant_spectre", 60, "130-200", "Priest in Peril", "Nose peg of slayer helmet", "Vallen aan met magic: zet Protect from Magic aan en draag d'hide.", "Stronghold Slayer Cave", "Slayer ring naar de Stronghold Slayer Cave.", [19, 2458, 9780, 0], "spectre spook deviant"],
  ["abyssal", "Abyssal demons", "Abyssal_demon", 85, "130-200", "Priest in Peril of Fairytale II", "", "Laten soms de abyssal whip vallen. In de Catacombs kun je er veel tegelijk raken met burst-spells. Met melee is de kelder van de Slayer Tower rustiger. Zet Protect from Melee aan.", "Catacombs of Kourend", "Xeric's talisman naar Xeric's Heart, dan het standbeeld in.", [32, 1675, 10091, 0], "abby demon whip abyssal sire"],
  ["ankou", "Ankou", "Ankou", 1, "50-80", "", "", "Makkelijke taak. Bones begraven geeft hier prayer terug.", "Catacombs of Kourend", "Xeric's talisman naar Xeric's Heart, dan het standbeeld in.", [32, 1643, 9996, 0], "skelet"],
  ["aquanite", "Aquanites", "Aquanite", 78, "30-50", "73 Sailing en de reward Lured In (80 punten)", "", "Krijg je alleen als je Lured In hebt gekocht.", "Ynysdail Cavern", "Met je boot naar Ynysdail (adamant keel of beter).", [-1, 2251, 9852, 0], "sailing"],
  ["araxyte", "Araxytes", "Araxyte_%28lv_96%29", 92, "60-80", "Priest in Peril", "Anti-venom", "Geven venom, dus neem genoeg anti-venom mee. Op deze taak mag je ook de boss Araxxor doen.", "Morytania Spider Cave", "Spider cave teleport brengt je naar de ingang.", [-1, 3674, 9834, 0], "spin araxxor spider"],
  ["aviansie", "Aviansie", "Aviansie_%28level_69%29", 1, "120-200", "Watch the Birdie (80 punten) en Death Plateau", "Iets van Armadyl, zodat ze je met rust laten", "Ze vliegen: gebruik ranged of magic, geen gewone melee. Je adamant darts of blowpipe zijn goed.", "God Wars Dungeon", "Via Trollheim naar het noorden. De eerste keer heb je een rope nodig.", [7, 2845, 5269, 0], "vogel armadyl gwd kree"],
  ["basilisk", "Basilisks", "Basilisk_Knight", 40, "130-200", "Basilocked (80 punten)", "Mirror shield of V's shield", "Doe Basilisk Knights als je The Fremennik Exiles hebt gedaan: kans op de Neitiznot faceguard.", "Jormungand's Prison", "Via Rellekka naar het Island of Stone.", [-1, 2413, 10387, 0], "knight faceguard"],
  ["blackdemon", "Black demons", "Black_demon", 1, "130-200", "", "", "Zet Protect from Melee aan, of val aan met ranged vanaf een safespot. Met Monkey Madness II kun je ook demonic gorillas doen.", "Chasm of Fire", "In Kourend, bij Shayzien. Met fairy rings: DJR.", [-1, 1447, 10078, 0], "demonic gorilla zwarte demon"],
  ["blackdragon", "Black dragons", "Black_dragon", 1, "10-20", "Een deel van Dragon Slayer I", "Anti-dragon shield of antifire", "Korte taak. Bij de stip staan er 2 en zit een ladder: boven staan er nog 12, alleen voor spelers met deze taak.", "Taverley Dungeon", "Taverley Dungeon met dusty key of 70 Agility.", [20, 2835, 9824, 0], "draak kbd zwarte"],
  ["bluedragon", "Blue dragons", "Blue_dragon_%282%29", 1, "110-170", "Een deel van Dragon Slayer I", "Anti-dragon shield of antifire", "Heb je Dragon Slayer II, dan mag je op deze taak ook Vorkath doen.", "Taverley Dungeon", "Taverley Dungeon met dusty key of 70 Agility.", [20, 2904, 9796, 0], "draak vorkath blauwe"],
  ["cavehorror", "Cave horrors", "Cave_horror_%281%29", 58, "130-200", "Cabin Fever", "Witchwood icon en een lichtbron", "Laten de black mask vallen. Zet Protect from Melee aan.", "Mos Le'Harmless Cave", "Via Mos Le'Harmless.", [15, 3756, 9432, 0], "black mask"],
  ["cavekraken", "Cave krakens", "Cave_kraken", 87, "100-120", "50 Magic", "Magic-wapen", "Doe hier de boss Kraken: je hebt de trident en 93 Magic al. Je kunt niet bidden tegen Kraken, dus neem eten mee. Bij gewone cave krakens werkt Protect from Magic wel.", "Kraken Cove", "Ten zuiden van Piscatoris. Met fairy rings: AKQ.", [19, 2255, 10024, 0], "kraken boss trident inktvis"],
  ["chaosele", "Chaos Elemental (boss)", "Chaos_Elemental", 1, "3-35", "Like a Boss (200 punten)", "Hooguit 3 dure items en een knife", "Kies 3 kills: dat is het minimum en je krijgt dezelfde slayer points. Hij zit diep in de Wilderness, dus andere spelers kunnen je aanvallen.", "Wilderness", "Via de lever in Edgeville.", [0, 3261, 3927, 0], "boss kaos wildy pker bosstaak like a boss"],
  ["dagannoth", "Dagannoth", "Dagannoth", 1, "130-200", "Horror from the Deep", "", "Met je cannon gaan ze het snelst in de kelder van de Lighthouse. Zonder cannon zijn de Catacombs prima.", "Catacombs of Kourend", "Xeric's talisman naar Xeric's Heart, dan het standbeeld in.", [32, 1664, 10000, 0], "dks kings"],
  ["darkbeast", "Dark beasts", "Dark_beast", 90, "10-20", "Begonnen aan Mourning's End Part II", "", "Zet Protect from Melee aan en gebruik melee.", "Mourner Tunnels", "Via de Mourner Tunnels.", [10113, 1992, 4656, 0], "dark bow"],
  ["drake", "Drakes", "Drake", 84, "50-110", "", "Boots of stone (tenzij je de Elite Kourend Diary hebt)", "Stap weg als hij een vuurbal op je plek gooit. Antifire helpt tegen die schade.", "Karuulm Slayer Dungeon", "Skills necklace naar de Farming Guild, dan naar het noorden. Met fairy rings: CIR.", [33, 1197, 10196, 0], "draak konar brimstone"],
  ["elf", "Elves", "Elf_Warrior_%281%29", 1, "110-170", "Regicide", "", "Met Song of the Elves zijn de elven in Prifddinas veel makkelijker te bereiken.", "Iorwerth Camp", "Iorwerth camp teleport.", [0, 2200, 3249, 0], "elven prifddinas"],
  ["firegiant", "Fire giants", "Fire_giant", 1, "130-200", "", "", "Makkelijke taak: Protect from Melee aan en doorslaan.", "Catacombs of Kourend", "Xeric's talisman naar Xeric's Heart, dan het standbeeld in.", [32, 1629, 10056, 0], "reus vuur"],
  ["fossilwyvern", "Fossil Island wyverns", "Spitting_Wyvern", 66, "20-50", "Bone Voyage en Elemental Workshop I", "Eén van deze schilden: dragonfire shield (dfs), dragonfire ward, elemental shield of mind shield", "Een dragonfire shield (dfs) werkt goed tegen hun ijsadem. Het goedkope anti-dragon shield is een ander schild en werkt hier niet. Antifire ook niet. Spitting wyverns zijn het makkelijkst. Wil je ze nooit meer: Stop the Wyvern (500 punten).", "Wyvern Cave, Fossil Island", "Digsite pendant naar Fossil Island, dan de Magic Mushtree naar Mushroom Meadow.", [30, 3604, 10266, 0], "wyvern draak"],
  ["frostdragon", "Frost dragons", "Frost_dragon", 1, "70-120", "87 Sailing en een deel van Dragon Slayer I", "Anti-dragon shield of antifire", "Zwak voor vuur-spells en crush, dus je bludgeon is goed.", "Grimstone Dungeon", "Met je boot naar Grimstone. Met fairy rings: DLP.", [-1, 2862, 10458, 0], "draak ijs sailing"],
  ["gargoyle", "Gargoyles", "Gargoyle", 75, "130-200", "Priest in Peril", "Rock hammer", "Sla ze op het einde dood met de rock hammer. Met Gargoyle Smasher (120 punten) gaat dat vanzelf. Je bludgeon (crush) is hier heel goed.", "Slayer Tower (kelder)", "Slayer ring naar de Slayer Tower. Met fairy rings: CKS.", [14, 3432, 9937, 0], "garg grotesque guardians"],
  ["greaterdemon", "Greater demons", "Greater_demon", 1, "130-200", "", "", "Zet Protect from Melee aan. In de Catacombs krijg je ook kans op totem-stukken.", "Catacombs of Kourend", "Xeric's talisman naar Xeric's Heart, dan het standbeeld in.", [32, 1689, 10088, 0], "kril zamorak demon"],
  ["gryphon", "Gryphons", "Gryphon", 51, "100-210", "45 Sailing, Troubled Tortugans en Wings Spread (80 punten)", "", "Krijg je alleen als je Wings Spread hebt gekocht.", "The Great Conch", "Met je boot naar The Great Conch. Met fairy rings: CJQ.", [-1, 3116, 8869, 0], "griffioen"],
  ["hellhound", "Hellhounds", "Hellhound", 1, "130-200", "", "", "Protect from Melee aan en je krijgt geen schade. Vanaf 91 Slayer mag je op deze taak Cerberus doen.", "Stronghold Slayer Cave", "Slayer ring naar de Stronghold Slayer Cave.", [19, 2430, 9775, 0], "cerberus hond"],
  ["kalphite", "Kalphites", "Kalphite_Soldier", 1, "130-200", "", "", "Doe workers of soldiers in de Kalphite Cave: die is alleen voor slayer-taken.", "Kalphite Cave", "Via Shantay Pass de woestijn in.", [42, 3387, 9502, 0], "kq queen kever"],
  ["kurask", "Kurask", "Kurask", 70, "130-200", "", "Leaf-bladed wapen, broad bolts of Magic Dart", "Je whip en bludgeon doen hier geen schade. Protect from Melee houdt alles tegen.", "Fremennik Slayer Dungeon", "Ten oosten van Rellekka. Met fairy rings: AJR.", [-1, 2705, 9969, 0], "leaf bladed"],
  ["lizardman", "Lizardmen", "Lizardman_shaman_%281%29", 1, "130-210", "Reptile Got Ripped (75 punten)", "", "Gewone lizardmen zijn makkelijk. Shamans zijn lastiger, maar laten het dragon warhammer vallen.", "Battlefront", "In Kourend, ten westen van Shayzien.", [0, 1353, 3704, 0], "shaman warhammer dwh hagedis"],
  ["metaldragon", "Metal dragons", "Rune_dragon", 1, "35-45", "Een deel van Dragon Slayer I", "Anti-dragon shield of antifire", "Bronze, iron, steel, mithril, adamant en rune dragons tellen allemaal mee. Bronze gaat het snelst.", "Brimhaven Dungeon", "Naar Brimhaven. Neem een axe en 875 gp mee voor de ingang.", [46, 2666, 9452, 0], "bronze iron steel mithril adamant rune draak"],
  ["zygomite", "Mutated zygomites", "Zygomite_%28level_74%29", 57, "20-30", "Lost City", "Fungicide spray", "Maak ze op het einde af met de fungicide spray. Draag d'hide en zet Protect from Melee aan.", "Zanaris", "Met je dramen staff het hutje in Lumbridge Swamp in.", [28, 2415, 4470, 0], "paddenstoel mushroom"],
  ["reddragon", "Red dragons", "Red_dragon", 1, "30-65", "Seeing Red (50 punten) en een deel van Dragon Slayer I", "Anti-dragon shield of antifire", "Er is een safespot naast de pijp naar de black demons.", "Brimhaven Dungeon", "Naar Brimhaven. Neem een axe en 875 gp mee voor de ingang.", [46, 2714, 9526, 0], "draak rode"],
  ["skelwyvern", "Skeletal wyverns", "Skeletal_Wyvern", 72, "20-40", "Elemental Workshop I", "Eén van deze schilden: dragonfire shield (dfs), dragonfire ward, elemental shield of mind shield", "Een dragonfire shield (dfs) werkt goed tegen hun ijsadem. Het goedkope anti-dragon shield is een ander schild en werkt hier niet. Antifire ook niet.", "Asgarnian Ice Dungeon", "Ten zuiden van Port Sarim. Met fairy rings: AIQ.", [3, 3045, 9553, 0], "wyvern draak visage"],
  ["smokedevil", "Smoke devils", "Smoke_devil", 93, "130-200", "", "Facemask of slayer helmet", "Goed met burst-spells. Op deze taak mag je ook de Thermonuclear smoke devil doen.", "Smoke Devil Dungeon", "Ten zuiden van Castle Wars: ring of dueling.", [27, 2398, 9442, 0], "thermy rook"],
  ["spiritual", "Spiritual creatures", "Spiritual_mage_%28Zamorak%29", 63, "130-200", "Death Plateau en 60 Strength of Agility", "Spullen van de goden, zodat minder monsters je aanvallen", "Doe spiritual mages (83 Slayer): die laten dragon boots vallen.", "God Wars Dungeon", "Via Trollheim naar het noorden. De eerste keer heb je een rope nodig.", [-1, 2890, 5300, 2], "mage warrior ranger dragon boots gwd"],
  ["suqah", "Suqahs", "Suqah_%281%29", 1, "60-90", "Een deel van Lunar Diplomacy", "", "In het noorden vallen ze aan met melee en magic: zet Protect from Magic aan. Met een cannon gaat het snel.", "Lunar Isle", "Via Rellekka met de boot, of een Lunar-teleport.", [0, 2142, 3939, 0], "lunar"],
  ["troll", "Trolls", "Ice_troll_%28level_120%2C_1%29", 1, "130-200", "", "", "Ice trolls geven betere drops dan mountain trolls. De vrouwtjes vallen aan met ranged.", "Ten noorden van Jatizso en Neitiznot", "Vanuit Rellekka met de boot.", [0, 2367, 3868, 0], "ice mountain"],
  ["tzhaar", "TzHaar", "TzHaar-Ket_%28level_149%29", 1, "130-199", "Hot Stuff (100 punten)", "", "Je mag er TzTok-Jad op deze taak doen.", "Mor Ul Rek", "Via de vulkaan op Karamja.", [23, 2473, 5147, 0], "jad fight caves inferno"],
  ["vampyre", "Vampyres", "Vyrewatch_Sentinel_%283%29", 1, "100-210", "Actual Vampyre Slayer (80 punten)", "Blisterwood flail voor vyrewatch", "Vyrewatch Sentinels in Darkmeyer leveren het meeste op. Daarvoor moet je aan Sins of the Father begonnen zijn.", "Darkmeyer", "Drakan's medallion.", [0, 3596, 3357, 0], "vyre vampier sentinel blood shard"],
  ["warped", "Warped creatures", "Warped_Terrorbird_%28lv_96%29", 56, "130-200", "The Path of Glouphrie en Warped Reality (60 punten)", "Crystal chime", "Zonder crystal chime in je inventory doe je geen schade.", "Poison Waste Dungeon", "Ten zuiden van Tree Gnome Village.", [-1, 1488, 4262, 1], "terrorbird tortoise"],
  ["waterfiend", "Waterfiends", "Waterfiend", 1, "130-200", "Barbarian Training tot en met de pyre ships", "", "Alleen crush raakt ze goed, dus gebruik je bludgeon.", "Kraken Cove", "Ten zuiden van Piscatoris. Met fairy rings: AKQ.", [19, 2258, 9988, 0], "water"],
  ["wyrm", "Wyrms", "Wyrm", 62, "100-160", "", "Boots of stone (tenzij je de Elite Kourend Diary hebt)", "Vallen van een afstand aan met magic. Met Protect from Magic en je blowpipe krijg je bijna geen schade.", "Karuulm Slayer Dungeon", "Skills necklace naar de Farming Guild, dan naar het noorden. Met fairy rings: CIR.", [33, 1270, 10186, 0], "draak konar"]
];
// Zoekwoorden voor de uitgebreide kaarten die al in de pagina staan
const MON_FULL = {dustdevil: "dust devils dust devil dustdevil stof burst barrage smoke catacombs", nechryael: "nechryaels nechryael greater nech nechs demon catacombs", bloodveld: "bloodvelds bloodveld mutated catacombs"};

const mbox = $("monlist"), WIMG = "https://oldschool.runescape.wiki/images/";
const pic = f => `<img src="${WIMG}${f}.png" alt="" width="32" height="32" loading="lazy" onerror="this.style.visibility='hidden'">`;
const packRow = (key, f, name, tag, cls, small) => `<label class="pk"><input type="checkbox" data-sl="${key}">${pic(f)}<span><b>${esc(name)}</b><span class="tag ${cls}">${esc(tag)}</span><small>${small}</small></span></label>`;
const ol = a => `<ol class="steps">${a.map(s => `<li>${s}</li>`).join("")}</ol>`;
const place = ([n, d, m, x, y, z]) => `<div class="pk"><span><b>${esc(n)}</b><small>${esc(d)}</small></span><a class="maplink" href="https://maps.runescape.wiki/osrs/#2/${m}/${z || 0}/${x}/${y}" aria-label="Kaart van ${esc(n)}">Kaart</a></div>`;

function outfitHtml(kind, weapon) {
  const [title, sub, keys, note] = OUTFITS[kind];
  const rows = keys.split(" ").filter(k => !(weapon && k === "whip")).map(k => GEAR[k]);
  return `<h2 style="margin:0">${title}</h2><p class="sub" style="margin:6px 0 12px">${weapon ? sub.replace("whip", esc(ITEMS[weapon][1].toLowerCase())) : sub}</p>
    <div class="pack">${rows.map(([k, f, n, tag, cls, d, ge]) => packRow(k, f, n, tag, cls, (ge ? `<span data-gp="${esc(n)}">–</span> · ` : "") + esc(d))).join("")}</div>${note ? `<p class="note">${note}</p>` : ""}`;
}
const dropPk = list => `<div class="pack">${list.map(([n, q, r]) => `<div class="pk">${pic(DROP_IMG[n] || encodeURIComponent(n.replace(/ /g, "_")).replace(/[()']/g, c => "%" + c.charCodeAt(0).toString(16)))}<span><b>${esc(n)}</b><small><b class="dp" data-gs="${esc(n)}">–</b>${q && q !== "1" ? ` · ${esc(q)} stuks` : ""}<br>${r === 1 ? "valt altijd" : "kans 1 op " + gp(r)}</small></span></div>`).join("")}</div>`;
// Taak met meerdere soorten: eerst de soorten naast elkaar, dan de drops per groep
const soortenHtml = s => `<div class="panel drops"><h2 style="margin:0">${esc(s.kop)}</h2><p class="sub" style="margin:6px 0 12px">${esc(s.uitleg)}</p>
    <div class="soorten">${s.soorten.map(([n, img, tip, lvl, hp, xp, max, m, x, y]) => `<div class="soort">${pic(img)}<div><h3>${esc(n)}</h3><p>${esc(tip)}</p><dl><div><dt>Slayer</dt><dd>${lvl}</dd></div><div><dt>Hp</dt><dd>${hp}</dd></div><div><dt>Xp</dt><dd>${xp}</dd></div><div><dt>Max hit</dt><dd>${max}</dd></div></dl><a class="maplink" href="https://maps.runescape.wiki/osrs/#2/${m}/0/${x}/${y}" aria-label="Kaart van ${esc(n)}">Kaart</a></div></div>`).join("")}</div>
    ${s.drops.map(([kop, list, note]) => `<h2 style="margin:22px 0 10px">${esc(kop)}</h2>${dropPk(list)}<p class="note">${esc(note)}</p>`).join("")}
    <p class="sub" style="margin:12px 0 0">Prijs per stuk als je verkoopt, na belasting.</p></div>`;
function dropsHtml(id) {
  if (SOORTEN[id]) return soortenHtml(SOORTEN[id]);
  const [list, extra] = DROPS[id] || [[], 0], note = MORE[id]?.n || DROP_NOTE[id] || "";
  const what = [HERB[id][0] !== "nee" && "herbs", extra > 1 && "seeds"].filter(Boolean).join(" en ");
  const also = what && `Raap ook de <b>${what}</b> op.`;
  return `<div class="panel drops"><h2 style="margin:0">Goede drops</h2>${list.length ? `<p class="sub" style="margin:6px 0 12px">Prijs per stuk als je verkoopt, na belasting.</p>
    ${dropPk(list)}` : ""}
    ${also || note ? `<p class="note">${[also, esc(note)].filter(Boolean).join(" ")}</p>` : ""}</div>`;
}

// Verwijzing naar een bosspagina die bij deze taak hoort
const bossLink = ([id, img, naam, tekst]) => `<div class="panel tboss">${pic(img)}<div><h2>${esc(naam)}</h2><p>${esc(tekst)}</p><a href="#boss-${id}">Bekijk gear en uitleg</a></div></div>`;

const bidKpi = m => `<b>${esc(m.p[0])}</b><span>${esc(m.p[1])}</span>`;
// Outfit, route, stappen, spullen en plekken voor één manier van vechten
const uitleg = (id, m) => `<div class="panel outfit">${outfitHtml(m.o, m.w)}</div>
  <div class="grid">
    <div class="panel"><h2>Zo kom je er</h2>${ol(m.r)}<h2 style="margin-top:18px">Tijdens de taak</h2>${ol(m.s)}</div>
    <div class="panel">
      <div class="pack-top"><h2 style="margin:0">Meenemen</h2><button type="button" class="slreset">Vinkjes wissen</button></div>
      <div class="pack" style="margin-top:12px">${m.i.split(" ").map(c => { const need = c[0] === "!", k = need ? c.slice(1) : c, [f, n, d] = ITEMS[k]; return packRow(id + "-" + k, f, n, need ? "nodig" : "optioneel", need ? "req" : "opt", esc(d)); }).join("")}</div>
      <h2 style="margin-top:18px">Waar ze zitten</h2>
      <div class="pack">${m.l.map(place).join("")}</div>
    </div>
  </div>`;

mbox.insertAdjacentHTML("beforeend", MONS.map(([id, naam, img, lvl, kills, eis, mee, tip, plek]) => {
  const m = MORE[id];
  return `<details class="mon" id="mon-${id}">
  <summary><img src="${WIMG}${img}.png" alt="" width="40" height="40" loading="lazy" onerror="this.style.visibility='hidden'">
    <span><b>${esc(naam)}</b><small>${lvl > 1 ? lvl + " Slayer · " : ""}${esc(plek)} · ${id === "chaosele" ? "je kiest zelf" : "Duradel geeft er"} ${kills.replace("-", " tot ")}</small></span></summary>
  <div class="monbody">
    ${mee ? `<p class="must"><b>Moet mee:</b> ${esc(mee)}</p>` : ""}
    <p class="sub">${esc(tip)}</p>
    ${eis ? `<p class="note"><b>Nodig voor deze taak:</b> ${esc(eis)}</p>` : ""}
    <div class="kpis">
      <div class="kpi">${bidKpi(m)}</div>
      <div class="kpi"><b>${esc(m.xp)} xp</b><span>Slayer-xp per kill</span></div>
      <div class="kpi"><b>Max ${esc(m.max)}</b><span>hun hoogste hit</span></div>
    </div>
    ${m.wissel ? `<div class="cseg vol wissel" role="group" aria-label="${m.wissel[0]} of ${m.wissel[1].toLowerCase()}"><button type="button" aria-pressed="true">${m.wissel[0]}</button><button type="button" aria-pressed="false">${m.wissel[1]}</button></div>
    <div>${uitleg(id, m)}</div><div hidden>${uitleg(id, m.wissel[2])}</div>` : uitleg(id, m)}
    ${(m.boss || []).map(bossLink).join("")}
    ${dropsHtml(id)}
  </div></details>`;
}).join(""));
// Herb sack mee of niet: duidelijk bovenaan, en als hij mee kan ook in de lijst Meenemen
for (const [id, [mee, why]] of Object.entries(HERB)) {
  const card = $("mon-" + id);
  card.querySelector(".kpis").insertAdjacentHTML("beforebegin", `<p class="herb ${mee}">${pic("Herb_sack")}<span><b>Herb sack: ${{ja: "ja, meenemen", mag: "mag, hoeft niet", nee: "nee, thuislaten"}[mee]}</b><br>${esc(why)}</span></p>`);
  if (mee !== "nee") for (const b of card.querySelectorAll(".slreset")) b.closest(".pack-top").nextElementSibling.insertAdjacentHTML("beforeend", packRow(id + "-sack", "Herb_sack", "Herb sack", mee === "ja" ? "meenemen" : "optioneel", mee === "ja" ? "req" : "opt", "zet hem op Open, dan gaan herbs er vanzelf in"));
}
// Kiezen tussen twee manieren van vechten op één kaart; de prayer bovenaan gaat mee
for (const w of mbox.querySelectorAll(".wissel")) {
  const kaart = w.closest(".mon"), m = MORE[kaart.id.slice(4)], knoppen = [...w.children], delen = [w.nextElementSibling, w.nextElementSibling.nextElementSibling];
  knoppen.forEach((k, i) => k.addEventListener("click", () => {
    knoppen.forEach((b, j) => { b.setAttribute("aria-pressed", i === j); delen[j].hidden = i !== j; });
    kaart.querySelector(".kpi").innerHTML = bidKpi(i ? m.wissel[2] : m);
  }));
}
// De drie kaarten die in de pagina zelf staan krijgen dezelfde outfit en drops
for (const b of mbox.querySelectorAll("[data-outfit]")) b.innerHTML = outfitHtml(b.dataset.outfit);
for (const id of Object.keys(MON_FULL)) $("mon-" + id).querySelector(".monbody").insertAdjacentHTML("beforeend", dropsHtml(id));
for (const a of mbox.querySelectorAll(".maplink")) bindMap(a);
syncSl(); slayer();

// "Dit is mijn taak": die kaart staat bovenaan en gaat open
const monCards = [...mbox.querySelectorAll(".mon")].sort((a, b) => a.querySelector("b").textContent.localeCompare(b.querySelector("b").textContent));
let TASK = "dustdevil";
try { TASK = localStorage.getItem("getaak") ?? TASK; } catch (e) {}
for (const c of monCards) {
  const b = document.createElement("button");
  b.type = "button"; b.className = "mytask";
  b.addEventListener("click", () => { TASK = TASK === c.id.slice(4) ? "" : c.id.slice(4); try { localStorage.setItem("getaak", TASK); } catch (e) {} setTask(); if (TASK) c.scrollIntoView({block: "nearest"}); });
  c.querySelector(".monbody").prepend(b);
}
function setTask() {
  const cur = monCards.find(c => c.id === "mon-" + TASK);
  mbox.append(...(cur ? [cur, ...monCards.filter(c => c !== cur)] : monCards));
  for (const c of monCards) {
    c.classList.toggle("cur", c === cur);
    c.querySelector(".mytask").textContent = c === cur ? "✓ Dit is mijn taak" : "Dit is mijn taak";
    c.querySelector(".mytask").setAttribute("aria-pressed", c === cur);
  }
}

// Zoeken op naam, plek of bijnaam; kleine typfouten mogen (necheryals → nechryaels)
const zn = s => s.toLowerCase().normalize("NFD").replace(/[^a-z0-9 ]/g, "").trim();
function dist(a, b) {
  let p = Array.from({length: b.length + 1}, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { const r = [i]; for (let j = 1; j <= b.length; j++) r[j] = Math.min(p[j] + 1, r[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = r; }
  return p[b.length];
}
const monText = new Map(monCards.map(c => { const id = c.id.slice(4), m = MONS.find(x => x[0] === id); return [c, zn(m ? [m[1], m[8], m[11], ...MORE[id].l.map(x => x[0])].join(" ") : MON_FULL[id])]; }));
function searchMon() {
  const q = zn($("mq").value), words = q.split(/\s+/).filter(Boolean);
  let hits = monCards.filter(c => words.every(w => monText.get(c).includes(w)));
  if (!hits.length && q.length >= 4) hits = monCards.filter(c => words.every(w => monText.get(c).split(" ").some(t => {
    const max = w.length >= 7 ? 3 : w.length >= 5 ? 2 : 1;
    return Math.min(dist(w, t), dist(w, t.slice(0, w.length))) <= max;
  })));
  for (const c of monCards) c.hidden = !hits.includes(c);
  $("mcount").textContent = !q ? `${monCards.length} monsters, alle taken van Duradel` : hits.length ? `${hits.length} gevonden` : "Niets gevonden. Probeer een kortere naam.";
}
$("mq").addEventListener("input", searchMon);
setTask(); searchMon();
if (TASK) { const c = $("mon-" + TASK); if (c) c.open = true; }
