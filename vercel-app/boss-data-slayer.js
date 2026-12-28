/* ---------- Bosses die je op een slayer-taak mag doen (bron: OSRS Wiki, CC BY-NC-SA 3.0) ---------- */
// Zelfde opbouw als in boss-data.js. Inventory is per boss samen 28 vakjes.
Object.assign(POT, {
  af: "Extended_antifire" + tabs4(4), stam: "Stamina_potion" + tabs4(4)
});
const DRAMEN = ["Dramen_staff", "Dramen staff", 1, "voor de fairy ring"], LEEG = n => ["", "Leeg", n, "ruimte voor je drops"];
const AGS = w => ["Armadyl_godsword", "Armadyl godsword", 1, w];
const RSWITCH = [["Armadyl_d%27hide_body", "Armadyl d'hide body", 1, "ranged-switch"], ["Armadyl_chaps", "Armadyl chaps", 1, "ranged-switch"], ["Ava%27s_accumulator", "Ava's accumulator", 1, "ranged-switch"]];
const GWD = kant => ["Teleporteer naar <b>Trollheim</b> en loop naar het noorden, naar de ingang van de God Wars Dungeon. De eerste keer heb je een <b>rope</b> nodig.", kant, "Bij de kamer heb je <b>40 kills</b> nodig van dezelfde kant. Een <b>ecumenical key</b> slaat dat over."];

