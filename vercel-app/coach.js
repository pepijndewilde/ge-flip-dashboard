/* ---------- Coach: overzicht, geld, bosses, gear en skills voor jouw account ---------- */
// Levels en kills: hiscores via /api/speler. Winst per uur: OSRS Wiki via /api/geld.
const bewaar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const lees = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
const nlg = (n, d = 1) => n.toLocaleString("nl-NL", {maximumFractionDigits: d});
const plaatje = (f, cls = "ci") => `<img class="${cls}" src="https://oldschool.runescape.wiki/images/${f}.png" alt="" loading="lazy" onerror="this.style.visibility='hidden'">`;
const dagVan = t => { const d = new Date(t); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };

const uitLink = new URLSearchParams(location.search).get("speler");
let NAAM = uitLink || lees("conaam", "");
if (uitLink) { bewaar("conaam", uitLink); history.replaceState(null, "", location.pathname + location.hash); }
let ACC = lees("coacc", null);           // laatst opgehaalde levels, zodat de pagina ook zonder verbinding werkt
if (ACC && ACC.naam.toLowerCase() !== NAAM.toLowerCase()) ACC = null;
let GELD = lees("cogeld", null), accFout = "", geldFout = "", bezig = false;
let KLAAR = lees("coklaar", {}), STAP = lees("costap", {}), LATER = lees("colater", []), OVER = lees("coover", {}), HEB = lees("coheb", {});
let TIJD = lees("cotijd", 60);

const lvl = s => ACC && ACC.skills[s] ? ACC.skills[s].level : null;
const kcVan = (kills, k) => [].concat(k).reduce((s, x) => s + (kills[x] || 0), 0); // k mag een lijst zijn, zoals bij de Dagannoth Kings
const kc = k => ACC ? kcVan(ACC.kills, k) : 0;
const questKlaar = q => ACC && ACC.quests && q in ACC.quests ? ACC.quests[q] === 2 : null; // null = onbekend, ook voor een diary
const nogXp = (s, l) => Math.max(0, XPL[l] - ACC.skills[s].xp);
const mist = eis => Object.entries(eis).filter(([s, l]) => (lvl(s) ?? 0) < l);
const mistTekst = eis => mist(eis).map(([s, l]) => `${l} ${s}`).join(", ");
const methode = n => GELD && GELD.uur.find(m => m.naam === n);

