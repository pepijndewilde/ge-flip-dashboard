/* ---------- De overige bosses (bron: OSRS Wiki, CC BY-NC-SA 3.0) ---------- */
// Zelfde opbouw als in boss-data.js. Inventory is per boss samen 28 vakjes.
Object.assign(GIDS, {
  hespori: {
    met: ["Solo", "Je vecht altijd alleen, in je eigen grot."],
    hp: 300, max: "40+ (als je vast blijft zitten)", zwak: "Slash en fire spells", bid: ["magic", "Protect from Magic"],
    kort: "Een plant die je zelf kweekt in de Farming Guild. Je maakt hem ongeveer één keer per dag wakker. Schiet drie keer zijn bloemen kapot en sla hem daarna dood.",
    reis: ["Ga naar de <b>Farming Guild</b> met een skills necklace, of met fairy ring <b>CIR</b> en dan een stukje lopen.", "Loop naar de <b>westvleugel</b> en ga de grot in.", "De bloem achter de ingang bloeit als Hespori klaar is. Dat duurt <b>22 tot 32 uur</b> na het planten."],
    kit: "whip", kitNote: "Hespori is zwak tegen <b>slash</b>, dus hier is je whip beter dan je bludgeon. Zijn ranged en magic doen weinig schade.",
    klaar: ["Drink je super combat potion en antidote++.", "Zet Protect from Magic en Piety aan. Dit kan rustig, want hij slaapt nog.", "Doe je <b>blowpipe</b> aan voor de eerste vier bloemen."],
    inv: [["Toxic_blowpipe", "Toxic blowpipe", 1, "voor de bloemen, darts mogen ook"], AGS("voor de special"), [POT.scb, "Super combat potion", 1, "meer schade"], [POT.anti, "Antidote++", 1, "tegen het gif"], [POT.ppot, "Prayer potion", 1, "eentje is genoeg"], ["Manta_ray", "Manta ray", 8, "meer heb je niet nodig"], ["Spade", "Spade", 1, "om hem wakker te maken en te oogsten"], ["Rake", "Rake", 1, "tegen onkruid"], ["Seed_dibber", "Seed dibber", 1, "niet nodig na Barbarian Training"], ["Hespori_seed_1", "Hespori seed", 1, "voor de volgende keer"], HUIS, LEEG(10)],
    aanval: [
      {i: "Hespori", n: "Groene sporen", p: "missiles", z: "Ranged. Raakt twee keer achter elkaar.", d: "Je armour houdt hier veel van tegen. Protect from Missiles maakt er 2 keer 2 van.", s: "tot 2 keer 8"},
      {i: "Fighting_Hespori", n: "Groene golf", p: "magic", z: "Magic.", d: "Met Protect from Magic doet dit bijna niets.", s: "tot 14, met prayer 3"},
      {i: "Hespori", n: "Bloemen", z: "Vier knoppen gaan open: aan het begin, op 66% en op 33% leven.", d: "Schiet ze <b>alle vier</b> kapot. Elke klap is genoeg. Tot die tijd kun je Hespori niet raken.", s: "geen"},
      {i: "Fighting_Hespori", n: "Vast in de wortels", z: "Je leest in het rood: <b>Hespori entangles you in some vines!</b>", d: "Klik <b>meteen en steeds opnieuw</b> op een ander vakje of op Hespori. Na ongeveer zes keer ben je los.", s: "40 of meer na 6 seconden"}
    ],
    gevecht: ["Klik met je spade op Hespori om hem wakker te maken.", "Schiet de vier bloemen kapot.", "Gebruik je special en sla dan door met je whip.", "Op 66% en 33% komen de bloemen terug. Schiet ze weer kapot.", "Zit je vast? Klik jezelf los.", "Hij is dood: <b>oogst de patch</b> voor je drops en 12.600 Farming-xp.", "Plant meteen een nieuwe hespori seed. Die krijg je van farming contracts en soms bij het oogsten."],
    fout: ["Op Hespori blijven slaan terwijl er nog een bloem open is.", "Rustig wachten als je vastzit.", "Weglopen zonder de patch te oogsten. Dan krijg je niets."],
    dropNote: "Je krijgt altijd 1 of 2 anima seeds. De volledige lijst staat hieronder.",
    drops: [["Bottomless compost bucket", "1", "1 op 35"], ["White lily seed", "8 tot 18", "1 op 16"], ["Snapdragon seed", "1", "1 op 40"], ["Ranarr seed", "1 tot 2", "1 op 40"], ["Torstol seed", "1", "1 op 40"], ["Magic seed", "1", "1 op 80"], ["Celastrus seed", "1", "1 op 40"], ["Redwood tree seed", "1", "1 op 80"]]
  }
});

/* --- gewone en Wilderness-bosses --- */
const VOL = (...r) => [...r, LEEG(28 - r.reduce((s, x) => s + x[2], 0))]; // rest van de inventory blijft leeg voor drops
const EET = (n, k = 0) => [["Manta_ray", "Manta ray", n, "je gewone eten"], ...(k ? [[KAR, "Cooked karambwan", k, "eet je snel achter een manta ray aan"]] : [])];
const PP = (n, w = "je bidt het hele gevecht") => [POT.ppot, "Prayer potion", n, w];
const SCB = (n = 1) => [POT.scb, "Super combat potion", n, "meer schade"];
const RANG = (n = 1) => [POT.rang, "Ranging potion", n, "meer schade"];
const STAM = (n = 1, w = "om te blijven rennen") => [POT.stam, "Stamina potion", n, w];
const PIJP = w => ["Toxic_blowpipe", "Toxic blowpipe", 1, w];
const BMANTA = n => ["Blighted_manta_ray", "Blighted manta ray", n, "goedkoper eten, werkt alleen in de Wilderness"];
const BKAR = n => ["Blighted_karambwan", "Blighted karambwan", n, "eet je snel achter een manta ray aan"];
const BREST = n => ["Blighted_super_restore" + tabs4(4), "Blighted super restore", n, "goedkoper, werkt alleen in de Wilderness"];
const TAS = ["Looting_bag", "Looting bag", 1, "extra ruimte voor drops"];
const WILD = "<b>Bank eerst je dure spullen.</b> Dit is de Wilderness: andere spelers kunnen je aanvallen en als je doodgaat houd je maar 3 items.";
const PK = "Zie je een andere speler? <b>Ga meteen weg.</b> Je spullen zijn meer waard dan één kill.";

