/* ---------- Bosses: volledige uitleg per boss (bron: OSRS Wiki, CC BY-NC-SA 3.0) ---------- */
// Inventory: [plaatje, naam, aantal vakjes, waarom]. Per boss samen 28 vakjes.
// Aanval: {i: plaatje, n: naam, p: prayer (magic/missiles/melee), z: hoe je het herkent, d: wat je doet, s: schade}
const tabs4 = n => `%28${n}%29`;
const POT = {
  ppot: "Prayer_potion" + tabs4(4), rest: "Super_restore" + tabs4(4), rang: "Ranging_potion" + tabs4(4), scb: "Super_combat_potion" + tabs4(4), mage: "Magic_potion" + tabs4(4),
  saf: "Super_antifire_potion" + tabs4(4), venom: "Anti-venom%2B" + tabs4(4), anti: "Antidote%2B%2B" + tabs4(4), brew: "Saradomin_brew" + tabs4(4)
};
const HUIS = ["Teleport_to_house_%28tablet%29", "Teleport to house", 1, "noodteleport, ook om bij te vullen in je huis"];
const KAR = "Cooked_karambwan", TRI = "Trident_of_the_Seas_%28full%29";

const GIDS = {
  vorkath: {
    met: ["Solo", "Je vecht altijd alleen, in je eigen kamer."],
    hp: 750, max: "120 (de bom)", zwak: "Stab en ranged", bid: ["magic", "Protect from Magic"],
    kort: "Vorkath doet steeds zes gewone aanvallen en dan één speciale. De twee speciale aanvallen wisselen elkaar af, dus je weet altijd wat er komt.",
    reis: ["Teleporteer naar <b>Rellekka</b>, bijvoorbeeld via je huis.", "Loop naar de haven en praat met <b>Torfinn</b> op de derde steiger rechts.", "Hij vaart je naar Ungael. Vorkath ligt daar te slapen."],
    kit: "ranged", kitNote: "Draag geen slayer helmet als je geen blue dragon-taak hebt. Een <b>salve amulet (i)</b> of <b>(ei)</b> is hier dan beter, want Vorkath is undead. Zonder de (i) werkt hij niet voor ranged.",
    klaar: ["Zet je spellbook op <b>Standard</b>.", "Zet <b>Crumble Undead</b> als autocast op je slayer's staff.", "Zet Protect from Magic en Eagle Eye in je <b>quick prayers</b>.", "Drink je super antifire, anti-venom en ranging potion.", "Zet <b>run</b> en <b>auto retaliate</b> uit."],
    inv: [["Slayer%27s_staff", "Slayer's staff", 1, "voor Crumble Undead"], ["Rune_pouch", "Rune pouch", 1, "chaos, dust en law runes"], [POT.saf, "Super antifire", 1, "met een blowpipe heb je geen shield, dus dit is verplicht"], [POT.venom, "Anti-venom+", 1, "zijn groene vuur geeft venom"], [POT.rang, "Ranging potion", 1, "meer schade"], [POT.ppot, "Prayer potion", 3, "je bidt het hele gevecht"], ["Manta_ray", "Manta ray", 12, "je gewone eten"], [KAR, "Cooked karambwan", 7, "eet je snel achter een manta ray aan"], HUIS],
    aanval: [
      {i: "Vorkath_magic_attack", n: "Gewone aanvallen", p: "magic", z: "Magic, ranged en melee door elkaar.", d: "Je kunt hier niet op reageren. Laat Protect from Magic aan staan en eet op tijd.", s: "tot 32"},
      {i: "Vorkath_dragonfire_attack", n: "Vuurbal omhoog", z: "Hij schiet een vuurbal recht de lucht in.", d: "Loop meteen <b>2 vakjes</b> weg. Eén vakje is niet genoeg: dan krijg je nog de helft.", s: "80 tot 120"},
      {i: "Vorkath_prayer_disabling_attack", n: "Roze vuur", z: "Een roze vuurbal. Je prayers gaan allemaal uit.", d: "Zet je quick prayers direct weer aan.", s: "vuur"},
      {i: "Vorkath_venom_dragonfire_attack", n: "Groen vuur", z: "Een groene vuurbal.", d: "Zorg dat je anti-venom werkt.", s: "vuur en venom"},
      {i: "Vorkath_acid_pool_attack", n: "Speciaal 1: gif en vuur", z: "Overal komen gifplassen en hij spuugt snel achter elkaar vuur.", d: "Loop heen en weer over een lijn van minstens 5 schone vakjes. <b>Blijf nooit staan.</b> De lijn direct bij de ingang is meestal schoon. Draai om vóór je het einde bereikt.", s: "25 tot 41 per vuurbal, 10 per plas"},
      {i: "Vorkath_zombified_ice_attack", n: "Speciaal 2: ijs en spawn", z: "Je zit vast in het ijs en er loopt een spawn naar je toe.", d: "Stop met aanvallen en cast <b>Crumble Undead</b> op de spawn. Die is in één keer dood. Vorkath kan nu toch geen schade krijgen.", s: "tot 60"}
    ],
    gevecht: ["Maak Vorkath wakker en ga op afstand staan.", "Val aan en tel zijn aanvallen mee. Na de zesde komt een speciale.", "Kijk na elke aanval of er een vuurbal omhoog gaat.", "Speciaal: loop door het gif, of dood de spawn.", "Na elke speciale begint hij opnieuw met zes gewone aanvallen. Onthoud welke je net had, want de volgende is de andere.", "Eet als je onder de 60 hitpoints komt.", "Raap na de kill de bones en hides op. Vul bij in je huis als je minder dan 8 stuks eten hebt."],
    fout: ["Blijven schieten na de zesde aanval. Hij is dan al immuun en je bent te laat met Crumble Undead.", "Maar één vakje weglopen bij de vuurbal omhoog.", "Stilstaan tijdens het gif om te eten.", "Vergeten dat je super antifire is uitgewerkt."],
    drops: [["Superior dragon bones", "2", "altijd"], ["Blue dragonhide", "2", "altijd"], ["Dragon bolts (unf)", "50 tot 100", "1 op 19"], ["Rune kiteshield", "2 of 3", "1 op 30"], ["Skeletal visage", "1", "1 op 5.000"]]
  },
  zulrah: {
    met: ["Solo", "Je vecht altijd alleen, in je eigen kamer."],
    hp: 500, max: "41", zwak: "Hangt af van de kleur", bid: ["missiles", "Wissel per kleur"],
    kort: "Zulrah duikt steeds onder en komt terug in een andere kleur en op een andere plek. Dat gaat altijd in één van vier vaste volgordes. Ken je de volgorde, dan weet je alles vooraf.",
    reis: ["Snelst: een <b>Zul-andra teleport</b>. Die zet je naast de steiger.", "Goedkoper: fairy ring <b>BJS</b>. Daar heb je 76 Agility voor nodig, een boost mag.", "Stap in de boot naast de priestess. Die brengt je naar Zulrah."],
    kit: "trident", kit2: "ranged", kitNote: "Begin in je magic-outfit. Neem de stukken van je ranged-outfit mee in je inventory en wissel als Zulrah <b>blauw</b> wordt.",
    klaar: ["Laad je trident en blowpipe op.", "Drink anti-venom, magic potion en ranging potion.", "Doe je <b>ring of recoil</b> om. Die doodt de slangetjes voor je.", "Draai je camera naar het <b>zuiden</b>. De kaartjes hieronder kloppen dan met je scherm."],
    inv: [["Toxic_blowpipe", "Toxic blowpipe", 1, "voor de blauwe vorm"], ["Armadyl_d%27hide_body", "Armadyl d'hide body", 1, "ranged-switch"], ["Armadyl_chaps", "Armadyl chaps", 1, "ranged-switch"], ["Ava%27s_accumulator", "Ava's accumulator", 1, "ranged-switch"], ["Ring_of_recoil", "Ring of recoil", 1, "reserve, ze gaan op"], [POT.venom, "Anti-venom+", 1, "elke aanval kan venom geven"], [POT.rang, "Ranging potion", 1, "meer schade"], [POT.mage, "Magic potion", 1, "meer schade"], [POT.ppot, "Prayer potion", 3, "je bidt het hele gevecht"], ["Manta_ray", "Manta ray", 10, "je gewone eten"], [KAR, "Cooked karambwan", 5, "eet je snel achter een manta ray aan"], ["Zul-andra_teleport", "Zul-andra teleport", 1, "terug voor de volgende kill"], HUIS],
    aanval: [
      {i: "Zulrah_%28serpentine%29", n: "Groen", p: "missiles", z: "Hij schiet met ranged.", d: "Val aan met <b>magic</b>. Zet Protect from Missiles aan.", s: "tot 41"},
      {i: "Zulrah_%28tanzanite%29", n: "Blauw", p: "magic", z: "Hij gebruikt vooral magic en soms ranged.", d: "Val aan met <b>ranged</b>. Zet Protect from Magic aan.", s: "tot 41"},
      {i: "Zulrah_%28magma%29", n: "Rood", z: "Hij staart een paar seconden naar jouw plek en slaat dan met zijn staart.", d: "Val aan met <b>magic</b>. Loop weg zodra hij staart. Prayer helpt niet.", s: "20 tot 30 en je bent even verdoofd"},
      {i: "Zulrah_%28serpentine%29", n: "Jad-fase", p: "missiles", z: "Groen, maar hij wisselt na elke aanval tussen ranged en magic.", d: "Wissel je prayer zodra je zijn schot ziet: zie je een <b>groen</b> schot, zet dan magic aan. Zie je een <b>rood</b> schot, zet dan missiles aan. Stop met aanvallen als je het nog leert.", s: "tot 41"},
      {i: "Snakeling", n: "Slangetjes", z: "Hij schiet witte ballen. Daar komen slangetjes uit.", d: "Ze hebben 1 hitpoint. Je ring of recoil doodt ze. Houd je prayer op Zulrah.", s: "tot 15"},
      {i: "Venom_cloud", n: "Gifwolken", z: "Donkergroene ballen maken wolken van 3 bij 3.", d: "Ga er niet in staan. Moet je erdoor, ren dan in één keer.", s: "loopt snel op"}
    ],
    gevecht: ["Zulrah begint altijd groen in het midden en doet eerst niets naar jou. Schiet meteen.", "Kijk wat de <b>tweede fase</b> is. Dan weet je de volgorde, zie hierboven.", "Loop bij elke duik alvast naar je volgende plek.", "Wissel dan je outfit en je prayer.", "Probeer hem binnen de eerste ronde te doden. Daarna kan de volgorde afwijken.", "Is hij dood, blijf dan nog even bidden. Zijn laatste schot kan je nog raken."],
    fout: ["Pas gaan lopen als hij al boven water is.", "In de verkeerde outfit schieten: rood is bijna immuun voor ranged en blauw voor magic.", "Je prayer op de slangetjes zetten in plaats van op Zulrah.", "Vergeten een nieuwe ring of recoil om te doen."],
    extra: "zulrah",
    drops: [["Zulrah's scales", "100 tot 299", "altijd"], ["Zul-andra teleport", "4", "1 op 17"], ["Tanzanite fang", "1", "1 op 1.024"], ["Magic fang", "1", "1 op 1.024"], ["Serpentine visage", "1", "1 op 1.024"], ["Uncut onyx", "1", "1 op 1.024"]]
  },
  moons: {
    met: ["Solo", "Er kunnen anderen in dezelfde kamer staan, maar ieder doet zijn eigen gevecht. Samen gaat het dus niet sneller."],
    hp: "3 keer 500", max: "32 per serie", zwak: "Per maan anders", bid: [null, "Prayer blokkeert niets"],
    kort: "Je doodt drie manen en opent dan één kist. Eten en potions maak je daar gratis. Bidden tegen schade werkt niet: het draait om op de juiste plek staan.",
    reis: ["Neem de <b>quetzal</b> naar Cam Torum en loop daarbinnen helemaal naar het noorden.", "Of gebruik een <b>calcified moth</b>. Die zet je bij de ingang.", "Ga naar binnen in <b>Neypotzli</b>. Vanuit de eerste zaal lopen gangen naar elke maan."],
    kit: "whip", kitNote: "Kies armour met veel <b>slash-defence</b>. Je bludgeon, whip en Blue Moon spear gaan alle drie mee: elke maan heeft een andere zwakke plek.",
    klaar: ["Pak bij het kamp uit de supply crates: vials, pestle and mortar, rope en een net.", "Pluk <b>moonlight grubs</b>, maal ze fijn en doe ze in een vial met water. Maak 2 tot 8 moonlight potions.", "Vang <b>moss lizards</b> met een rope, of vis bream. Kook ze op het fornuis.", "Kies op het fornuis <b>Make-cuppa</b>. Dan is je run energy weer vol.", "Drink een moonlight potion en zet Piety aan."],
    inv: [["Blue_Moon_spear", "Blue Moon spear", 1, "stab, voor Eclipse Moon"], ["Abyssal_bludgeon", "Abyssal bludgeon", 1, "crush, voor Blue Moon"], ["Armadyl_godsword", "Armadyl godsword", 1, "harde klappen in de klonen-fase"], ["Dragon_defender", "Dragon defender", 1, "naast je whip, als je er een hebt"], ["Moonlight_potion%284%29", "Moonlight potion", 5, "prayer en combat boost in één, daar maken"], ["Cooked_moss_lizard", "Cooked moss lizard", 18, "gratis eten, daar maken"], HUIS],
    aanval: [
      {i: "Eyatlalli%27s_glyph", n: "Het lichtende teken", z: "Eén van de acht tekens op de grond licht op.", d: "Ga op dat teken staan en <b>loop mee</b>. Na twee aanvallen van de maan schuift het één plek door met de klok mee.", s: "van 1 naar 16 per tick als je ernaast staat"},
      {i: "Eclipse_Moon", n: "Eclipse: draaiend schild", z: "Er komt een schild en de maan schiet lichtstralen.", d: "Loop <b>achter het schild</b> mee, één hele ronde. Gewoon lopen is snel genoeg.", s: "weinig, maar je mist daarna vaker"},
      {i: "Eclipse_Moon", n: "Eclipse: klonen", z: "Je staat vast in het midden en er komen klonen om je heen.", d: "Klik steeds richting de nieuwe kloon, 15 keer. Je blokt en slaat dan automatisch terug. Houd hier je <b>godsword</b> vast.", s: "per gemiste kloon"},
      {i: "Blue_Moon", n: "Blue: bevroren wapen", z: "Je wapen zit in een blok ijs.", d: "Sla het blok met de <b>blauwe gloed</b> kapot met je vuisten. Sla twee keer en stap dan weg voor de ijspunten.", s: "tot 28 als het niet lukt"},
      {i: "Blue_Moon", n: "Blue: sneeuwstorm", z: "Twee vuurkorven gaan uit.", d: "Ren naar beide korven en <b>steek ze aan</b>. Ontwijk de tornado's. Doe je dit niet, dan geneest ze tot 100.", s: "licht"},
      {i: "Blood_Moon", n: "Blood: bloedregen", z: "Ze verdwijnt en er vallen plassen bloed.", d: "Blijf van de plassen af. Zij geneest van elke klap die jij krijgt.", s: "tot 9"},
      {i: "Blood_jaguar", n: "Blood: jaguars", z: "Er komen acht jaguars. Eén teken licht op.", d: "Ga op dat teken staan en <b>sla de jaguar</b> om te genezen. Stap opzij als er bloed onder je komt en stap dan terug.", s: "tot 9 per beet"}
    ],
    gevecht: ["Maak eerst eten en potions.", "<b>Eclipse Moon</b>: val aan met je spear, op stab.", "<b>Blue Moon</b>: val aan met je bludgeon.", "<b>Blood Moon</b>: val aan met je whip. Dit is de moeilijkste, want ze geneest van jouw schade. Doe je beste armour aan.", "Na elke maan word je naar een kamp gebracht. Vul daar weer bij.", "Loop naar de <b>Ancient Shrine</b> en open de kist.", "Je eten en potions blijven alleen goed zolang je binnen bent. Doe dus meerdere rondes achter elkaar."],
    fout: ["Blijven staan als het teken doorschuift.", "Prayer potions meenemen. Moonlight potions zijn beter en gratis.", "Eén wapen gebruiken voor alle drie de manen.", "Te weinig verdediging bij Blood Moon."],
    drops: [["Blood Moon tassets", "1", "1 op 224"], ["Dual macuahuitl", "1", "1 op 224"], ["Blood Moon chestplate", "1", "1 op 224"], ["Blue Moon tassets", "1", "1 op 224"], ["Eclipse Moon tassets", "1", "1 op 224"]], dropNote: "Deze kans geldt als je alle drie de manen hebt gedood voordat je de kist opent."
  },
  kraken: {
    met: ["Solo", "Je doet hem alleen. Is de kamer bezet, wissel dan van wereld of betaal 25.000 gp voor je eigen kamer."],
    hp: 255, max: "28", zwak: "Magic", bid: [null, "Prayer blokkeert niets"],
    kort: "De rustigste boss van je lijst. Je maakt hem wakker, valt aan met je trident en eet af en toe. Je hebt wel een cave kraken-taak nodig.",
    reis: ["Fairy ring <b>AKQ</b>.", "Loop naar het westen en ga <b>Kraken Cove</b> in.", "Loop in de grot naar het westen. De boss zit helemaal achterin.", "Is het druk? Voor 25.000 gp krijg je een eigen kamer."],
    kit: "trident", kitNote: "Je slayer helmet (i) geeft hier 15% meer schade, want je bent altijd op een taak.",
    klaar: ["Laad je trident op.", "Zet <b>auto retaliate</b> uit. Anders sla je straks de tentakels.", "Zet Mystic Might of Augury aan als je sneller wilt doden. Dat hoeft niet."],
    inv: [["Fishing_explosive", "Fishing explosive", 1, "stapelt, 60 gp per stuk bij een slayer master"], [POT.mage, "Magic potion", 2, "meer schade"], [POT.ppot, "Prayer potion", 6, "alleen voor je magic-prayer"], ["Shark", "Shark", 14, "hij laat zelf ook vaak 5 sharks vallen"], ["Rune_pouch", "Rune pouch", 1, "runes voor High Alchemy"], HUIS, ["", "Leeg", 3, "ruimte voor je drops"]],
    aanval: [
      {i: "Kraken", n: "De Kraken", z: "Hij schiet elke 2,4 seconden.", d: "Je kunt dit niet blokken. Hij mist vaak. Blijf boven de <b>45 hitpoints</b>, dan kan er bijna niets misgaan.", s: "tot 28"},
      {i: "Enormous_Tentacle", n: "Vier tentakels", z: "Ze komen samen met de boss omhoog.", d: "Negeer ze. Ze hebben veel hitpoints en je slayer-bonus werkt er niet op.", s: "tot 2 per stuk"}
    ],
    gevecht: ["Gooi een <b>fishing explosive</b> op de grote draaikolk. De boss en alle tentakels komen dan tegelijk omhoog.", "Val alleen de Kraken aan.", "Eet als je onder de 45 hitpoints komt.", "Raap je drops op. Eet het eten dat hij laat vallen eerst.", "Hij is na 6 tot 8 seconden terug. Gooi weer een explosive."],
    fout: ["De kleine draaikolken één voor één wakker maken. Dat kost alleen tijd.", "Een protectie-prayer aanzetten. Die doet hier niets.", "Uitloggen of weggaan terwijl er nog spullen op de grond liggen in je eigen kamer. Die ben je dan kwijt."],
    drops: [["Trident of the Seas (full)", "1", "1 op 512"], ["Kraken tentacle", "1", "1 op 400"], ["Death rune", "150", "1 op 13"], ["Battlestaff", "10", "1 op 32"], ["Blood rune", "60", "1 op 13"]]
  },
  barrows: {
    met: ["Solo", "De broers die jij oproept zijn voor jou. Iedereen opent zijn eigen kist."],
    hp: "6 keer 100", max: "57 (Dharok)", zwak: "Magic, vooral wind-spells", bid: ["melee", "Wissel per broer"],
    kort: "Je graaft zes graven open, doodt de zes broers en zoekt dan in de tunnels de kist. Eén graf is leeg: daar zit de ingang naar de tunnels.",
    reis: ["Snelst: een <b>Barrows teleport</b>. Die zet je bij de graven.", "Met Shades of Mort'ton klaar: de gratis minigame-teleport en dan naar het oosten lopen.", "Ga op een heuvel staan en gebruik je <b>spade</b>."],
    kit: "trident", kit2: "ranged", kitNote: "Je ranged-outfit is alleen voor <b>Ahrim</b>. Alleen je blowpipe wisselen kan ook.",
    klaar: ["Laad je trident en blowpipe op.", "Zet Protect from Melee aan vóór je de kist van Dharok opent.", "Eet en drink boven de grond. Beneden loopt je prayer elke 18 seconden vanzelf leeg."],
    inv: [["Spade", "Spade", 1, "zonder kom je er niet in"], ["Toxic_blowpipe", "Toxic blowpipe", 1, "voor Ahrim"], [POT.ppot, "Prayer potion", 6, "je prayer loopt daar vanzelf leeg"], ["Shark", "Shark", 8, "vooral voor Verac"], ["Barrows_teleport_%28tablet%29", "Barrows teleport", 1, "stapelt, voor de volgende ronde"], ["Ring_of_dueling%288%29", "Ring of dueling", 1, "naar de bank en pool in Ferox Enclave"], ["", "Leeg", 10, "ruimte voor je drops"]],
    aanval: [
      {i: "Dharok_the_Wretched", n: "Dharok (noordoost)", p: "melee", z: "Slaat harder als hij minder hitpoints heeft.", d: "Val aan met magic. Doe hem <b>altijd als eerste</b> en zet je prayer nooit uit.", s: "tot 57"},
      {i: "Ahrim_the_Blighted", n: "Ahrim (midden)", p: "magic", z: "Valt aan met magic en verlaagt je Strength.", d: "Val aan met je <b>blowpipe</b>.", s: "magic"},
      {i: "Karil_the_Tainted", n: "Karil (zuid)", p: "missiles", z: "Schiet snel, elke 2,4 seconden.", d: "Val aan met magic of melee.", s: "ranged"},
      {i: "Verac_the_Defiled", n: "Verac (noordwest)", p: "melee", z: "1 op 4 klappen gaat door je prayer heen.", d: "Val aan met magic en houd je hitpoints hoog.", s: "melee"},
      {i: "Guthan_the_Infested", n: "Guthan (zuidoost)", p: "melee", z: "Geneest soms van zijn klappen.", d: "Val aan met magic en laat je prayer aan.", s: "melee"},
      {i: "Torag_the_Corrupted", n: "Torag (zuidwest)", p: "melee", z: "De makkelijkste van de zes.", d: "Val aan met magic.", s: "melee"}
    ],
    gevecht: ["Loop met de klok mee: <b>Dharok, Guthan, Karil, Torag, Verac, Ahrim</b>.", "Graaf op de heuvel, zoek in de sarcophagus en dood de broer.", "Vind je een tunnel? Ga er nog niet in. Onthoud welk graf het is en doe eerst de rest.", "Ga dan de tunnel in en zoek de deuren naar de middelste kamer.", "Dood onderweg <b>2 skeletons en 1 crypt spider</b>. Dan zit je op 878 punten en krijg je de beste runes.", "Los de puzzel op de laatste deur op. De antwoorden staan hierboven.", "Open de kist. De laatste broer komt eruit: dood hem.", "Klik nog een keer op de kist voor je loot en teleporteer weg."],
    fout: ["De kist openen voordat alle zes broers dood zijn. Elke broer geeft een extra kans.", "Meer dan 880 punten halen. Dan krijg je bolt racks in plaats van goede runes.", "Beneden blijven staan om te eten.", "De puzzel fout doen: dan veranderen alle deuren."],
    extra: "barrows",
    drops: [["Dharok's greataxe", "1", "1 op 350"], ["Ahrim's robeskirt", "1", "1 op 350"], ["Ahrim's robetop", "1", "1 op 350"], ["Death rune", "70 tot 83", "per rol 1 op 8"], ["Blood rune", "37 tot 43", "per rol 1 op 8"]], dropNote: "Met alle zes broers dood heb je ongeveer 1 op 15 kans op een Barrows-item per kist."
  },
  graardor: {
    met: ["Groep", "Ga met 2 tot 5 spelers. Solo kan ook, maar is met jouw gear zwaar en langzaam. In een groep krijgt de speler met de meeste schade de drop, tenzij jullie afspreken om te delen."],
    hp: 255, max: "60", zwak: "Stab, slash en crush even goed", bid: ["melee", "Protect from Melee"],
    kort: "Hij slaat heel hard en heeft drie sergeants bij zich. Alleen is dit voor jouw gear zwaar: ga de eerste keren met een groepje.",
    reis: ["Teleporteer naar <b>Trollheim</b> en loop naar het noorden, naar de God Wars Dungeon.", "De eerste keer heb je een <b>rope</b> nodig om naar beneden te gaan.", "Sla met je <b>hammer</b> op de grote deur van Bandos. Je hebt 70 Strength nodig, een boost telt niet.", "Dood 40 volgers van Bandos, bijvoorbeeld goblins. Dan mag je naar binnen."],
    kit: "tankb", kitNote: "Je draagt d'hide omdat de sergeants met magic en ranged aanvallen. Draag iets van Bandos en Zamorak, dan laten hun volgers je onderweg met rust.",
    klaar: ["Haal eerst je 40 kills.", "Drink je super combat potion.", "Zet Protect from Melee en Piety aan <b>vóór</b> je de deur opent.", "Spreek in je groep af wie als eerste aanvalt. Die krijgt de klappen."],
    inv: [["Hammer", "Hammer", 1, "voor de deur"], ["Armadyl_godsword", "Armadyl godsword", 1, "voor de special"], [POT.scb, "Super combat potion", 2, "meer schade"], [POT.rest, "Super restore", 5, "prayer, en herstelt na een brew"], [POT.brew, "Saradomin brew", 6, "veel hitpoints in één keer"], ["Manta_ray", "Manta ray", 11, "je gewone eten"], ["Bones_to_peaches_%28tablet%29", "Bones to peaches", 1, "elke ronde ongeveer 32 hitpoints"], HUIS],
    aanval: [
      {i: "General_Graardor", n: "Vuistslag", p: "melee", z: "2 op de 3 aanvallen.", d: "Protect from Melee houdt dit helemaal tegen. Zet hem nooit uit als hij jou aanvalt.", s: "tot 60"},
      {i: "Fighting_General_Graardor", n: "Klap op de grond", p: "missiles", z: "1 op de 3 aanvallen. Raakt iedereen in de kamer.", d: "Valt hij iemand anders aan? Zet dan Protect from Missiles aan. Valt hij jou aan, blijf dan op melee en houd je hitpoints <b>boven de 60</b>.", s: "15 tot 35"},
      {i: "Sergeant_Steelwill", n: "Steelwill", p: "magic", z: "Schiet gele ballen, magic.", d: "Dood hem <b>als eerste</b> zodra Graardor dood is.", s: "tot 15"},
      {i: "Sergeant_Grimspike", n: "Grimspike", p: "missiles", z: "Gooit bijlen, ranged.", d: "Dood hem als tweede.", s: "tot 21"},
      {i: "Sergeant_Strongstack", n: "Strongstack", p: "melee", z: "Slaat met melee.", d: "Dood hem als laatste.", s: "tot 15"}
    ],
    gevecht: ["Ga naar binnen met Protect from Melee aan.", "Val eerst Graardor aan. Laat de sergeants staan.", "Sla twee keer met je bludgeon en stap dan <b>onder hem</b>. Zo mist hij soms een beurt.", "Eet terwijl je onder hem staat.", "Is hij dood? Zet Protect from Magic aan en dood Steelwill.", "Zet dan Protect from Missiles aan en dood Grimspike. Strongstack komt als laatste.", "Raap restores en eten op. Na 90 seconden is hij terug."],
    fout: ["Zonder prayer naar binnen gaan. Eén klap is tot 60.", "Beginnen met weinig eten. Je moet voor elke trip weer 40 kills halen.", "Als eerste aanvallen in een groep terwijl je niet de tank bent."],
    drops: [["Bandos chestplate", "1", "1 op 381"], ["Bandos tassets", "1", "1 op 381"], ["Bandos hilt", "1", "1 op 508"], ["Bandos boots", "1", "1 op 381"], ["Snapdragon seed", "1", "1 op 16"]]
  },
  cerberus: {
    met: ["Solo", "Je doet haar alleen, op je eigen slayer-taak. Is de kamer bezet, kies dan een andere kamer of wereld."],
    hp: 600, max: "30 (zielen)", zwak: "Crush", bid: ["magic", "Protect from Magic"],
    kort: "Ze valt aan met alle drie de stijlen. Het gevecht wordt pas moeilijk onder de 400 hitpoints: dan roept ze drie zielen op. Daar moet je per ziel je prayer wisselen.",
    reis: ["Teleporteer naar <b>Falador</b> en ga naar Taverley Dungeon.", "Loop via de shortcut naar de hellhounds. Voor de pijp heb je 70 Agility nodig, een boost mag. Een <b>dusty key</b> kan ook.", "Kruip door de opening bij de hellhounds. Een <b>key master teleport</b> zet je daar direct neer.", "Je hebt een hellhound-taak nodig."],
    kit: "blud", kitNote: "Je <b>abyssal bludgeon</b> is hier heel goed, want ze is zwak tegen crush. Je slayer helmet werkt ook, want je bent op een taak.",
    klaar: ["Vul je prayer helemaal aan.", "Drink je super combat potion.", "Zet Protect from Magic en Piety aan.", "Oefen de volgorde van je prayers: rood is melee, blauw is magic, groen is ranged."],
    inv: [[POT.scb, "Super combat potion", 2, "meer schade"], [POT.rest, "Super restore", 10, "de zielen kosten je steeds veel prayer"], ["Manta_ray", "Manta ray", 8, "je gewone eten"], [KAR, "Cooked karambwan", 4, "eet je snel achter een manta ray aan"], ["Armadyl_godsword", "Armadyl godsword", 1, "voor de special"], ["Key_master_teleport", "Key master teleport", 1, "terug voor de volgende trip"], HUIS, ["", "Leeg", 1, "ruimte voor je drops"]],
    aanval: [
      {i: "Cerberus", n: "Drie op een rij", p: "magic", z: "Haar eerste aanval, en daarna steeds na tien aanvallen. Snel achter elkaar: magic, ranged, melee.", d: "Wissel mee: <b>magic, missiles, melee</b>. Lukt dat niet, houd dan magic aan en eet erna.", s: "3 keer tot 23"},
      {i: "Fighting_Cerberus", n: "Gewone aanvallen", p: "magic", z: "Zwarte bal is magic. Doorzichtige bal met punten is ranged. Een beet is melee.", d: "Laat Protect from Magic aan staan.", s: "tot 23"},
      {i: "Summoned_Soul_%28magic%29", n: "Drie zielen (onder 400)", z: "Ze huilt: <b>Aaarrrooooooo</b>. Er komen drie zielen op een rij.", d: "Lees de kleuren van <b>west naar oost</b>. Bid tegen de eerste, wissel zodra die je raakt, en zo verder. Zorg voor minstens 65 prayer points.", s: "30 per ziel, of 30 prayer als je goed bidt"},
      {i: "Fighting_Cerberus", n: "Lava (onder 200)", z: "Ze gromt: <b>Grrrrrrrrrrrrrr</b>. Er komen drie lavaplassen, één onder jou.", d: "Loop meteen weg en blijf uit de plassen.", s: "10, daarna 15 per 1,2 seconde"}
    ],
    gevecht: ["Loop de kamer in. Ze staat dan op en je kunt aanvallen.", "Begin <b>onder haar</b> en val van daaruit aan.", "Tel haar aanvallen. Met het schema hierboven weet je wat er komt.", "Vul je prayer bij voordat ze onder de 400 komt.", "Doe eerst de zielen goed en kijk dan pas naar de lava.", "Sla onder de 200 zo hard mogelijk door.", "Na 9 seconden is ze terug. Ga niet weg uit de kamer, want dan geneest ze."],
    fout: ["In paniek raken bij aanval 14 en 15. Dan komen zielen en lava achter elkaar. Let op de zielen.", "Met weinig prayer aan de zielen beginnen.", "Wisselen naar de kleur van de laatste ziel in plaats van de eerste."],
    extra: "cerberus",
    drops: [["Primordial crystal", "1", "1 op 520"], ["Pegasian crystal", "1", "1 op 520"], ["Eternal crystal", "1", "1 op 520"], ["Smouldering stone", "1", "1 op 520"], ["Key master teleport", "7", "1 op 65"]]
  },
  sire: {
    met: ["Solo", "Je doet hem alleen, op je eigen slayer-taak. Er zijn vier kamers per wereld. Klik op het oog bij de ingang om te zien of er al iemand vecht."],
    hp: 425, max: "66 (explosie: 96)", zwak: "Arclight, Emberlight", bid: ["melee", "Eerst Melee, daarna Missiles"],
    kort: "Drie fases. Eerst verdoof je hem en maak je zijn vier respiratory systems kapot. Dan sla je hem met melee. Aan het eind trekt hij je naar zich toe en ontploft hij: dan moet je meteen wegrennen.",
    reis: ["Neem fairy ring <b>DIP</b>. Je komt dan uit in de Abyssal Nexus. Je hebt een <b>dramen staff</b> nodig, tenzij je de Elite Lumbridge Diary hebt.", "Kun je de fairy rings nog niet gebruiken? Begin dan aan de quest <b>Fairytale II</b>. De route via de Mage of Zamorak kan ook, maar gaat door de Wilderness en kost al je prayer.", "Kijk bij de <b>ogen</b> in het midden welke kamer vrij is.", "Je hebt een abyssal demon-taak nodig."],
    kit: "bandos", kitNote: "Houd je melee-armour de hele kill aan. Voor fase 1 wissel je alleen je wapen naar je <b>blowpipe</b>. Heb je een <b>Arclight</b> of <b>Emberlight</b>? Die zijn extra sterk tegen demons, met een defender erbij.",
    klaar: ["Zet je spellbook op <b>Ancient Magicks</b>, voor Shadow Barrage (88 Magic).", "Zet <b>auto retaliate</b> uit. Anders sla je de spawns in plaats van de Sire.", "Doe je blowpipe in je hand.", "Drink je super combat potion pas als het laatste respiratory system bijna kapot is."],
    inv: [["Toxic_blowpipe", "Toxic blowpipe", 1, "voor de respiratory systems"], ["Rune_pouch", "Rune pouch", 1, "death, blood en soul runes"], ["Air_rune", "Air runes", 1, "ook nodig voor Shadow Barrage"], ["Armadyl_godsword", "Armadyl godsword", 1, "voor de special in fase 3"], ["Dramen_staff", "Dramen staff", 1, "voor de fairy ring"], [POT.scb, "Super combat potion", 1, "meer schade"], ["Superantipoison" + tabs4(4), "Superantipoison", 1, "zijn gifplassen kunnen je vergiftigen"], [POT.rest, "Super restore", 8, "je bidt bijna het hele gevecht"], ["Manta_ray", "Manta ray", 8, "je gewone eten"], [KAR, "Cooked karambwan", 3, "eet je snel achter een manta ray aan"], HUIS, ["", "Leeg", 1, "ruimte voor je drops"]],
    aanval: [
      {i: "Respiratory_system", n: "Fase 1: respiratory systems", z: "De Sire zit op zijn troon. In de kamer staan vier respiratory systems met tentakels eromheen.", d: "Maak hem wakker met je blowpipe en cast dan <b>Shadow Barrage</b> op hem. Dat werkt altijd. Je hebt nu ongeveer <b>27 seconden</b> om ze kapot te schieten.", s: "tentakels tot 31, maar niet als hij verdoofd is"},
      {i: "Fighting_Abyssal_Sire", n: "Fase 2: klappen", p: "melee", z: "Hij komt van zijn troon en slaat met zijn arm en tentakels.", d: "Zet Protect from Melee aan en blijf <b>vlak naast hem</b> staan. Sta je te ver weg, dan trekt hij je naar zich toe en ontploft er energie tot 60.", s: "tot 66, met prayer tot 26"},
      {i: "Abyssal_Sire", n: "Alle fases: gifplas", z: "Er komt een groene plas onder jou. In fase 2 trekt hij eerst zijn klauwen naar zijn buik.", d: "Loop meteen <b>2 vakjes</b> weg. Superantipoison houdt deze schade niet tegen.", s: "10 tot 30 per tick in het midden, 2 tot 8 aan de rand"},
      {i: "Scion", n: "Spawns en scions", p: "missiles", z: "Kleine spawns. Na 15 seconden groeien ze uit tot scions.", d: "Laat ze staan en sla door op de Sire. Als hij doodgaat, gaan zij ook dood. Zet in fase 3 <b>Protect from Missiles</b> aan.", s: "spawn tot 9, scion tot 16"},
      {i: "Abyssal_Sire_%28phase_3%2C_stage_2%29", n: "Fase 3: de explosie", z: "Rond de 140 hitpoints teleporteert hij je naast zich.", d: "Ren <b>meteen</b> recht van hem weg, minstens 2 vakjes. Je hebt maar iets meer dan een seconde.", s: "tot 96"}
    ],
    gevecht: ["<b>Fase 1:</b> schiet één keer op de Sire, zodat hij wakker wordt. Cast daarna meteen Shadow Barrage.", "Schiet eerst de twee respiratory systems aan één kant kapot en dan die aan de andere kant. Is hij weer wakker? Cast Shadow Barrage opnieuw.", "<b>Fase 2:</b> wissel naar je bludgeon, zet Protect from Melee en Piety aan en sla zodra hij bij je is. Loop weg van elke gifplas, maar blijf naast hem.", "Rond de 210 hitpoints loopt hij naar het midden. Loop mee en wissel naar <b>Protect from Missiles</b>.", "<b>Fase 3:</b> sla door en zorg dat je <b>vol leven</b> hebt voordat hij onder de 140 komt.", "Word je naast hem gezet? Ren weg, wacht op de explosie en loop dan terug.", "Ontwijk nog minstens drie gifplassen. Gebruik nu je godsword-specials en sla hem dood. Loop weg om te eten als je onder de 40 hitpoints komt."],
    fout: ["Shadow Barrage casten terwijl hij nog slaapt. De verdoving werkt dan pas na 6 seconden, dus de tentakels kunnen je raken.", "Blijven slaan als hij je naast zich zet.", "De spawns doden in fase 3. Hij stopt met gifplassen zolang er 15 in leven zijn.", "In fase 3 op Protect from Melee blijven staan.", "Eén minuut niets doen in fase 2. Dan verdwijnt hij en begin je opnieuw."],
    dropNote: "De <b>unsired</b> is waar je het voor doet. Leg hem in de Font of Consumption, achter The Overseer in het midden van de Nexus. Je krijgt er een deel van de bludgeon, een dagger, een whip, een jar, een abyssal head of de pet voor. De kansen hieronder zijn per kill. De winst per uur bovenaan gaat uit van 39 kills per uur met topgear, dus in het begin verdien je minder.",
    drops: [["Unsired", "1", "1 op 100"], ["Abyssal dagger", "1", "1 op 492, via de unsired"], ["Abyssal whip", "1", "1 op 1.067, via de unsired"], ["Jar of miasma", "1", "1 op 985, via de unsired"], ["Battlestaff", "10", "1 op 23"], ["Soul rune", "225 tot 275", "1 op 28"], ["Magic logs", "50 tot 70", "1 op 28"], ["Runite ore", "6", "1 op 35"]]
  },
  guardians: {
    met: ["Solo", "Je vecht altijd alleen, op je eigen dak."],
    hp: "2x 450", max: "65", zwak: "Dawn: ranged. Dusk: melee", bid: ["melee", "Protect from Melee"],
    kort: "Twee stenen gargoyles op het dak van de Slayer Tower. Dawn vliegt, dus die schiet je met je blowpipe. Dusk raak je alleen met melee. Je vecht om de beurt tegen ze, in vier fases.",
    reis: ["De eerste keer heb je een <b>brittle key</b> nodig. Gewone gargoyles laten die vallen op je taak, ongeveer 1 op 150. Daarna blijft het dak altijd open.", "Slayer ring → <b>Slayer Tower</b>.", "Ga naar de <b>bovenste verdieping</b>. De ingang van het dak zit naast de gargoyles. Met 81 Agility klim je buiten via de klimop meteen naar boven.", "Je hebt een gargoyle-taak nodig."],
    kit: "bandos", kit2: "ranged", kitNote: "Begin met je bludgeon in je hand en wissel naar je blowpipe voor Dawn. Lukt het wisselen nog niet? Neem dan alleen je blowpipe en Ava's mee en houd je melee-armour aan.",
    klaar: ["Kijk of je <b>rock hammer</b> in je inventory zit. Zonder kun je ze niet doden, tenzij je Gargoyle Smasher hebt.", "Drink je ranging potion en super combat potion.", "Zet Protect from Melee aan.", "Luid de <b>bel</b> aan de noordkant van het dak."],
    inv: [["Rock_hammer", "Rock hammer", 1, "verplicht voor de laatste klap"], ["Toxic_blowpipe", "Toxic blowpipe", 1, "voor Dawn"], ["Armadyl_d%27hide_body", "Armadyl d'hide body", 1, "ranged-switch"], ["Armadyl_chaps", "Armadyl chaps", 1, "ranged-switch"], ["Ava%27s_accumulator", "Ava's accumulator", 1, "ranged-switch"], ["Armadyl_godsword", "Armadyl godsword", 1, "voor de special op Dusk"], [POT.scb, "Super combat potion", 1, "meer schade op Dusk"], [POT.rang, "Ranging potion", 1, "meer schade op Dawn"], [POT.ppot, "Prayer potion", 6, "je bidt het hele gevecht"], ["Manta_ray", "Manta ray", 8, "je gewone eten"], [KAR, "Cooked karambwan", 3, "eet je snel achter een manta ray aan"], ["Slayer_ring", "Slayer ring", 1, "terug voor de volgende trip"], HUIS, ["", "Leeg", 1, "ruimte voor je drops"]],
    aanval: [
      {i: "Dawn", n: "Fase 1 en 3: Dawn", p: "melee", z: "Dawn vliegt en schiet twee keer achter elkaar. Dusk loopt mee en slaat, maar je kunt hem nu niet raken.", d: "Schiet op Dawn met je blowpipe en blijf <b>naast haar</b> staan. Gooit ze een stenen bal, stap dan opzij. Anders zit je 6 seconden vast.", s: "2 keer tot 9 van Dawn, tot 15 van Dusk"},
      {i: "Dusk_special_attack", n: "Fase 2: de klap van Dusk", p: "melee", z: "Zijn kapotte vleugel begint te gloeien.", d: "Stap meteen <b>één vakje</b> weg. Loop pas terug als de klap voorbij is. Ga nooit onder hem staan, dat kost tot 40.", s: "tot 33"},
      {i: "Dusk", n: "Fase 2: vallende stenen", z: "Er komen schaduwen op de grond.", d: "Loop uit de schaduw en van de vakjes ernaast.", s: "tot 22, en je bent 6 seconden verdoofd als hij je vol raakt"},
      {i: "Grotesque_Guardians_lightning_attack", n: "Begin fase 3: bliksem", z: "Er komen paarse en oranje cirkels, waarvan steeds één onder jou.", d: "Loop naar een plek zonder cirkels en wacht tot ze weg zijn.", s: "5 tot 10 per tick"},
      {i: "Dawn", n: "Fase 3: drie bollen", z: "Dawn stuurt drie energiebollen het dak op.", d: "Loop er <b>doorheen</b> voordat ze volgroeid zijn. Dat doet geen pijn. Doe je niets, dan geneest elke bol haar met 90.", s: "geen"},
      {i: "Dusk_2nd_form_special_attack", n: "Fase 4: de vuurgevangenis", z: "Dusk trekt je mee en zet blauwe vlammen om je heen. Er mist één vlam.", d: "Loop binnen 3 seconden door het <b>gat</b> naar buiten. Zit het gat tegen de rand, ga dan in het gat zelf staan.", s: "tot 65, en Dusk geneest ervan"},
      {i: "Dusk_%282nd_form%29", n: "Fase 4: melee en ranged", z: "Dusk is groter en wisselt tussen slaan en schieten.", d: "Bid tegen de aanval die hij <b>net deed</b>: Protect from Melee of Protect from Missiles.", s: "tot 26 met melee, 2 keer tot 15 met ranged"}
    ],
    gevecht: ["<b>Fase 1:</b> schiet op Dawn tot ze omhoog vliegt, rond de helft van haar hitpoints.", "<b>Fase 2:</b> wissel naar melee en sla Dusk. Je kunt ongeveer drie keer slaan voordat je weg moet stappen.", "<b>Fase 3:</b> ontwijk eerst de bliksem. Schiet daarna Dawn dood en pak de bollen.", "Heeft Dawn minder dan 10 hitpoints? Gebruik je <b>rock hammer</b>.", "<b>Fase 4:</b> wissel naar melee. Hij begint meteen met de vuurgevangenis, dus loop er eerst uit en sla dan pas.", "Heeft Dusk minder dan 10 hitpoints? Gebruik weer je <b>rock hammer</b>.", "Luid de bel voor de volgende kill. Na 5 kills kun je het filmpje overslaan met Quick-start."],
    fout: ["Je rock hammer vergeten.", "Onder Dusk gaan staan in fase 2 of 4.", "Te snel op Dusk klikken bij de vuurgevangenis. Dan loop je onder hem.", "Doodgaan en je spullen vergeten. Ze liggen in de kist bij de ingang van het dak en kosten 50.000 gp. Ga je eerst nog een keer dood, dan ben je ze kwijt."],
    dropNote: "Je krijgt per kill 1.350 Slayer-xp en twee drops. De kansen hieronder zijn per kill. Van een black tourmaline core en Bandos boots maak je guardian boots.",
    drops: [["Black tourmaline core", "1", "1 op 500"], ["Granite hammer", "1", "1 op 375"], ["Granite ring", "1", "1 op 250"], ["Granite maul", "1", "1 op 125"], ["Onyx bolt tips", "10 tot 15", "1 op 36"], ["Runite ore", "3 tot 6", "1 op 18"], ["Rune platelegs", "1", "1 op 14"], ["Rune pickaxe", "1", "1 op 12"]]
  },
  hydra: {
    met: ["Solo", "Je vecht altijd alleen, in je eigen kamer."],
    hp: 1100, max: "55 (laatste fase)", zwak: "Ranged", bid: ["missiles", "Wissel na 3 aanvallen"],
    kort: "Vier fases van elk een kwart van zijn hitpoints. In de eerste drie moet je hem eerst over de juiste gekleurde vent lokken. Anders doe je maar een kwart van je schade.",
    reis: ["Teleporteer naar <b>Mount Karuulm</b>, bijvoorbeeld met Rada's blessing.", "Ga de dungeon in. Draag <b>boots of stone</b>, tenzij je de Elite Kourend Diary hebt.", "Loop naar het noorden en dan naar het oosten, langs de gewone hydras.", "Je hebt een hydra-taak nodig."],
    kit: "ranged", kitNote: "Trek je <b>boots of stone</b> aan tegen de hete grond.",
    klaar: ["Drink je ranging potion.", "Zet Eagle Eye aan.", "Zet Protect from Magic of Missiles aan. Hij begint willekeurig, dus pas je aan bij zijn eerste schot.", "Ga bij de <b>rode vent</b> staan, in het zuidoosten."],
    inv: [[POT.rang, "Ranging potion", 2, "meer schade"], [POT.ppot, "Prayer potion", 10, "je bidt het hele gevecht"], [POT.anti, "Antidote++", 1, "tegen het gif"], ["Manta_ray", "Manta ray", 10, "je gewone eten"], [KAR, "Cooked karambwan", 3, "eet je snel achter een manta ray aan"], ["Rune_pouch", "Rune pouch", 1, "runes voor High Alchemy"], HUIS],
    aanval: [
      {i: "Alchemical_Hydra_%28serpentine%29", n: "Fase 1: groen, gif", z: "Na drie aanvallen gooit hij gif om je heen.", d: "Lok hem naar de <b>rode vent</b> (zuidoost). Ren bij de vierde aanval naar het noorden, weg van het gif.", s: "tot 12 per tick in het gif"},
      {i: "Alchemical_Hydra_%28electric%29", n: "Fase 2: blauw, bliksem", z: "Uit vier hoeken komt bliksem naar je toe.", d: "Lok hem naar de <b>groene vent</b> (noordoost). Loop naar het westen langs de noordmuur.", s: "tot 22 en je zit vast"},
      {i: "Alchemical_Hydra_%28fire%29", n: "Fase 3: rood, vuur", z: "Hij loopt naar het midden, verdooft je en maakt muren van vuur. Eén vlam volgt je.", d: "Lok hem naar de <b>blauwe vent</b> (noordwest). Zet run <b>uit</b> en loop in een rechte lijn weg van de vlam. Als je rent, gaat de vlam sneller.", s: "tot 25 en daarna 5 keer 5"},
      {i: "Alchemical_Hydra_%28extinguished%29", n: "Fase 4: grijs, woede", z: "Hij valt sneller aan en wisselt na <b>elke</b> aanval van stijl.", d: "Wissel je prayer na elk schot. Er is geen vent meer nodig. Na drie aanvallen gooit hij weer gif: loop dan weg.", s: "tot 55"}
    ],
    gevecht: ["In fase 1, 2 en 3 wisselt hij na <b>drie aanvallen</b> van stijl. Je ziet zijn koppen dan naar achteren zwaaien. Wissel dan je prayer.", "Lok hem in elke fase eerst over de juiste vent. Hij brult als het goed is.", "Pas daarna schiet je echt door.", "Elke fase begint met drie gewone aanvallen en dan een speciale.", "Fase 4 begint met de stijl die hij net <b>niet</b> gebruikte.", "Doe rustig aan: met de juiste prayer krijg je van gewone aanvallen geen schade.", "Na ongeveer 25 seconden is hij terug."],
    fout: ["Schieten terwijl hij nog niet over de vent is geweest.", "Hem over de verkeerde vent lokken. Dan slaat hij juist harder.", "Rennen voor de vlam in fase 3.", "In fase 4 pas wisselen als je geraakt bent."],
    drops: [["Hydra bones", "2", "altijd"], ["Hydra leather", "1", "1 op 514"], ["Hydra's claw", "1", "1 op 1.001"], ["Dragon bones", "30", "1 op 17"], ["Blood rune", "150 tot 300", "1 op 17"]]
  }
};