/* --- gegevens --- */
// m = geldmethode op de Wiki, kc = naam op de hiscores, eis = levels. De uitleg per boss staat in boss-data.js
const BAAS = [
  {id: "vorkath", img: "Vorkath", naam: "Vorkath", m: "Killing Vorkath (Toxic blowpipe)", kc: "Vorkath", eis: {Magic: 75, Smithing: 70, Mining: 68, Crafting: 62, Agility: 60, Thieving: 60, Construction: 50}, quest: "Dragon Slayer II", taak: "blue dragons"},
  {id: "zulrah", img: "Zulrah_%28serpentine%29", naam: "Zulrah", m: "Killing Zulrah", kc: "Zulrah", eis: {}, quest: "Regicide", deels: "tot Port Tyras"},
  {id: "moons", img: "Blue_Moon", naam: "Moons of Peril", m: "Moons of Peril", kc: "Lunar Chests", eis: {}, quest: "Perilous Moons"},
  {id: "kraken", img: "Kraken", naam: "Kraken", m: "Killing the Kraken", kc: "Kraken", eis: {Slayer: 87, Magic: 50}, extra: "een kraken-taak", taak: "cave krakens"},
  {id: "barrows", img: "Dharok_the_Wretched", naam: "Barrows", m: "Barrows", kc: "Barrows Chests", eis: {}, quest: "Priest in Peril"},
  {id: "graardor", img: "General_Graardor", naam: "General Graardor", m: "Killing General Graardor", kc: "General Graardor", eis: {Strength: 70}, extra: "40 Bandos-kills per bezoek"},
  {id: "cerberus", img: "Cerberus", naam: "Cerberus", m: "Killing Cerberus", kc: "Cerberus", eis: {Slayer: 91}, extra: "een hellhound-taak", taak: "hellhounds"},
  {id: "sire", img: "Abyssal_Sire", naam: "Abyssal Sire", m: "Killing the Abyssal Sire", kc: "Abyssal Sire", eis: {Slayer: 85}, extra: "een abyssal demon-taak", taak: "abyssal demons"},
  {id: "guardians", img: "Dusk", naam: "Grotesque Guardians", m: "Killing the Grotesque Guardians", kc: "Grotesque Guardians", eis: {Slayer: 75}, quest: "Priest in Peril", extra: "een gargoyle-taak", taak: "gargoyles"},
  {id: "hydra", img: "Alchemical_Hydra_%28serpentine%29", naam: "Alchemical Hydra", m: "Killing the Alchemical Hydra", kc: "Alchemical Hydra", eis: {Slayer: 95}, extra: "een hydra-taak", taak: "hydras"},
  // Ook te doen op een slayer-taak. plan: false = niet vanzelf in het dagplan zetten
  {id: "araxxor", img: "Araxxor", naam: "Araxxor", m: "Killing Araxxor", kc: "Araxxor", eis: {Slayer: 92}, quest: "Priest in Peril", extra: "een araxyte-taak", taak: "araxytes"},
  {id: "thermy", img: "Thermonuclear_smoke_devil", naam: "Thermonuclear smoke devil", m: "Killing the Thermonuclear smoke devil", kc: "Thermonuclear Smoke Devil", eis: {Slayer: 93}, extra: "een smoke devil-taak", taak: "smoke devils"},
  {id: "shellbane", img: "Shellbane_gryphon", naam: "Shellbane gryphon", m: "", kc: "Shellbane Gryphon", eis: {Slayer: 51, Construction: 48, Sailing: 45, Hunter: 45, Woodcutting: 40, Crafting: 34}, quest: "Troubled Tortugans", extra: "een gryphon-taak", taak: "gryphons"},
  {id: "kbd", img: "King_Black_Dragon", naam: "King Black Dragon", m: "Killing the King Black Dragon", kc: "King Black Dragon", eis: {}, taak: "black dragons", wild: true, plan: false},
  {id: "kq", img: "Kalphite_Queen", naam: "Kalphite Queen", m: "Killing the Kalphite Queen", kc: "Kalphite Queen", eis: {}, taak: "kalphites", plan: false},
  {id: "dks", img: "Dagannoth_Rex", naam: "Dagannoth Kings", m: "Killing Dagannoth Kings (Rex only)", kc: ["Dagannoth Rex", "Dagannoth Prime", "Dagannoth Supreme"], eis: {}, taak: "dagannoth", plan: false},
  {id: "kree", img: "Kree%27arra", naam: "Kree'arra", m: "Killing Kree'arra", kc: "Kree'Arra", eis: {Ranged: 70}, extra: "40 Armadyl-kills per bezoek", taak: "aviansie"},
  {id: "kril", img: "K%27ril_Tsutsaroth", naam: "K'ril Tsutsaroth", m: "Killing K'ril Tsutsaroth", kc: "K'ril Tsutsaroth", eis: {Hitpoints: 70}, extra: "40 Zamorak-kills per bezoek", taak: "greater demons"},
  {id: "skotizo", img: "Skotizo", naam: "Skotizo", m: "", kc: "Skotizo", eis: {}, extra: "een dark totem", taak: "greater demons en black demons"},
  {id: "titans", img: "Branda_the_Fire_Queen", naam: "Royal Titans", m: "Looting Branda the Fire Queen", kc: "The Royal Titans", eis: {}, taak: "fire giants (alleen Branda)", plan: false},
  {id: "jad", img: "TzTok-Jad", naam: "TzTok-Jad", m: "", kc: "TzTok-Jad", eis: {}, taak: "TzHaar"},
  {id: "zuk", img: "TzKal-Zuk", naam: "TzKal-Zuk", m: "", kc: "TzKal-Zuk", eis: {}, extra: "een ingeleverde fire cape", wanneer: "eenmalig", taak: "TzHaar (na je eerste Zuk-kill)"},
  // De overige bosses. De uitleg staat in boss-data-meer.js
  {id: "hespori", img: "Hespori", naam: "Hespori", m: "", kc: "Hespori", eis: {Farming: 65}, extra: "een volgroeide hespori seed"},
  {id: "scurrius", img: "Scurrius", naam: "Scurrius", m: "Killing Scurrius", kc: "Scurrius", eis: {}, taak: "rats", plan: false},
  {id: "mole", img: "Giant_Mole", naam: "Giant Mole", m: "Killing the Giant Mole (Dharok's)", kc: "Giant Mole", eis: {}, plan: false},
  {id: "deranged", img: "Deranged_archaeologist", naam: "Deranged archaeologist", m: "", kc: "Deranged Archaeologist", eis: {}, quest: "Bone Voyage"},
  {id: "sarachnis", img: "Sarachnis", naam: "Sarachnis", m: "Killing Sarachnis", kc: "Sarachnis", eis: {}, taak: "spiders", plan: false},
  {id: "zilyana", img: "Commander_Zilyana", naam: "Commander Zilyana", m: "Killing Commander Zilyana", kc: "Commander Zilyana", eis: {Agility: 70}, extra: "40 Saradomin-kills per bezoek"},
  {id: "huey", img: "The_Hueycoatl", naam: "The Hueycoatl", m: "Killing Hueycoatl (Solo)", kc: "The Hueycoatl", eis: {}, quest: "Children of the Sun", plan: false},
  {id: "amoxliatl", img: "Amoxliatl", naam: "Amoxliatl", m: "Killing Amoxliatl", kc: "Amoxliatl", eis: {}, quest: "The Heart of Darkness", plan: false},
  {id: "zalcano", img: "Zalcano", naam: "Zalcano", m: "Killing Zalcano", kc: "Zalcano", eis: {Mining: 70, Smithing: 70}, quest: "Song of the Elves", plan: false},
  {id: "brutus", img: "Brutus", naam: "Brutus", m: "", kc: "Brutus", eis: {}, quest: "The Ides of Milk", taak: "cows"},
  {id: "obor", img: "Obor", naam: "Obor", m: "", kc: "Obor", eis: {}, extra: "een giant key", taak: "hill giants"},
  {id: "bryophyta", img: "Bryophyta", naam: "Bryophyta", m: "", kc: "Bryophyta", eis: {}, extra: "een mossy key", taak: "moss giants"},
  {id: "mimic", img: "The_Mimic", naam: "The Mimic", m: "", kc: "Mimic", eis: {}, extra: "een mimic casket"},
  // De zwaarste bosses. De uitleg staat in boss-data-zwaar.js
  {id: "vardorvis", img: "Vardorvis", naam: "Vardorvis", m: "Killing Vardorvis", kc: "Vardorvis", eis: {}, quest: "Desert Treasure II - The Fallen Empire", plan: false},
  {id: "duke", img: "Duke_Sucellus", naam: "Duke Sucellus", m: "Killing Duke Sucellus", kc: "Duke Sucellus", eis: {}, quest: "Desert Treasure II - The Fallen Empire", plan: false},
  {id: "leviathan", img: "The_Leviathan", naam: "The Leviathan", m: "Killing The Leviathan", kc: "The Leviathan", eis: {}, quest: "Desert Treasure II - The Fallen Empire", plan: false},
  {id: "whisperer", img: "The_Whisperer", naam: "The Whisperer", m: "Killing The Whisperer", kc: "The Whisperer", eis: {}, quest: "Desert Treasure II - The Fallen Empire", plan: false},
  {id: "muspah", img: "Phantom_Muspah_%28ranged%29", naam: "Phantom Muspah", m: "Killing Phantom Muspah (Twisted bow)", kc: "Phantom Muspah", eis: {}, quest: "Secrets of the North", plan: false},
  {id: "madangel", img: "Mad_Angel", naam: "Mad Angel", m: "Killing the Mad Angel", kc: "Mad Angel", eis: {}, quest: "Fallen From Grace", plan: false},
  {id: "maggot", img: "Maggot_King", naam: "Maggot King", m: "Killing the Maggot King (Ranged)", kc: "Maggot King", eis: {}, quest: "The Blood Moon Rises", plan: false},
  {id: "yama", img: "Yama", naam: "Yama", m: "Killing Yama (solo)", kc: "Yama", eis: {}, quest: "A Kingdom Divided", plan: false},
  {id: "doom", img: "Doom_of_Mokhaiotl", naam: "Doom of Mokhaiotl", m: "Killing the Doom of Mokhaiotl (Delve 1-8)", kc: "Doom of Mokhaiotl", eis: {}, quest: "The Final Dawn", plan: false},
  {id: "nightmare", img: "The_Nightmare", naam: "The Nightmare en Phosani", m: "Killing The Nightmare", kc: ["Nightmare", "Phosani's Nightmare"], eis: {}, quest: "Priest in Peril", plan: false},
  {id: "nex", img: "Nex", naam: "Nex", m: "Killing Nex (Team)", kc: "Nex", eis: {Ranged: 70, Agility: 70, Strength: 70, Hitpoints: 70}, quest: "The Frozen Door", plan: false},
  {id: "corp", img: "Corporeal_Beast", naam: "Corporeal Beast", m: "Killing the Corporeal Beast", kc: "Corporeal Beast", eis: {}, plan: false},
  // Raids en minigames. spel: true = ook in dat filter. De uitleg staat in boss-data-raids.js
  {id: "gauntlet", img: "Crystalline_Hunllef", naam: "The Gauntlet", m: "Completing The Corrupted Gauntlet", kc: ["The Gauntlet", "The Corrupted Gauntlet"], eis: {}, quest: "Song of the Elves", spel: true, plan: false},
  {id: "colosseum", img: "Sol_Heredit", naam: "Fortis Colosseum (Sol Heredit)", m: "Completing the Fortis Colosseum (Wave 12)", kc: "Sol Heredit", eis: {}, quest: "Children of the Sun", spel: true, plan: false},
  {id: "cox", img: "Great_Olm", naam: "Chambers of Xeric", m: "Chambers of Xeric (Normal Mode)", kc: ["Chambers of Xeric", "Chambers of Xeric: Challenge Mode"], eis: {}, spel: true, plan: false},
  {id: "tob", img: "Verzik_Vitur", naam: "Theatre of Blood", m: "Theatre of Blood", kc: ["Theatre of Blood", "Theatre of Blood: Hard Mode"], eis: {}, quest: "Priest in Peril", spel: true, plan: false},
  {id: "toa", img: "Tumeken%27s_Warden", naam: "Tombs of Amascut", m: "Tombs of Amascut (Expert)", kc: ["Tombs of Amascut", "Tombs of Amascut: Expert Mode"], eis: {}, quest: "Beneath Cursed Sands", spel: true, plan: false},
  {id: "archive", img: "Ocellus", naam: "The Fractured Archive", m: "The Fractured Archive (Trio)", kc: "The Fractured Archive", eis: {}, quest: "While Guthix Sleeps", spel: true, plan: false},
  {id: "tempoross", img: "Tempoross", naam: "Tempoross", m: "Subduing Tempoross", kc: "Tempoross", eis: {Fishing: 35}, spel: true, plan: false},
  {id: "wintertodt", img: "Fighting_the_Wintertodt", naam: "Wintertodt", m: "", kc: "Wintertodt", eis: {Firemaking: 50}, spel: true, plan: false},
  // Wilderness. wild: true = ook in het filter Wilderness
  {id: "calvarion", img: "Calvar%27ion", naam: "Calvar'ion en Vet'ion", m: "Killing Calvar'ion", kc: ["Calvar'ion", "Vet'ion"], eis: {}, quest: "Hard Wilderness Diary", taak: "skeletons", wild: true},
  {id: "spindel", img: "Spindel", naam: "Spindel en Venenatis", m: "Killing Spindel", kc: ["Spindel", "Venenatis"], eis: {}, quest: "Hard Wilderness Diary", taak: "spiders", wild: true},
  {id: "artio", img: "Artio", naam: "Artio en Callisto", m: "Killing Artio", kc: ["Artio", "Callisto"], eis: {}, quest: "Hard Wilderness Diary", taak: "bears", wild: true},
  {id: "scorpia", img: "Scorpia", naam: "Scorpia", m: "Killing Scorpia", kc: "Scorpia", eis: {}, taak: "scorpions", wild: true, plan: false},
  {id: "chaosele", img: "Chaos_Elemental", naam: "Chaos Elemental", m: "Killing Chaos Elemental", kc: "Chaos Elemental", eis: {}, wild: true, plan: false},
  {id: "fanatic", img: "Chaos_Fanatic", naam: "Chaos Fanatic", m: "Killing the Chaos Fanatic", kc: "Chaos Fanatic", eis: {}, wild: true, plan: false},
  {id: "crazy", img: "Crazy_archaeologist", naam: "Crazy archaeologist", m: "", kc: "Crazy Archaeologist", eis: {}, wild: true}
];

