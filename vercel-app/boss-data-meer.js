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
