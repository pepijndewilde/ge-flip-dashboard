/* ---------- De zwaarste bosses (bron: OSRS Wiki, CC BY-NC-SA 3.0) ---------- */
// Zelfde opbouw als in boss-data.js. Inventory is per boss samen 28 vakjes.
const REST = (n, w = "je bidt het hele gevecht") => [POT.rest, "Super restore", n, w];
const BREW = n => [POT.brew, "Saradomin brew", n, "healt veel, maar verlaagt je stats"];
const SPEC = AGS("voor de special");

Object.assign(GIDS, {
  vardorvis: {
    met: ["Solo", "Je vecht altijd alleen."],
    hp: 700, max: "43 (met prayer 10)", zwak: "Slash", bid: ["melee", "Protect from Melee"],
    kort: "Een snelle melee-boss uit Desert Treasure II. Zijn gewone klappen houd je bijna helemaal tegen met prayer. De bijlen die door de kamer vliegen doen de meeste schade.",
    reis: ["Snelst: een <b>ring of shadows</b> naar The Stranglewood.", "Anders: <b>Xeric's talisman</b> naar Xeric's Honour. Praat met de Mountain Guide en neem de roeiboot in het westen.", "Loop door het bos naar de kamer van Vardorvis."],
    kit: "bandosw", kitNote: "Hij is zwak tegen <b>slash</b>, dus je whip is hier beter dan je bludgeon. Ranged en magic doen bijna niets.",
    klaar: ["Drink je super combat potion.", "Zet <b>Protect from Melee</b> en Piety aan.", "Zorg dat je hitpoints vol zijn."],
    inv: VOL(SPEC, SCB(), REST(4), ...EET(12, 4), HUIS),
    aanval: [
      {i: "Vardorvis", n: "Gewone klap", p: "melee", z: "Hij slaat snel achter elkaar. Hij healt van de helft van zijn schade.", d: "Laat Protect from Melee aan staan.", s: "tot 43, met prayer 10"},
      {i: "Fighting_Vardorvis", n: "Vliegende bijlen", z: "Aan de rand van de kamer verschijnen bijlen. Ze vliegen naar de overkant.", d: "Kijk waar ze staan en ren <b>twee vakjes schuin</b> uit hun baan.", s: "35, en je blijft bloeden"},
      {i: "Fighting_Vardorvis", n: "Spikes uit de grond", z: "Je ziet een <b>scheur</b> onder je voeten.", d: "Stap meteen van dat vakje af.", s: "tot 25"},
      {i: "Vardorvis%27_Head", n: "Zwevend hoofd", p: "missiles", z: "Onder de 570 hitpoints. Een hoofd schiet een <b>groene bal</b>.", d: "Zet heel even Protect from Missiles aan en ga dan terug naar melee.", s: "je prayers gaan uit"},
      {i: "Vardorvis", n: "Wurgen", z: "Je zit vast en je scherm vult zich met <b>rode spores</b>.", d: "Klik ze allemaal weg binnen 3 seconden.", s: "ongeveer 25"}
    ],
    gevecht: ["Begin met je special en sla daarna door.", "Blijf bij de rand van een vak staan, dan heb je altijd ruimte om weg te stappen.", "Onder de 570 komen het hoofd en het wurgen erbij.", "Onder de <b>231 hitpoints</b> komen er veel meer bijlen. Spaar je special voor dit laatste stuk.", "Eet pas als de bijlen voorbij zijn."],
    fout: ["Naar de boss kijken in plaats van naar de bijlen.", "Protect from Missiles aan laten staan na het hoofd.", "Je special gebruiken om zijn defence te verlagen. Dat werkt hier niet."],
    dropNote: "",
    drops: [["Ultor vestige", "1", "1 op 1.088"], ["Executioner's axe head", "1", "1 op 1.088"], ["Chromium ingot", "1", "1 op 363"], ["Virtus robe top", "1", "1 op 3.264"], ["Blood quartz", "1", "1 op 204"], ["Awakener's orb", "1", "1 op 81"], ["Blood rune", "200 tot 300", "vaak"], ["Uncut diamond", "25 tot 37", "geregeld"], ["Onyx bolts (e)", "60 tot 90", "zelden"]]
  },
  duke: {
    met: ["Solo", "Je vecht altijd alleen."],
    hp: 485, max: "101 (blik), 56 (klap)", zwak: "Slash", bid: ["melee", "Protect from Melee"],
    kort: "Hij slaapt tot jij hem wakker maakt met zelfgemaakt gif. Het gevecht heeft een vast ritme. Sta je op tijd achter een pilaar, dan is hij goed te doen.",
    reis: ["Snelst: een <b>ring of shadows</b> naar Ghorrock.", "Anders: een <b>icy basalt</b> naar Weiss. Ga door de zoutmijn naar Ghorrock Dungeon en loop naar het noordoosten."],
    kit: "bandosw", kitNote: "Slash werkt het beste, dus neem je whip. Je <b>slayer helmet</b> maakt zijn gas zwakker, ook als je niet op een taak bent.",
    klaar: ["Pak bij de ingang een <b>pestle and mortar</b> en een pickaxe.", "Maak <b>twee gifflessen</b> voordat je hem wakker maakt. Hoe dat moet staat bij het gevecht."],
    inv: VOL(SPEC, ["Dragon_pickaxe", "Pickaxe", 1, "voor het zout, er ligt er ook een in de kamer"], SCB(), REST(4), ...EET(12, 3), HUIS),
    aanval: [
      {i: "Duke_Sucellus", n: "Klap met zijn armen", p: "melee", z: "Hij tilt beide armen op en slaat op de grond.", d: "Stap <b>één vakje achteruit</b> en meteen weer terug. Dan mist hij.", s: "tot 56, met prayer 42"},
      {i: "Duke_Sucellus", n: "Magic", p: "magic", z: "Hij schiet als je te ver weg staat.", d: "Blijf dicht bij hem. Dan gebruikt hij dit niet.", s: "tot 48"},
      {i: "Fighting_Duke_Sucellus", n: "De blik", z: "Je leest: <b>Duke Sucellus turns his gaze upon you</b>. Dit is steeds zijn vijfde aanval.", d: "Ren binnen 3 seconden <b>achter een pilaar</b>.", s: "tot 101"},
      {i: "Fighting_Duke_Sucellus", n: "Gaswolk", z: "Hij spuugt gas naar het gat naast je.", d: "Loop naar de andere pilaar tot het gas weg is.", s: "tot 12 per keer"},
      {i: "Duke_Sucellus_%28asleep%29", n: "Vallend ijs", z: "Tijdens het klaarmaken vallen er ijspegels. Je ziet een schaduw.", d: "Loop om de schaduwen heen. Kijk ook uit voor de ogen in de gang.", s: "kan hard oplopen"}
    ],
    gevecht: ["Pluk paddenstoelen: <b>arder</b> aan de ene kant en <b>musca</b> aan de andere kant.", "Hak <b>salax salt</b> uit de muur.", "Maal de paddenstoelen. Per gif heb je 6 arder, 6 musca en 6 salt nodig.", "Laat het gif koken in de vaten en geef hem <b>allebei</b> de flessen. Nu wordt hij wakker.", "Sla hem en stap elke keer weg als zijn armen omlaag komen.", "Tel mee: na vier aanvallen komt de blik.", "Onder <b>25%</b> wordt hij sneller. Gebruik nu je special."],
    fout: ["Te laat naar de pilaar rennen. Dat is bijna altijd je dood.", "Naast de pilaar staan in plaats van erachter.", "In het gas blijven staan."],
    dropNote: "",
    drops: [["Magus vestige", "1", "1 op 720"], ["Eye of the Duke", "1", "1 op 720"], ["Chromium ingot", "1", "1 op 240"], ["Virtus robe top", "1", "1 op 2.160"], ["Ice quartz", "1", "1 op 207"], ["Awakener's orb", "1", "1 op 49"], ["Uncut diamond", "41 tot 62", "geregeld"], ["Dragon arrowtips", "166 tot 250", "zelden"], ["Soul rune", "666 tot 1.000", "zelden"]]
  },
  leviathan: {
    met: ["Solo", "Je vecht altijd alleen."],
    hp: 900, max: "50", zwak: "Ranged", bid: ["missiles", "Wissel per aanval"],
    kort: "Een test voor je prayers. Hij schiet ballen in drie kleuren, steeds sneller achter elkaar. Bid je goed, dan krijg je van die ballen geen schade.",
    reis: ["Snelst: een <b>ring of shadows</b> naar The Scar.", "Anders: ga via de <b>Temple of the Eye</b> naar The Scar. Een amulet of the eye brengt je er het snelst heen.", "Klim over de rand naar de Leviathan."],
    kit: "xbow", kitNote: "Neem ranged. Met een <b>shadow spell</b> zet je hem stil. Daarvoor heb je Ancient Magicks nodig.",
    klaar: ["Wissel naar Ancient Magicks en neem runes mee voor <b>Shadow Rush</b> of beter.", "Drink je ranging potion.", "Zet Protect from Missiles aan."],
    inv: VOL(RANG(2), REST(5), ["Rune_pouch", "Rune pouch", 1, "runes voor je shadow spell"], ...EET(12, 3), HUIS),
    aanval: [
      {i: "The_Leviathan", n: "Blauwe bal", p: "magic", z: "Een blauwe bal.", d: "Protect from Magic.", s: "32 zonder prayer"},
      {i: "The_Leviathan", n: "Groene bal", p: "missiles", z: "Een groene bal.", d: "Protect from Missiles.", s: "24 zonder prayer"},
      {i: "The_Leviathan", n: "Oranje bal", p: "melee", z: "Een oranje bal.", d: "Protect from Melee, ook al sta je ver weg.", s: "50 zonder prayer"},
      {i: "Fighting_the_Leviathan", n: "Vallende rotsen", z: "Na elke reeks ballen vallen er rotsen. Je ziet schaduwen.", d: "Stap één vakje opzij.", s: "tot 25"},
      {i: "Fighting_the_Leviathan", n: "Rook", z: "Nadat hij stil heeft gestaan spuugt hij rotsblokken en dan rook.", d: "Ontwijk de blokken en ga <b>achter een rotsblok</b> staan.", s: "tot 59"},
      {i: "Fighting_the_Leviathan", n: "Bliksem", z: "Nadat hij stil heeft gestaan komt er bliksem achter je aan.", d: "Ren rondjes en stop niet.", s: "loopt snel op"},
      {i: "Abyssal_pathfinder", n: "De pathfinder", z: "Onder de 180 hitpoints wordt alles giftig.", d: "Blijf <b>dicht bij de abyssal pathfinder</b>. Die beschermt je.", s: "loopt snel op"}
    ],
    gevecht: ["Kijk alleen naar de kleur van de volgende bal en wissel je prayer.", "Worden de ballen te snel? Cast je <b>shadow spell</b>. Hij staat nu 9 seconden stil.", "Ren naar zijn achterkant en schiet op de <b>wond</b>. Je raakt altijd.", "Daarna komt de rook of de bliksem.", "Herhaal dit. Onder de <b>180 hitpoints</b> blijf je bij de pathfinder tot hij dood is."],
    fout: ["Naast de poel staan. Dan bijt hij je.", "Naar de boss kijken in plaats van naar de ballen.", "Weglopen bij de pathfinder in het laatste stuk."],
    dropNote: "",
    drops: [["Venator vestige", "1", "1 op 768"], ["Leviathan's lure", "1", "1 op 768"], ["Chromium ingot", "1", "1 op 256"], ["Virtus robe top", "1", "1 op 2.304"], ["Smoke quartz", "1", "1 op 206"], ["Awakener's orb", "1", "1 op 54"], ["Uncut diamond", "37 tot 56", "geregeld"], ["Dragon bolts (unf)", "150 tot 225", "zelden"], ["Soul rune", "600 tot 900", "zelden"]]
  },
  whisperer: {
    met: ["Solo", "Je vecht altijd alleen."],
    hp: 900, max: "40", zwak: "Magic", bid: ["missiles", "Wissel per bal"],
    kort: "Je vecht hier in twee werelden: de gewone en de Shadow Realm. Je loopt de hele tijd kleine rondjes en wisselt je prayer per bal.",
    reis: ["Snelst: een <b>ring of shadows</b> naar Lassar Undercity.", "Anders: een teleport naar de <b>Mind Altar</b>. Loop naar de Ruins of Camdozaal en klim langs het touw omlaag.", "Klik op de Odd Figure om te beginnen."],
    kit: "trident", kitNote: "Magic werkt het beste. Voor de Shadow Realm heb je je <b>blackstone fragment</b> nodig.",
    klaar: ["Drink je magic potion.", "Zet Protect from Missiles aan.", "Ga op <b>minstens 5 vakjes</b> afstand staan."],
    inv: VOL(["Blackstone_fragment", "Blackstone fragment", 1, "hiermee ga je naar de Shadow Realm"], [POT.mage, "Magic potion", 2, "meer schade"], REST(6), ...EET(12, 3), HUIS),
    aanval: [
      {i: "The_Whisperer", n: "Drie ballen", p: "missiles", z: "Ze schiet drie ballen achter elkaar. Dat zijn ranged en magic door elkaar.", d: "Wissel je prayer per bal. Onthoud de volgorde, want die komt een paar keer terug.", s: "ranged tot 40, magic tot 36"},
      {i: "Fighting_the_Whisperer", n: "Tentakels", z: "Na elke reeks komen er tentakels uit de grond in een kruis.", d: "Loop een <b>L</b>: eerst rechtdoor en dan opzij.", s: "hard, en je wordt trager"},
      {i: "The_Whisperer", n: "Melee", p: "melee", z: "Ze slaat als je te dichtbij komt.", d: "Blijf op minstens 5 vakjes. Prayer helpt hier niet.", s: "twee keer 42"},
      {i: "Floating_Column", n: "De schreeuw", z: "Een grote gil met ballen die alle kanten op gaan.", d: "Ga <b>achter een pilaar</b> staan. Kijk in de Shadow Realm welke pilaren blijven staan.", s: "20, dan 40, dan 60"},
      {i: "Fighting_the_Whisperer", n: "Bladeren op de grond", z: "Er liggen gekleurde zaden.", d: "Ga naar de Shadow Realm en stap op de <b>lichtgroene</b>.", s: "ze healt"},
      {i: "Odd_Figure", n: "Zielen", z: "Ze trekt zielen naar zich toe.", d: "Ga naar de Shadow Realm en dood binnen 12 seconden <b>één groep met dezelfde zielen</b>.", s: "je gaat bijna altijd dood"}
    ],
    gevecht: ["Schiet, loop een L en schiet weer. Stop nooit met lopen.", "Op 80%, 55% en 30% komt een speciale aanval: de schreeuw, de bladeren of de zielen.", "Kijk naar je <b>sanity</b>. In de Shadow Realm gaat die snel omlaag. Ga dus op tijd terug.", "Bijna dood krijgt ze er <b>140 hitpoints</b> bij. Nu wisselt ze elke twee aanvallen van stijl. Blijf lopen en schieten."],
    fout: ["Te lang in de Shadow Realm blijven. Is je sanity op, dan ga je dood.", "Te dicht bij haar staan.", "Stilstaan om te eten."],
    dropNote: "",
    drops: [["Bellator vestige", "1", "1 op 512"], ["Siren's staff", "1", "1 op 512"], ["Chromium ingot", "1", "1 op 171"], ["Virtus robe top", "1", "1 op 1.536"], ["Shadow quartz", "1", "1 op 209"], ["Awakener's orb", "1", "1 op 35"], ["Uncut diamond", "58 tot 87", "geregeld"], ["Death rune", "466 tot 700", "vaak"], ["Battlestaff", "70 tot 105", "zelden"]]
  },
  muspah: {
    met: ["Solo", "Je vecht altijd alleen."],
    hp: "850 (en 75 schild)", max: "80 (schokgolf), 72 (magic)", zwak: "Ranged", bid: ["missiles", "Protect from Missiles"],
    kort: "Een monster van ijs dat steeds van vorm wisselt. In zijn ranged-vorm schiet je terug, in zijn melee-vorm ren je weg. Goed voor geld en rustig te leren.",
    reis: ["Teleporteer met een <b>icy basalt</b> naar Weiss.", "Ga door de zoutmijn naar Ghorrock Dungeon en loop naar het <b>zuiden</b>."],
    kit: "xbow", kitNote: "Ranged werkt goed. Neem voor het schild aan het eind <b>sapphire bolts (e)</b> mee of gebruik de prayer Smite.",
    klaar: ["Drink je ranging potion.", "Zet <b>Protect from Missiles</b> aan."],
    inv: VOL(["Sapphire_bolts_%28e%29_5", "Sapphire bolts (e)", 1, "voor het schild aan het eind"], RANG(2), REST(5), STAM(1, "voor zijn melee-vorm"), ...EET(11, 3), HUIS),
    aanval: [
      {i: "Phantom_Muspah_%28ranged%29", n: "Ranged", p: "missiles", z: "Zijn gewone aanval in de ranged-vorm.", d: "Laat Protect from Missiles aan staan.", s: "tot 61"},
      {i: "Phantom_Muspah_%28ranged%29", n: "Magic", p: "magic", z: "Hij gaat <b>rechtop staan</b> en laadt een paarse bal op.", d: "Zet Protect from Magic aan tot de bal je raakt. Ga dan terug naar missiles.", s: "tot 72, en je prayer loopt leeg"},
      {i: "Phantom_Muspah_%28melee%29", n: "Melee-vorm", p: "melee", z: "Na ongeveer 100 schade wordt hij een lopende vorm.", d: "Ren weg en houd afstand. Schiet tussendoor. Hij loopt langzamer dan jij rent.", s: "hard"},
      {i: "Fighting_Phantom_Muspah", n: "IJsspikes", z: "Bij elke wissel komen er spikes onder je uit de grond.", d: "Stap <b>meteen weg</b> als hij van vorm wisselt. De spikes blijven staan.", s: "hard"},
      {i: "Phantom_Muspah_%28teleporting%29", n: "Onweer", z: "Op 75% en 50% verdwijnt hij. Er komen onweerswolken en spikes die je volgen.", d: "Blijf lopen en laat je niet insluiten.", s: "tot 20 per wolk"},
      {i: "Phantom_Muspah_%28shielded%29", n: "Schokgolf", z: "Onder de 127 hitpoints laadt hij een grote golf op.", d: "Ga <b>achter een spike</b> staan.", s: "tot 80"}
    ],
    gevecht: ["Schiet in de ranged-vorm en let op de paarse bal.", "Hij wisselt: stap weg van de spikes en ren met hem rond.", "Op 75% en 50% ontwijk je het onweer.", "Onder de 127 hitpoints schuil je steeds achter een spike.", "Aan het eind krijgt hij een <b>schild van 75</b>. Gebruik sapphire bolts (e) of zet Smite aan. Is het schild weg, dan is hij dood."],
    fout: ["Stilstaan als hij van vorm wisselt.", "De paarse bal missen.", "Alle ruimte vol laten lopen met spikes. Loop dus steeds een ander stuk."],
    dropNote: "Van ancient essence heb je altijd wat.",
    drops: [["Venator shard", "1", "1 op 100"], ["Ancient icon", "1", "1 op 50"], ["Ancient essence", "540 tot 2.060", "bijna altijd"], ["Torstol seed", "2", "1 op 47"], ["Ranarr seed", "3", "1 op 47"], ["Spirit seed", "1", "1 op 118"], ["Death rune", "428", "1 op 24"], ["Runite ore", "18", "1 op 78"]]
  },
  madangel: {
    met: ["Solo", "Je vecht alleen."],
    hp: 755, max: "31 (met prayer 5)", zwak: "Crush", bid: ["melee", "Protect from Melee"],
    kort: "Een stenen engel met een groot zwaard. Na drie gewone klappen doet ze een speciale aanval. Kijk naar haar zwaard, dan weet je welke.",
    reis: ["Snelst: een <b>Ardeaglais teleport</b>. Die krijg je soms als drop.", "Anders: een slayer ring of een necklace of passage, en dan lopen."],
    kit: "bandos", kitNote: "Ze is een golem en zwak tegen <b>crush</b>. Je abyssal bludgeon is dus perfect.",
    klaar: ["Zet je <b>auto retaliate uit</b>. Anders loop je terug in haar zwaard.", "Drink je super combat potion.", "Zet Protect from Melee en Piety aan."],
    inv: VOL(SPEC, SCB(), PP(4), ...EET(12, 2), HUIS),
    aanval: [
      {i: "Mad_Angel", n: "Gewone klap", p: "melee", z: "Drie klappen achter elkaar.", d: "Protect from Melee aan.", s: "tot 31, met prayer 5"},
      {i: "Mad_Angel", n: "Zwaai", z: "Ze trekt haar zwaard naar <b>één kant</b>.", d: "Ga aan de <b>andere kant</b> of achter haar staan. Je volgende klap raakt dan altijd.", s: "hard"},
      {i: "Mad_Angel", n: "Lichtbal", z: "Er komt een lichtbal en je ziet een vakje met een schaduw.", d: "Ga <b>op de schaduw</b> staan en kaats de bal terug. Dat moet drie keer.", s: "hard als je mist"},
      {i: "Mad_Angel", n: "Bliksem", p: "magic", z: "Ze steekt haar zwaard omhoog.", d: "Zet Protect from Magic aan <b>precies als de bliksem inslaat</b>. Je volgende klap is dan je hoogste.", s: "hard als je mist"}
    ],
    gevecht: ["Sla haar en tel drie klappen.", "Kijk naar haar zwaard en doe de truc die erbij hoort.", "Zet daarna je Protect from Melee weer aan.", "Onder de <b>350 hitpoints</b> wordt ze sneller. Bewaar je special voor dit stuk."],
    fout: ["Auto retaliate aan laten staan.", "Protect from Magic te vroeg aanzetten.", "Aan de kant van het zwaard blijven staan."],
    dropNote: "",
    drops: [["Hallowfell", "1", "1 op 127"], ["Granite dust", "25 tot 35", "altijd"], ["Rune kiteshield", "1", "1 op 13"], ["Rune full helm", "1", "1 op 13"], ["Dragon med helm", "1", "1 op 75"], ["Steel cannonball", "90 tot 100", "1 op 9"], ["Death rune", "40 tot 50", "1 op 19"], ["Ardeaglais teleport", "2", "1 op 25"]]
  },
  maggot: {
    met: ["Solo", "Je vecht altijd alleen."],
    hp: "1.500", max: "55 (melee), 46 (ranged en magic)", zwak: "Fire spells", bid: ["missiles", "Wissel als hij wisselt"],
    kort: "Een reuzenmade in Vampyrium. Hij wisselt tussen ranged en magic. Bij zijn schreeuw moet je je prayer juist <b>uit</b> zetten.",
    reis: ["Teleporteer met <b>Drakan's medallion</b> naar Castle Drakan.", "Ga naar Vampyrium.", "Praat met de aranei scout. Die brengt je naar hem toe."],
    kit: "ranged", kitNote: "Ranged is het makkelijkst, want dan kun je op afstand blijven en de larven schieten. Fire spells doen extra schade.",
    klaar: ["Drink je ranging potion en antidote++.", "Zet <b>Protect from Missiles</b> aan. Hij begint altijd met ranged."],
    inv: VOL(RANG(2), [POT.anti, "Antidote++", 1, "tegen zijn gif"], REST(5), ...EET(13, 3), HUIS),
    aanval: [
      {i: "Maggot_King", n: "Groen spuug", p: "missiles", z: "Ranged. Er blijven gifpoelen liggen.", d: "Protect from Missiles, en stap uit de poelen.", s: "tot 46"},
      {i: "Maggot_King", n: "Magic", p: "magic", z: "Na elke schreeuw wisselt hij van stijl.", d: "Protect from Magic tot de volgende schreeuw.", s: "tot 46"},
      {i: "Fighting_Maggot_King", n: "De schreeuw", z: "Hij krijgt een <b>witte gloed</b>, na 4 tot 8 aanvallen.", d: "Zet je protection prayer <b>uit</b>. Zet daarna de prayer voor de andere stijl aan.", s: "15 tot 25 per tel met prayer aan"},
      {i: "Fighting_Maggot_King", n: "Vallend vlees", z: "Schaduwen op de grond.", d: "Stap van de schaduw af.", s: "hard"},
      {i: "Ur-maggot_larvae", n: "Larven", z: "Onder de 1.250 hitpoints komen er larven.", d: "Schiet ze dood voordat ze bij je zijn.", s: "loopt op"},
      {i: "Maggot_King", n: "Klap", p: "melee", z: "Onder de 980 hitpoints slaat hij na de schreeuw op de grond.", d: "Stap <b>achteruit</b> en val aan terwijl hij slaat. Je doet dan 50% meer schade.", s: "tot 55"}
    ],
    gevecht: ["Begin met Protect from Missiles.", "Witte gloed? Prayer uit. Schreeuw voorbij? Protect from Magic aan.", "Blijf zo wisselen en loop om de gifpoelen heen.", "Ruim de larven steeds eerst op.", "Onder de <b>305 hitpoints</b> doet hij alleen nog melee. Blijf op afstand en maak hem af.", "Is hij dood? Kies met rechts <b>Open-stomach</b> voor je drops."],
    fout: ["Prayer aan laten tijdens de schreeuw.", "Weglopen zonder zijn maag open te maken."],
    dropNote: "",
    drops: [["Elder venator fang", "1", "1 op 340"], ["Crimson kisten", "1", "1 op 520"], ["Runite ore", "12 tot 15", "1 op 32"], ["Uncut ruby", "10 tot 13", "1 op 11"], ["Adamantite ore", "30 tot 40", "1 op 16"], ["Letvek", "23 tot 34", "1 op 16"], ["Mort myre fungus", "50 tot 76", "1 op 16"], ["Gold ore", "24 tot 32", "1 op 32"]]
  },
  yama: {
    met: ["Solo of duo", "Met z'n tweeën is hij makkelijker. Het loot wordt gedeeld naar schade."],
    hp: "2.500", max: "46 (meteoor en stomp veel meer)", zwak: "Demonbane en water spells", bid: ["magic", "Wissel per aanval"],
    kort: "De meester van de contracten, diep in de Chasm of Fire. Een lang gevecht in drie delen, met steeds nieuwe trucs. Dit is een van de lastigste bosses.",
    reis: ["Fairy ring <b>DJR</b> en loop naar de Chasm of Fire.", "Ga helemaal naar beneden en praat met de <b>Voice of Yama</b>.", "Een chasm teleport scroll brengt je er sneller heen."],
    kit: "demon", kitNote: "Hij is een demon. Een <b>Arclight of Emberlight</b> doet veel meer schade dan je whip of bludgeon. Zonder demonbane-wapen duurt dit erg lang.",
    klaar: ["Drink je super combat potion.", "Zoek de <b>rode en paarse tekens</b> op de vloer. Die heb je nodig om veilig te staan."],
    inv: VOL(["Purging_staff", "Purging staff", 1, "voor de void flares en de Judge, je trident mag ook"], SPEC, SCB(2), ["Sanfew_serum%284%29", "Sanfew serum", 3, "tegen gif en voor je prayer"], REST(3), ...EET(11, 4), HUIS),
    aanval: [
      {i: "Yama", n: "Vuur in zijn hand", p: "magic", z: "Hij draait vuur rond.", d: "Protect from Magic.", s: "tot 46"},
      {i: "Yama", n: "Schaduw in zijn hand", p: "missiles", z: "Hij draait een paarse schaduw rond.", d: "Protect from Missiles.", s: "tot 46"},
      {i: "Yama", n: "Klap", p: "melee", z: "Je staat naast hem.", d: "Protect from Melee.", s: "tot 46"},
      {i: "Fighting_Yama", n: "Vuurbal of meteoor", z: "Er valt vuur op je. In het tweede deel is het een grote meteoor.", d: "Ga vooraf op een <b>rood teken</b> staan en stap daarna minstens twee vakjes weg.", s: "tot 162"},
      {i: "Fighting_Yama", n: "Schaduwstomp", z: "Hij stampt op de grond.", d: "Ga vooraf op een <b>paars teken</b> staan. Je bent dan 6 seconden veilig.", s: "tot 80, en je prayer loopt leeg"},
      {i: "Fighting_Yama", n: "Void flares", z: "Paarse bollen die opladen.", d: "Dood ze <b>binnen 15 seconden</b>.", s: "hard"},
      {i: "Judge_of_Yama", n: "Judge of Yama", z: "Op 66% en 33% word je weggehaald. De Judge heeft 400 hitpoints.", d: "Val aan met magic en spring van steen naar steen.", s: "tot je dood als je blijft staan"}
    ],
    gevecht: ["Bid per aanval: vuur is magic, schaduw is missiles, dichtbij is melee.", "Ga voor elke speciale aanval op het teken met de goede kleur staan.", "Stap over de schaduwgolven heen en blijf lopen bij vuur op de grond.", "Versla de <b>Judge</b> op 66%. Dan begint deel twee, met de meteoor.", "Versla de Judge weer op 33%. In deel drie staat Yama in het midden en zijn de tekens weg.", "Blijf je in deel drie op afstand, dan vallen er drie keer <b>drie vuurballen op een rij</b>. Stap er elke keer opzij uit."],
    fout: ["Bij de meteoor op je plek blijven staan. Dat is je dood.", "Void flares laten opladen.", "Beginnen zonder demonbane-wapen."],
    dropNote: "Dit zijn de kansen als je alleen vecht.",
    drops: [["Soulflame horn", "1", "1 op 300"], ["Oathplate helm", "1", "1 op 600"], ["Oathplate chest", "1", "1 op 600"], ["Oathplate legs", "1", "1 op 600"], ["Oathplate shards", "12", "1 op 17"], ["Aether catalyst", "850", "1 op 14"], ["Battlestaff", "40", "1 op 24"], ["Onyx bolt tips", "150", "1 op 95"]]
  },
  doom: {
    met: ["Solo", "Je vecht altijd alleen."],
    hp: "525, elke delve 25 meer", max: "99 (straal), 65 (gewoon)", zwak: "Ranged en demonbane", bid: ["missiles", "Wissel per aanval"],
    kort: "Hoe dieper je gaat, hoe moeilijker en hoe beter de drops. Na elke delve kies je: stoppen met je loot, of doorgaan. Ga je dood, dan ben je alles van die run kwijt.",
    reis: ["Hij woont in de <b>Ruins of Mokhaiotl</b>, onder het Tlati Rainforest.", "Een <b>mokhaiotl waystone</b> brengt je er direct heen. Die krijg je soms als drop."],
    kit: "xbow", kitNote: "Ranged is het beste, het liefst met een scorching bow. Vanaf <b>delve 3</b> krijgt hij een schild dat alleen demonbane-wapens kapot maken. Neem dus ook een Arclight of Emberlight mee.",
    klaar: ["Drink je ranging potion en anti-venom.", "Zet Protect from Missiles aan.", "Stop de eerste keren na <b>delve 2 of 3</b> om het te leren."],
    inv: VOL(["Arclight", "Arclight", 1, "voor zijn schild en om hem te stoppen"], RANG(2), [POT.venom, "Anti-venom+", 1, "zijn bloed geeft venom"], REST(5), ...EET(12, 4), HUIS),
    aanval: [
      {i: "Doom_of_Mokhaiotl", n: "Blauwe bal", p: "magic", z: "Een blauwe bal.", d: "Protect from Magic.", s: "tot 65"},
      {i: "Doom_of_Mokhaiotl", n: "Groene bal", p: "missiles", z: "Een groene bal.", d: "Protect from Missiles.", s: "tot 65"},
      {i: "Doom_of_Mokhaiotl", n: "Rode klap", p: "melee", z: "Een rode gloed.", d: "Protect from Melee.", s: "tot 65"},
      {i: "Doom_of_Mokhaiotl", n: "De straal", z: "Er loopt een <b>oplaadbalk</b> vol boven zijn hoofd.", d: "Ren naar hem toe en sla hem één keer met <b>melee</b>. Dan stopt hij.", s: "60 tot 99"},
      {i: "Demonic_larva", n: "Larven", z: "Ze lopen naar hem toe en hebben een kleur.", d: "Dood ze met de stijl die bij de kleur hoort.", s: "hij healt, of ze ontploffen"},
      {i: "Volatile_earth", n: "Schokgolf", z: "Er komen <b>volatile earth</b>-stenen uit de grond.", d: "Maak er twee kapot. Er komt dan een schild. Loop met het schild mee.", s: "heel hard"},
      {i: "Doom_of_Mokhaiotl_%28Shielded%29", n: "Zijn schild", z: "Vanaf delve 3, onder 75% leven. Hij blijft opladen.", d: "Sla met een <b>demonbane-wapen</b>. Alleen dat werkt.", s: "de straal als je te laat bent"},
      {i: "Doom_of_Mokhaiotl_%28Burrowed%29", n: "Onder de grond", z: "Vanaf delve 5 graaft hij zich in en vallen er rotsen.", d: "Blijf rennen en ontwijk de schaduwen.", s: "hard"}
    ],
    gevecht: ["Wissel je prayer op de kleur van de aanval.", "Gooit hij een steen? Loop uit de schaduw en bid daarna tegen de losse ballen.", "Zie je de oplaadbalk? Sla hem met melee.", "Maak bij de schokgolf twee stenen kapot en ga in het schild staan.", "Loop vanaf delve 3 om zijn <b>zure bloed</b> heen.", "Delve klaar? Kies zelf: pak je loot of ga dieper."],
    fout: ["Te gulzig doorgaan met bijna geen eten.", "De oplaadbalk missen.", "Zonder demonbane-wapen voorbij delve 2 gaan."],
    dropNote: "Dit zijn de basiskansen. Ze worden beter tot en met delve 9. De bijzondere drops beginnen bij delve 2.",
    drops: [["Avernic treads", "1", "1 op 1.350"], ["Eye of ayak (uncharged)", "1", "1 op 2.000"], ["Mokhaiotl cloth", "1", "1 op 2.500"], ["Demon tear", "50", "altijd"], ["Dragon dart tip", "30 tot 90", "1 op 21"], ["Runite ore", "3 tot 6", "1 op 21"], ["Sun-kissed bones", "18 tot 75", "1 op 21"], ["Spirit seed", "1", "1 op 35"]]
  },
  nightmare: {
    met: ["Groep, of solo bij Phosani", "The Nightmare doe je met een groep. <b>Phosani's Nightmare</b> is de zwaardere versie voor één speler."],
    hp: "2.400, Phosani 3.750 schade", max: "60, Phosani 80", zwak: "Crush", bid: ["melee", "Wissel per aanval"],
    kort: "Een slapende boss onder Slepe. Je breekt drie keer haar schild met melee en laadt dan vier totems op. Elke fase heeft andere trucs.",
    reis: ["Teleporteer met <b>Drakan's medallion</b> naar Slepe, of naar Ver Sinhaza en loop naar het noorden.", "Of neem je <b>ectophial</b> en vaar voor 10.000 gp met Andras mee.", "Ga onder de kerk in Slepe naar beneden. Voor Phosani klik je op de Pool of Nightmares in het noorden."],
    kit: "bandos", kitNote: "Ze is zwak tegen <b>crush</b>, dus je bludgeon is goed. Voor de totems is magic het beste: die doet er dubbele schade op.",
    klaar: ["Drink je super combat potion.", "Zet Protect from Melee en Piety aan.", "Kies een wereld waar al een groep staat. Begin niet met Phosani."],
    inv: VOL([TRI, "Trident of the seas", 1, "voor de totems"], SPEC, SCB(2), ["Sanfew_serum%284%29", "Sanfew serum", 2, "tegen de parasiet"], REST(5), ...EET(10, 3), HUIS),
    aanval: [
      {i: "The_Nightmare", n: "Klauwen", p: "melee", z: "Ze zwaait met haar klauwen naar voren.", d: "Protect from Melee, of stap opzij.", s: "tot 60"},
      {i: "The_Nightmare", n: "Roze bloemblaadjes", p: "magic", z: "Ze draait rond met bloemblaadjes.", d: "Protect from Magic.", s: "tot 33"},
      {i: "The_Nightmare", n: "Gekraak", p: "missiles", z: "Ze verkrampt en je hoort <b>klikken</b>.", d: "Protect from Missiles.", s: "tot 39"},
      {i: "Fighting_The_Nightmare", n: "Zwarte gaten", z: "Er komen zwarte gaten op de grond.", d: "Stap eraf. Er komen handen uit.", s: "tot 50"},
      {i: "Husk_%28magic%29", n: "Husks", z: "Je zit vast en er staan twee husks naast je.", d: "Sla ze allebei dood. De blauwe doet magic, de groene ranged.", s: "loopt op"},
      {i: "Fighting_The_Nightmare", n: "Bloemen", z: "De kamer wordt in vier stukken verdeeld.", d: "Ga in het stuk met de <b>witte bloemen</b> staan.", s: "loopt snel op, en zij healt"},
      {i: "The_Nightmare", n: "Vloek", z: "Je scherm wordt roze.", d: "Je prayers zijn één plek opgeschoven. Klik op <b>Melee</b> voor magic, op <b>Magic</b> voor missiles en op <b>Missiles</b> voor melee.", s: "vol als je je vergist"},
      {i: "Parasite", n: "Parasiet", z: "Er groeit iets in je.", d: "Drink meteen <b>sanfew serum</b> en dood hem als hij eruit komt.", s: "hard zonder sanfew"},
      {i: "The_Nightmare", n: "Stormloop", z: "Ze staat aan de rand en kijkt naar de overkant.", d: "Loop uit haar baan.", s: "tot 60"}
    ],
    gevecht: ["Breek haar <b>schild</b> met melee en wissel je prayer per aanval.", "Schild kapot? Laad de <b>vier totems</b> in de hoeken op met magic.", "Dood eerst de <b>sleepwalkers</b> die naar haar toe lopen. Elke die erdoor komt maakt haar klap harder.", "Doe dit drie keer. Na de derde keer is de gewone Nightmare dood.", "Bij paddenstoelen op de grond: blijf er minstens twee vakjes vandaan.", "Phosani heeft daarna nog een kort laatste stuk van 150 hitpoints."],
    fout: ["Tijdens de vloek op je gewone prayer klikken.", "Sleepwalkers vergeten.", "Beginnen met Phosani. Die slaat veel harder."],
    dropNote: "Kansen bij de gewone Nightmare, voor de hele groep. Bij Phosani: inquisitor-stukken 1 op 700, orbs 1 op 1.600.",
    drops: [["Nightmare staff", "1", "1 op 300"], ["Inquisitor's great helm", "1", "1 op 420"], ["Inquisitor's hauberk", "1", "1 op 420"], ["Inquisitor's plateskirt", "1", "1 op 420"], ["Inquisitor's mace", "1", "1 op 750"], ["Harmonised orb", "1", "1 op 960"], ["Volatile orb", "1", "1 op 960"], ["Eldritch orb", "1", "1 op 960"]]
  },
  nex: {
    met: ["Groep", "Er zijn vaste werelden voor grote groepen: 332, 481, 505 en 523."],
    hp: "3.400", max: "60 (offer 80)", zwak: "Ranged", bid: ["magic", "Protect from Magic"],
    kort: "De zwaarste boss van de God Wars Dungeon. Vijf fases met elk een eigen element. In een grote groep kun je meedoen zonder alles perfect te kennen.",
    reis: [GWD("")[0], "Loop naar de <b>Ancient Prison</b> achter de bevroren deur.", "Verzamel <b>40 kills</b> bij de Zaros-monsters, of gebruik een <b>ecumenical key</b>.", "Bij de kamer staat een bank."],
    kit: "xbow", kitNote: "Neem een crossbow met <b>ruby bolts (e)</b>. Wissel naar diamond bolts (e) als ze minder leven heeft.",
    klaar: ["Drink je ranging potion.", "Zet <b>Protect from Magic</b> aan.", "Kies een wereld met een grote groep."],
    inv: VOL(RANG(2), BREW(8), REST(7, "tussen je brews door"), ...EET(4, 4), HUIS),
    aanval: [
      {i: "Nex", n: "Smoke", p: "magic", z: "<b>Fill my soul with smoke!</b> Een speler gaat hoesten.", d: "Protect from Magic. Hoest jij, of iemand naast je? <b>Loop weg</b> van de rest.", s: "tot 60"},
      {i: "Fighting_Nex", n: "Sprint", z: "<b>There is... NO ESCAPE!</b> Ze kijkt een van de vier gangen in.", d: "Ga uit die gang.", s: "tot 50"},
      {i: "Umbra", n: "Shadow", p: "missiles", z: "<b>Darken my shadow!</b> Schaduwen op de grond.", d: "Protect from Missiles. Blijf <b>ver van haar</b> en stap van de schaduw af.", s: "harder als je dichtbij staat"},
      {i: "Blood_Reaver", n: "Blood", p: "magic", z: "<b>Flood my lungs with blood!</b>", d: "Sta los van de rest. Zegt ze <b>A siphon will solve this</b>? Stop met schieten, want je healt haar.", s: "tot 60"},
      {i: "Cruor", n: "Bloedoffer", z: "Je gloeit <b>rood</b>.", d: "Ren binnen 4 seconden minstens <b>7 vakjes</b> van haar weg.", s: "tot 80"},
      {i: "Glacies", n: "Ice", p: "magic", z: "<b>Infuse me with the power of ice!</b>", d: "Protect from Magic, anders vries je vast. Zegt ze <b>Contain this</b>? Ren weg van haar.", s: "tot 60"},
      {i: "Glacies", n: "IJsgevangenis", z: "Een speler zit vast tussen ijspegels.", d: "Sla een pegel kapot binnen 4 seconden.", s: "tot 75"},
      {i: "Nex", n: "Zaros", p: "melee", z: "<b>NOW, THE POWER OF ZAROS!</b> Ze healt 500.", d: "Protect from Melee als ze op jou slaat, anders Protect from Magic.", s: "tot 60"}
    ],
    gevecht: ["Schiet op Nex in de smoke-fase.", "Op <b>80%, 60%, 40% en 20%</b> kun je haar niet meer raken. Dood dan eerst haar mage: Fumus, Umbra, Cruor en daarna Glacies.", "Wissel in de shadow-fase naar Protect from Missiles en blijf ver weg.", "Stop met schieten bij de bloed-siphon.", "Blijf in de ice-fase op Protect from Magic.", "In de laatste fase telt alleen nog schade. Eet op tijd."],
    fout: ["Hoestend naast de groep blijven staan.", "Doorschieten tijdens de siphon.", "Bij haar dood naast haar staan. Ze ontploft dan nog."],
    dropNote: "Kansen per kill voor de hele groep. Hoe meer schade je doet, hoe groter jouw deel.",
    drops: [["Zaryte vambraces", "1", "1 op 172"], ["Nihil horn", "1", "1 op 258"], ["Torva full helm (damaged)", "1", "1 op 258"], ["Torva platebody (damaged)", "1", "1 op 258"], ["Torva platelegs (damaged)", "1", "1 op 258"], ["Ancient hilt", "1", "1 op 516"], ["Blood rune", "84 tot 876", "vaak"], ["Runite ore", "2 tot 30", "geregeld"]]
  },
  corp: {
    met: ["Groep", "Alleen kan ook, maar dat is iets voor ervaren spelers."],
    hp: "2.000", max: "65 (magic)", zwak: "Speren op stab", bid: ["magic", "Protect from Magic"],
    kort: "Een geest met heel veel leven. Bijna alle wapens doen maar <b>de helft</b> van hun schade. Bepaalde speren op stab doen wel alles.",
    reis: ["Teleporteer met een <b>games necklace</b> naar Corporeal Beast. Je staat dan bij de ingang.", "Dit is niet in de Wilderness, ook al ligt de grot ernaast."],
    kit: "corp", kitNote: "Je hebt een <b>Zamorakian spear</b>, dragon spear of Osmumten's fang nodig, op de stijl <b>stab</b>. Let op: je Blue Moon spear telt hier <b>niet</b> mee. Je bludgeon en whip doen ook maar de helft.",
    klaar: ["Drink je super combat potion.", "Zet Protect from Magic en Piety aan.", "Zet je speer op <b>stab</b>."],
    inv: VOL(["Zamorakian_spear", "Zamorakian spear", 1, "je hoofdwapen, doe hem aan"], SPEC, SCB(2), REST(6), ...EET(10, 4), ["Games_necklace%288%29", "Games necklace", 1, "terug voor de volgende trip"], HUIS),
    aanval: [
      {i: "Corporeal_Beast_-_Magic_attack_%283%29", n: "Grote witte bal", p: "magic", z: "Zijn zwaarste aanval.", d: "Protect from Magic. Er komt een deel doorheen, dus houd je hitpoints boven de 65.", s: "tot 65 zonder prayer"},
      {i: "Corporeal_Beast_-_Magic_attack_%281%29", n: "Splitsende bal", z: "Een bal die op de grond in stukken springt.", d: "Loop 5 vakjes weg van waar hij landt.", s: "ongeveer 30"},
      {i: "Corporeal_Beast", n: "Klap", p: "melee", z: "Hij slaat als je naast hem staat.", d: "Laat Protect from Magic aan. Zijn magic is veel erger.", s: "tot 33"},
      {i: "Corporeal_Beast", n: "Stomp", z: "Je staat onder hem.", d: "Ga nooit onder hem staan.", s: "tot 51"},
      {i: "Dark_energy_core", n: "Dark energy core", z: "Een zwarte bol springt naar je toe en healt hem.", d: "Loop <b>minstens 2 vakjes</b> weg.", s: "loopt op, en hij healt"}
    ],
    gevecht: ["Verlaag eerst zijn defence met specials, bijvoorbeeld van een Bandos godsword of elder maul.", "Sla daarna met je speer op stab.", "Loop weg van de core zodra hij naast je landt.", "Eet als je onder de 65 hitpoints komt.", "Ga je even weg? Dan healt hij als er niemand meer in de kamer is."],
    fout: ["Je speer niet op stab zetten.", "Onder hem staan.", "De core laten zitten."],
    dropNote: "Kansen per kill. In een groep gaat de drop naar één speler.",
    drops: [["Spectral sigil", "1", "1 op 1.365"], ["Arcane sigil", "1", "1 op 1.365"], ["Elysian sigil", "1", "1 op 4.095"], ["Holy elixir", "1", "1 op 171"], ["Spirit shield", "1", "1 op 64"], ["Onyx bolts (e)", "175", "1 op 26"], ["Steel cannonball", "2.000", "1 op 30"], ["Ranarr seed", "10", "1 op 102"]]
  }
});