// Doelen, op volgorde van wat het meeste oplevert. l = levels, q = quest, t = zelf afvinken
const DOEL = [
  {id: "gloves", img: "Barrows_gloves", kop: "Haal je Barrows gloves", waarom: "Je outfits missen goede gloves. Deze helpen bij melee, ranged en magic tegelijk.", item: "bglov",
    stap: [{l: {Cooking: 70, Agility: 48, Mining: 50, Fishing: 53, Thieving: 53, Herblore: 25, Magic: 59, Smithing: 40, Firemaking: 50, Ranged: 40, Crafting: 40, Fletching: 10, Woodcutting: 36}, t: "Levels voor Recipe for Disaster"}, {t: "175 quest points"}, {q: "Recipe for Disaster"}, {t: "Koop de gloves in Lumbridge voor 130.000 gp"}], url: "Recipe_for_Disaster"},
  {id: "ds2", img: "Vorkath", kop: "Speel Vorkath vrij", waarom: "Vorkath levert per uur meer op dan Zulrah. Je blowpipe is er goed genoeg voor.",
    stap: [{l: {Magic: 75, Smithing: 70, Mining: 68, Crafting: 62, Agility: 60, Thieving: 60, Construction: 50}, t: "Levels voor Dragon Slayer II"}, {t: "200 quest points"}, {q: "Dragon Slayer II"}], url: "Dragon_Slayer_II"},
  {id: "m94", img: "Magic_icon", kop: "Train naar 94 Magic", waarom: "Dan cast je Ice Barrage zonder magic potions. Dat scheelt geld bij elke slayer-taak met barrage.", stap: [{l: {Magic: 94}, t: "94 Magic"}], url: "Ice_Barrage"},
  {id: "cape", img: "Saradomin_cape", kop: "Maak je god cape sterker", waarom: "Een imbued god cape geeft +2% magic damage. Je doet het één keer en het kost je geen gp.",
    stap: [{l: {Magic: 75}, t: "75 Magic"}, {t: "Neem weinig mee: het is diep in de Wilderness"}, {q: "Mage Arena II"}], url: "Mage_Arena_II"},
  {id: "moonq", img: "Blue_Moon", kop: "Begin met Moons of Peril", waarom: "Je hebt voor elke maan het juiste wapen. Eten en potions maak je daar gratis.", baas: "moons", stap: [{q: "Perilous Moons", kc: "Lunar Chests"}], url: "Moons_of_Peril"},
  {id: "f75", img: "Farming_icon", kop: "Train naar 75 Farming", waarom: "Dan plant je magic trees, die bijna twee keer zoveel xp geven als yew.", stap: [{l: {Farming: 75}, t: "75 Farming"}], url: "Farming"},
  {id: "s91", img: "Cerberus", kop: "Train naar 91 Slayer", waarom: "Dan mag je Cerberus doen op een hellhound-taak.", baas: "cerberus", stap: [{l: {Slayer: 91}, t: "91 Slayer"}], url: "Cerberus"},
  {id: "s95", img: "Alchemical_Hydra_%28serpentine%29", kop: "Train naar 95 Slayer", waarom: "Dan mag je de Alchemical Hydra doen.", baas: "hydra", stap: [{l: {Slayer: 95}, t: "95 Slayer"}], url: "Alchemical_Hydra"}
];
// Wat een level oplevert: [level, tekst, geldmethode]
const MIJL = {
  Mining: [[68, "nodig voor Dragon Slayer II, en dus voor Vorkath"]], Magic: [[75, "Mage Arena II en Dragon Slayer II"], [94, "Ice Barrage zonder magic potions"]],
  Farming: [[65, "Hespori en de Farming Guild-patches"], [68, "palm trees planten"], [75, "magic trees planten"], [81, "dragonfruit trees planten"], [85, "fruitboom in de Farming Guild"]],
  Slayer: [[80, "nechryaels"], [85, "abyssal demons en de Abyssal Sire"], [87, "Kraken"], [91, "Cerberus"], [92, "Araxxor"], [93, "Thermonuclear smoke devil"], [95, "Alchemical Hydra"]], Cooking: [[70, "Recipe for Disaster"]],
  Smithing: [[70, "Dragon Slayer II"], [85, "runite bars maken", "Smelting runite bars at Blast Furnace"]], Hunter: [[80, "zwarte chinchompas", "Hunting black chinchompas"]],
  Runecraft: [[77, "blood runes maken", "Crafting blood runes"]], Agility: [[60, "Dragon Slayer II"], [70, "kortere weg in Taverley Dungeon"]], Thieving: [[60, "Dragon Slayer II"], [82, "vyres beroven", "Pickpocketing vyres"]],
  Herblore: [[65, "sanfew serums maken", "Making sanfew serum(4)"]], Prayer: [[70, "Piety"]], Crafting: [[62, "Dragon Slayer II"]], Construction: [[50, "Dragon Slayer II"]]
};
const TOP_SKILLS = ["Mining", "Magic", "Farming", "Slayer", "Prayer", "Agility", "Smithing", "Runecraft", "Hunter", "Thieving", "Herblore"];
const VOLGORDE = ["Attack", "Strength", "Defence", "Hitpoints", "Ranged", "Magic", "Prayer", "Slayer", "Farming", "Herblore", "Mining", "Smithing", "Fishing", "Cooking", "Woodcutting", "Firemaking", "Fletching", "Crafting", "Runecraft", "Construction", "Agility", "Thieving", "Hunter", "Sailing"];
const volgende = s => {
  const l = lvl(s); if (l == null || l >= 99) return null;
  const m = (MIJL[s] || []).find(x => x[0] > l);
  if (m) { const g = m[2] && methode(m[2]); return {l: m[0], t: m[1] + (g ? `, ongeveer ${short(g.gp)} gp per uur` : ""), echt: true}; }
  return {l: l + 1, t: "volgende level", echt: false};
};

