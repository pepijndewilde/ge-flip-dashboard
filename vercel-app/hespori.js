/* ---------- Hespori: wat je nodig hebt en wat het oplevert ---------- */
// Droptabel van de OSRS Wiki (Hespori). Eerst 1/35 kans op de bucket; anders één worp op de hoofdtabel (totaal 80/80).
const H_BUCKET = {name: "Bottomless compost bucket", chance: 1 / 35};
// [naam, min, max, kans uit 80]
const H_MAIN = [
  ["Watermelon seed",10,20,2],["Snape grass seed",6,16,2],
  ["White lily seed",8,18,5],["Limpwurt seed",6,14,2],
  ["Wildblood seed",10,20,2],
  ["Whiteberry seed",10,16,2],["Poison ivy seed",8,16,2],
  ["Irit seed",2,8,3],["Avantoe seed",2,5,3],["Kwuarm seed",2,5,3],["Toadflax seed",2,5,3],["Cadantine seed",2,5,3],
  ["Lantadyme seed",2,5,3],["Dwarf weed seed",2,5,3],["Ranarr seed",1,2,2],["Snapdragon seed",1,1,2],["Torstol seed",1,1,2],
  ["Maple seed",2,4,4],["Willow seed",2,5,3],["Yew seed",1,1,2],["Magic seed",1,1,1],
  ["Pineapple seed",3,6,3],["Papaya tree seed",1,3,3],["Palm tree seed",1,3,3],["Dragonfruit tree seed",1,1,2],
  ["Teak seed",2,5,4],["Mahogany seed",1,3,3],["Cactus seed",4,14,2],["Potato cactus seed",4,14,2],
  ["Celastrus seed",1,1,2],["Spirit seed",1,1,1],["Redwood tree seed",1,1,1]
];
const H_DEF = {farm: "70"};
let H = {...H_DEF};
try { Object.assign(H, JSON.parse(localStorage.getItem("gehespori") || "{}")); } catch (e) {}
const saveH = () => { try { localStorage.setItem("gehespori", JSON.stringify(H)); } catch (e) {} };

let hIdx = null;
const hFind = n => {
  if (!mapping) return null;
  if (!hIdx) hIdx = new Map(mapping.map(it => [it.name.toLowerCase(), it]));
  return hIdx.get(n.toLowerCase()) || null;
};
// Wat je krijgt als je meteen verkoopt: laagste recente prijs, min 2% belasting
const hSell = it => {
  if (!it) return null;
  const p = latest[it.id] || {}, v = hour[it.id] || {};
  const lo = p.low || v.avgLowPrice;
  return lo ? lo - tax(it.id, lo) : null;
};

let HESP = 0; // gemiddelde waarde per kill, ook voor het overzicht
function hespori() {
  if (!mapping) return;
  const lvl = Math.max(65, Math.min(99, Math.round(num(H.farm)) || 70));
  const rows = [];
  let main = 0;
  for (const [name, a, b, k] of H_MAIN) {
    const it = hFind(name), unit = hSell(it), avg = (a + b) / 2, chance = k / 80;
    const val = unit == null ? 0 : unit * avg;
    main += chance * val;
    rows.push({name, it, qty: a === b ? String(a) : `${a}–${b}`, chance, unit, contrib: (1 - H_BUCKET.chance) * chance * val});
  }
  const bIt = hFind(H_BUCKET.name), bUnit = hSell(bIt);
  rows.push({name: H_BUCKET.name, it: bIt, qty: "1", chance: H_BUCKET.chance, unit: bUnit, contrib: H_BUCKET.chance * (bUnit || 0)});
  const ev = H_BUCKET.chance * (bUnit || 0) + (1 - H_BUCKET.chance) * main;
  HESP = ev;
  const tangle = 7000 - lvl * 25;

  $("hkpis").innerHTML = [
    [short(ev) + " gp", "gemiddelde waarde per kill (live, direct verkocht)"],
    ["12.600 xp", "Farming-xp per kill (12.915 met farmer's outfit)"],
    [bUnit ? short(bUnit) + " gp" : "–", "bottomless compost bucket, kans 1 op 35"],
    ["1 op " + gp(tangle), `kans op het Tangleroot-pet bij ${lvl} Farming`]
  ].map(([b, s]) => `<div class="kpi"><b>${b}</b><span>${esc(s)}</span></div>`).join("");

  rows.sort((x, y) => y.contrib - x.contrib);
  $("hbody").innerHTML = rows.map(r => `<tr>
    <td>${r.it ? `<img src="${icon(r.it)}" alt="" loading="lazy" onerror="this.style.visibility='hidden'"><a href="${wiki(r.it.id)}" target="_blank" rel="noopener">${esc(r.name)}</a>` : esc(r.name)}</td>
    <td>${r.qty}</td><td>1 op ${gp(1 / r.chance)}</td>
    <td>${r.unit == null ? "niet te koop" : gp(r.unit)}</td>
    <td class="win">${r.unit == null ? "–" : gp(r.contrib)}</td></tr>`).join("");
  $("hfarm").value = H.farm;
}

$("hfarm").addEventListener("input", () => { H.farm = $("hfarm").value; saveH(); hespori(); });

// Meeneemlijst: vinkjes onthouden in deze browser
let HP = {};
try { HP = JSON.parse(localStorage.getItem("gehesporipack") || "{}"); } catch (e) {}
const packBoxes = [...document.querySelectorAll("[data-pk]")];
for (const c of packBoxes) {
  c.checked = !!HP[c.dataset.pk];
  c.addEventListener("change", () => { HP[c.dataset.pk] = c.checked; try { localStorage.setItem("gehesporipack", JSON.stringify(HP)); } catch (e) {} });
}
$("hreset").addEventListener("click", () => { HP = {}; for (const c of packBoxes) c.checked = false; try { localStorage.removeItem("gehesporipack"); } catch (e) {} });
