/* ---------- Raids en minigame-bosses (bron: OSRS Wiki, CC BY-NC-SA 3.0) ---------- */
// Zelfde opbouw als in boss-data.js. Zonder kit staat er alleen een tip bij de gear.
Object.assign(GIDS, {
  gauntlet: {
    met: ["Solo", "Je gaat altijd alleen naar binnen."],
    hp: "600, corrupted 1.000", max: "50 en meer", zwak: "Alles waar hij niet tegen bidt", bid: ["missiles", "Wissel na 4 aanvallen"],
    kort: "Je mag <b>niets meenemen</b>. Binnen maak je in 10 minuten je eigen wapens, armour en eten. Daarna vecht je tegen de Hunllef. De corrupted versie is zwaarder en geeft betere drops.",
    reis: ["Teleporteer met een <b>teleport crystal</b> naar Prifddinas.", "Loop naar het noordwesten, naar de Gauntlet Portal.", "Leg al je spullen in de bank voordat je naar binnen gaat."],
    kitNote: "Je maakt je gear binnen. Voor de eerste keren: <b>twee perfected wapens</b> (bow en staff) en basic crystal armour.",
    klaar: ["Leg alles in de bank.", "Doe eerst een paar keer de <b>gewone</b> Gauntlet voordat je aan corrupted begint."],
    inv: VOL(["Crystal_bow_%28perfected%29", "Crystal bow", 1, "maak je binnen"], ["Crystal_staff_%28perfected%29", "Crystal staff", 1, "maak je binnen"], ["Egniol_potion_%283%29", "Egniol potion", 2, "prayer en run energy"], ["Paddlefish", "Paddlefish", 20, "vang en kook je binnen, healt 20"]),
    aanval: [
      {i: "Crystalline_Hunllef", n: "Ranged", p: "missiles", z: "Hij begint altijd met vier keer ranged.", d: "Protect from Missiles. Tel tot vier.", s: "hard zonder prayer, anders tot 12"},
      {i: "Fighting_Crystalline_Hunllef", n: "Magic", p: "magic", z: "Daarna vier keer magic.", d: "Protect from Magic. Soms zet hij je <b>prayer uit</b>. Je hoort dan een ander geluid. Zet hem meteen weer aan.", s: "hard zonder prayer, anders tot 12"},
      {i: "Tornado_%28The_Gauntlet%29", n: "Tornado's", z: "Paarse tornado's die je volgen.", d: "Blijf rennen tot ze weg zijn. Dit telt mee als een van zijn vier aanvallen.", s: "10 tot 20 per tel"},
      {i: "Fighting_Crystalline_Hunllef", n: "Gloeiende vloer", z: "Vakjes worden blauw en daarna <b>oranje</b>.", d: "Loop weg zodra ze blauw zijn. Blijf uit de hoeken.", s: "10 tot 25 per tel"},
      {i: "Crystalline_Hunllef", n: "Vertrappen", z: "Je staat onder hem.", d: "Ga nooit onder hem staan.", s: "50 en meer"}
    ],
    gevecht: ["Dood eerst zwakke monsters bij de startkamer. Je krijgt een <b>weapon frame</b> en crystal shards.", "Hak, mijn en pluk van elke grondstof <b>drie</b> en twee grym leaves.", "Vang ongeveer 20 paddlefish en kook ze.", "Dood twee mini-bosses aan de rand van de kaart voor de onderdelen van je perfected wapens. De <b>Dark Beast</b> geeft de bowstring en de <b>Dragon</b> de orb.", "Maak alles bij de singing bowl in de startkamer. Ga daarna naar de Hunllef.", "Sla nooit in de stijl waar hij tegen bidt. Na <b>zes aanvallen</b> van jou wisselt hij. Wissel dan van wapen.", "Tel zijn aanvallen: vier ranged, vier magic."],
    fout: ["Vergeten te tellen.", "Te weinig eten vangen.", "Bij corrupted te langzaam zijn. Je hebt daar maar 7,5 minuut."],
    dropNote: "Eerst de kans in de gewone Gauntlet, dan die in de corrupted versie. De winst per uur is van de corrupted versie.",
    drops: [["Enhanced crystal weapon seed", "1", "1 op 2.000, corrupted 1 op 400"], ["Crystal armour seed", "1", "1 op 120, corrupted 1 op 50"], ["Crystal weapon seed", "1", "1 op 120, corrupted 1 op 50"], ["Crystal shard", "5 tot 9", "altijd, corrupted 7 tot 12"]]
  },
  colosseum: {
    met: ["Solo", "Je vecht altijd alleen."],
    hp: "1.500 (Sol Heredit)", max: "45, Minotaur 74", zwak: "Slash", bid: ["magic", "Wissel per monster"],
    kort: "Elf golven met monsters en daarna de eindboss Sol Heredit. Na elke golf kies je een nadeel voor jezelf. Je mag stoppen en je loot pakken, maar ga je dood, dan ben je alles kwijt.",
    reis: ["Reis met de <b>Quetzal</b> naar het Fortis Colosseum en loop naar het oosten.", "Heb je 12.000 glory? Dan brengt een <b>ring of dueling</b> je er direct heen.", "Praat met Minimus om te beginnen."],
    kit: "bandosw", kitNote: "Voor de golven heb je ook ranged en magic nodig. Voor Sol Heredit heb je <b>slash</b> nodig, want zijn defence tegen ranged en magic is enorm. Dit is een van de zwaarste gevechten in het spel.",
    klaar: ["Zet je geluid aan. Je hoort zijn aanvallen aankomen.", "Oefen eerst met alleen <b>golf 1</b> en pak daarna je loot."],
    inv: VOL(PIJP("voor de golven"), SPEC, SCB(1), RANG(1), BREW(9), REST(8, "tussen je brews door"), [KAR, "Cooked karambwan", 5, "eet je snel achter een brew aan"], HUIS),
    aanval: [
      {i: "Fremennik_warband_berserker", n: "De drie Fremenniks", z: "In elke golf: een van melee, een van ranged en een van magic.", d: "Dood ze eerst. Magic op de melee-man, melee op de boogschutter en ranged op de magiër is altijd je hoogste klap.", s: "tot 29"},
      {i: "Serpent_shaman", n: "Serpent shaman", p: "magic", z: "Magic van ver.", d: "Protect from Magic, of ga achter een pilaar staan.", s: "tot 28"},
      {i: "Javelin_Colossus", n: "Javelin Colossus", p: "missiles", z: "Ranged. Elke vijfde speer gaat de lucht in.", d: "Protect from Missiles. Loop weg van je plek bij de speer in de lucht.", s: "tot 48"},
      {i: "Manticore", n: "Manticore", z: "Drie ballen achter elkaar: magic en ranged, en als laatste melee.", d: "Kijk naar de <b>volgorde van de ballen</b> op zijn rug en wissel drie keer.", s: "tot 36 per bal"},
      {i: "Shockwave_Colossus", n: "Shockwave Colossus", p: "magic", z: "Magic van ver.", d: "Protect from Magic. Dood hem snel, hij heeft weinig hitpoints.", s: "tot 56"},
      {i: "Minotaur_%28Fortis_Colosseum%29", n: "Minotaur", p: "melee", z: "Slaat heel hard en healt de anderen.", d: "Zet hem vast achter een <b>pilaar</b>.", s: "tot 74"},
      {i: "Sol_Heredit", n: "Sol: speer", z: "Hij steekt met zijn speer.", d: "Stap één vakje <b>schuin achteruit</b>.", s: "tot 45"},
      {i: "Fighting_Sol_Heredit", n: "Sol: schild", z: "Hij slaat met zijn schild op de grond.", d: "Stap één vakje achteruit. Doet hij het twee keer achter elkaar, dan de tweede keer <b>twee vakjes</b>.", s: "tot 45"},
      {i: "Sol_Heredit", n: "Sol: drie klappen", p: "melee", z: "Onder 90%. Hij laadt op en slaat drie keer.", d: "Zet Protect from Melee aan <b>precies bij elke klap</b> en ertussen weer uit.", s: "tot 45 per klap"},
      {i: "Sol_Heredit", n: "Sol: grijpen", z: "Onder 75%. Hij roept een lichaamsdeel, zoals <b>I'LL BREAK YOUR LEGS!</b>", d: "Klik snel op dat stuk van je gear.", s: "tot 45"}
    ],
    gevecht: ["Ga aan het begin van elke golf achter een pilaar staan. Zo valt er maar één monster tegelijk aan.", "Dood eerst de drie Fremenniks en daarna de Manticore en de magiërs.", "Ben je binnen 40 seconden klaar? Dan komen er geen extra monsters bij.", "Kies na elke golf het nadeel waar je het minste last van hebt.", "Twijfel je? <b>Stop en pak je loot.</b>", "Bij Sol: zet Protect from Melee uit en stap weg van elke aanval.", "Onder de 10% komt er steeds meer heet zand. Gebruik dan je special."],
    fout: ["Te lang doorgaan met weinig eten.", "Protect from Melee aan laten staan bij Sol. Dan kun je de eerste van zijn drie klappen niet tegenhouden.", "Teleporteren tijdens een golf. Dan ben je je loot kwijt."],
    dropNote: "De quiver krijg je na golf 12. De andere kansen zijn voor een hele run van twaalf golven. Daar hoort ook de winst per uur bij.",
    drops: [["Dizana's quiver", "1", "altijd na golf 12"], ["Sunfire fanatic helm", "1", "1 op 24"], ["Sunfire fanatic cuirass", "1", "1 op 24"], ["Sunfire fanatic chausses", "1", "1 op 24"], ["Tonalztics of ralos (uncharged)", "1", "1 op 83"], ["Echo crystal", "1 tot 3", "geregeld"], ["Sunfire splinters", "80 en meer", "altijd"]]
  },
  cox: {
    met: ["Solo of groep", "Voor de eerste keren is een groepje van 3 tot 5 met iemand die het kent het fijnst."],
    hp: "800 (hoofd van Olm, solo)", max: "ongeveer 41 (Olm)", zwak: "Verschilt per kamer", bid: ["magic", "Wissel per aanval"],
    kort: "De eerste raid. Twee verdiepingen met kamers die elke keer anders zijn, en onderaan de Great Olm. Potions en eten kun je binnen zelf maken.",
    reis: ["Snelst: <b>Xeric's talisman</b> naar Xeric's Honour.", "Anders: fairy ring <b>BLS</b> en via de Mountain Guide naar de top van Mount Quidamortem.", "Voor de ingang staat een bank."],
    kit: "bandosw", kit2: "ranged", kitNote: "Je hebt alle drie de stijlen nodig: melee voor de linkerhand van Olm, magic voor de rechterhand en ranged voor zijn hoofd. Neem ook een pickaxe mee.",
    klaar: ["Bekijk eerst welke kamers er zijn. Bevalt het niet, klik dan met rechts op de trap en kies <b>reload</b>.", "Drink een slok stamina."],
    inv: VOL([TRI, "Trident of the seas", 1, "voor magic"], PIJP("voor ranged"), ...RSWITCH, SPEC, ["Dragon_pickaxe", "Pickaxe", 1, "voor de Guardians"], SCB(1), RANG(1), STAM(1), BREW(3), REST(5), ...EET(6, 4)),
    aanval: [
      {i: "Tekton", n: "Tekton", p: "melee", z: "Een smid die heel hard slaat.", d: "Sla hem met <b>crush</b> en loop weg als hij naar je kijkt. Hij gaat steeds terug naar zijn aambeeld.", s: "hard"},
      {i: "Vasa_Nistirio", n: "Vasa Nistirio", p: "missiles", z: "Een stenen man die naar een kristal loopt.", d: "Schiet hem met ranged. Sla het <b>gloeiende kristal</b> kapot met een stab-wapen.", s: "hard"},
      {i: "Vanguard_%28magic%29", n: "Vanguards", z: "Drie stuks: melee, ranged en magic.", d: "Houd hun hitpoints <b>ongeveer gelijk</b>, anders healen ze. Gebruik per stuk de stijl waar hij zwak tegen is.", s: "matig"},
      {i: "Vespula", n: "Vespula", p: "missiles", z: "Een vliegende wesp.", d: "Maak het <b>portaal</b> achter in de kamer kapot. Dan is de kamer klaar.", s: "gif en hard"},
      {i: "Muttadile", n: "Muttadiles", z: "Een kleine en een grote krokodil.", d: "Hak de <b>vleesboom</b> om, anders healen ze daar. Dood eerst de kleine.", s: "hard van dichtbij"},
      {i: "Ice_demon", n: "Ice demon", z: "Vuurpotten die uit zijn.", d: "Hak hout en steek de vuren aan. Val hem dan aan met <b>fire spells</b>.", s: "matig"},
      {i: "Great_Olm", n: "Olm: gewone aanval", p: "magic", z: "Groene ballen zijn magic, stukjes kristal zijn ranged.", d: "Bid tegen wat je ziet. Hij wisselt af en toe.", s: "tot 41, met prayer een kwart"},
      {i: "Great_Olm", n: "Olm: gekleurde bol", z: "Een grote bol. Rood is melee, groen is missiles, paars is magic.", d: "Zet de goede prayer aan.", s: "de helft van je hitpoints"},
      {i: "Fighting_Great_Olm", n: "Olm: zijn linkerhand", z: "De linkerhand laat een teken zien.", d: "<b>Kristal</b>: stap van je plek. <b>Bliksem</b>: ga uit de baan. <b>Draaikolk</b>: ga naar je partner of je teken toe.", s: "hard"}
    ],
    gevecht: ["Doe de kamers één voor één. Een deel is vechten en een deel is een puzzel.", "Maak onderweg potions en eten als je te weinig hebt.", "Bij Olm: eerst de <b>rechterhand</b> met magic en de <b>linkerhand</b> met melee. Houd ze ongeveer gelijk.", "Zijn beide handen dood? Dan begint de volgende fase.", "In de laatste fase schiet je met ranged op zijn <b>hoofd</b>.", "Leeg na afloop je persoonlijke kist, anders kun je niet opnieuw beginnen."],
    fout: ["Doodgaan. Je verliest dan 40% van je punten.", "Op het hoofd van Olm schieten voordat zijn handen dood zijn. Dat healt hij."],
    dropNote: "Elke 8.675 punten geven 1% kans op een unieke drop. Krijgt je groep er een, dan is de verdeling zoals hieronder.",
    drops: [["Twisted bow", "1", "2 van de 60"], ["Kodai insignia", "1", "2 van de 60"], ["Elder maul", "1", "2 van de 60"], ["Dragon claws", "1", "3 van de 60"], ["Ancestral robe top", "1", "4 van de 60"], ["Dragon hunter crossbow", "1", "4 van de 60"], ["Dexterous prayer scroll", "1", "14 van de 60"], ["Arcane prayer scroll", "1", "14 van de 60"]]
  },
  tob: {
    met: ["Groep van 2 tot 5", "Alle spelers hebben een eigen rol. De <b>Entry Mode</b> is makkelijker en kun je gebruiken om te leren."],
    hp: "2.400 (Verzik, laatste fase)", max: "137 (Verzik, fase 1)", zwak: "Verschilt per kamer", bid: ["magic", "Wissel per kamer"],
    kort: "Zes bosses achter elkaar, altijd in dezelfde volgorde. Teleporteren kan niet. Eén fout kan de hele groep kosten, dus leer dit met ervaren spelers.",
    reis: ["Teleporteer met <b>Drakan's medallion</b> naar Ver Sinhaza.", "Anders: neem je <b>ectophial</b> en ren helemaal naar het zuiden.", "Koop buiten een escape crystal als je eruit wilt kunnen."],
    kit: "bandosw", kit2: "ranged", kitNote: "Dit is vooral een melee-raid. Met je blowpipe doe je de groene spinnen en met je trident de blauwe. Een salve amulet helpt bij Bloat.",
    klaar: ["Spreek af wie welke rol heeft.", "Oefen eerst de <b>Entry Mode</b>.", "Zet Protect from Magic aan voor de eerste kamer."],
    inv: VOL([TRI, "Trident of the seas", 1, "voor de blauwe spinnen"], PIJP("voor de groene spinnen"), ...RSWITCH, SPEC, ["Salve_amulet_%28e%29", "Salve amulet (e)", 1, "alleen voor Bloat"], ["Escape_crystal", "Escape crystal", 1, "om eruit te kunnen"], SCB(1), RANG(1), STAM(1), BREW(5), REST(6), ...EET(3, 3)),
    aanval: [
      {i: "The_Maiden_of_Sugadinti", n: "1. Maiden", p: "magic", z: "Magic. Op 70%, 50% en 30% lopen er spinnen naar haar toe.", d: "Protect from Magic. Vries de spinnen vast en stap van de <b>bloedplassen</b> af.", s: "36 en meer, met prayer de helft"},
      {i: "Pestilent_Bloat", n: "2. Bloat", p: "missiles", z: "Loopt rond en bijt iedereen die hij <b>ziet</b>.", d: "Blijf achter de pilaar in het midden. Zakt hij in, sla dan ongeveer 18 seconden en ren weer weg.", s: "tot 20 per tel, stamp tot 80"},
      {i: "Nylocas_Toxobolos", n: "3. Nylocas", z: "31 golven spinnen die de pilaren kapot maken.", d: "Groen is ranged, blauw is magic, grijs is melee. Val alleen jouw kleur aan.", s: "tot 24"},
      {i: "Nylocas_Vasilias_%28melee%29", n: "3. Nylocas Vasilias", p: "melee", z: "De grote spin wisselt steeds van kleur.", d: "Wissel je prayer én je wapen naar die kleur.", s: "tot 70 zonder prayer"},
      {i: "Fighting_Sotetseg", n: "4. Sotetseg", p: "magic", z: "Rode bal is magic, zwarte bal is ranged. Op 66% en 33% komt er een doolhof.", d: "Wissel per bal. Volg in het doolhof <b>precies</b> de rode vakjes.", s: "tot 50"},
      {i: "Xarpus", n: "5. Xarpus", z: "Eerst komen er gaten met bloed. Dan spuugt hij gif. Aan het eind kijkt hij naar een hoek.", d: "Ga op de gaten staan, loop om het gif heen en val nooit aan vanuit de hoek waar hij <b>naar kijkt</b>.", s: "50 tot 80"},
      {i: "Verzik_Vitur", n: "6. Verzik, fase 1", p: "magic", z: "Ze laadt een grote magic-aanval op.", d: "Ga op tijd <b>achter een pilaar</b> staan. Sla haar met de Dawnbringer.", s: "tot 137"},
      {i: "Fighting_Verzik_Vitur", n: "6. Verzik, fase 2", p: "missiles", z: "Ze gooit bommen naar je plek en stuurt bliksem rond.", d: "Stap steeds van je vakje. Blijf op je eigen kant van haar.", s: "tot 48"},
      {i: "Verzik_Vitur_%28final_form%29", n: "6. Verzik, fase 3", z: "Voorpoten stampen is ranged, blauwe gloed is magic.", d: "Wissel per aanval. Ren bij de webben, ga bij de <b>gele poelen</b> elk op een eigen poel staan.", s: "tot 36"}
    ],
    gevecht: ["Maiden: verlaag haar defence en vries de spinnen vast.", "Bloat: draai mee achter de pilaar en sla als hij inzakt.", "Nylocas: blijf op je eigen kleur en houd de pilaren heel.", "Sotetseg: twee doolhoven.", "Xarpus: loop met de groep mee naar de hoek waar hij net gekeken heeft.", "Verzik: drie fases. Spaar hiervoor je beste eten.", "Na Bloat en Sotetseg kun je extra eten en potions uit een kist halen."],
    fout: ["Op Bloat blijven slaan tot hij stampt.", "In het doolhof een vakje overslaan.", "Een spin aanvallen met de verkeerde stijl."],
    dropNote: "Als je groep een unieke drop krijgt, is de verdeling zoals hieronder. Doodgaan maakt de kans kleiner.",
    drops: [["Scythe of vitur (uncharged)", "1", "1 van de 19"], ["Ghrazi rapier", "1", "2 van de 19"], ["Sanguinesti staff (uncharged)", "1", "2 van de 19"], ["Justiciar faceguard", "1", "2 van de 19"], ["Justiciar chestguard", "1", "2 van de 19"], ["Justiciar legguards", "1", "2 van de 19"], ["Avernic defender hilt", "1", "8 van de 19"], ["Vial of blood", "45 tot 60", "geregeld"]]
  },
  toa: {
    met: ["Solo of groep", "Van 1 tot 8 spelers. Je kiest zelf hoe moeilijk hij is."],
    hp: "Hangt af van het niveau", max: "Hangt af van het niveau", zwak: "Verschilt per boss", bid: ["magic", "Wissel per boss"],
    kort: "De beste raid om mee te beginnen. Je zet het niveau zelf lager of hoger. Vier paden met elk een puzzel en een boss, en daarna de Wardens.",
    reis: ["Fairy ring <b>AKP</b>. Je hebt daar 62 Agility voor nodig.", "Of: de <b>pharaoh's sceptre</b> naar Jaltevas, als je die plek hebt vrijgespeeld.", "Anders: een magic carpet naar Sophanem en dan naar het zuidoosten."],
    kit: "bandosw", kit2: "ranged", kitNote: "Je hebt alle drie de stijlen nodig. Begin met een <b>laag niveau</b> (0 tot 50) en ga steeds een stukje hoger.",
    klaar: ["Zet bij de obelisk in de lobby het <b>raid level</b> laag.", "Zet de invocation <b>Try Again</b> aan. Je hebt dan tien pogingen.", "Neem een pickaxe mee. Die kun je binnen bewaren voor de volgende keer."],
    inv: VOL([TRI, "Trident of the seas", 1, "voor magic"], PIJP("voor ranged"), ...RSWITCH, SPEC, ["Dragon_pickaxe", "Pickaxe", 1, "voor de puzzel van Het"], SCB(1), RANG(1), STAM(1), BREW(3), REST(5), ...EET(7, 4)),
    aanval: [
      {i: "Tombs_of_Amascut_-_Fighting_Zebak", n: "Zebak", p: "missiles", z: "Een steen is ranged, een kruik is magic.", d: "Wissel per aanval en blijf uit zijn buurt. Bij de <b>brul</b> ga je achter een rots staan. Bij de <b>golven</b> loop je door het gat.", s: "melee is het zwaarst"},
      {i: "Tombs_of_Amascut_-_Fighting_Kephri", n: "Kephri", p: "magic", z: "Vuurballen op je plek. Je ziet een schaduw.", d: "Blijf lopen. Sla de <b>eieren</b> kapot. Is haar schild weg, dood dan de zwermen voordat ze haar bereiken.", s: "hard"},
      {i: "Tombs_of_Amascut_-_Fighting_Akkha", n: "Akkha", p: "melee", z: "Hij bidt tegen de stijl die hij zelf gebruikt.", d: "Bid tegen wat hij doet en gebruik een <b>andere</b> stijl. Gaan de vier tekens knipperen, onthoud dan de volgorde en sta steeds in het veilige vak.", s: "hard"},
      {i: "Tombs_of_Amascut_-_Fighting_Ba-Ba", n: "Ba-Ba", p: "melee", z: "Ze slaat en gooit rotsen.", d: "Protect from Melee. Gooit ze een grote steen, ga dan <b>naast puin</b> staan. Op 66% en 33% rollen er stenen: schiet de gebarsten steen kapot.", s: "hard"},
      {i: "Tombs_of_Amascut_-_fighting_Elidinis%27_Warden", n: "Wardens, fase 1 en 2", z: "Eerst een obelisk, daarna een Warden met een schild.", d: "Schiet de obelisk kapot en vang de energie op. Wissel in fase 2 je prayer per bal.", s: "tot 45"},
      {i: "Tombs_of_Amascut_-_fighting_Tumeken%27s_Warden", n: "Wardens, fase 3", z: "Hij slaat eerst rechts, dan links en dan met beide handen.", d: "Loop mee: <b>andere kant, andere kant, midden</b>. Op 80%, 60%, 40% en 20% sla je de schedels met melee om.", s: "hard"}
    ],
    gevecht: ["Kies een pad. De volgorde maakt weinig uit.", "<b>Crondis</b>: haal water en geef het aan de palmboom. Daarna Zebak.", "<b>Scabaras</b>: los de puzzels op. Daarna Kephri.", "<b>Het</b>: stuur de lichtstraal met spiegels naar het zegel en hak het kapot. Daarna Akkha.", "<b>Apmeken</b>: ruim de apen op en repareer wat kapotgaat. Daarna Ba-Ba.", "Na elke boss kun je extra spullen kiezen.", "Versla daarna de Wardens. Pak je beste spullen voor dit gevecht."],
    fout: ["Meteen een hoog niveau kiezen.", "Je special gebruiken op de puzzels.", "Bij de Wardens te ver opzij lopen."],
    dropNote: "Dit zijn de kansen per speler zoals de Wiki ze rekent voor een expert-raid. Op een lager niveau is de kans veel kleiner. Daar hoort ook de winst per uur bij.",
    drops: [["Tumeken's shadow (uncharged)", "1", "1 op 540"], ["Masori body", "1", "1 op 270"], ["Masori chaps", "1", "1 op 270"], ["Masori mask", "1", "1 op 270"], ["Elidinis' ward", "1", "1 op 180"], ["Osmumten's fang", "1", "1 op 77"], ["Lightbearer", "1", "1 op 77"]]
  },
  archive: {
    met: ["Groep van 2 tot 8", "Alleen kan ook, maar dan zijn er altijd minstens de hitpoints van twee spelers."],
    hp: "Hangt af van je groep", max: "Hangt af van de boss", zwak: "Crush en ranged", bid: ["missiles", "Wissel per boss"],
    kort: "De nieuwste raid, van oktober 2026. Vijf bosses en bijna geen puzzels. Jagex noemt hem de zwaarste raid tot nu toe. Er is een oefenmodus per boss.",
    reis: ["Een <b>Guthixian temple teleport</b> brengt je in de buurt.", "Anders: een <b>games necklace</b> naar Tears of Guthix en dan de kloof in. Daar heb je een sapphire lantern voor nodig.", "Later krijg je een archivist's folio. Die brengt je er direct heen."],
    kit: "bandos", kit2: "xbow", kitNote: "Bijna alles is zwak tegen <b>crush</b>, dus je bludgeon is goed. Neem ook ranged mee. De Wiki raadt combat-levels van 90 en hoger aan.",
    klaar: ["Oefen de bosses eerst in de <b>practice mode</b>.", "Spreek af wie de tank is.", "Drink een antipotion voordat je begint. De eerste boss geeft gif."],
    inv: VOL([TRI, "Trident of the seas", 1, "voor magic"], PIJP("voor kleine monsters"), ...RSWITCH, SPEC, SCB(1), RANG(1), [POT.anti, "Antidote++", 1, "tegen de paddenstoelen"], BREW(5), REST(6), ...EET(4, 4)),
    aanval: [
      {i: "Archive_Guardian", n: "1. Archive Guardian", p: "missiles", z: "Hij zweeft en gooit stenen naar voren. Er groeien paddenstoelen.", d: "Alleen de tank staat ervoor. Loop bij de paddenstoelen twee vakjes weg. Valt hij op de grond, sla dan met <b>crush</b>. Bij de grote straal staat iedereen op één plek.", s: "50 en meer"},
      {i: "Ezekiel", n: "2. Ezekiel", p: "melee", z: "Hij zwaait breed en laat zwaarden vliegen.", d: "Sta achter hem. Zorg dat een <b>vliegend zwaard hem raakt</b>, anders healt hij. Stap zelf uit de baan.", s: "tot 55"},
      {i: "Bork", n: "2. Of: Bork en de Smorks", p: "melee", z: "Bork slaat op zijn trommel. De Smorks gooien vuur.", d: "Stap na de eerste trommelslag achteruit. Blijf uit de vuurbaan.", s: "tot 30"},
      {i: "Moia", n: "3. Moia", p: "missiles", z: "Ze roept doden op die over de vloer lopen.", d: "Schiet de doden in jouw hoek kapot. Hoest je? Blijf <b>minstens één vakje</b> van de rest.", s: "tot 40"},
      {i: "Dreadnoth_the_Jellied", n: "3. Of: Dreadnoth", p: "melee", z: "Een langzame demon. Hij doet eerst een klap en schiet dan drie ballen.", d: "Blijf op afstand. Bij de klap <b>Protect from Melee</b>, daarna meteen <b>Missiles</b>. Dood de jellies samen in een hoek.", s: "tot 30"},
      {i: "Dagon%27hai_Elder", n: "4. De Dagon'hai", z: "Drie tovenaars met een ketel.", d: "Zeggen ze een spreuk? Schiet terug met <b>hetzelfde element</b>. Ga op de straal staan als ze een boek gooien.", s: "tot 30"},
      {i: "Xarth", n: "4. Of: Xarth", z: "Een demon met een vuurschild.", d: "Ga met de hele groep <b>achter één pilaar</b> staan bij de ontploffing. Houd de lijken tegen die naar hem toe lopen.", s: "ongeveer 25, en je blijft branden"},
      {i: "Ocellus", n: "5. Ocellus", z: "De eindboss met vier fases. Hij haalt energie uit scheuren in de vloer.", d: "Ga <b>op de scheuren</b> staan. Loop na de laatste scheur twee vakjes weg van zijn klap.", s: "35 en meer"}
    ],
    gevecht: ["Versla de Archive Guardian.", "Kies bij boss twee, drie en vier steeds uit <b>twee bosses</b>.", "Na boss drie kun je eten en potions kopen bij de quartermaster.", "Na elke boss zijn je hitpoints, prayer en special weer vol.", "Versla Ocellus.", "Teleporteer daarna naar het eiland met de kisten en pak je loot."],
    fout: ["Voor de Archive Guardian staan als je de tank niet bent.", "Bij Xarth over verschillende pilaren verdelen.", "Beginnen zonder de bosses eerst te oefenen."],
    dropNote: "Met drie spelers is de kans op een unieke drop 1 op 12,5 per raid voor de hele groep. De verdeling staat hieronder. Deze raid is nieuw, dus prijzen kunnen snel veranderen.",
    drops: [["Obligator (uncharged)", "1", "1 van de 15"], ["Ascension crossbows", "1", "2 van de 15"], ["Horn of Bran", "1", "3 van de 15"], ["Zorya's tome (uncharged)", "1", "4 van de 15"], ["Rondache", "1", "5 van de 15"]]
  },
  tempoross: {
    met: ["Groep of solo", "Met een groep is het rustig. Officiële werelden zijn 341, 422 en 463."],
    hp: "Geen, wel energie en essence", max: "Laag", zwak: "Vis", bid: ["", "Niet nodig"],
    kort: "Een zeestorm die je bestrijdt met <b>vissen</b>. Je vangt harpoonfish, stopt ze in de kanonnen en haalt daarna zijn essence weg. Goede Fishing-xp en geen gevechtsgear nodig.",
    reis: ["Neem in <b>Al Kharid</b>, ten zuiden van de bank, de boot van Ferryman Sathwood.", "Je komt aan bij de Ruins of Unkah. Klim op het schip aan het eind van de steiger."],
    kitNote: "Trek lichte kleren aan, zoals <b>graceful</b>. Met het angler's of spirit angler's outfit krijg je iets meer xp. Met het spirit angler's outfit heb je ook geen touw nodig.",
    klaar: ["Pak op het schip wat je mist: een <b>rope</b>, hammer, harpoon en buckets liggen klaar.", "Vul je buckets met water."],
    inv: VOL(["Harpoon", "Harpoon", 1, "een dragon harpoon is sneller"], ["Rope", "Rope", 1, "om je vast te binden"], ["Hammer", "Hammer", 1, "om palen te repareren"], ["Bucket_of_water", "Bucket of water", 2, "om vuur te blussen"]),
    aanval: [
      {i: "Tempoross", n: "Grote golf", z: "Je leest dat er een <b>colossal wave</b> aankomt.", d: "Klik op een <b>mast of totempaal</b> om je vast te binden.", s: "je verliest vis en spullen"},
      {i: "Tempoross_cannons", n: "Vuur", z: "Er slaat bliksem in en er komt vuur.", d: "Blus het met een bucket of water. Anders verspreidt het zich.", s: "je verliest vis en spullen"},
      {i: "Tempoross_phase_two", n: "Kapotte paal", z: "Een mast of paal is stuk.", d: "Repareer hem met je hammer. Anders kun je je niet vastbinden.", s: "geen"}
    ],
    gevecht: ["Ren van het schip en vis bij de <b>dubbele plekken</b>, want daar gaat het sneller.", "Kook je vis bij de shrine. Gekookte vis geeft meer punten en doet meer schade.", "Stop de vis in de kist bij het <b>kanon</b>.", "Is zijn energie op? Ren naar de <b>spirit pool</b> en vis daar zijn essence weg.", "Dit herhaal je tot zijn essence op is. Dat moet binnen drie of vier rondes.", "Pak je punten en vis je beloning uit de <b>reward pool</b>."],
    fout: ["Blijven vissen als de golf er al is.", "Vuur laten branden bij je visplek.", "Te lang wachten met de kanonnen vullen."],
    dropNote: "Kansen per reward permit. Een potje geeft er een paar.",
    drops: [["Dragon harpoon", "1", "1 op 8.000"], ["Tome of water (empty)", "1", "1 op 1.600"], ["Fish barrel", "1", "1 op 400"], ["Tackle box", "1", "1 op 400"], ["Soaked page", "5 tot 25", "1 op 54"], ["Spirit flakes", "32 tot 64", "1 op 4"]]
  },
  wintertodt: {
    met: ["Groep", "Je doet het met iedereen in de wereld samen. Kies een drukke wereld."],
    hp: "Geen, wel energie", max: "Laag met warme kleren", zwak: "Vuur", bid: ["", "Niet nodig"],
    kort: "Een sneeuwstorm die je bestrijdt met <b>vuur</b>. Je hakt hout, stookt de vuren op en helpt de pyromancers. Goed voor Firemaking-xp en rustig te doen.",
    reis: ["Teleporteer met een <b>games necklace</b> naar Wintertodt Camp.", "Er staat een bank vlak bij de ingang."],
    kitNote: "Trek minstens <b>4 warme kledingstukken</b> aan, zoals het clue hunter-outfit of het pyromancer-outfit. Je gewone armour helpt hier niet.",
    klaar: ["Controleer of je 4 warme stukken aan hebt.", "Een <b>steel axe</b> is met 46 Woodcutting al snel genoeg."],
    inv: VOL(["Steel_axe", "Axe", 1, "voor de bruma roots, je mag hem ook dragen"], ["Tinderbox", "Tinderbox", 1, "om de vuren aan te steken"], ["Knife", "Knife", 1, "om kindling te snijden, geeft meer punten"], ["Hammer", "Hammer", 1, "om vuren te repareren"], ["Rejuvenation_potion_%284%29", "Rejuvenation potion", 2, "maak je binnen, geeft warmte"]),
    aanval: [
      {i: "Fighting_the_Wintertodt", n: "Kou", z: "Je warmte zakt af en toe.", d: "Draag 4 warme stukken en sta dicht bij brandende vuren.", s: "10 tot 15% van je warmte"},
      {i: "Wintertodt_boss_HUD", n: "Vallende sneeuw", z: "Er valt zware sneeuw in een vak van 3 bij 3 om je heen.", d: "Stap uit het vak.", s: "ongeveer het dubbele"},
      {i: "Burning_brazier", n: "Vuur gaat uit of breekt", z: "Er valt sneeuw op een vuurbak.", d: "Stap weg. Repareer de bak en <b>steek hem weer aan</b>. Dat geeft punten en xp.", s: "hard als je ernaast staat"},
      {i: "Incapacitated_Pyromancer", n: "Pyromancer is neer", z: "Een pyromancer ligt op de grond.", d: "Geef haar een <b>rejuvenation potion</b>.", s: "geen"}
    ],
    gevecht: ["Steek de vuurbak in jouw hoek aan.", "Hak <b>bruma roots</b> naast de bak.", "Wil je meer punten? Snijd ze met je knife tot kindling. Wil je alleen Firemaking-xp? Gooi ze er zo in.", "Steek je vuur steeds opnieuw aan als het uitgaat.", "Zorg voor minstens <b>500 punten</b>, anders krijg je geen beloning.", "Pak je loot uit de <b>reward cart</b>."],
    fout: ["Zonder warme kleren beginnen.", "Een vuur uit laten staan omdat je nog aan het hakken bent.", "Net onder de 500 punten stoppen."],
    dropNote: "Kansen per beurt uit de reward cart. Hoe meer punten, hoe meer beurten.",
    drops: [["Dragon axe", "1", "1 op 10.000"], ["Tome of fire (empty)", "1", "1 op 1.000"], ["Pyromancer garb", "1", "1 op 150"], ["Warm gloves", "1", "1 op 150"], ["Bruma torch", "1", "1 op 150"], ["Burnt page", "7 tot 29", "1 op 45"]]
  }
});