/* --- status per boss en per doel --- */
function baasStatus(b) {
  const m = methode(b.m), n = kc(b.kc), t = mistTekst(b.eis), q = b.quest ? questKlaar(b.quest) : true;
  let st, txt;
  if (!ACC) { st = "vraag"; txt = "Vul eerst je naam in"; }
  else if (n > 0) { st = "kan"; txt = b.extra ? "Kan met " + b.extra : "Kan nu"; }
  else if (t) { st = "nog"; txt = "Nog nodig: " + t + (q !== true && b.quest ? " en " + b.quest : ""); }
  else if (q === true) { st = "kan"; txt = b.extra ? "Kan met " + b.extra : "Kan nu"; }
  else { st = q === false ? "nog" : "vraag"; txt = (q === false ? "Nog nodig: " : "Kan als je dit hebt: ") + b.quest + (b.deels ? " " + b.deels : ""); }
  return {...b, gp: m ? m.gp : null, n, st, txt};
}
const bazen = () => BAAS.map(baasStatus).sort((a, b) => (b.gp ?? 0) - (a.gp ?? 0));

const stapKlaar = (d, i) => {
  const s = d.stap[i];
  if (STAP[d.id + i]) return true;
  if (s.l) return !!ACC && !mist(s.l).length;
  if (s.kc && kc(s.kc)) return true;
  return s.q ? questKlaar(s.q) === true : false;
};
const doelKlaar = d => (d.item && HEB[d.item]) || (d.id === "ds2" && kc("Vorkath") > 0) || d.stap.every((_, i) => stapKlaar(d, i));
const doelen = () => { const o = DOEL.filter(d => !doelKlaar(d)); return [...o.filter(d => !LATER.includes(d.id)), ...o.filter(d => LATER.includes(d.id))]; };