// Zulrah: [kleur, plek, waar jij staat, wat hij doet]. Plek en kaartjes gezien met de camera naar het zuiden.
// Kleur g/r/b/j (j = Jad-fase); plek m = midden, z = zuid, w = west, o = oost.
// Jij: ol = punt links, os = schouder links, t = boven, ws = schouder rechts, wl = punt rechts, oo/ww = hele been, tr = lopen van links naar rechts, olx/wlx = heen en weer stappen
const ZUL = [
  ["Volgorde 1", "Rood in fase 2, groen in het zuiden in fase 4", [["g", "m", "ol", "4 gifwolken"], ["r", "m", "olx", "2 staartslagen"], ["b", "m", "ol", "4 schoten"], ["g", "z", "ww", "5 schoten, dan slangetjes en gif"], ["r", "m", "ws", "2 staartslagen"], ["b", "w", "t", "5 schoten"], ["g", "z", "oo", "3 gifwolken en 4 slangetjes"], ["b", "z", "ww", "5 schoten, dan slangetjes en gif"], ["j", "w", "wl", "10 schoten, begint met ranged"], ["r", "m", "wlx", "2 staartslagen"]]],
  ["Volgorde 2", "Rood in fase 2, groen in het westen in fase 4", [["g", "m", "ol", "4 gifwolken"], ["r", "m", "olx", "2 staartslagen"], ["b", "m", "ol", "4 schoten"], ["g", "w", "ww", "3 gifwolken en 4 slangetjes"], ["b", "z", "ws", "5 schoten, dan slangetjes en gif"], ["r", "m", "ws", "2 staartslagen"], ["g", "o", "t", "5 schoten"], ["b", "z", "ww", "5 schoten, dan slangetjes en gif"], ["j", "w", "wl", "10 schoten, begint met ranged"], ["r", "m", "wlx", "2 staartslagen"]]],
  ["Volgorde 3", "Groen in fase 2. De makkelijkste om te leren", [["g", "m", "ol", "4 gifwolken"], ["g", "o", "ol", "5 schoten en 3 slangetjes"], ["r", "m", "os", "gif en slangetjes, dan 2 staartslagen"], ["b", "w", "t", "5 schoten"], ["g", "z", "t", "5 schoten"], ["b", "o", "t", "5 schoten"], ["g", "m", "ww", "3 gifwolken en 3 slangetjes"], ["g", "w", "ww", "5 schoten"], ["b", "m", "oo", "5 schoten, 2 gifwolken en 3 slangetjes"], ["j", "o", "oo", "10 schoten, begint met magic"], ["b", "m", "oo", "4 slangetjes"]]],
  ["Volgorde 4", "Blauw in fase 2", [["g", "m", "ol", "4 gifwolken"], ["b", "o", "ol", "4 slangetjes en 6 schoten"], ["g", "z", "ws", "4 schoten en 2 gifwolken"], ["b", "w", "ws", "4 slangetjes en 4 schoten"], ["r", "m", "os", "2 staartslagen en 2 gifwolken"], ["g", "o", "oo", "4 schoten"], ["g", "z", "tr", "6 slangetjes en 3 gifwolken"], ["b", "w", "ww", "5 schoten en 4 slangetjes"], ["g", "m", "oo", "4 schoten"], ["b", "m", "oo", "4 schoten en 3 gifwolken"], ["j", "o", "oo", "8 schoten, begint met magic"], ["b", "m", "oo", "4 slangetjes"]]]
];