Object.assign(GIDS, {
  araxxor: {
    met: ["Solo", "Je vecht alleen, op je eigen slayer-taak."],
    hp: "1.020", max: "38 (ontploffende spin: 70)", zwak: "Crush", bid: ["melee", "Protect from Melee"],
    kort: "Een grote spin met negen eieren om zich heen. Uit elk ei komt een kleine spin met een eigen truc. Onder de 255 hitpoints wordt hij sneller en moet je elke klap ontwijken.",
    reis: ["Snelst: een <b>spider cave teleport</b>.", "Anders: fairy ring <b>ALQ</b> of je ectophial, en dan naar het zuiden over het bruggetje.", "Je hebt een araxyte-taak nodig."],
    kit: "bandos", kitNote: "Je <b>abyssal bludgeon</b> is hier heel goed, want hij is zwak tegen crush. Met crush raak je de kleine spinnen ook altijd vol.",
    klaar: ["Drink je <b>anti-venom</b> en super combat potion.", "Zet Protect from Melee en Piety aan.", "Kijk naar het ei in het <b>zuidoosten</b>. De kleur vertelt welke speciale aanval hij dit hele gevecht doet."],
    inv: [["Toxic_blowpipe", "Toxic blowpipe", 1, "voor de witte spinnen"], AGS("voor de special"), [POT.scb, "Super combat potion", 2, "meer schade"], [POT.venom, "Anti-venom+", 2, "bijna alles hier geeft venom"], [POT.ppot, "Prayer potion", 8, "je bidt het hele gevecht"], ["Manta_ray", "Manta ray", 9, "je gewone eten"], [KAR, "Cooked karambwan", 3, "eet je snel achter een manta ray aan"], ["Spider_cave_teleport", "Spider cave teleport", 1, "terug voor de volgende trip"], HUIS],
    aanval: [
      {i: "Araxxor", n: "Gewone aanvallen", p: "melee", z: "Hij slaat met melee als je naast hem staat. Sta je verder weg, dan gebruikt hij ranged of magic.", d: "Blijf <b>naast hem</b> staan met Protect from Melee aan.", s: "tot 38, met prayer tot 5"},
      {i: "Acidic_Araxyte", n: "Groen ei: gifspin", z: "Schiet met ranged en laat gif achter als hij doodgaat.", d: "Sla hem dood en stap weg van het gif. Is het eerste ei <b>groen</b>, dan rolt Araxxor steeds een gifbal: stap uit de baan.", s: "tot 15, gifbal ongeveer 18"},
      {i: "Mirrorback_Araxyte", n: "Wit ei: spiegelspin", z: "Stuurt een deel van je schade terug naar jou.", d: "Schiet hem dood met je <b>blowpipe</b>. Met melee krijg je de helft van je eigen klap terug. Is het eerste ei <b>wit</b>, dan spuugt Araxxor gif om je heen.", s: "10% van wat je op Araxxor doet"},
      {i: "Ruptura_Araxyte", n: "Rood ei: ontploffende spin", z: "Loopt naar je toe en ontploft.", d: "Lok hem <b>naar Araxxor</b> en loop dan weg. De knal doet Araxxor tot 80 schade. Is het eerste ei <b>rood</b>, dan druipt er gif van je af: blijf lopen tot het stopt.", s: "70 als je eronder staat, 7 op twee vakjes afstand"},
      {i: "Araxxor_%28enraged%29", n: "Onder 255: woede", p: "melee", z: "Hij krijst en valt sneller aan. Voor elke klap roept hij <b>Skree!</b>", d: "Stap bij <b>Skree!</b> meteen twee vakjes opzij of één vakje naar achteren. Sla dan weer. Ga niet in het gif staan.", s: "tot 38, plus gif"}
    ],
    gevecht: ["Gebruik eerst je special en sla dan door met je bludgeon.", "Na drie aanvallen komt het eerste ei uit, in het zuidoosten. Daarna steeds één na zes aanvallen, met de klok mee.", "<b>Rood:</b> lok hem onder Araxxor. <b>Wit:</b> blowpipe. <b>Groen:</b> sla dood.", "Na elke zes aanvallen komt zijn speciale aanval. Dat is steeds dezelfde.", "Zorg dat je <b>vol leven</b> hebt voordat hij onder de 255 komt.", "Woede: slaan, stappen bij Skree, weer slaan. Gebruik steeds een vakje zonder gif.", "Kies na de kill <b>Harvest</b>. Hij komt pas terug als je dat hebt gedaan, dus eet en drink eerst."],
    fout: ["In het gif blijven staan. Dat doet steeds meer schade.", "De witte spin met melee slaan.", "Op <b>Destroy</b> klikken bij het lijk. Dan krijg je geen drops, alleen meer kans op de pet.", "In de woedefase blijven staan om nog één keer te slaan."],
    dropNote: "Van de drie noxious-delen maak je een noxious halberd. Je krijgt 1.708 Slayer-xp per kill.",
    drops: [["Araxyte fang", "1", "1 op 600"], ["Noxious blade", "1", "1 op 200"], ["Noxious point", "1", "1 op 200"], ["Noxious pommel", "1", "1 op 200"], ["Rune kiteshield", "2", "1 op 14"], ["Rune platelegs", "2", "1 op 14"], ["Dragon mace", "2", "1 op 19"], ["Runite ore", "12", "1 op 58"]]
  },
  thermy: {
    met: ["Solo", "Je doet hem alleen, op je eigen slayer-taak. Is de kamer bezet, kies dan een andere wereld."],
    hp: 240, max: "8, elke 1,2 seconde", zwak: "Magic, vooral air spells", bid: [null, "Geen, prayer werkt niet"],
    kort: "Een makkelijke boss met snelle kills. Hij slaat niet hard, maar wel heel vaak, en geen enkele prayer houdt dat tegen. Sta daarom steeds onder hem.",
    reis: ["Fairy ring <b>BKP</b> en dan naar het noordoosten.", "Of een <b>ring of dueling</b> naar Castle Wars en dan naar het zuidwesten.", "Loop in de dungeon naar het noordwesten en kruip door de <b>crevice</b>.", "Je hebt een smoke devil-taak nodig."],
    kit: "tankb", kitNote: "Zijn aanval rolt tegen je <b>magic defence</b>. Daarom is d'hide hier beter dan Bandos. Je <b>slayer helmet</b> is verplicht, een facemask mag ook.",
    klaar: ["Kijk of je <b>slayer helmet</b> op staat.", "Drink je super combat potion en zet Piety aan.", "Zet <b>auto retaliate</b> uit."],
    inv: [AGS("voor de special"), [POT.scb, "Super combat potion", 2, "meer schade"], [POT.rest, "Super restore", 9, "voor Piety"], ["Manta_ray", "Manta ray", 12, "je gewone eten"], DRAMEN, HUIS, LEEG(2)],
    aanval: [
      {i: "Thermonuclear_smoke_devil", n: "Rookwolk", z: "Zijn enige aanval. Hij schiet elke 1,2 seconde, tot 8 vakjes ver.", d: "Sla en loop meteen <b>onder hem</b>. Daar kan hij je niet raken. Zo krijg je maar één aanval per klap van jou, dus ongeveer de helft van de schade.", s: "tot 8, prayer helpt niet"},
      {i: "Smoke_devil", n: "Rook in de kamer", z: "De lucht zelf doet pijn.", d: "Houd je slayer helmet of facemask op, ook als je van gear wisselt.", s: "schade en lagere stats"}
    ],
    gevecht: ["Loop naar binnen en gebruik je special.", "Sla één keer en klik dan op een vakje onder hem.", "Stap eruit, sla weer en ga terug onder hem. Houd dat ritme vast.", "Makkelijker ritme: klik op de <b>ashes</b> van je vorige kill die onder hem liggen, en dan weer op hem.", "Na 9 seconden is hij terug."],
    fout: ["Prayer potions verspillen aan een beschermende prayer. Die werkt hier niet.", "Ervoor blijven staan en doorslaan. Dan gaat je eten hard.", "Je helm afzetten."],
    dropNote: "Hij geeft 240 Slayer-xp per kill.",
    drops: [["Occult necklace", "1", "1 op 350"], ["Smoke battlestaff", "1", "1 op 512"], ["Dragon chainbody", "1", "1 op 2.000"], ["Smoke rune", "100", "1 op 11"], ["Soul rune", "100", "1 op 13"], ["Rune chainbody", "1", "1 op 27"], ["Sanfew serum(4)", "2", "1 op 36"], ["Magic logs", "20", "1 op 54"]]
  },
  shellbane: {
    met: ["Solo", "Je vecht alleen, op je eigen slayer-taak."],
    hp: 400, max: "30 (wegduwen), wervelwind 70", zwak: "Melee", bid: ["melee", "Protect from Melee"],
    kort: "De boss-versie van gryphons. Met een tortugan shield en Protect from Melee doet zijn gewone aanval niets. De drie speciale aanvallen kun je bijna helemaal ontwijken door te blijven stappen.",
    reis: ["Fairy ring <b>CJQ</b> en dan naar het noorden, naar de grot midden op The Great Conch.", "Een charter ship naar The Great Conch kan ook.", "Je hebt een gryphon-taak nodig."],
    kit: "gryphon", kitNote: "De <b>tortugan shield</b> gaat in je <b>cape-slot</b>, dus je kunt er gewoon een dragonfire shield bij dragen. Je krijgt hem bij de quest Troubled Tortugans. Draag je samen <b>40 kg</b> of meer, dan kun je zijn duw stoppen. Je gewicht staat in het scherm met je equipment stats. Kijk met een lege inventory, want die telt daar ook mee.",
    klaar: ["Kijk of je <b>tortugan shield</b> aan staat.", "Drink je super combat potion.", "Zet Protect from Melee en Piety aan."],
    inv: [AGS("voor de special"), [POT.scb, "Super combat potion", 2, "meer schade"], [POT.ppot, "Prayer potion", 6, "je bidt het hele gevecht"], ["Manta_ray", "Manta ray", 14, "je gewone eten"], [KAR, "Cooked karambwan", 2, "eet je snel achter een manta ray aan"], DRAMEN, HUIS, LEEG(1)],
    aanval: [
      {i: "Shellbane_gryphon", n: "Gewone aanvallen", p: "melee", z: "Vooral melee, soms ranged.", d: "Laat Protect from Melee aan staan. Zonder tortugan shield gaat hij dwars door je prayer heen.", s: "tot 22, met prayer en shield 0 van melee"},
      {i: "Fighting_Shellbane_gryphon", n: "Wegduwen", z: "Hij gooit je naar achteren.", d: "Draag je 40 kg of meer, dan is hij even verdoofd. Klik dan <b>meteen op hem</b>: je duwt hem terug en krijgt een gratis klap.", s: "tot 30"},
      {i: "Shellbane_gryphon", n: "Oranje spuug", z: "Er vliegt een oranje bal naar je toe.", d: "Stap <b>één vakje</b> opzij. Geraakt? Trek snel al je gear uit, dan stopt de schade.", s: "6 keer 3 tot 12"},
      {i: "Shellbane_gryphon", n: "Wervelwinden", z: "Je leest: <b>The gryphon aggressively flaps its wings...</b> Er komen er tot vijf, steeds op jouw plek.", d: "Stap na <b>elke klap</b> één vakje op. Dan stapelen ze niet. Blijf daarna uit de buurt tot ze ontploffen.", s: "20 tot 24 los, tot 70 als er vijf op elkaar staan"}
    ],
    gevecht: ["Gebruik je special en sla door.", "Stap na elke klap één vakje opzij. Zo ontwijk je het spuug en de gestapelde wervelwinden.", "Duwt hij je? Klik meteen op hem.", "Eet niet vlak voor een duw, want dan ben je te laat om terug te slaan.", "Na 12 seconden is hij terug."],
    fout: ["Je tortugan shield vergeten.", "Op één plek blijven staan tijdens de wervelwinden.", "Een zware set aantrekken en dan toch niet terugklikken bij de duw."],
    dropNote: "Je krijgt 400 Slayer-xp en twee gewone drops per kill. De kansen hieronder zijn per kill.",
    drops: [["Belle's folly (tarnished)", "1", "1 op 75"], ["Rune claws", "1", "1 op 7"], ["Rune scimitar", "1", "1 op 8"], ["Adamant cannonball", "35 tot 50", "1 op 8"], ["Rune cannonball", "20 tot 30", "1 op 11"]]
  },
  kbd: {
    met: ["Solo", "Er kunnen anderen in dezelfde kamer staan. Voor 50.000 gp heb je je eigen kamer."],
    hp: 240, max: "65 (vuur zonder bescherming)", zwak: "Dragonbane-wapens en water spells", bid: ["melee", "Protect from Melee"],
    kort: "Een draak met drie koppen. Met een dragonfire shield en antifire is hij goed te doen. De weg ernaartoe is het gevaarlijkste stuk, want die gaat door level 42 Wilderness.",
    reis: ["<b>Neem alleen mee wat je kwijt mag raken.</b> Als je onderweg doodgaat, houd je maar 3 items.", "Teleporteer met een <b>burning amulet</b> naar de Lava Maze.", "Loop naar het westen en dan langs het hek naar het noorden. Ga door de poort en klim de ladder af.", "Trek aan de <b>lever</b>. Zijn kamer zelf is geen Wilderness."],
    kit: "schild", kitNote: "Je bludgeon past hier niet, want je hebt een schild nodig. Een gewone <b>anti-dragon shield</b> is goedkoop en werkt ook. Laat dure Bandos thuis. Op een black dragon-taak doe je je slayer helmet op.",
    klaar: ["Drink je <b>antifire</b>, antidote++ en super combat potion.", "Zet Protect from Melee aan voordat je aan de lever trekt.", "Zet Piety aan zodra je bij hem staat."],
    inv: [[POT.af, "Extended antifire", 2, "samen met je schild tegen het vuur"], [POT.anti, "Antidote++", 1, "zijn groene vuur geeft gif"], [POT.scb, "Super combat potion", 2, "meer schade"], [POT.rest, "Super restore", 6, "voor prayer, en zijn witte vuur verlaagt je stats"], ["Manta_ray", "Manta ray", 12, "je gewone eten"], [KAR, "Cooked karambwan", 2, "eet je snel achter een manta ray aan"], ["Burning_amulet", "Burning amulet", 1, "naar de Lava Maze"], HUIS, LEEG(1)],
    aanval: [
      {i: "King_Black_Dragon", n: "Beet", p: "melee", z: "Alleen als je naast hem staat, 1 op de 3 aanvallen.", d: "Blijf <b>naast hem</b> met Protect from Melee. De beet doet dan niets en hij gebruikt minder vaak vuur.", s: "tot 25, met prayer 0"},
      {i: "King_Black_Dragon_-_Fiery_breath", n: "Gewoon vuur", z: "Rode vuurbal.", d: "Je schild en antifire houden dit tegen.", s: "tot 65 zonder bescherming"},
      {i: "King_Black_Dragon_-_Toxic_breath", n: "Groen vuur", z: "Groene bal.", d: "Je antidote++ houdt het gif tegen.", s: "tot 50 zonder bescherming, kan vergiftigen"},
      {i: "King_Black_Dragon_-_Shocking_breath", n: "Schokkend vuur", z: "Je stats gaan omlaag.", d: "Drink een dosis super restore als het te veel wordt.", s: "tot 50 zonder bescherming, 2 levels van al je stats"},
      {i: "King_Black_Dragon_-_Icy_breath", n: "IJzig vuur", z: "Je staat 6 seconden vast.", d: "Sla gewoon door. Je staat toch al naast hem.", s: "tot 50 zonder bescherming"}
    ],
    gevecht: ["Loop meteen naar hem toe en ga naast hem staan.", "Sla door met Protect from Melee en Piety aan.", "Eet als je onder de 50 hitpoints komt.", "Drink op tijd nieuwe antifire.", "Raap de bones en hides op. Na ongeveer 10 seconden is hij terug.", "Weg? Gebruik je <b>teleport in zijn kamer</b>. Dan hoef je niet meer door de Wilderness."],
    fout: ["Dure gear meenemen door de Wilderness.", "Op afstand gaan staan. Dan gebruikt hij alleen nog vuur.", "Je antifire laten aflopen."],
    drops: [["Dragon bones", "1", "altijd"], ["Black dragonhide", "2", "altijd"], ["Yew logs", "150", "1 op 13"], ["Runite limbs", "1", "1 op 32"], ["Dragon med helm", "1", "1 op 128"], ["Dragon pickaxe", "1", "1 op 1.000"], ["Draconic visage", "1", "1 op 5.000"]]
  },
  kq: {
    met: ["Solo", "Er kunnen anderen in dezelfde kamer staan, dus kies een rustige wereld."],
    hp: "2x 255", max: "31", zwak: "Fase 1: melee. Fase 2: ranged", bid: ["magic", "Protect from Magic"],
    kort: "Twee fases. Op de grond houdt ze magic en ranged goed tegen, dus sla je met melee. Daarna krijgt ze vleugels en houdt ze melee tegen, dus schiet je. Haar magic en ranged raken altijd.",
    reis: ["Fairy ring <b>BIQ</b> zet je vlak bij de ingang van de Kalphite Lair.", "Gebruik een <b>rope</b> op het gat. Dieper in de grot heb je nog een rope nodig. Met de Hard Desert Diary blijven ze hangen.", "Loop de tunnels door met Protect from Melee aan. De soldiers en guardians kunnen je vergiftigen.", "Vul je hitpoints en prayer aan vóór het laatste gat."],
    kit: "bandos", kit2: "ranged", kitNote: "Begin met je bludgeon en wissel in fase 2 naar je blowpipe. Haar defence is hoog, dus doe haar het liefst <b>op een kalphite-taak</b>. Je slayer helmet maakt hier het meeste verschil.",
    klaar: ["Drink je antidote++ al voor de tunnels.", "Drink vlak voor het laatste gat je super combat potion en ranging potion.", "Zet Protect from Magic en Piety aan."],
    inv: [["Rope", "Rope", 2, "voor de twee gaten"], ["Toxic_blowpipe", "Toxic blowpipe", 1, "voor fase 2"], ...RSWITCH, AGS("voor de special in fase 1"), [POT.scb, "Super combat potion", 1, "meer schade in fase 1"], [POT.rang, "Ranging potion", 1, "meer schade in fase 2"], [POT.anti, "Antidote++", 1, "tegen de soldiers en guardians"], [POT.ppot, "Prayer potion", 6, "haar ranged kost je ook prayer"], ["Manta_ray", "Manta ray", 8, "je gewone eten"], [KAR, "Cooked karambwan", 2, "eet je snel achter een manta ray aan"], DRAMEN, HUIS],
    aanval: [
      {i: "Kalphite_Queen", n: "Fase 1: op de grond", p: "magic", z: "Naast haar slaat ze de helft van de tijd met melee. De rest is magic of ranged.", d: "Houd Protect from Magic aan en blijf <b>naast haar</b>. Haar melee kan missen, haar magic en ranged niet.", s: "tot 31"},
      {i: "Kalphite_Queen_2nd_form", n: "Fase 2: met vleugels", p: "magic", z: "Haar schild breekt open en ze vliegt.", d: "Loop <b>meteen onder haar</b>, wissel naar ranged en val dan aan. Laat Protect from Magic aan staan.", s: "tot 31"},
      {i: "Kalphite_Worker", n: "Workers", z: "Uit de cocons in de kamer kunnen workers komen.", d: "Laat ze lopen en sla door op de Queen. Na een tijdje verdwijnen ze.", s: "weinig"}
    ],
    gevecht: ["Ren naar haar toe en gebruik je special.", "Sla door met je bludgeon.", "Eet als je onder de <b>31 hitpoints</b> dreigt te komen. Ga daarvoor onder haar staan, daar raakt ze je niet.", "Is haar eerste vorm op? Loop onder haar, eet je vol en wissel naar ranged.", "Schiet haar neer. Je hebt 20 minuten, anders gaat ze terug naar fase 1.", "Na 30 seconden is ze terug."],
    fout: ["In fase 2 met melee blijven slaan.", "Onder de 31 hitpoints komen zonder te eten.", "Maar één rope meenemen."],
    drops: [["Dragon chainbody", "1", "1 op 128"], ["Dragon 2h sword", "1", "1 op 256"], ["Dragon pickaxe", "1", "1 op 400"], ["Battlestaff", "10", "1 op 25"], ["Runite bar", "3", "1 op 25"], ["Death rune", "150", "1 op 21"], ["Magic logs", "60", "1 op 32"], ["Grimy torstol", "25", "1 op 63"]]
  },
  dks: {
    met: ["Solo", "Er kunnen anderen in de kamer staan. Op een dagannoth-taak heb je een aparte slayer-kamer."],
    hp: "3x 255", max: "50 (Prime)", zwak: "Rex: magic. Prime: ranged. Supreme: melee", bid: ["magic", "Protect from Magic"],
    kort: "Drie koningen met elk een eigen stijl. Alle drie tegelijk is zwaar. Begin daarom met <b>alleen Rex</b>: die zet je vast en schiet je veilig dood met je trident.",
    reis: ["Ga naar <b>Waterbirth Island</b>, met een portal in je huis of met de boot van Jarvald in Rellekka.", "Voor de deuren in de dungeon heb je een <b>pet rock</b> en een <b>rune thrownaxe</b> nodig. Met 85 Agility sla je dat stuk over.", "Loop door naar de onderste verdieping. Dat is ver, dus neem stamina mee.", "Klik met rechts op de laatste ladder en kies <b>Slayer</b> als je een dagannoth-taak hebt."],
    kit: "rex", kitNote: "Dit is de outfit voor Rex. Zijn magic defence is zo laag dat je trident ook met Bandos aan raakt. Die armour beschermt je tegen de spinolyps in het water. Wil je ze alle drie doen, neem dan ook je blowpipe en bludgeon mee.",
    klaar: ["Laad je trident op.", "Vul bij de laatste ladder je hitpoints, prayer en run energy aan.", "Drink je antidote++ en magic potion.", "Zet <b>Protect from Magic</b> aan voordat je naar beneden gaat."],
    inv: [["Pet_rock", "Pet rock", 1, "voor de deur"], ["Rune_thrownaxe", "Rune thrownaxe", 1, "voor de volgende deur"], [POT.stam, "Stamina potion", 2, "het is een lange weg"], [POT.anti, "Antidote++", 1, "tegen de spinolyps"], [POT.mage, "Magic potion", 1, "meer schade op Rex"], [POT.ppot, "Prayer potion", 6, "vooral voor de start"], ["Manta_ray", "Manta ray", 12, "je gewone eten"], [KAR, "Cooked karambwan", 2, "eet je snel achter een manta ray aan"], HUIS, LEEG(1)],
    aanval: [
      {i: "Dagannoth_Rex", n: "Rex", p: "melee", z: "Slaat alleen met melee en ziet je pas op 5 vakjes.", d: "Val aan met <b>magic</b> vanaf de oostmuur. Hij loopt daar vast en kan je niet raken.", s: "tot 26"},
      {i: "Dagannoth_Prime", n: "Prime", p: "magic", z: "Schiet met magic, vanaf 7 vakjes.", d: "Zodra hij jou aanvalt, gaat <b>Protect from Magic</b> altijd voor. Val aan met <b>ranged</b>.", s: "tot 50"},
      {i: "Dagannoth_Supreme", n: "Supreme", p: "missiles", z: "Schiet met ranged, vanaf 7 vakjes.", d: "Val aan met <b>melee</b>. Blijf uit zijn buurt als je alleen Rex doet.", s: "tot 30"},
      {i: "Spinolyp", n: "Spinolyps", z: "Ze schieten vanuit het water.", d: "Niet te vermijden, maar ze raken weinig. Je antidote++ houdt het gif tegen.", s: "weinig, kan vergiftigen en prayer kosten"}
    ],
    gevecht: ["Ga de ladder af met Protect from Magic aan. Vallen Prime of Supreme je aan? Klim terug en probeer opnieuw.", "Is het rustig, loop dan langs de <b>zuidkant</b> naar de <b>oostmuur</b>.", "Val Rex aan met je trident en laat hem vastlopen achter de rand.", "Blijf daar staan. Na 90 seconden is hij terug.", "Gaat dat goed? Dan kun je vanaf de noordkant ook <b>Prime</b> doen, met ranged en Protect from Magic. Supreme komt als laatste, met melee."],
    fout: ["Naar beneden gaan zonder Protect from Magic.", "Door het midden lopen. Dan vallen er meteen twee of drie aan.", "Je pet rock of rune thrownaxe vergeten.", "De drops van Prime ophalen terwijl Supreme leeft."],
    dropNote: "Rex laat de berserker ring vallen, Prime de seers ring en Supreme de archers ring. De winst per uur bovenaan is voor alleen Rex.",
    drops: [["Berserker ring", "1", "1 op 128, Rex"], ["Warrior ring", "1", "1 op 128, Rex"], ["Dragon axe", "1", "1 op 128, alle drie"], ["Seers ring", "1", "1 op 128, Prime"], ["Mud battlestaff", "1", "1 op 128, Prime"], ["Archers ring", "1", "1 op 128, Supreme"], ["Dagannoth bones", "1", "altijd"]]
  },
  kree: {
    met: ["Groep", "Solo is zwaar, want hij raakt iedereen en slaat hard. Met een paar man gaat het sneller."],
    hp: 255, max: "69", zwak: "Ranged en magic. Melee raakt hem niet", bid: ["missiles", "Protect from Missiles"],
    kort: "De vliegende generaal van Armadyl. Hij valt heel snel aan en kan tot 69 raken met ranged. Protect from Missiles gaat dus nooit uit zolang hij leeft.",
    reis: GWD("Voor de kant van <b>Armadyl</b> heb je een <b>crossbow met mith grapple</b> en 70 Ranged nodig."),
    kit: "ranged", kitNote: "Je Armadyl d'hide zorgt ook dat de andere aviansies je met rust laten. Met je blowpipe kan het, maar het gaat langzaam: zijn defence is heel hoog. De Wiki raadt <b>black chinchompas</b> of een <b>Bow of Faerdhinen</b> aan. Op een aviansie-taak telt je slayer helmet (i).",
    klaar: ["Zet je spellbook op <b>Ancient Magicks</b>, voor Blood Barrage.", "Drink je ranging potion.", "Zet <b>Protect from Missiles</b> aan voordat je de deur opent."],
    inv: [["Rune_crossbow", "Rune crossbow", 1, "om over te steken"], ["Mith_grapple", "Mith grapple", 1, "om over te steken"], ["Ecumenical_key", "Ecumenical key", 1, "slaat de 40 kills over"], [POT.rang, "Ranging potion", 2, "meer schade"], [POT.brew, "Saradomin brew", 6, "healt veel per vakje"], [POT.rest, "Super restore", 9, "na 3 slokken brew steeds 1 slok restore"], ["Rune_pouch", "Rune pouch", 1, "runes voor Blood Barrage"], ["Ancient_staff", "Ancient staff", 1, "voor Blood Barrage op de bewakers"], ["Bones_to_peaches_%28tablet%29", "Bones to peaches", 1, "maakt eten van de bones"], ["Manta_ray", "Manta ray", 4, "je gewone eten"], HUIS],
    aanval: [
      {i: "Kree%27arra", n: "Grijze tornado", p: "missiles", z: "Ranged, op iedereen in de kamer.", d: "Laat Protect from Missiles <b>altijd</b> aan.", s: "tot 69"},
      {i: "Fighting_Kree%27arra", n: "Blauwe tornado", z: "Magic, maar hij rolt tegen je ranged defence.", d: "Niet te blokken als je tegen ranged bidt. Loop na elk schot <b>onder hem</b>, dan valt hij minder vaak aan.", s: "tot 21"},
      {i: "Flight_Kilisa", n: "Kilisa", p: "melee", z: "Slaat met melee.", d: "De gevaarlijkste bewaker. Dood haar <b>als eerste</b> zodra Kree dood is.", s: "tot 15"},
      {i: "Wingman_Skree", n: "Skree", p: "magic", z: "Magic.", d: "Mist vaak. Laat hem staan tot Kree dood is.", s: "tot 16"},
      {i: "Flockleader_Geerin", n: "Geerin", p: "missiles", z: "Ranged.", d: "Doet niets zolang Protect from Missiles aan staat.", s: "tot 25"}
    ],
    gevecht: ["Ga naar binnen met Protect from Missiles aan en ga in de hoek in het <b>zuidwesten</b> staan. In een hoek word je niet weggeduwd.", "Val Kree aan. Hij moet jou als doel hebben, anders komt hij ook nog met melee.", "Schiet, stap onder hem, stap eruit en schiet weer.", "Is hij dood? Heal met <b>Blood Barrage</b> op de bewakers.", "Maak peaches van de bones en raap je eten op.", "Na 90 seconden is hij terug."],
    fout: ["Protect from Missiles uitzetten terwijl hij leeft.", "Je crossbow of mith grapple vergeten.", "Zonder key eerst 40 kills halen op je taak. Die kills gaan van je taak af."],
    dropNote: "De winst per uur bovenaan is met topgear. Met een blowpipe verdien je veel minder.",
    drops: [["Armadyl helmet", "1", "1 op 381"], ["Armadyl chestplate", "1", "1 op 381"], ["Armadyl chainskirt", "1", "1 op 381"], ["Armadyl hilt", "1", "1 op 508"], ["Black d'hide body", "1", "1 op 16"], ["Rune crossbow", "1", "1 op 16"], ["Runite bolts", "20 tot 25", "1 op 16"], ["Yew seed", "1", "1 op 127"]]
  },
  kril: {
    met: ["Solo of groep", "Solo kan, het best op je greater demon-taak. In een groep krijgt één speler zijn klappen."],
    hp: 255, max: "49 (door je prayer heen)", zwak: "Demonbane-wapens", bid: ["melee", "Protect from Melee"],
    kort: "De generaal van Zamorak. Hij slaat hard met melee en soms met magic. Af en toe roept hij YARRRRRRR en slaat hij dwars door je Protect from Melee heen. Houd je hitpoints dus hoog.",
    reis: GWD("Voor de kant van <b>Zamorak</b> heb je 70 Hitpoints nodig. Het is daar donker, dat is alleen hoe het eruitziet."),
    kit: "tankb", kitNote: "Je bidt tegen melee, dus je d'hide moet zijn <b>magic</b> opvangen. Heb je een <b>Arclight</b> of <b>Emberlight</b>, gebruik die dan, want hij is een demon. Het veiligst is een <b>scorching bow</b>: de special zet hem 12 seconden vast. Op je taak doe je je slayer helmet op.",
    klaar: ["Doe iets van <b>Zamorak</b> aan of in je inventory, dan laten de volgelingen je met rust.", "Drink je antidote++ en super combat potion.", "Zet Protect from Melee en Piety aan."],
    inv: [AGS("voor de special"), [POT.scb, "Super combat potion", 2, "meer schade"], [POT.rest, "Super restore", 7, "zijn speciale klap halveert je prayer"], [POT.anti, "Antidote++", 1, "zijn klap geeft gif vanaf 16"], ["Rune_pouch", "Rune pouch", 1, "runes voor Blood Barrage"], ["Ancient_staff", "Ancient staff", 1, "voor Blood Barrage op de bewakers"], ["Manta_ray", "Manta ray", 10, "je gewone eten"], [KAR, "Cooked karambwan", 3, "eet je snel achter een manta ray aan"], ["", "Iets van Zamorak", 1, "tegen agressieve volgelingen"], HUIS],
    aanval: [
      {i: "K%27ril_Tsutsaroth", n: "Zwaarden", p: "melee", z: "2 op de 3 aanvallen.", d: "Protect from Melee houdt de schade tegen. Hij kan je dan nog wel vergiftigen.", s: "tot 46"},
      {i: "Fighting_K%27ril_Tsutsaroth", n: "Magic", z: "Hij heft beide zwaarden en slaat ze neer.", d: "Niet te blokken als je tegen melee bidt. Je d'hide laat hem vaker missen.", s: "10 tot 30"},
      {i: "K%27ril_Tsutsaroth", n: "YARRRRRRR!", z: "Hij roept dit en slaat door Protect from Melee heen.", d: "Blijf <b>boven de 50 hitpoints</b>. Drink daarna meteen een restore.", s: "35 tot 49, en je halve prayer"},
      {i: "Balfrug_Kreeyath", n: "Balfrug", p: "magic", z: "Zwarte demon met magic.", d: "Dood hem na K'ril met Protect from Magic aan.", s: "tot 16"},
      {i: "Zakl%27n_Gritch", n: "Zakl'n", p: "missiles", z: "Gooit met ranged.", d: "Doet van de drie de meeste schade. Bid tegen hem als hij jou aanvalt.", s: "tot 21"},
      {i: "Tstanon_Karlak", n: "Tstanon", p: "melee", z: "Slaat met melee.", d: "Dood hem als laatste.", s: "tot 15"}
    ],
    gevecht: ["Ga naar binnen met Protect from Melee aan en val K'ril aan. Laat de bewakers staan.", "Eet zodra je onder de 50 hitpoints komt.", "Riep hij YARRRRRRR? Drink een restore en zet je prayers weer aan als ze uit zijn.", "Is hij dood? Lok Tstanon op Zakl'n en heal met <b>Blood Barrage</b> op allebei.", "Dood dan de rest en raap restores op.", "Na 90 seconden is hij terug."],
    fout: ["Onder de 50 hitpoints blijven staan.", "Bones to peaches meenemen. Hier vallen ashes, geen bones.", "Vergeten dat Protect from Melee het gif niet tegenhoudt."],
    dropNote: "De winst per uur bovenaan is met goede gear.",
    drops: [["Staff of the dead", "1", "1 op 508"], ["Zamorakian spear", "1", "1 op 127"], ["Steam battlestaff", "1", "1 op 127"], ["Zamorak hilt", "1", "1 op 508"], ["Rune platelegs", "1", "1 op 18"], ["Grimy lantadyme", "10", "1 op 16"], ["Death rune", "120 tot 125", "1 op 16"], ["Super restore(3)", "3", "1 op 16"]]
  },
  skotizo: {
    met: ["Solo", "Je vecht altijd alleen, in je eigen kamer."],
    hp: 450, max: "38", zwak: "Arclight, Emberlight", bid: ["melee", "Protect from Melee"],
    kort: "De demon onder de Catacombs. Voor elke kill lever je een dark totem in. Tijdens het gevecht gaan er altaren aan die hem beschermen. Zet je die uit, dan is hij niet zo moeilijk.",
    reis: ["Maak een <b>dark totem</b> van de drie stukken. Die vallen van monsters in de Catacombs.", "<b>Xeric's talisman</b> naar Xeric's Heart en dan het standbeeld in.", "Gebruik je totem op het <b>altaar</b> in het midden van de Catacombs."],
    kit: "tankb", kitNote: "Je bidt tegen melee, dus je d'hide vangt zijn <b>magic</b> op. Een <b>Arclight</b> is hier veruit het best: die zet een altaar in één klap uit en doet extra schade. Zonder Arclight schiet je de altaren kapot met je blowpipe. Op een taak doe je je slayer helmet op.",
    klaar: ["Drink je super combat potion.", "Zet Protect from Melee en Piety aan.", "Zet run aan. Je moet straks naar de altaren rennen."],
    inv: [["Dark_totem", "Dark totem", 1, "je toegang, eentje per kill"], ["Toxic_blowpipe", "Toxic blowpipe", 1, "voor de altaren"], AGS("voor de special"), [POT.scb, "Super combat potion", 1, "meer schade"], [POT.ppot, "Prayer potion", 4, "je bidt het hele gevecht"], ["Manta_ray", "Manta ray", 14, "je gewone eten"], [KAR, "Cooked karambwan", 4, "eet je snel achter een manta ray aan"], HUIS, LEEG(1)],
    aanval: [
      {i: "Skotizo", n: "Klappen", p: "melee", z: "Hij slaat vooral met melee als je naast hem staat.", d: "Houd <b>Protect from Melee</b> aan zolang je naast hem vecht.", s: "tot 38"},
      {i: "Fighting_Skotizo", n: "Magic", p: "magic", z: "Vooral als je van hem wegloopt.", d: "Zet <b>Protect from Magic</b> aan als je naar een altaar rent. Wissel terug voordat je weer naast hem staat.", s: "tot 38"},
      {i: "Awakened_Altar", n: "Altaren", z: "Er gaat een altaar aan in het noorden, oosten, zuiden of westen.", d: "Maak het <b>meteen</b> kapot. Het blijft dan minstens een minuut uit.", s: "elk altaar: 25% minder schade van jou. Met vier doe je niets meer"},
      {i: "Reanimated_demon_spawn", n: "Kleine demons", p: "melee", z: "Bij een derde van zijn hitpoints roept hij er drie op.", d: "Negeer ze en sla door op Skotizo. Protect from Melee houdt ze tegen.", s: "weinig"}
    ],
    gevecht: ["Gebruik meteen je special en sla door.", "Gaat er een altaar aan? Protect from Magic, erheen, kapot maken en terug.", "Wissel op tijd terug naar Protect from Melee.", "Is hij bijna dood? Sla dan door en laat het altaar staan.", "Negeer de kleine demons."],
    fout: ["Alle vier de altaren aan laten staan. Zonder Arclight doe je dan geen schade meer.", "Protect from Magic aan laten als je weer naast hem staat.", "De kleine demons doden. Hij kan gewoon nieuwe oproepen."],
    dropNote: "Je krijgt altijd een hard clue en minstens één ancient shard. Met drie shards maak je van een Darklight een Arclight.",
    drops: [["Clue scroll (hard)", "1", "altijd"], ["Clue scroll (elite)", "1", "1 op 5"], ["Onyx bolt tips", "40", "1 op 14"], ["Runite bar", "20", "1 op 14"], ["Battlestaff", "25", "1 op 14"], ["Mahogany plank", "150", "1 op 14"], ["Grimy torstol", "20", "1 op 14"], ["Uncut onyx", "1", "1 op 1.000"]]
  },
  titans: {
    met: ["Met zijn tweeën", "De boss is gemaakt voor twee spelers. Alleen kan ook, maar dan duurt een kill veel langer. Met zijn tweeën verdeel je de drops naar schade."],
    hp: "2x 600", max: "30 per vlaag", zwak: "Melee dichtbij, ranged op afstand", bid: ["melee", "Protect from Melee"],
    kort: "Twee reuzen: Branda met vuur en Eldric met ijs. Dichtbij sla je, op afstand schiet je en met spells ruim je hun hulpjes op. Alleen <b>Branda</b> telt voor je fire giant-taak.",
    reis: ["Fairy ring <b>AIQ</b> en dan naar het noorden, naar de Asgarnian Ice Dungeon.", "Met 60 Agility pak je de <b>tunnel</b> ten westen van de ladder.", "Anders loop je naar het noorden langs de pirates en dan naar het westen.", "Zoek je iemand? Werelden 324, 328, 567 en 573 zijn voor de Royal Titans."],
    kit: "bandos", kit2: "ranged", kitNote: "Neem ook een staff en robes mee. Met <b>+70 magic attack</b> dood je hun hulpjes altijd in één keer. Op je fire giant-taak doe je je slayer helmet op.",
    klaar: ["Zet je spellbook op <b>Standard</b>, voor Fire Blast en Water Blast of sterker.", "Drink je super combat potion en ranging potion.", "Zet Protect from Melee aan."],
    inv: [["Toxic_blowpipe", "Toxic blowpipe", 1, "als ze op afstand staan"], ...RSWITCH, ["Mystic_fire_staff", "Mystic fire staff", 1, "voor de spells, geeft fire runes"], ["Dagon%27hai_robe_top", "Dagon'hai robe top", 1, "meer magic attack"], ["Dagon%27hai_robe_bottom", "Dagon'hai robe bottom", 1, "meer magic attack"], ["Rune_pouch", "Rune pouch", 1, "air, death en blood runes"], ["Water_rune", "Water runes", 1, "voor Water Blast of Water Wave"], [POT.scb, "Super combat potion", 1, "meer schade"], [POT.rang, "Ranging potion", 1, "meer schade"], [POT.ppot, "Prayer potion", 4, "je bidt het hele gevecht"], ["Manta_ray", "Manta ray", 9, "je gewone eten"], [KAR, "Cooked karambwan", 2, "eet je snel achter een manta ray aan"], DRAMEN, HUIS],
    aanval: [
      {i: "Branda_the_Fire_Queen", n: "Stamp", p: "melee", z: "Een reus staat dichtbij en stampt op de drie rijen voor zich.", d: "Protect from Melee houdt dit tegen. Sla nu met <b>melee</b>.", s: "tot 26"},
      {i: "Eldric_the_Ice_King", n: "Muren van vuur en ijs", z: "Er komt een rij vlammen of ijspegels op de grond.", d: "Stap van de rij af. Sluit hij je in? <b>Water</b> dooft vuur en <b>vuur</b> smelt ijs.", s: "tot 12"},
      {i: "Fire_elemental_%28Royal_Titans%29", n: "Hulpjes van vuur", z: "Drie kleine vuurwezens lopen naar je toe.", d: "Cast <b>Water Blast</b> of sterker. Eén spell raakt ze alle drie als ze bij elkaar staan.", s: "8 tot 10 per stuk als ze ontploffen"},
      {i: "Ice_elemental_%28Royal_Titans%29", n: "Hulpjes van ijs", z: "Drie kleine ijswezens.", d: "Cast <b>Fire Blast</b> of sterker.", s: "8 tot 10 per stuk als ze ontploffen"},
      {i: "Fighting_Royal_Titans", n: "Fase 2: de hele kamer", z: "Beide reuzen laden op. Eén vakje op de grond licht op.", d: "Ga op dat <b>veilige vakje</b> staan. Er komen drie vlagen. Schiet ondertussen met je blowpipe, want ranged raakt nu veel beter.", s: "tot 30 per vlaag"}
    ],
    gevecht: ["Ren naar binnen en sla meteen op Eldric of Branda.", "Lopen ze weg? Wissel naar <b>ranged</b>. Je accuracy is dan zes keer zo hoog.", "Ruim de hulpjes op met de juiste spell.", "Komt er één dichtbij? Wissel weer naar melee.", "Bij 210 hitpoints van een van de twee begint <b>fase 2</b>. Ze staan dan allebei vast op het veld.", "Maak ze <b>even ver</b> kapot en dood ze kort na elkaar. Blijft er één over, dan gaat zijn stamp door je prayer heen.", "Kies daarna wie je loot: Branda of Eldric."],
    fout: ["De hulpjes laten staan. Hun schade telt snel op.", "Eén reus doden terwijl de andere nog veel hitpoints heeft.", "In fase 2 op de plek staan waar een reus neerkomt. Dat kost 15 tot 30."],
    dropNote: "Kansen als je alle schade zelf doet. De Mystic vigour-scroll van Branda en de Deadeye-scroll van Eldric (allebei 1 op 75) geven je een sterkere prayer.",
    drops: [["Fire element staff crown", "1", "1 op 75, Branda"], ["Ice element staff crown", "1", "1 op 75, Eldric"], ["Mystic fire staff", "4", "1 op 14, Branda"], ["Mystic water staff", "4", "1 op 14, Eldric"], ["Rune pickaxe", "2", "1 op 14, Branda"], ["Coal", "280 tot 320", "1 op 14, allebei"]]
  },
  jad: {
    met: ["Solo", "Je vecht altijd alleen. Doodgaan is veilig: je houdt al je spullen."],
    hp: 250, max: "97", zwak: "Ranged en water spells", bid: ["magic", "Wissel per aanval"],
    kort: "Eerst 62 rondes met monsters en dan Jad. Je krijgt er een fire cape voor. Op je TzHaar-taak vraagt de slayer master of je hem in plaats van gewone TzHaar wilt doen. Eén kill is dan je hele taak.",
    reis: ["Fairy ring <b>BLP</b> en dan naar het noorden. De minigame teleport naar <b>TzHaar Fight Pit</b> kan ook.", "Ga de Fight Cave in, in de buitenste ring van Mor Ul Rek.", "Kies bij je slayer master voor <b>TzTok-Jad</b> voordat je begint. Dan telt je slayer helmet (i) de hele run."],
    kit: "ranged", kitNote: "Je <b>blowpipe</b> is hier heel goed, tegen alles. Neem genoeg darts en scales mee, want bijvullen kan niet. Op je taak doe je je <b>slayer helmet (i)</b> op.",
    klaar: ["Laad je blowpipe vol.", "Zet <b>auto retaliate</b> uit, zodat je op je plek blijft.", "Zet hotkeys op je prayer en inventory.", "Let in <b>ronde 3</b> op waar de Tz-Kek van level 45 komt. Daar komt straks ook Jad."],
    inv: [[POT.rang, "Ranging potion", 2, "meer schade"], [POT.brew, "Saradomin brew", 5, "je eten voor de zware rondes"], [POT.rest, "Super restore", 6, "na 3 slokken brew steeds 1 slok restore"], [POT.ppot, "Prayer potion", 13, "vanaf ronde 31 bid je bijna altijd"], ["Rune_pouch", "Rune pouch", 1, "runes voor blood spells"], ["Ancient_staff", "Ancient staff", 1, "healen met blood spells"]],
    aanval: [
      {i: "TzTok-Jad_magic_attack", n: "Jad: magic", p: "magic", z: "Hij gaat <b>rechtop</b> staan en je hoort hem inademen.", d: "Zet meteen Protect from Magic aan, nog voor de vuurbal.", s: "tot 95"},
      {i: "TzTok-Jad", n: "Jad: ranged", p: "missiles", z: "Hij <b>slaat zijn voorpoten op de grond</b>.", d: "Zet meteen Protect from Missiles aan. Het geluid komt pas na de klap, dus kijk naar zijn poten.", s: "tot 97"},
      {i: "Yt-HurKot", n: "Jad: vier healers", z: "Ze komen rond de helft van zijn hitpoints en healen hem.", d: "Raak ze <b>alle vier één keer</b>, dan komen ze naar jou. Bidden tegen Jad gaat altijd voor.", s: "tot 14"},
      {i: "Ket-Zek_%281%29", n: "Ket-Zek (360)", p: "magic", z: "Grote mager, vanaf ronde 31.", d: "Zolang er een leeft, staat <b>Protect from Magic</b> aan.", s: "tot 54"},
      {i: "Tok-Xil_%281%29", n: "Tok-Xil (90)", p: "missiles", z: "Schiet met ranged, vanaf ronde 7.", d: "Bid tegen hem, behalve als er een Ket-Zek is. Dood hem dan snel.", s: "tot 13"},
      {i: "Yt-MejKot_%281%29", n: "Yt-MejKot (180)", p: "melee", z: "Slaat met melee, vanaf ronde 15.", d: "Laat hem vastlopen achter een rots en doe hem als een van de laatste.", s: "tot 31"}
    ],
    gevecht: ["Sta bij <b>Italy Rock</b>, de rots aan de oostkant. Daar lopen de melee-monsters op vast.", "Dood in deze volgorde: <b>Tz-Kih</b> (22, kost prayer), <b>Tok-Xil</b> (90), <b>Ket-Zek</b> (360), <b>Yt-MejKot</b> (180), <b>Tz-Kek</b> (45).", "Heal met blood spells op monsters die vastzitten.", "Pauze nodig? Klik <b>één keer</b> op uitloggen. Je gaat eruit na de ronde. Doe dat op ronde 61 en niet op 62.", "Jad komt op de plek van de <b>oranje</b> Ket-Zek uit ronde 62. Blijf op afstand, want zijn melee kun je niet zien aankomen.", "Kijk alleen naar zijn poten. Eerst je prayer, dan pas eten of schieten.", "Healers: raak ze alle vier en schiet daarna Jad dood."],
    fout: ["Schrikken en eten in plaats van je prayer wisselen.", "Eén healer vergeten. Die healt Jad weer vol en dan komen er vier nieuwe.", "Naast Jad gaan staan.", "Twee keer op uitloggen klikken. Dan moet je de ronde opnieuw doen."],
    dropNote: "Op je taak krijg je ongeveer 37.000 Slayer-xp voor de hele run. De kans op de pet is dan 1 op 100 in plaats van 1 op 200. Ga je dood of ga je weg, dan stopt je taak.",
    drops: [["Fire cape", "1", "altijd"], ["Tokkul", "8.032", "altijd"], ["TzRek-Jad (pet)", "1", "1 op 200, op je taak 1 op 100"]]
  },
  zuk: {
    met: ["Solo", "Je vecht altijd alleen."],
    hp: "1.200", max: "148", zwak: "Ranged en water spells", bid: [null, "Tegen Zuk werkt niets"],
    kort: "Het zwaarste gevecht van TzHaar: 68 rondes in de Inferno en dan Zuk. <b>Als slayer-taak kan het pas als je Zuk al een keer hebt verslagen.</b> Zie dit dus als doel voor later.",
    reis: ["Je moet Jad hebben verslagen. Geef één keer een <b>fire cape</b> aan TzHaar-Ket-Keh in Mor Ul Rek.", "Daarna mag je zo vaak naar binnen als je wilt.", "Heb je Zuk al eens gedood? Dan kun je hem kiezen als je een TzHaar-taak krijgt."],
    kit: "ranged", kitNote: "Met alleen je blowpipe red je het niet: die schiet 5 tot 7 vakjes ver en vanuit de hoeken heb je er 8 nodig. Je hebt er een <b>Bow of Faerdhinen</b>, <b>Armadyl crossbow</b> of <b>twisted bow</b> bij nodig.",
    klaar: ["Zet je spellbook op <b>Ancient Magicks</b>, voor Ice Barrage en Blood Barrage.", "Laad al je wapens vol.", "Oefen eerst de Fight Cave tot die makkelijk gaat."],
    inv: [["Bow_of_Faerdhinen", "Bow of Faerdhinen", 1, "voor Zuk en Jad, of een andere ver schietende boog"], ["Rune_pouch", "Rune pouch", 1, "runes voor Ice en Blood Barrage"], ["Ancient_staff", "Ancient staff", 1, "voor de barrages"], [POT.brew, "Saradomin brew", 9, "je eten"], [POT.rest, "Super restore", 12, "prayer en je stats na brews"], ["Bastion_potion%284%29", "Bastion potion", 3, "meer schade en defence"], [POT.stam, "Stamina potion", 1, "voor het gevecht met Zuk"]],
    aanval: [
      {i: "Jal-Nib", n: "Nibblers", z: "Drie of zes kleintjes per ronde. Ze vreten de drie pilaren op.", d: "Begin elke ronde met <b>Ice Barrage</b> op hen. Zonder pilaren heb je geen dekking.", s: "tot 4"},
      {i: "Jal-Ak", n: "Blob", z: "Hij kijkt welke prayer je aan hebt en valt aan met de andere.", d: "Wissel je prayer nadat hij heeft gekeken: van magic naar missiles, of andersom.", s: "tot 29"},
      {i: "Jal-Xil", n: "Ranger", p: "missiles", z: "Ranged, vanaf ronde 18.", d: "Protect from Missiles en één tegelijk achter de pilaar vandaan lokken.", s: "tot 46"},
      {i: "Jal-Zek", n: "Mager", p: "magic", z: "Magic, vanaf ronde 35. Maakt dode monsters weer levend.", d: "Protect from Magic. Hij is gevaarlijker dan de ranger.", s: "tot 70"},
      {i: "JalTok-Jad", n: "Ronde 67 en 68: Jads", z: "Eerst één en dan drie tegelijk, die om de beurt aanvallen.", d: "Zelfde truc als bij Jad. Bidden gaat altijd voor op schieten.", s: "tot 113"},
      {i: "TzKal-Zuk", n: "Ronde 69: Zuk", z: "Hij schiet elke 6 seconden. Er schuift een schild heen en weer.", d: "Blijf <b>altijd achter het schild</b>, het liefst in het midden of iets ervoor in de looprichting. Eén schot kan je doden.", s: "tot 148, prayer helpt niet"}
    ],
    gevecht: ["Bevries elke ronde eerst de nibblers.", "Gebruik de pilaren, zodat je steeds maar één monster tegelijk ziet.", "Heal met Blood Barrage.", "<b>Zuk:</b> loop met het schild mee en schiet alleen als je veilig staat.", "Er komen een mager en een ranger bij. Raak ze snel, want ze maken het schild kapot.", "Bij <b>480</b> hitpoints komt er een Jad. Tag hem en bid goed.", "Stop rond de <b>300</b> tot de volgende mager en ranger weg zijn. Onder de <b>240</b> komen er vier healers en schiet Zuk sneller. Raak alle vier de healers en maak hem dan af."],
    fout: ["Eén schot extra willen doen en achter het schild vandaan lopen.", "De nibblers vergeten en je pilaren kwijtraken.", "Zuk onder de 240 schieten terwijl er nog een mager en ranger leven."],
    dropNote: "Op je taak krijg je ongeveer 125.000 Slayer-xp. Ga je dood, dan stopt je taak en begin je weer bij ronde 1.",
    drops: [["Infernal cape", "1", "altijd"]]
  }
});