/* --- dagplan --- */
// wacht = minuten tot je het weer kunt doen; null = één keer per dag
function taken() {
  const uit = [], farm = lvl("Farming") ?? 1;
  if (typeof PLAN !== "undefined" && PLAN.n) uit.push({id: "flip", img: "Coins_10000", t: `${PLAN.n} flips zetten`, min: 5, gp: PLAN.win, wacht: 240, sub: "je koopplan staat klaar, daarna 4 uur wachten", naar: "flips"});
  const eigen = m => !!KRUID && m.naam.toLowerCase().includes(KRUID.toLowerCase().split(" ")[0]); // zelfde keuze als op de Farming-pagina
  const kruid = GELD && GELD.herhaal.filter(m => /^Farming (guam|marrentill|tarromin|harralander|ranarr|toadflax|irit|avantoe|kwuarm|huasca|snapdragon|cadantine|lantadyme|dwarf|torstol)/i.test(m.naam) && (m.eis.Farming || 1) <= farm).sort((a, b) => eigen(b) - eigen(a) || b.gp - a.gp)[0];
  if (kruid) uit.push({id: "herb", img: "Grimy_ranarr_weed", t: "Herb run", min: kruid.min, gp: kruid.gp, wacht: kruid.elke, sub: kruid.naam.replace(/^Farming /, "") + ", alle patches", naar: "farming"});
  if (ACC && TIJD >= 60 && typeof BOOM !== "undefined" && BOOM.xp) uit.push({id: "tree", img: "Yew_sapling", t: "Tree run", min: 10, gp: -BOOM.kost, xp: BOOM.xp, wacht: 960, sub: short(BOOM.xp) + " Farming-xp", naar: "farming"});
  if (farm >= 65 && typeof HESP !== "undefined" && HESP) uit.push({id: "hesp", img: "Farming_icon", t: "Hespori", min: 5, gp: HESP, wacht: 1920, sub: "als hij volgroeid is, 12,6K xp", naar: "boss-hespori"});
  if (TIJD >= 120 && typeof TASK !== "undefined" && TASK && $("mon-" + TASK)) uit.push({id: "slay", img: "Slayer_icon", t: "Slayer: " + $("mon-" + TASK).querySelector("b").textContent.toLowerCase(), min: 45, gp: null, wacht: null, sub: "je huidige taak", naar: "slayer"});
  const b = bazen().find(x => x.st === "kan" && x.gp && !x.extra && x.plan !== false);
  const over = TIJD - uit.filter(t => !wachtTot(t)).reduce((s, t) => s + t.min, 0);
  if (b && over >= 10) uit.push({id: "baas", img: b.img, t: b.naam, min: over, gp: b.gp * over / 60, wacht: null, sub: b.n ? gp(b.n) + " kills" : "past bij je gear", naar: "boss-" + b.id});
  return uit;
}
function wachtTot(t) {
  const k = KLAAR[t.id]; if (!k) return 0;
  if (t.wacht == null) return dagVan(k) === dagVan(Date.now()) ? new Date().setHours(24, 0, 0, 0) : 0;
  const e = k + t.wacht * 6e4; return e > Date.now() ? e : 0;
}
const klok = t => (dagVan(t) !== dagVan(Date.now()) ? "morgen " : "") + "om " + new Date(t).toLocaleTimeString("nl-NL", {hour: "2-digit", minute: "2-digit"});

/* --- voortgang: elke dag één momentopname in deze browser --- */
function onthoud() {
  const h = lees("cohist", {}), sl = ACC.naam.toLowerCase(), mijn = h[sl] || {}, d = dagVan(Date.now());
  if (!mijn[d]) mijn[d] = {xp: Object.fromEntries(Object.entries(ACC.skills).map(([k, v]) => [k, v.xp])), kc: ACC.kills};
  for (const k of Object.keys(mijn).sort().slice(0, -30)) delete mijn[k];
  h[sl] = mijn; bewaar("cohist", h);
}
function voortgang() {
  const mijn = lees("cohist", {})[ACC.naam.toLowerCase()] || {}, grens = dagVan(Date.now() - 7 * 864e5);
  const dag = Object.keys(mijn).sort().find(k => k >= grens); if (!dag) return "";
  const oud = mijn[dag], sinds = dag === dagVan(Date.now()) ? "vandaag" : new Date(dag + "T12:00").toLocaleDateString("nl-NL", {weekday: "long", day: "numeric", month: "long"});
  const xp = Object.entries(ACC.skills).map(([s, v]) => [s, v.xp - (oud.xp[s] ?? v.xp)]).filter(x => x[1] > 0 && x[0] !== "Overall").sort((a, b) => b[1] - a[1]);
  const kills = BAAS.map(b => [b.naam, kc(b.kc) - kcVan(oud.kc, b.kc)]).filter(x => x[1] > 0);
  const tot = ACC.skills.Overall.xp - oud.xp.Overall;
  if (!xp.length && !kills.length) return `<p class="cdim">Ik houd je xp en kills bij sinds ${sinds}. Zodra je hebt gespeeld en uitlogt, zie je hier wat je hebt gewonnen.</p>`;
  return `<p class="cgroot"><b>+${short(tot)} xp</b> sinds ${sinds}</p><ul class="cwinst">${xp.slice(0, 5).map(([s, n]) => `<li>${plaatje(s + "_icon")}<span>${s}</span><b>+${short(n)}</b></li>`).join("")}${kills.map(([s, n]) => `<li><span>${esc(s)}</span><b>+${n} kills</b></li>`).join("")}</ul>`;
}

/* --- tekenen --- */
const naamForm = `<form class="cnaam" data-naam><label for="cnaam">Je spelersnaam</label><div><input id="cnaam" maxlength="12" autocomplete="off" autocapitalize="off" spellcheck="false" required><button type="submit">Haal mijn levels op</button></div></form>`;

function kop() {
  $("cwie").innerHTML = ACC ? `<b>${esc(ACC.naam)}</b><span>combat ${combat()}, totaal ${gp(ACC.skills.Overall.level)}</span><button type="button" data-wissel>Wijzig</button>` : `<b>OSRS-coach</b>`;
}
const combat = () => {
  const l = lvl, b = (l("Defence") + l("Hitpoints") + Math.floor(l("Prayer") / 2)) / 4;
  return Math.floor(b + 0.325 * Math.max(l("Attack") + l("Strength"), Math.floor(l("Ranged") * 1.5), Math.floor(l("Magic") * 1.5)));
};

// Bovenaan: één taak, met de rest van het plan ernaast
function tekenTaak() {
  if (!ACC) return `<div class="cnu"><div><h1>${bezig ? "Je levels ophalen…" : "Wat wil je vandaag bereiken?"}</h1>${bezig ? "" : `<p>${esc(accFout) || "Vul je naam in. Dan zie je wat je nu het beste kunt doen met jouw levels."}</p>${naamForm}`}</div></div>`;
  const alle = taken(), t = volgorde(alle)[0];
  if (!alle.length) return `<div class="cnu"><div><h1>Je plan maken…</h1></div></div>`;
  if (!t) { const w = Math.min(...alle.map(wachtTot)); return `<div class="cnu"><div><h1>Alles gedaan voor nu</h1><p>Mooi. De volgende taak kan weer <b>${klok(w)}</b>. Heb je nog tijd, kies dan hiernaast meer tijd.</p></div></div>`; }
  return `<div class="cnu"><div><p class="cnulabel">Nu doen</p><h1>${esc(t.t)}</h1><p>${esc(t.sub[0].toUpperCase() + t.sub.slice(1))}.</p>
    <dl><div><dt>Tijd</dt><dd>${Math.round(t.min)} min</dd></div><div><dt>${t.gp == null ? "Doel" : t.gp < 0 ? "Kost" : "Winst"}</dt><dd>${t.gp == null ? "Slayer-xp" : short(Math.abs(t.gp)) + " gp"}</dd></div></dl>
    <button type="button" class="cklaar" data-klaar="${t.id}">Klaar</button><div class="cknop"><a href="#${t.naar}">Zo doe je het</a><button type="button" data-sla="${t.id}">Overslaan</button></div></div>${plaatje(t.img, "cheld" + (t.id === "baas" ? "" : " cpix"))}</div>`;
}
// Overgeslagen taken komen vandaag achteraan
const volgorde = ts => { const o = ts.filter(t => !wachtTot(t)), s = t => OVER[t.id] === dagVan(Date.now()); return [...o.filter(t => !s(t)), ...o.filter(s)]; };