Object.assign(GIDS, {
  scurrius: {
    met: ["Solo of groep", "Neem de eigen kamer. Die is gratis en Scurrius is er zwakker dan in de open kamer."],
    hp: "500 (open kamer: 1.500)", max: "22 (stenen)", zwak: "Alles werkt", bid: ["melee", "Protect from Melee"],
    kort: "De rattenkoning onder Varrock. Een goede eerste boss: hij doet weinig schade, en je leert prayers wisselen en opzij stappen.",
    reis: ["Teleporteer naar <b>Varrock</b> en ga de sewers in, net ten oosten van het paleis.", "Loop naar het oosten en klim door de <b>kapotte tralies</b>.", "Klik met rechts op de tralies om je <b>eigen kamer</b> te kiezen."],
    kit: "bandosw", kitNote: "Een snel wapen is hier fijn, want er komen ratten bij. Van zijn spine maak je een rat bone-wapen. Daarmee sla je de ratten zonder te wachten.",
    klaar: ["Drink je super combat potion.", "Zet <b>Protect from Melee</b> en Piety aan."],
    inv: VOL(AGS("voor de special"), SCB(), PP(5), ...EET(8), HUIS),
    aanval: [
      {i: "Scurrius", n: "Staart", p: "melee", z: "Zijn snelste aanval. Je ziet hem niet aankomen.", d: "Laat Protect from Melee aan staan tot hij op 30% zit.", s: "tot 13, met prayer 0"},
      {i: "Scurrius", n: "Bliksem", p: "magic", z: "Magic die naar je toe vliegt.", d: "Wissel naar Protect from Magic voordat het je raakt.", s: "tot 8"},
      {i: "Scurrius", n: "Haarbal", p: "missiles", z: "Een bal vacht die naar je toe vliegt.", d: "Wissel naar Protect from Missiles voordat hij je raakt.", s: "tot 7"},
      {i: "Fighting_Scurrius", n: "Vallende stenen", z: "Hij springt en je ziet <b>schaduwen</b> op de grond.", d: "Stap van de schaduw af.", s: "15 tot 22"},
      {i: "Giant_rat", n: "Zes ratten", p: "melee", z: "Hij krijst en er komen zes ratten.", d: "Protect from Melee aan. Elke rat is in één klap dood.", s: "tot 4 per rat"}
    ],
    gevecht: ["Sla hem met Protect from Melee aan.", "Op 80% loopt hij naar een stapel eten en healt hij een beetje. Sla gewoon door.", "Dood de ratten als ze komen.", "Op 30% gaat hij in het midden staan. Nu gebruikt hij alleen nog <b>magic en ranged</b>. Wissel je prayer per aanval.", "Let in deze fase extra op de schaduwen, want de stenen komen vaker.", "Je kunt zelf één keer per 10 minuten van de stapel eten om helemaal vol te healen."],
    fout: ["Op een schaduw blijven staan.", "In de laatste fase Protect from Melee aan laten.", "De open kamer kiezen. Daar heeft hij 1.000 hitpoints extra."],
    dropNote: "Dit zijn de kansen als je alleen vecht.",
    drops: [["Scurrius' spine", "1", "1 op 33"], ["Prayer potion(4)", "1", "1 op 17"], ["Rune full helm", "1", "1 op 17"], ["Rune chainbody", "1", "1 op 17"], ["Rune battleaxe", "1", "1 op 17"], ["Chaos rune", "70 tot 125", "1 op 17"], ["Death rune", "40 tot 90", "1 op 33"], ["Rune arrow", "20 tot 50", "1 op 17"]]
  },
  mole: {
    met: ["Solo", "Er kunnen anderen in de grot staan. Voor 25.000 gp heb je je eigen grot."],
    hp: 200, max: "21", zwak: "Stab en earth spells", bid: ["melee", "Protect from Melee"],
    kort: "Een grote mol onder Falador. Ze heeft maar één aanval en die houd je helemaal tegen met prayer. Het lastige is dat ze steeds wegkruipt.",
    reis: ["Teleporteer met een <b>ring of wealth</b> naar Falador Park.", "Graaf met je <b>spade</b> op een molshoop aan de westkant van het park.", "Neem een <b>lantaarn</b> mee. Zonder licht bijten er steeds beestjes."],
    kit: "bandos", kitNote: "Je bludgeon werkt prima. Snelle spelers gebruiken Dharok's armour met 1 hitpoint, of een twisted bow. Met een <b>Falador shield 3 of 4</b> zie je waar ze heen kruipt en krijg je haar claws en skins als noted items.",
    klaar: ["Steek je lantaarn aan.", "Drink je super combat potion en stamina potion.", "Zet Protect from Melee en Piety aan."],
    inv: VOL(["Spade", "Spade", 1, "om de grot in te komen"], ["Bullseye_lantern_%28lit%29", "Bullseye lantern", 1, "licht in de grot"], ["Falador_shield_3", "Falador shield 3", 1, "wijst de mol aan, als je hem hebt"], ["Ring_of_wealth", "Ring of wealth", 1, "teleport naar Falador Park"], AGS("voor de special"), SCB(2), STAM(4, "je rent haar steeds achterna"), PP(8), ...EET(3), HUIS),
    aanval: [
      {i: "Giant_Mole", n: "Klauw", p: "melee", z: "Haar enige aanval.", d: "Protect from Melee houdt alles tegen.", s: "tot 21, met prayer 0"},
      {i: "Fighting_the_Giant_Mole", n: "Wegkruipen", z: "Onder de 50% heeft elke klap 1 op 4 kans dat ze zich ingraaft.", d: "Ren naar haar nieuwe plek. Zonder Falador shield moet je zoeken.", s: "geen, maar je lamp kan uitgaan"}
    ],
    gevecht: ["Zoek haar op en sla haar tot halverwege.", "Gebruik daarna je <b>special</b>. Hoe minder klappen ze krijgt, hoe minder vaak ze wegkruipt.", "Graaft ze zich in? Ren erachteraan en sla verder.", "Raap de claw en skins op. Die ruil je bij Wyson in Falador Park voor nests."],
    fout: ["Zonder lichtbron naar binnen gaan.", "Te weinig stamina meenemen.", "Je special al aan het begin gebruiken."],
    dropNote: "De winst per uur bovenaan is met Dharok's armour.",
    drops: [["Mole claw", "1", "altijd"], ["Mole skin", "1 tot 3", "altijd"], ["Yew logs", "100", "1 op 13"], ["Blood rune", "15", "1 op 7"], ["Ranarr seed", "1", "1 op 44"], ["Rune med helm", "1", "1 op 131"], ["Death rune", "50", "1 op 44"], ["Shark", "4", "1 op 33"]]
  },
  deranged: {
    met: ["Solo", "Je vecht meestal alleen. Er kan iemand anders staan, wissel dan van wereld."],
    hp: 200, max: "56 (boeken)", zwak: "Magic", bid: ["missiles", "Protect from Missiles"],
    kort: "Een man in het moeras van Fossil Island. Hij is makkelijk, op één ding na: als hij <b>Learn to Read!</b> roept, moet je rennen.",
    reis: ["Teleporteer met een <b>digsite pendant</b> naar Fossil Island.", "Neem de Magic Mushtree naar <b>Sticky Swamp</b>.", "Loop naar het zuiden. Hak de dikke vine weg met je <b>axe</b> en de kleine met je <b>rake</b>.", "Loop voorbij de mushroom met stekels en klim over de rotte boomstam."],
    kit: "trident", kitNote: "Zijn Magic-level is heel laag, dus je trident raakt bijna altijd. Kies daarom gear met magic damage en prayer.",
    klaar: ["Drink een slok antidote++ tegen de mushroom onderweg.", "Zet <b>Protect from Missiles</b> aan voordat je over de boomstam klimt."],
    inv: VOL(["Rune_axe", "Axe", 1, "voor de dikke vine"], ["Rake", "Rake", 1, "voor de kleine vines"], [POT.anti, "Antidote++", 1, "tegen de mushroom onderweg"], [POT.mage, "Magic potion", 1, "meer schade"], PP(3), ...EET(4), HUIS),
    aanval: [
      {i: "Deranged_archaeologist", n: "Gewone aanval", p: "missiles", z: "Ranged, en melee als je naast hem staat.", d: "Blijf een paar vakjes weg met Protect from Missiles aan.", s: "tot 25, met prayer 0"},
      {i: "Fighting_Deranged_archaeologist", n: "Learn to Read!", z: "Hij roept dit en gooit drie oranje boeken.", d: "<b>Ren meteen</b> in een rechte lijn weg, minstens 8 vakjes. Prayer helpt hier niet.", s: "56 per boek dat je raakt, 18 ernaast"}
    ],
    gevecht: ["Ga op afstand staan en val aan met je trident.", "Roept hij <b>Learn to Read!</b>, ren dan naar de overkant.", "Na de boeken heb je zeker 15 seconden rust. Val dan aan.", "Hij kan dit ook als allereerste aanval doen, dus let vanaf het begin op."],
    fout: ["Nog één keer aanvallen als hij roept.", "Maar een paar vakjes weglopen. De boeken vallen uit elkaar en raken ook de vakjes eromheen.", "Denken dat het veilig is als hij dood is. De boeken komen dan nog neer."],
    drops: [["Runite limbs", "1", "1 op 26"], ["Black d'hide body", "1", "1 op 22"], ["Rune 2h sword", "1", "1 op 44"], ["Rune knife", "25", "1 op 22"], ["Onyx bolt tips", "6", "1 op 22"], ["Uncut diamond", "5", "1 op 26"], ["Black dragonhide", "8", "1 op 26"], ["Crystal key", "1", "1 op 19"]]
  },
  sarachnis: {
    met: ["Solo", "Er kunnen anderen in de kamer staan. Voor 25.000 gp heb je je eigen kamer."],
    hp: 400, max: "31", zwak: "Crush en fire spells", bid: ["melee", "Protect from Melee"],
    kort: "Een grote spin in de Forthos Dungeon. Ze is zwak tegen crush, dus je bludgeon is hier perfect. Ze healt als ze je raakt, dus je prayer goed zetten is belangrijk.",
    reis: ["Teleporteer met <b>Xeric's talisman</b> naar Xeric's Glade.", "Loop naar het westen, naar de oostelijke ingang van de Forthos Dungeon.", "Snijd de webben door met een <b>knife</b> en ga door het dikke web haar kamer in."],
    kit: "tankb", kitNote: "Je <b>d'hide</b> vangt de magic van haar kleine spinnen op. Met <b>aranea boots</b> houdt haar web je niet meer vast en hoef je nooit van prayer te wisselen.",
    klaar: ["Drink je super combat potion.", "Zet Protect from Melee en Piety aan."],
    inv: VOL(["Knife", "Knife", 1, "voor de webben"], AGS("voor de special"), SCB(2), PP(6), ...EET(10, 3), ["Xeric%27s_talisman", "Xeric's talisman", 1, "teleport naar de dungeon"], HUIS),
    aanval: [
      {i: "Sarachnis", n: "Poten", p: "melee", z: "Zolang je naast haar staat.", d: "Protect from Melee. Blijf dicht bij haar.", s: "tot 31, en ze healt als ze raakt"},
      {i: "Fighting_Sarachnis", n: "Web", p: "missiles", z: "Na elke vier aanvallen roept ze <b>Hsss!</b> Je zit bijna 4 seconden vast en ze loopt weg.", d: "Wissel naar <b>Protect from Missiles</b> en eet nu. Loop daarna weer naar haar toe en wissel terug.", s: "tot 31"},
      {i: "Sarachnis", n: "Kleine spinnen", z: "Op 66% en 33% komen er twee: één met magic, één met melee.", d: "Dood alleen de <b>blauwe</b> met magic. De andere doet niets tegen Protect from Melee.", s: "magic tot 11, melee tot 13"}
    ],
    gevecht: ["Gebruik je special en sla door met je bludgeon.", "Hoor je Hsss!: Protect from Missiles, eten, teruglopen, Protect from Melee.", "Dood de blauwe spin en ga verder met Sarachnis.", "Is ze dood, dan verdwijnen de kleine spinnen ook. Na 10 seconden is ze terug."],
    fout: ["Protect from Melee aan laten als je vastzit in het web.", "Eten terwijl je gewoon kunt slaan. Bewaar dat voor het web."],
    drops: [["Sarachnis cudgel", "1", "1 op 384"], ["Pristine spider silk", "1", "1 op 50"], ["Giant egg sac(full)", "1", "1 op 20"], ["Red dragonhide", "15 tot 25", "1 op 20"], ["Dragon bones", "10 tot 15", "1 op 20"], ["Blood rune", "80 tot 100", "1 op 20"], ["Battlestaff", "8 tot 10", "1 op 50"], ["Dragon med helm", "1", "1 op 192"]]
  },
  zilyana: {
    met: ["Groep", "Solo kan, maar dan moet je blijven rennen. Samen verdeel je haar aandacht."],
    hp: 255, max: "27, elke 1,2 seconde", zwak: "Ranged is het handigst", bid: ["magic", "Protect from Magic"],
    kort: "De generaal van Saradomin. Ze slaat heel snel, maar alleen als ze naast je staat. Je rent daarom rondjes en schiet tussendoor.",
    reis: GWD("Voor de kant van <b>Saradomin</b> heb je 70 Agility nodig, en de eerste keer nog twee ropes."),
    kit: "ranged", kitNote: "Een blowpipe schiet niet ver. Ze haalt je dan snel in. Een <b>crossbow met diamond bolts (e)</b> of een <b>Bow of Faerdhinen</b> werkt hier veel beter.",
    klaar: ["Drink je ranging potion en stamina potion.", "Zet <b>run</b> aan en auto retaliate uit.", "Zet <b>Protect from Magic</b> aan voordat je de deur opent."],
    inv: VOL(["Ecumenical_key", "Ecumenical key", 1, "slaat de 40 kills over"], RANG(2), STAM(4, "je rent het hele gevecht"), [POT.brew, "Saradomin brew", 5, "healt veel per vakje"], [POT.rest, "Super restore", 8, "na 3 slokken brew steeds 1 slok restore"], ...EET(5), HUIS),
    aanval: [
      {i: "Commander_Zilyana", n: "Zwaard", z: "Als ze naast je staat, slaat ze elke 1,2 seconde.", d: "<b>Blijf rennen.</b> Laat haar nooit naast je komen.", s: "tot 27"},
      {i: "Fighting_Commander_Zilyana", n: "Magic", p: "magic", z: "Ook alleen als ze dichtbij is.", d: "Protect from Magic blijft het hele gevecht aan.", s: "10 tot 20"},
      {i: "Bree", n: "Bree", p: "missiles", z: "Centaur met ranged.", d: "Die schade neem je tijdens het gevecht. Dood haar als eerste na Zilyana.", s: "tot 16"},
      {i: "Growler", n: "Growler", p: "magic", z: "Leeuw met magic.", d: "Protect from Magic houdt hem tegen.", s: "tot 16"},
      {i: "Starlight", n: "Starlight", p: "melee", z: "Unicorn met melee.", d: "Kan je niet inhalen zolang je rent.", s: "tot 15"}
    ],
    gevecht: ["Ren langs de rand van de kamer, altijd dezelfde kant op.", "Schiet één keer, ren een stuk door en schiet weer.", "Drink stamina voordat je run energy op is.", "Is ze dood? Dood dan de drie bewakers, met de prayer die erbij hoort.", "Na 90 seconden is ze terug."],
    fout: ["Stilstaan om te eten. Eet tijdens het rennen.", "In een hoek terechtkomen.", "Te weinig stamina meenemen."],
    dropNote: "De winst per uur bovenaan is met goede gear.",
    drops: [["Armadyl crossbow", "1", "1 op 508"], ["Saradomin hilt", "1", "1 op 508"], ["Saradomin sword", "1", "1 op 127"], ["Saradomin's light", "1", "1 op 254"], ["Saradomin brew(3)", "3", "1 op 21"], ["Grimy ranarr weed", "5", "1 op 16"], ["Ranarr seed", "2", "1 op 16"], ["Magic seed", "1", "1 op 127"]]
  },
  fanatic: {
    met: ["Solo", "Je vecht alleen, maar er kunnen spelers langskomen die jou willen doden."],
    hp: 225, max: "31 (groene ballen)", zwak: "Ranged", bid: ["magic", "Protect from Magic"],
    kort: "Een gekke tovenaar in level 42 Wilderness. Met Protect from Magic doet hij weinig. Je hoeft alleen weg te stappen bij zijn groene ballen.",
    reis: [WILD, "Teleporteer met een <b>burning amulet</b> naar de Lava Maze.", "Loop naar het <b>westen</b>. Hij staat ten westen van het doolhof."],
    kit: "wildr", kitNote: "Hij kan je wapen uit je handen halen. Dat lukt niet als je <b>inventory vol</b> is. Neem daarom eten mee dat iets achterlaat, zoals summer pies.",
    klaar: ["Drink je ranging potion.", "Zet Protect from Magic aan.", "Kijk bij je equipment naar <b>Items kept on death</b>."],
    inv: [RANG(1), BREST(4), ["Summer_pie", "Summer pie", 20, "laat een pie dish achter, dus je inventory blijft vol"], ["Burning_amulet", "Burning amulet", 1, "naar de Lava Maze"], TAS, ["Royal_seed_pod", "Royal seed pod", 1, "teleport tot level 30 Wilderness"]],
    aanval: [
      {i: "Chaos_Fanatic", n: "Gewone aanval", p: "magic", z: "Magic, elke 1,2 seconde.", d: "Protect from Magic houdt dit tegen.", s: "met prayer 0"},
      {i: "Fighting_Chaos_Fanatic", n: "Groene ballen", z: "Er vliegen drie langzame groene ballen naar je toe.", d: "Loop een paar vakjes weg van waar je staat. Prayer helpt niet.", s: "tot 31"},
      {i: "Chaos_Fanatic", n: "Wapen weg", z: "Je wapen zit ineens in je inventory.", d: "Doe het weer aan, of houd je inventory vol.", s: "geen"}
    ],
    gevecht: ["Schiet op afstand met Protect from Magic aan.", "Stap weg als je groene ballen ziet.", PK, "Vluchten kan naar het <b>oosten</b>, de King Black Dragon Lair in. Daar is het geen Wilderness en kun je teleporteren.", "Na 9 seconden is hij terug."],
    fout: ["Dure gear meenemen.", "Blijven staan bij de groene ballen.", "Tussen de kills niet om je heen kijken. Juist dan kunnen andere spelers je aanvallen."],
    drops: [["Odium shard 1", "1", "1 op 256"], ["Malediction shard 1", "1", "1 op 256"], ["Battlestaff", "5", "1 op 26"], ["Ancient staff", "1", "1 op 128"], ["Wine of zamorak", "10", "1 op 21"], ["Blood rune", "50", "1 op 32"], ["Splitbark body", "1", "1 op 26"], ["Grimy lantadyme", "4", "1 op 16"]]
  },
  crazy: {
    met: ["Solo", "Je vecht alleen, maar er kunnen spelers langskomen die jou willen doden."],
    hp: 225, max: "24 (boeken)", zwak: "Magic", bid: ["missiles", "Protect from Missiles"],
    kort: "De makkelijkste boss van de Wilderness. Je staat op afstand met je trident en stapt weg als hij <b>Rain of knowledge!</b> roept.",
    reis: [WILD, "Teleporteer met een <b>ring of dueling</b> naar Ferox Enclave.", "Loop naar het westen, naar de ruïnes in level 22 tot 25 Wilderness."],
    kit: "wildm", kitNote: "Zijn Magic-level is bijna nul, dus je raakt met je trident ook in goedkope armour. Kies iets met veel prayer.",
    klaar: ["Laad je trident op.", "Drink je magic potion.", "Zet Protect from Missiles aan."],
    inv: VOL([POT.mage, "Magic potion", 1, "meer schade"], BREST(4), BMANTA(10), STAM(1, "om weg te rennen"), ["Ring_of_dueling", "Ring of dueling", 1, "naar Ferox Enclave"], TAS),
    aanval: [
      {i: "Crazy_archaeologist", n: "Gewone aanval", p: "missiles", z: "Ranged, en melee als je naast hem staat.", d: "Blijf op afstand met Protect from Missiles.", s: "tot 14, met prayer 0"},
      {i: "Fighting_the_Crazy_archaeologist", n: "Rain of knowledge!", z: "Hij roept dit en gooit drie boeken.", d: "Loop weg. Elk boek raakt 3 bij 3 vakjes.", s: "tot 24"}
    ],
    gevecht: ["Val aan vanaf een paar vakjes afstand.", "Loop weg bij <b>Rain of knowledge!</b>", PK, "Tot level 30 kun je weg met je <b>amulet of glory</b>.", "Na 9 seconden is hij terug."],
    fout: ["Naast hem gaan staan.", "Een gewone teleport meenemen. Die werkt pas onder level 20."],
    drops: [["Odium shard 2", "1", "1 op 256"], ["Malediction shard 2", "1", "1 op 256"], ["Onyx bolt tips", "12", "1 op 32"], ["Dragon arrow", "75", "1 op 128"], ["Rune crossbow", "2", "1 op 26"], ["Red dragonhide", "10", "1 op 26"], ["Rune knife", "10", "1 op 32"], ["Grimy dwarf weed", "4", "1 op 16"]]
  },
  scorpia: {
    met: ["Solo", "Let op: hier mogen meer spelers jou tegelijk aanvallen."],
    hp: 200, max: "16, plus zwaar gif", zwak: "Magic, vooral fire spells", bid: ["missiles", "Protect from Missiles"],
    kort: "Een schorpioen diep in de Wilderness, op level 54. Je zet haar vast met ijs en schiet haar neer met magic. Protect from Missiles is voor de kleintjes om haar heen.",
    reis: [WILD, "Trek aan de <b>lever in Edgeville</b>. Je komt diep in de Wilderness uit.", "Snijd de webben door met je <b>knife</b>.", "Loop naar de <b>Scorpion Pit</b> in het noordoosten en ga de grot in."],
    kit: "wildm", kitNote: "Je hebt <b>Ancient Magicks</b> nodig om haar te bevriezen. Schiet verder met je trident.",
    klaar: ["Zet je spellbook op <b>Ancient Magicks</b>.", "Drink je antidote++ en magic potion.", "Zet Protect from Missiles aan."],
    inv: VOL(["Blighted_ancient_ice_sack", "Blighted ancient ice sack", 1, "100 of meer, vervangt de runes voor Ice Barrage"], ["Knife", "Knife", 1, "voor de webben"], [POT.anti, "Antidote++", 2, "haar gif begint op 20"], [POT.mage, "Magic potion", 1, "meer schade"], BREST(6), [POT.brew, "Saradomin brew", 4, "om te overleven als je wordt aangevallen"], BMANTA(7), BKAR(3), STAM(1, "om weg te rennen"), TAS),
    aanval: [
      {i: "Scorpia", n: "Steek", p: "melee", z: "Alleen als ze naast je staat.", d: "Zet haar vast met <b>Ice Barrage</b> en blijf op afstand.", s: "tot 16, en gif vanaf 20"},
      {i: "Scorpia%27s_offspring_%28monster%29", n: "Kleine schorpioenen", p: "missiles", z: "Er lopen er heel veel. Ze schieten met ranged.", d: "Protect from Missiles houdt ze tegen. Val ze niet aan.", s: "tot 2, en gif vanaf 6"},
      {i: "Scorpia%27s_guardian", n: "Twee healers", z: "Ze komen als ze onder de 100 hitpoints is.", d: "Bevries ze <b>allebei</b> en lok Scorpia ver weg. Na 15 seconden verdwijnen ze.", s: "geen, ze healen haar"}
    ],
    gevecht: ["Bevries haar en schiet met je trident.", "Komt ze los, bevries haar dan opnieuw.", "Rond de 100 hitpoints: wacht tot ze bijna loskomt. Bevries dan de healers en loop weg. Zij loopt met je mee.", "Maak haar daarna af.", PK],
    fout: ["Per ongeluk op de kleintjes klikken.", "De healers in haar buurt laten.", "Zonder eten overhouden. De weg terug is lang."],
    drops: [["Odium shard 3", "1", "1 op 256"], ["Malediction shard 3", "1", "1 op 256"], ["Rune pickaxe", "1", "1 op 26"], ["Rune kiteshield", "1", "1 op 26"], ["Blood rune", "100 tot 150", "1 op 16"], ["Grimy torstol", "10 tot 15", "1 op 26"], ["Uncut diamond", "10 tot 15", "1 op 32"], ["Dragon 2h sword", "1", "1 op 128"]]
  },
  chaosele: {
    met: ["Solo", "Er kunnen spelers langskomen die jou willen doden."],
    hp: 250, max: "28", zwak: "Air spells", bid: ["magic", "Protect from Magic"],
    kort: "Een zwevende wolk in level 50 Wilderness. Hij slaat met alle stijlen door elkaar, trekt je gear uit en teleporteert je. Sla hem daarom vanachter een boom.",
    reis: [WILD, "Trek aan de <b>lever in Edgeville</b>. Je komt diep in de Wilderness uit.", "Loop naar het noorden en snijd het web door met je <b>knife</b>.", "Loop naar het oosten, voorbij de Resource Area. Hij zit ten westen van Rogues' Castle."],
    kit: "wild", kitNote: "Je slaat steeds één keer en loopt dan weg. Een langzaam wapen dat hard slaat is dus het best.",
    klaar: ["Zet <b>auto retaliate</b> uit.", "Drink je super combat potion.", "Zet Protect from Magic aan."],
    inv: [["Knife", "Knife", 1, "voor het web"], SCB(), STAM(1, "om weg te rennen"), BREST(3), ["Summer_pie", "Summer pie", 21, "laat een pie dish achter, dus je inventory blijft vol"], TAS],
    aanval: [
      {i: "Chaos_Elemental", n: "Discord", p: "magic", z: "Drie gekleurde ballen. Je kunt niet zien welke stijl het is.", d: "Protect from Magic, want magic komt het vaakst.", s: "tot 28"},
      {i: "Chaos_Elemental", n: "Madness", z: "Tot vier stukken gear vliegen uit.", d: "Gebeurt niet als je <b>inventory vol</b> is.", s: "geen"},
      {i: "Chaos_Elemental", n: "Confusion", z: "Je staat ineens een paar vakjes verder.", d: "Loop terug achter je boom.", s: "geen"}
    ],
    gevecht: ["Lok hem en ga achter een <b>boom</b> staan, zodat hij je niet kan raken.", "Wacht tot zijn balk met hitpoints <b>weg</b> is.", "Stap eruit, sla één keer en ga meteen terug.", "Herhaal dit tot hij dood is. Het is langzaam, maar je verliest weinig.", PK],
    fout: ["Twee keer achter elkaar slaan.", "Terugslaan omdat auto retaliate nog aan staat.", "Je bludgeon of godsword meenemen."],
    dropNote: "De winst per uur bovenaan is met snellere gear dan deze goedkope set.",
    drops: [["Dragon pickaxe", "1", "1 op 256"], ["Dragon platelegs", "1", "1 op 64"], ["Dragon plateskirt", "1", "1 op 64"], ["Dragon 2h sword", "1", "1 op 64"], ["Blood rune", "100 tot 250", "1 op 16"], ["Chaos rune", "300 tot 500", "1 op 16"], ["Grimy snapdragon", "5 tot 8", "1 op 32"], ["Runite bar", "3 tot 5", "1 op 32"]]
  },
  calvarion: {
    met: ["Solo", "Calvar'ion doe je alleen. Vet'ion is de zware versie, voor een groep."],
    hp: "2x 150 (Vet'ion: 2x 255)", max: "26 (Vet'ion: 44)", zwak: "Crush", bid: ["melee", "Protect from Melee"],
    kort: "Een skelet met twee levens. Al zijn aanvallen zie je aankomen op de grond, dus met goed stappen krijg je bijna geen schade. Je bludgeon is hier perfect.",
    reis: [WILD, "Teleporteer met een <b>ring of dueling</b> naar Ferox Enclave.", "Loop naar het noordoosten, naar de Graveyard of Shadows. Ga bij de kleine grafsteen naar beneden (level 21).", "De eerste keer betaal je <b>50.000 gp</b>. Dat gaat van je bank af en wordt per kill minder."],
    kit: "wildb", kitNote: "Je bludgeon is een van de 3 items die je houdt als je geen skull hebt. Het beste extra item is een <b>salve amulet (e)</b>: hij is undead. Die is beter dan je slayer helmet, en ze werken niet samen.",
    klaar: ["Drink je super combat potion.", "Zet Protect from Melee en Piety aan.", "Kijk bij je equipment naar <b>Items kept on death</b>."],
    inv: VOL(SCB(), BREST(5), BMANTA(12), BKAR(3), STAM(1, "om weg te rennen"), ["Ring_of_dueling", "Ring of dueling", 1, "naar Ferox Enclave"], TAS),
    aanval: [
      {i: "Calvar%27ion", n: "Bliksem", z: "Vakjes op de grond lichten op.", d: "Stap van de lichte vakjes af. Elke bliksem raakt 3 bij 3 vakjes.", s: "tot 26"},
      {i: "Calvar%27ion", n: "Schild", z: "Hij heft zijn schild en er komen schaduwen naast hem.", d: "Loop uit de schaduw. Prayer helpt niet.", s: "tot 26, en je kunt bijna 5 seconden niet slaan"},
      {i: "Skeleton_Hellhound_%28Calvar%27ion%29", n: "Twee hellhounds", p: "melee", z: "Ze komen als hij op de helft zit.", d: "Dood ze <b>allebei</b>. Tot die tijd kun je hem niet raken. Ze hebben maar 30 hitpoints.", s: "hoog zonder prayer"},
      {i: "Calvar%27ion_%28enraged%29", n: "Tweede leven", z: "Hij wordt oranje en er slaat bliksem in een cirkel om hem heen.", d: "Ga <b>onder hem</b> staan tot de bliksem voorbij is. Daarna slaat hij sneller.", s: "tot 26"}
    ],
    gevecht: ["Lok hem naar de <b>uitgang</b>. Dan ben je snel weg.", "Sla en stap weg bij elk licht of elke schaduw.", "Halverwege: dood de twee hellhounds.", "Is zijn eerste leven op? Ga onder hem staan en begin opnieuw.", "In zijn tweede leven komen de hellhounds nog een keer.", PK],
    fout: ["Op hem blijven slaan terwijl de hellhounds leven.", "In het midden van de kamer blijven staan. Dan is de weg naar buiten te lang.", "Vergeten dat een fire cape hier kapot kan gaan."],
    dropNote: "Kansen en winst zijn voor Calvar'ion. Vet'ion geeft ongeveer drie keer zo vaak iets goeds, maar zit op level 35 waar meer spelers je tegelijk kunnen aanvallen. Daarvoor is de Medium Wilderness Diary genoeg.",
    drops: [["Voidwaker blade", "1", "1 op 912"], ["Skull of vet'ion", "1", "1 op 618"], ["Ring of the gods", "1", "1 op 716"], ["Dragon pickaxe", "1", "1 op 358"], ["Dragon 2h sword", "1", "1 op 358"], ["Rune pickaxe", "1", "1 op 11"], ["Magic logs", "60", "1 op 26"], ["Dragon bones", "60", "1 op 43"]]
  },
  spindel: {
    met: ["Solo", "Spindel doe je alleen. Venenatis is de zware versie, voor een groep."],
    hp: "515 (Venenatis: 850)", max: "31 (Venenatis: 35)", zwak: "Crush en fire spells", bid: ["missiles", "Protect from Missiles"],
    kort: "Een grote spin met een vast patroon: acht keer ranged en dan acht keer magic. Je telt mee en wisselt je prayer.",
    reis: [WILD, "Teleporteer met een <b>ring of dueling</b> naar Ferox Enclave.", "Loop naar het noorden, voorbij de Graveyard of Shadows, naar de <b>Web Chasm</b> (level 29)."],
    kit: "wildr", kitNote: "Je blowpipe schiet ook de kleine spinnen snel dood. Met een crushwapen kan het ook, dan bid je steeds tegen melee.",
    klaar: ["Drink je ranging potion.", "Zet <b>Protect from Missiles</b> aan. Ze begint altijd met ranged.", "Kijk bij je equipment naar <b>Items kept on death</b>."],
    inv: VOL(RANG(1), BREST(6), BMANTA(11), BKAR(3), STAM(1, "haar web kost je run energy"), ["Ring_of_dueling", "Ring of dueling", 1, "naar Ferox Enclave"], TAS),
    aanval: [
      {i: "Spindel", n: "Groen spuug", p: "missiles", z: "Ranged, acht keer achter elkaar.", d: "Protect from Missiles.", s: "tot 31, met prayer 0"},
      {i: "Spindel", n: "Webben", p: "magic", z: "Magic, de acht aanvallen daarna.", d: "Protect from Magic.", s: "tot 24, met prayer 0"},
      {i: "Spindel%27s_Spiderling", n: "Kleine spinnen", z: "Ze komen bij de eerste ranged-aanval van elke ronde.", d: "Schiet ze <b>meteen</b> dood, elk met één schot. Zolang ze leven, raakt Spindel door je prayer heen.", s: "kost prayer"},
      {i: "Spindel", n: "Plakweb", z: "Bij haar derde magic-aanval vliegt er een blauwwit web naar jou.", d: "Ga dan aan de <b>rand</b> staan en loop weg. Blijf uit het web.", s: "3 per keer, plus prayer en run energy"}
    ],
    gevecht: ["Schiet op afstand met Protect from Missiles aan en dood de kleine spinnen.", "Na elke vier aanvallen loopt ze naar een andere plek. Na twee keer lopen wisselt ze van stijl.", "Zet na acht aanvallen <b>Protect from Magic</b> aan.", "Bij de derde magic-aanval loop je weg van het web.", "Na nog eens acht begint het opnieuw met ranged.", PK],
    fout: ["De kleine spinnen laten leven.", "In het web lopen. Zonder run energy kun je niet meer vluchten.", "Naast haar gaan staan met ranged-gear. Dan gebruikt ze melee."],
    dropNote: "Kansen en winst zijn voor Spindel. Venenatis geeft ongeveer drie keer zo vaak iets goeds, maar zit op level 35 waar meer spelers je tegelijk kunnen aanvallen. Daarvoor is de Medium Wilderness Diary genoeg.",
    drops: [["Voidwaker gem", "1", "1 op 912"], ["Fangs of venenatis", "1", "1 op 618"], ["Treasonous ring", "1", "1 op 716"], ["Dragon pickaxe", "1", "1 op 358"], ["Dragon 2h sword", "1", "1 op 358"], ["Rune pickaxe", "1", "1 op 11"], ["Onyx bolt tips", "35", "1 op 26"], ["Uncut diamond", "7", "1 op 16"]]
  },
  artio: {
    met: ["Solo", "Artio doe je alleen. Callisto is de zware versie, voor een groep."],
    hp: "450 (Callisto: 1.000)", max: "50 (Callisto: 55)", zwak: "Ranged en magic", bid: ["missiles", "Protect from Missiles"],
    kort: "Een beer die je van dichtbij heel hard slaat, zelfs door je prayer heen. Je zet haar vast met ijs en schiet van ver. Dan doet ze bijna niets.",
    reis: [WILD, "Teleporteer met een <b>ring of dueling</b> naar Ferox Enclave.", "Loop naar het noorden, naar <b>Hunter's End</b>.", "Je komt binnen aan de noordkant. De uitgang is in het zuiden, achter Artio."],
    kit: "wildr", kitNote: "Je hebt <b>Ancient Magicks</b> nodig om haar te bevriezen. Dat lukt altijd als ze nog niet vastzit en je magic-bonus boven de 0 is. Let daar op met d'hide aan. Doe voor de zekerheid je staff aan als je bevriest.",
    klaar: ["Zet je spellbook op <b>Ancient Magicks</b>.", "Drink je ranging potion.", "Zet Protect from Missiles aan."],
    inv: VOL(["Blighted_ancient_ice_sack", "Blighted ancient ice sack", 1, "een stapel, vervangt de runes voor Ice Barrage"], ["Ancient_staff", "Ancient staff", 1, "voor magic-bonus als je bevriest"], RANG(1), BREST(6), BMANTA(11), BKAR(3), STAM(1, "om weg te rennen"), ["Ring_of_dueling", "Ring of dueling", 1, "naar Ferox Enclave"], TAS),
    aanval: [
      {i: "Artio", n: "Klauw", p: "melee", z: "Als ze bij je kan komen.", d: "Zorg dat ze <b>vaststaat in het ijs</b> en sta op afstand. Prayer houdt maar de helft tegen.", s: "15 tot 35"},
      {i: "Artio", n: "Halve manen", p: "missiles", z: "Als ze niet bij je kan.", d: "Protect from Missiles.", s: "tot 17, met prayer 0"},
      {i: "Artio", n: "Witte bol", p: "magic", z: "Er komt een langzame witte bal naar je toe.", d: "Zet <b>Protect from Magic</b> aan tot hij je raakt. Wissel dan terug.", s: "5 tot 50, het meest als je bij een muur staat"},
      {i: "Artio", n: "Berenvallen", z: "Op 66% en 33% brult ze. Er komen rode vallen en ze breekt los.", d: "Loop om de vallen heen en bevries haar opnieuw.", s: "tot 15, en je zit vast"}
    ],
    gevecht: ["Bevries haar meteen met Ice Barrage.", "Ga op afstand staan, niet tegen een muur, en schiet.", "Zie je de witte bol? Even Protect from Magic.", "Bevries haar opnieuw zodra ze loskomt.", "Na het brullen: let op de vallen.", PK],
    fout: ["Met melee vechten.", "Met je rug tegen de muur staan. Dan doet de witte bol 50.", "Te laat opnieuw bevriezen."],
    dropNote: "Kansen en winst zijn voor Artio. Callisto geeft ongeveer drie keer zo vaak iets goeds, maar zit op level 40 waar meer spelers je tegelijk kunnen aanvallen. Daarvoor is de Medium Wilderness Diary genoeg.",
    drops: [["Voidwaker hilt", "1", "1 op 912"], ["Claws of callisto", "1", "1 op 618"], ["Tyrannical ring", "1", "1 op 716"], ["Dragon pickaxe", "1", "1 op 358"], ["Dragon 2h sword", "1", "1 op 358"], ["Rune pickaxe", "1", "1 op 11"], ["Ranarr seed", "3", "1 op 26"], ["Snapdragon seed", "1", "1 op 26"]]
  },
  brutus: {
    met: ["Solo", "Je vecht altijd alleen, in je eigen wei."],
    hp: 58, max: "19 (speciale aanval)", zwak: "Earth spells", bid: ["melee", "Protect from Melee"],
    kort: "Een stier bij Lumbridge, gemaakt voor beginners. Met jouw stats is hij zo dood. Leuk voor de pet en de collection log.",
    reis: ["Teleporteer naar <b>Lumbridge</b>, of met een <b>cowbell amulet</b> meteen naar de wei.", "Loop naar het koeienveld en ga de wei van Brutus in."],
    kit: "whip", kitNote: "Alles is hier goed genoeg. Je hebt geen potions nodig.",
    klaar: ["Zet Protect from Melee aan. Dan doet zijn gewone aanval niets."],
    inv: VOL(...EET(4), ["Cowbell_amulet_%28charged%29", "Cowbell amulet", 1, "roept hem na 8 seconden terug in plaats van 22"], HUIS),
    aanval: [
      {i: "Brutus", n: "Kopstoot", p: "melee", z: "Zijn gewone aanval.", d: "Protect from Melee.", s: "tot 3"},
      {i: "Brutus", n: "Stormloop", z: "Hij roept <b>*growls*</b>.", d: "Stap één vakje opzij. Je kunt hem slaan terwijl hij langsrent.", s: "tot 19, prayer helpt niet"},
      {i: "Brutus", n: "Stampen", z: "Hij roept <b>*snorts*</b> en stampt drie keer voor zich.", d: "Stap opzij, of loop door hem heen naar zijn staart.", s: "tot 19, prayer helpt niet"}
    ],
    gevecht: ["Sla hem gewoon dood.", "Na vier of vijf aanvallen komt een speciale. Stap dan opzij.", "Luid je cowbell amulet voor de volgende."],
    fout: ["Recht voor hem blijven staan als hij gromt of snuift."],
    drops: [["Mooleta", "1", "1 op 30"], ["Cow slippers", "1", "1 op 150"], ["Bottomless milk bucket (empty)", "1", "1 op 38"], ["Raw t-bone steak", "1", "altijd"], ["Cowhide", "1", "1 op 8"]]
  },
  obor: {
    met: ["Solo", "Je vecht altijd alleen, in je eigen kamer."],
    hp: 120, max: "26", zwak: "Ranged en earth spells", bid: ["missiles", "Protect from Missiles"],
    kort: "De baas van de hill giants. Voor elke kist heb je een giant key nodig. Met jouw stats duurt een kill nog geen minuut.",
    reis: ["Dood hill giants tot je een <b>giant key</b> hebt.", "Ga naar <b>Edgeville Dungeon</b> en loop naar de hill giants. De poort is in de westelijke muur.", "Klim de rotsen af om te beginnen."],
    kit: "ranged", kitNote: "De Wiki noemt de <b>blowpipe</b> hier het sterkst, want zijn defence is laag.",
    klaar: ["Zet <b>Protect from Missiles</b> aan voordat je naar beneden klimt."],
    inv: VOL(["Giant_key", "Giant key", 1, "voor de kist, eentje per kill"], RANG(1), PP(1, "ruim genoeg"), ...EET(6), HUIS),
    aanval: [
      {i: "Obor", n: "Knuppel", p: "melee", z: "Als je naast hem staat. Hij kan je omver slaan.", d: "Blijf op afstand.", s: "tot 22"},
      {i: "Fighting_Obor", n: "Rotsblok", p: "missiles", z: "Hij gooit van een afstand.", d: "Protect from Missiles haalt de helft eraf.", s: "tot 26, met prayer 13"}
    ],
    gevecht: ["Schiet hem van een afstand neer.", "Loop naar de andere kant als hij dichtbij komt.", "Open de <b>kist</b> met je giant key. Zonder key krijg je alleen wat hij zelf laat vallen.", "Klik nog een keer op de kist en hij komt terug."],
    fout: ["Zonder key gaan en de kist niet kunnen openen."],
    dropNote: "Dit zit in de kist. Obor laat zelf ook keys vallen, 1 op 16.",
    drops: [["Hill giant club", "1", "1 op 118"], ["Rune kiteshield", "1", "1 op 39"], ["Rune 2h sword", "1", "1 op 39"], ["Rune chainbody", "1", "1 op 39"], ["Law rune", "50 tot 99", "1 op 10"], ["Big bones", "50", "1 op 15"], ["Uncut diamond", "5", "1 op 24"], ["Limpwurt root", "20", "1 op 15"]]
  },
  bryophyta: {
    met: ["Solo", "Je vecht altijd alleen, in je eigen kamer."],
    hp: 115, max: "16", zwak: "Fire spells", bid: ["magic", "Protect from Magic"],
    kort: "De baas van de moss giants. Voor elke kist heb je een mossy key nodig. Ze roept kleine plantjes op die je alleen met een axe kunt doden.",
    reis: ["Dood moss giants tot je een <b>mossy key</b> hebt.", "Ga de <b>Varrock Sewers</b> in en loop naar de moss giants. Je snijdt onderweg een web door.", "Met 51 Agility kun je via Edgeville Dungeon korter lopen.", "De poort is net ten oosten van de moss giants."],
    kit: "bandosw", kitNote: "Een slayer-taak met moss giants maakt de kans op een mossy key twee keer zo groot: 1 op 8. Je whip snijdt meteen het web door.",
    klaar: ["Zet <b>Protect from Magic</b> aan voordat je naar binnen gaat.", "Drink een slok antidote++."],
    inv: VOL(["Mossy_key", "Mossy key", 1, "voor de kist, eentje per kill"], ["Rune_axe", "Rune axe", 1, "voor de plantjes"], AGS("voor de special"), [POT.anti, "Antidote++", 1, "zij kan je vergiftigen"], PP(1, "ruim genoeg"), ...EET(6), HUIS),
    aanval: [
      {i: "Bryophyta", n: "Magic", p: "magic", z: "Haar aanval op afstand.", d: "Protect from Magic houdt alles tegen.", s: "tot 10, met prayer 0"},
      {i: "Fighting_Bryophyta", n: "Klap", p: "melee", z: "Alleen als je naast haar staat.", d: "Ze is snel dood, dus dit kun je hebben.", s: "tot 16"},
      {i: "Growthling", n: "Plantjes", z: "Onder de 75% kunnen er drie komen.", d: "Dood ze met je <b>axe</b>. Tot die tijd kun je Bryophyta niet raken.", s: "weinig"}
    ],
    gevecht: ["Gebruik je special net boven de 75%.", "Komen de plantjes, pak dan je axe en maak ze dood.", "Sla haar daarna af.", "Open de <b>kist</b> met je mossy key. Klik nog een keer op de kist en ze komt terug."],
    fout: ["Geen axe meenemen. In de kamer ligt een bronze axe bij de houtstapel als je hem vergeet.", "Een battleaxe meenemen. Die werkt niet op de plantjes."],
    dropNote: "Dit zit in de kist.",
    drops: [["Bryophyta's essence", "1", "1 op 118"], ["Rune platelegs", "1", "1 op 20"], ["Rune sq shield", "1", "1 op 20"], ["Runite bar", "2", "1 op 20"], ["Adamant platebody", "5", "1 op 39"], ["Death rune", "100", "1 op 24"], ["Law rune", "100", "1 op 20"], ["Uncut diamond", "5", "1 op 30"]]
  },
  amoxliatl: {
    met: ["Solo", "Je vecht altijd alleen, in je eigen kamer."],
    hp: 520, max: "34 (ijspegel)", zwak: "Crush en fire spells", bid: ["magic", "Protect from Magic"],
    kort: "Een ijsgodin in Varlamore. Na elke aanval van haar stap je weg van de ijsplas. Ze is zwak tegen crush, dus je bludgeon is hier heel goed.",
    reis: ["Teleporteer met de <b>pendant of Ates</b> naar de Twilight Temple.", "Loop naar de <b>Tower of Ascension</b> en neem de lift naar de Ruins of Tapoyauik."],
    kit: "bandos", kitNote: "Haar defence is laag. Kies dus gear met veel strength.",
    klaar: ["Drink je super combat potion.", "Zet Protect from Magic en Piety aan."],
    inv: VOL(AGS("voor de special"), SCB(2), PP(8), ...EET(11, 3), HUIS),
    aanval: [
      {i: "Amoxliatl", n: "IJspegels", p: "magic", z: "Er komen pegels uit de grond op jouw vakje. Daarna blijft er een ijsplas liggen.", d: "Protect from Magic aan en <b>twee vakjes opschuiven</b>.", s: "tot 22, in de plas 6 tot 10 per tel"},
      {i: "Unstable_ice", n: "Onstabiel ijs", z: "Je leest: <b>Amoxliatl forms some unstable ice blocks around you.</b>", d: "Sla de blokken <b>binnen 9 seconden</b> kapot met melee. Je slaat ze heel snel.", s: "geen, maar ze healt 16 tot 25 per blok dat overblijft"},
      {i: "Fighting_Amoxliatl", n: "Grote ijspegel", p: "magic", z: "Je leest: <b>Amoxliatl disables your prayers and launches an icicle attack!</b>", d: "Zet <b>meteen</b> Protect from Magic weer aan.", s: "tot 34, met prayer 0"}
    ],
    gevecht: ["Sla haar en loop na elke aanval twee vakjes weg. Zij komt achter je aan.", "Na twee tot vier aanvallen komt een speciale. Ze wisselen elkaar af.", "IJsblokken: eerst kapot slaan, dan verder.", "Prayers uit: meteen weer aan. Vergeet Piety niet.", "Buiten haar kamer vliegen moonlight moths. Met 75 Hunter en een net vul je daarmee je prayer aan."],
    fout: ["In de ijsplas blijven staan.", "Alleen Protect from Magic weer aanzetten en Piety vergeten.", "Zonder melee-wapen komen. Ranged en magic doen niets tegen de ijsblokken."],
    drops: [["Glacial temotli", "1", "1 op 100"], ["Pendant of ates (inert)", "1", "1 op 25"], ["Tooth half of key (moon key)", "1", "1 op 125"], ["Rune platebody", "1", "1 op 58"], ["Rune pickaxe", "1", "1 op 29"], ["Soul rune", "30 tot 45", "1 op 15"], ["Runite ore", "1", "1 op 29"], ["Huasca seed", "1", "1 op 58"]]
  },
  huey: {
    met: ["Solo of groep", "In de open versie vecht je met tot 20 spelers. Dat is de makkelijkste start. Werelden 340 en 517 zijn ervoor bedoeld."],
    hp: "4.050 samen (kop 2.500)", max: "25 (schokgolf)", zwak: "Crush en dragonbane-wapens", bid: ["magic", "Wissel per aanval"],
    kort: "Een enorme slang op een berg in Varlamore. Je slaat eerst haar lijf, dan de kop, dan de staart en dan weer de kop. Per aanval doet ze weinig schade.",
    reis: ["Teleporteer met de <b>pendant of Ates</b> naar Darkfrost.", "Praat in het kamp met <b>Taala</b> als je hier voor het eerst bent.", "Klim langs de kettingen omhoog. Bij de vlag kun je voor 50.000 gp een eigen gevecht starten."],
    kit: "bandos", kitNote: "Je bludgeon is goed: tegen de staart doe je met crush tot 9 schade per klap in plaats van 4. Een <b>dragon hunter lance</b> is het beste wapen voor de rest.",
    klaar: ["Drink je super combat potion.", "Zet Piety aan.", "Ben je met drie of meer? Spreek af wie welke beschermende prayer doet."],
    inv: VOL(AGS("voor de special"), SCB(2), PP(7), ...EET(12, 3), HUIS),
    aanval: [
      {i: "The_Hueycoatl", n: "Bliksem", z: "Er komen lichte tekens op de grond.", d: "Stap eraf. Je hebt ruim 2 seconden.", s: "tot 16"},
      {i: "The_Hueycoatl", n: "Gekleurde veren", z: "Rood is melee, groen is ranged en blauw is magic.", d: "Zet de prayer aan die bij de <b>kleur</b> hoort.", s: "tot 14, met prayer 0 tot 2"},
      {i: "Hueycoatl_tail", n: "Schokgolf van de staart", z: "De staart slaat op de grond en er komt een golf naar je toe.", d: "Loop er <b>schuin doorheen</b> op het juiste moment.", s: "20 tot 25"}
    ],
    gevecht: ["<b>Fase 1:</b> sla de vijf stukken lijf kapot, elk 250 hitpoints. Ze doen niets terug.", "<b>Fase 2:</b> ren omhoog en sla op de kop.", "Met drie of meer spelers: verdeel Protect from Magic, Melee en Missiles gelijk. Dan gaan de vuren aan en doet iedereen 30% meer schade.", "<b>Fase 3:</b> op de helft komt de staart. Houd meer dan 40 hitpoints en ontwijk de golven.", "<b>Fase 4:</b> weer de kop. Nu komen bliksem en golven door elkaar.", "Na 30 seconden begint ze opnieuw. Loop dan terug naar beneden."],
    fout: ["Te laat instappen in de open versie. Na fase 1 telt je schade veel minder.", "Tegen de staart een zwaard gebruiken. Zorg dat crush je hoogste bonus is.", "Onder de 40 hitpoints blijven bij de staart."],
    dropNote: "De winst per uur bovenaan is solo. In een groep krijg je minder per kill.",
    drops: [["Dragon hunter wand", "1", "1 op 105"], ["Tome of earth (empty)", "1", "1 op 90"], ["Hueycoatl hide", "3", "1 op 29"], ["Tooth half of key (moon key)", "1", "1 op 75"], ["Rune scimitar", "tot 20", "1 op 23"], ["Death rune", "tot 450", "1 op 23"], ["Dragon bones", "tot 40", "1 op 23"], ["Torstol seed", "tot 20", "1 op 34"]]
  },
  mimic: {
    met: ["Solo", "Je vecht altijd alleen, in je eigen kamer."],
    hp: 230, max: "23", zwak: "Magic en ranged", bid: ["melee", "Protect from Melee"],
    kort: "Een schatkist die terugbijt. Je kunt hem alleen krijgen uit een casket van een elite of master clue. Win je, dan krijg je een extra worp met kans op 3rd age.",
    reis: ["Zet de Mimic eerst aan: praat met de <b>Strange casket</b> boven in het huis van Watson in Hosidius.", "Daarna kan een casket van een elite of master clue een Mimic zijn.", "Neem die casket mee naar Watson en start het gevecht bij de Strange casket."],
    kit: "ranged", kitNote: "Je blowpipe is snel en je hebt hier genoeg ruimte om op afstand te blijven.",
    klaar: ["Drink je ranging potion.", "Zet Protect from Melee aan."],
    inv: VOL(["Reward_casket_%28elite%29", "Mimic casket", 1, "je toegang"], RANG(1), PP(3), ...EET(13, 2), HUIS),
    aanval: [
      {i: "The_Mimic", n: "Klap", p: "melee", z: "Alleen als je naast hem staat.", d: "Blijf op afstand.", s: "tot 23"},
      {i: "Fighting_The_Mimic", n: "Snoep gooien", z: "Er vliegen zes snoepjes naar je toe.", d: "Stap opzij.", s: "ongeveer 10"},
      {i: "Third_Age_Warrior", n: "Kleine helpers", z: "Uit rood, blauw en groen snoep komen een warrior, mage en ranger.", d: "Negeer ze. Ze geven niets en komen meteen terug als je ze doodt.", s: "weinig"},
      {i: "The_Mimic", n: "Op je staan", z: "Hij stapt bovenop je.", d: "Loop meteen onder hem vandaan. De schade loopt op.", s: "1 tot 6 per tel"}
    ],
    gevecht: ["Schiet van een afstand.", "Stap opzij bij elk snoep.", "Ga nooit onder hem staan.", "Is hij dood? Dan krijg je de inhoud van je clue plus een extra worp."],
    fout: ["De kleine helpers aanvallen.", "Onder hem blijven staan."],
    dropNote: "De kansen zijn voor een casket van een elite clue. Bij master is het iets beter.",
    drops: [["Ring of 3rd age", "1", "1 op 42"], ["Blood rune", "100 tot 500", "1 op 5"], ["Death rune", "120 tot 600", "1 op 5"], ["Grimy ranarr weed", "5 tot 25", "1 op 5"], ["Raw manta ray", "3 tot 15", "1 op 5"], ["3rd age pickaxe", "1", "1 op 5.750"], ["3rd age bow", "1", "1 op 5.750"]]
  },
  zalcano: {
    met: ["Groep", "Met vijf spelers gaat het het best. Wereld 375 en 378 zijn ervoor bedoeld."],
    hp: "1.000, met 300 armour", max: "53", zwak: "Alleen je pickaxe werkt", bid: [null, "Geen, prayer werkt niet"],
    kort: "Een boss zonder wapens. Je mijnt stenen, bewerkt ze, gooit haar armour kapot en hakt dan met je pickaxe op haar in.",
    reis: ["Teleporteer met een <b>teleport crystal</b> naar Prifddinas.", "Het platform naar haar gevangenis is ten westen van de bank in het zuidoosten."],
    kit: "skill", kitNote: "Neem je beste <b>pickaxe</b>. Licht gewicht telt meer dan armour, dus graceful is prima. Varrock armour geeft soms extra stenen.",
    klaar: ["Drink een slok stamina.", "Ga bij de steen in het <b>noordoosten</b> staan. Die gloeit het vaakst als eerste."],
    inv: VOL(["Dragon_pickaxe", "Pickaxe", 1, "de beste die je hebt"], STAM(2, "je loopt veel heen en weer"), ["Teleport_crystal", "Teleport crystal", 1, "terug naar Prifddinas"], ...EET(8)),
    aanval: [
      {i: "Zalcano", n: "Vallende rotsen", z: "Er valt gruis en je ziet een schaduw.", d: "Stap één vakje opzij.", s: "40 of meer"},
      {i: "Zalcano", n: "Oranje bal naar de steen", z: "Ze schiet op de steen die gloeit.", d: "Loop meteen weg bij die steen. Er begint een andere te gloeien.", s: "tot 28"},
      {i: "Fighting_Zalcano", n: "Tekens op de grond", z: "Oranje en blauwe tekens.", d: "Loop om <b>oranje</b> heen. Ga op <b>blauw</b> staan als je gooit: dan doe je ongeveer drie keer zoveel schade.", s: "oranje tot 26"},
      {i: "Golem_%28Zalcano%29", n: "Golem", z: "Ze schiet een rode bal tegen de muur en er komt een golem.", d: "Gooi er stenen naar. Bereikt hij haar, dan krijgt ze 50 armour terug.", s: "geen"}
    ],
    gevecht: ["Mijn <b>tephra</b> bij de steen die gloeit.", "Bewerk hem bij de <b>furnace</b> in het oosten.", "Maak er <b>imbued tephra</b> van bij het altaar in het westen.", "Gooi die naar Zalcano, het liefst vanaf een blauw teken.", "Is haar armour op? Ren naar haar toe en <b>hak met je pickaxe</b>. Ga niet onder haar staan.", "Loop op tijd weg als ze weer opstaat. Haar schokgolf maakt al je tephra kapot.", "Begin opnieuw tot ze dood is."],
    fout: ["Naast de steen blijven staan als ze erop schiet.", "Nieuwe tephra mijnen vlak voor de schokgolf.", "Te lang blijven hakken."],
    dropNote: "Hoe meer je meedoet, hoe meer je krijgt. De winst per uur is met grondstoffen aan.",
    drops: [["Crystal tool seed", "1", "1 op 205, gedeeld door de groep"], ["Zalcano shard", "1", "1 op 750"], ["Crystal shard", "1 tot 3", "altijd"], ["Uncut onyx", "1", "1 op 8.000"], ["Runite ore", "1 tot 31", "1 op 18"], ["Runite bar", "3 tot 27", "1 op 18"], ["Uncut dragonstone", "1 tot 12", "1 op 18"], ["Onyx bolt tips", "1 tot 45", "1 op 18"]]
  }
});