function tekenDag() {
  const ts = taken(), open = volgorde(ts), som = open.reduce((s, t) => s + (t.gp || 0), 0);
  const lijst = [...(ACC ? open.slice(1) : open), ...ts.filter(wachtTot)];
  return `<div class="cdag"><div class="crij"><h2>${ACC ? "Daarna" : "Dit kan nu al"}</h2><div class="cseg" role="group" aria-label="Hoeveel tijd heb je">${[[30, "30 min"], [60, "1 uur"], [120, "2 uur"]].map(([m, l]) => `<button type="button" data-tijd="${m}" aria-pressed="${TIJD === m}">${l}</button>`).join("")}</div></div>
    <ul class="ctaak">${lijst.map(t => { const w = wachtTot(t); return `<li class="${w ? "af" : ""}"><button type="button" class="cvink" data-klaar="${t.id}" aria-pressed="${!!w}" aria-label="${esc(t.t)} klaar"></button>${plaatje(t.img)}<a href="#${t.naar}"><b>${esc(t.t)}</b><small>${w ? "weer " + klok(w) : Math.round(t.min) + " min, " + esc(t.sub)}</small></a><b class="cgp">${t.gp == null ? "" : (t.gp < 0 ? "−" : "+") + short(Math.abs(t.gp))}</b></li>`; }).join("") || `<li class="cdim">${ts.length ? "Hierna ben je klaar." : "Prijzen ophalen…"}</li>`}</ul>
    <p class="cdim">${open.length ? `Hele plan: ongeveer <b>${som < 0 ? "−" : ""}${short(Math.abs(som))} gp</b>. ` : ""}Tijd en opbrengst zijn schattingen.</p></div>`;
}

function tekenDoel() {
  const d = doelen()[0];
  if (!d) return `<section class="cdoel"><div><h2>Alle doelen gehaald</h2><p>Mooi. Kijk bij Geld en Bosses wat je nu het meeste oplevert.</p></div></section>`;
  return `<section class="cdoel">${plaatje(d.img, "cdoelimg" + (/icon|gloves|cape/.test(d.img) ? " cpix" : ""))}<div><p class="cnulabel">Je grote doel</p><h2>${d.kop}</h2><p>${d.waarom}</p><div class="cknop"><a href="${d.baas ? "#boss-" + d.baas : "https://oldschool.runescape.wiki/w/" + d.url}"${d.baas ? "" : ' target="_blank" rel="noopener"'}>${d.baas ? "Bekijk de boss" : "Open de gids"}</a><button type="button" data-later="${d.id}">Later</button></div></div><ol class="cstap">${d.stap.map((s, i) => {
    const af = stapKlaar(d, i), auto = s.l || (s.q && ACC.quests);
    const t = s.q ? "Maak " + s.q + " af" : s.t;
    const extra = s.l && !af ? `<small>Nog nodig: ${mist(s.l).map(([k, l]) => `${l} ${k} (nu ${lvl(k)}, ${gp(nogXp(k, l))} xp)`).join(", ")}</small>` : s.l && af ? "<small>Gehaald</small>" : "";
    return `<li><label><input type="checkbox" data-stap="${d.id + i}" ${af ? "checked" : ""} ${auto ? "disabled" : ""}><span>${t}${extra}</span></label></li>`;
  }).join("")}</ol></section>`;
}

const label = b => `<span class="cst ${b.st}">${esc(b.txt)}</span>`;
// Filter boven de volledige lijst: [knop, welke bosses]
const BFILTER = {alle: ["Alle", () => true], kan: ["Kan nu", b => b.st === "kan"], taak: ["Slayer-taak", b => b.taak], wild: ["Wilderness", b => b.wild], spel: ["Raids en minigames", b => b.spel]};
let BF = "alle";
function tekenBazen(vol) {
  const l = bazen().filter(vol ? BFILTER[BF][1] : b => !b.wild), max = Math.max(1, ...l.map(b => b.gp || 0));
  const balk = b => `<span class="cbalk"><span aria-hidden="true"><i style="width:${Math.round((b.gp || 0) / max * 100)}%"></i></span><b>${b.gp ? short(b.gp) : "–"}</b></span>`;
  const rij = b => `${plaatje(b.img, "cbaas")}<span class="cbn"><b>${b.naam}</b> <span class="cmet${GIDS[b.id].met[0] === "Groep" ? " groep" : ""}">${GIDS[b.id].met[0]}</span><small>${b.n ? gp(b.n) + (b.id === "barrows" || b.id === "moons" ? (b.n === 1 ? " kist" : " kisten") : b.n === 1 ? " kill" : " kills") : "nog geen kills op de hiscores"}</small></span>${balk(b)}${label(b)}`;
  const lijst = vol ? l : [...l.filter(b => b.st === "kan"), ...l.filter(b => b.st !== "kan")].slice(0, 6);
  const knop = vol ? `<div class="cseg bfilter" role="group" aria-label="Welke bosses">${Object.entries(BFILTER).filter(([, [, f]]) => BAAS.some(b => f(baasStatus(b)))).map(([k, [t]]) => `<button type="button" data-bf="${k}" aria-pressed="${k === BF}">${t}</button>`).join("")}</div>` : "";
  return `${knop}<div class="cbazen">${lijst.map(b => `<a class="cbr" href="#boss-${b.id}">${rij(b)}</a>`).join("")}</div>`;
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-bf]"); if (!b) return;
  BF = b.dataset.bf; $("cbazen").innerHTML = tekenBazen(true);
  document.querySelector(`[data-bf="${BF}"]`).focus({preventScroll: true});
});

const skillRij = (s, v) => {
  const l = lvl(s), a = XPL[l], b = v ? XPL[v.l] : a, p = v ? Math.max(2, (ACC.skills[s].xp - a) / (b - a) * 100) : 100;
  return `<div class="csk">${plaatje(s + "_icon")}<div><div class="crij"><b>${s}</b><span><b class="clv">${l}</b>${v ? " naar " + v.l : ""}</span></div><span class="cbar" aria-hidden="true"><i style="width:${p.toFixed(0)}%"></i></span><small>${v ? `Nog ${gp(nogXp(s, v.l))} xp${v.echt ? ": " + esc(v.t) : ""}` : "Gehaald"}</small></div></div>`;
};

const UPG = [["bglov", "Voor al je stijlen. Maak Recipe for Disaster af.", "130.000 gp"], ["cape2", "+2% magic damage. Doe Mage Arena II.", "gratis"], ["mboot", "Past in je magic-outfit. Duurdere boots geven daar geen hogere hit."], ["mglov", "Voor magic, tot je Barrows gloves hebt."]];
const UPN = {cape2: ["", "Saradomin_cape", "Imbued god cape"]};
const heb = k => HEB[k] ?? ((k === "bglov" && STAP.gloves3) || (GEAR[k] ? GEAR[k][4] === "own" : false));
const prijs = n => { const it = typeof find === "function" ? find(n) : null, p = it && (latest[it.id] || {}).high; return p ? gp(p) + " gp" : ""; };
const upgrades = () => UPG.filter(([k]) => !heb(k) && !(k === "mglov" && heb("bglov")) && !(k === "cape2" && questKlaar("Mage Arena II")));
const tekenUpg = () => `<div class="cupg">${upgrades().map(([k, t, p]) => { const g = GEAR[k] || UPN[k]; return `<div>${plaatje(g[1], "ci groot")}<div><div class="crij"><b>${esc(g[2])}</b><span>${p || prijs(g[2])}</span></div><small>${t}</small></div></div>`; }).join("") || `<p class="cdim">Je hebt alles van deze lijst.</p>`}</div>`;

function tekenHome() {
  $("tab-home").innerHTML = `<section class="cheld-rij">${tekenTaak()}${tekenDag()}</section>
  ${ACC ? `${accFout ? `<p class="cmeld">${esc(accFout)} Je ziet je laatst bekende levels.</p>` : ""}
  ${tekenDoel()}
  <div class="ctwee"><section><div class="crij"><h2>Bosses: wat kun je nu?</h2><a href="#bosses">Alle bosses</a></div><p class="cdim">Winst per uur volgens de OSRS Wiki. In het begin haal je minder.</p>${tekenBazen(false)}</section>
  <section><div class="crij"><h2>Skills met de meeste winst</h2><a href="#skills">Alle skills</a></div>${TOP_SKILLS.map(s => [s, volgende(s)]).filter(x => x[1] && x[1].echt).slice(0, 4).map(x => skillRij(...x)).join("")}</section></div>
  <div class="ctwee"><section><div class="crij"><h2>Volgende upgrades</h2><a href="#gear">Mijn gear</a></div>${tekenUpg()}</section>
  <section><h2>Je voortgang</h2>${voortgang()}</section></div>
  <section><h2>Volgende doelen</h2><ol class="cdaarna">${doelen().slice(1, 6).map(d => `<li>${plaatje(d.img)}<span><b>${d.kop}</b><small>${d.waarom}</small></span></li>`).join("")}</ol></section>
  ${ACC.quests ? "" : `<p class="cmeld">Je quests zijn nog niet bekend. Zet in RuneLite de plugin <b>WikiSync</b> aan en log één keer in. Tot die tijd vink je quests hierboven zelf af.</p>`}` : ""}`;
}

/* --- Geld --- */
let GF = {q: "", s: "kan", c: "alle"};
const soortVan = m => /Combat/.test(m.soort) ? "boss" : /Processing/.test(m.soort) ? "maak" : "skill";
function geldStatus(m) {
  const h = mist(m.eis), a = mist(m.advies), som = [...h, ...a].reduce((s, [k, l]) => s + l - (lvl(k) ?? 1), 0);
  return {h, a, som, st: !h.length && !a.length ? "kan" : som <= 12 ? "bijna" : "later"};
}
function tekenGeld() {
  const el = $("cgeld");
  if (!GELD) { el.innerHTML = `<p class="cmeld">${esc(geldFout) || "Geldmethodes ophalen…"}</p>`; return; }
  if (!ACC) { el.innerHTML = `<p>Vul je naam in. Dan zie je wat jij nu al kunt doen.</p>${naamForm}`; return; }
  const l = GELD.uur.filter(m => m.gp > 0).map(m => ({...m, ...geldStatus(m), c: soortVan(m)})).filter(m => (GF.c === "alle" || m.c === GF.c) && (!GF.q || m.naam.toLowerCase().includes(GF.q)));
  const n = {kan: 0, bijna: 0, later: 0}; for (const m of l) n[m.st]++;
  const t = l.filter(m => m.st === GF.s).sort((a, b) => b.gp - a.gp), max = t[0] ? t[0].gp : 1;
  for (const b of document.querySelectorAll("[data-kan]")) { b.setAttribute("aria-pressed", b.dataset.kan === GF.s); b.querySelector("i").textContent = n[b.dataset.kan]; }
  for (const b of document.querySelectorAll("[data-gc]")) b.setAttribute("aria-pressed", b.dataset.gc === GF.c);
  el.innerHTML = t.length ? `<ol class="cgeld">${t.slice(0, 60).map(m => `<li><a href="${esc(m.url)}" target="_blank" rel="noopener"><b>${esc(m.naam)}</b><small>${m.st === "kan" ? {boss: "Combat", maak: "Verwerken, vraagt startgeld", skill: "Skill"}[m.c] : "Mist nog: " + [...m.h, ...m.a].filter((x, i, r) => r.findIndex(y => y[0] === x[0]) === i).map(([k, v]) => `${v} ${k} (nu ${lvl(k) ?? "?"})`).join(", ")}</small></a><span class="cbalk"><span aria-hidden="true"><i style="width:${Math.round(m.gp / max * 100)}%"></i></span><b>${short(m.gp)}</b></span></li>`).join("")}</ol>${t.length > 60 ? `<p class="cdim">De beste 60 van ${t.length}. Zoek op naam voor de rest.</p>` : ""}` : `<p class="cdim">Niets gevonden. Kies een andere groep of wis je zoekwoord.</p>`;
}

/* --- Gear --- */
const STIJL = [["Melee", "blud"], ["Ranged", "ranged"], ["Magic", "magic"], ["Magic met trident", "trident"]];
let GS = lees("cogs", "magic");
function tekenGear() {
  const sl = OUTFITS[GS][2].split(" ");
  $("tab-gear").innerHTML = `<h1>Mijn gear</h1><div class="ctwee"><section><div class="cseg vol" role="group" aria-label="Stijl">${STIJL.map(([n, k]) => `<button type="button" data-stijl="${k}" aria-pressed="${k === GS}">${n}</button>`).join("")}</div>
  <ul class="cgear">${sl.map(k => { const g = GEAR[k]; return `<li class="${heb(k) ? "" : "mis"}"><label><input type="checkbox" data-heb="${k}" ${heb(k) ? "checked" : ""}>${plaatje(g[1], "ci groot")}<span><b>${esc(g[2])}</b><small>${esc(g[5])}</small></span><span class="cgp">${heb(k) ? "Heb ik" : prijs(g[2]) || "Heb ik niet"}</span></label></li>`; }).join("")}</ul><p class="cdim">Vink aan wat je hebt. Je lijst blijft bewaard op dit apparaat.</p></section>
  <section><h2>Volgende upgrades</h2>${tekenUpg()}</section></div>`;
}

function tekenSkills() {
  $("sk-alle").innerHTML = ACC ? `<div class="cskills">${VOLGORDE.filter(s => ACC.skills[s]).map(s => skillRij(s, volgende(s))).join("")}</div>` : `<p>Vul je naam in om je levels te zien.</p>${naamForm}`;
}

function coach() {
  // Niet opnieuw tekenen terwijl je je naam typt
  if (document.activeElement && document.activeElement.id === "cnaam" && document.activeElement.value) return;
  kop(); tekenHome(); tekenGeld(); tekenGear(); tekenSkills();
  $("cbazen").innerHTML = tekenBazen(true);
  tekenBaas();
}

/* --- ophalen --- */
async function haalSpeler() {
  if (!NAAM) return coach();
  bezig = true; accFout = ""; coach();
  try {
    const r = await fetch("/api/speler?naam=" + encodeURIComponent(NAAM)), d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.fout || "Je levels zijn nu niet op te halen.");
    ACC = d; bewaar("coacc", ACC); onthoud(); vulLevels();
  } catch (e) { accFout = /^(De|Deze|Je|Geen) /.test(e.message) ? e.message : "Je levels zijn nu niet op te halen."; }
  bezig = false; coach();
}
async function haalGeld() {
  try {
    const r = await fetch("/api/geld"), d = await r.json();
    if (!r.ok) throw new Error(d.fout);
    GELD = d; geldFout = ""; bewaar("cogeld", GELD);
  } catch (e) { geldFout = "De geldmethodes van de Wiki zijn nu niet op te halen. Probeer het later opnieuw."; }
  coach();
}
// Jouw levels gebruiken bij Farming, Smithing en Hespori; alleen na een nieuw level, zodat wat je zelf invult blijft staan
function vulLevels() {
  const nu = lvl("Farming") + "/" + lvl("Smithing") + "/" + ACC.naam;
  if (lees("covul", "") === nu) return;
  bewaar("covul", nu);
  F.lvl = H.farm = String(lvl("Farming")); K.from = String(Math.min(98, lvl("Smithing")));
  saveF(); saveH(); saveK(); syncF(); syncK();
  if (mapping) { farming(); treeRun(); hespori(); skills(); }
}

/* --- klikken --- */
document.addEventListener("click", e => {
  const b = e.target.closest("button, [data-later]"); if (!b) return;
  const d = b.dataset;
  if (d.tijd) { TIJD = +d.tijd; bewaar("cotijd", TIJD); coach(); }
  else if (d.klaar) { const t = taken().find(x => x.id === d.klaar); if (t && wachtTot(t)) delete KLAAR[d.klaar]; else KLAAR[d.klaar] = Date.now(); bewaar("coklaar", KLAAR); coach(); }
  else if (d.sla) { OVER[d.sla] = dagVan(Date.now()); bewaar("coover", OVER); coach(); }
  else if (d.later) { LATER = LATER.filter(x => x !== d.later); LATER.push(d.later); if (DOEL.filter(x => !doelKlaar(x)).every(x => LATER.includes(x.id))) LATER = []; bewaar("colater", LATER); coach(); }
  else if (d.stijl) { GS = d.stijl; bewaar("cogs", GS); tekenGear(); }
  else if (d.kan) { GF.s = d.kan; tekenGeld(); }
  else if (d.gc) { GF.c = d.gc; tekenGeld(); }
  else if ("wissel" in d) { $("cwie").innerHTML = naamForm; $("cnaam").value = NAAM; $("cnaam").select(); }
});
document.addEventListener("change", e => {
  const d = e.target.dataset;
  if (d.stap) { STAP[d.stap] = e.target.checked; bewaar("costap", STAP); coach(); }
  if (d.heb) { HEB[d.heb] = e.target.checked; bewaar("coheb", HEB); coach(); }
});
document.addEventListener("submit", e => {
  if (!e.target.matches("[data-naam]")) return;
  e.preventDefault();
  NAAM = e.target.querySelector("input").value.trim(); bewaar("conaam", NAAM);
  if (ACC && ACC.naam.toLowerCase() !== NAAM.toLowerCase()) ACC = null;
  document.activeElement.blur(); haalSpeler();
});
$("gq").addEventListener("input", () => { GF.q = $("gq").value.trim().toLowerCase(); tekenGeld(); });
for (const b of document.querySelectorAll(".mytask")) b.addEventListener("click", () => tekenHome());
setInterval(() => { if (!document.hidden && !$("tab-home").hidden) tekenHome(); }, 60000);
setInterval(() => { if (!document.hidden) haalSpeler(); }, 600000);
haalSpeler(); haalGeld();

/* --- licht of donker: volgt je toestel, tot je zelf kiest --- */
const donker = matchMedia("(prefers-color-scheme:dark)");
function thema() {
  const t = lees("cothema", null) || (donker.matches ? "donker" : "licht");
  document.documentElement.dataset.thema = t;
  document.querySelector('meta[name="theme-color"]').content = t === "donker" ? "#11161c" : "#ffffff";
  $("cthema").setAttribute("aria-label", t === "donker" ? "Zet de lichte stand aan" : "Zet de donkere stand aan");
}
$("cthema").addEventListener("click", () => { bewaar("cothema", document.documentElement.dataset.thema === "donker" ? "licht" : "donker"); thema(); });
donker.addEventListener("change", thema);
thema();
