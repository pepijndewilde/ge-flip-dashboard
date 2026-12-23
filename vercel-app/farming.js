/* ---------- Skills: Farming (herbs) ---------- */
// Bron: OSRS Wiki. [naam, seed, grimy herb, level, plant-xp, oogst-xp, CTS laag, CTS hoog]
const HERBS = [
  ["Guam", "Guam seed", "Grimy guam leaf", 9, 11, 12.5, 25, 80],
  ["Marrentill", "Marrentill seed", "Grimy marrentill", 14, 13.5, 15, 28, 80],
  ["Tarromin", "Tarromin seed", "Grimy tarromin", 19, 16, 18, 31, 80],
  ["Harralander", "Harralander seed", "Grimy harralander", 26, 21.5, 24, 36, 80],
  ["Ranarr", "Ranarr seed", "Grimy ranarr weed", 32, 26.5, 30.5, 39, 80],
  ["Toadflax", "Toadflax seed", "Grimy toadflax", 38, 34, 38.5, 43, 80],
  ["Irit", "Irit seed", "Grimy irit leaf", 44, 43, 48.5, 46, 80],
  ["Avantoe", "Avantoe seed", "Grimy avantoe", 50, 54.5, 61.5, 50, 80],
  ["Kwuarm", "Kwuarm seed", "Grimy kwuarm", 56, 69, 78, 54, 80],
  ["Snapdragon", "Snapdragon seed", "Grimy snapdragon", 62, 87.5, 98.5, 57, 80],
  ["Cadantine", "Cadantine seed", "Grimy cadantine", 67, 106.5, 120, 60, 80],
  ["Lantadyme", "Lantadyme seed", "Grimy lantadyme", 73, 134.5, 151.5, 64, 80],
  ["Dwarf weed", "Dwarf weed seed", "Grimy dwarf weed", 79, 170.5, 192, 67, 80],
  ["Torstol", "Torstol seed", "Grimy torstol", 85, 199.5, 224.5, 71, 80]
];
const COMPOST = [["", "Geen compost", 0], ["Compost", "Compost", 1], ["Supercompost", "Supercompost", 2], ["Ultracompost", "Ultracompost", 3]];
const F_DEF = {lvl: "70", compost: "3", sec: false, attas: false, patches: "1"};
let F = {...F_DEF};
try { Object.assign(F, JSON.parse(localStorage.getItem("gefarming") || "{}")); } catch (e) {}
const saveF = () => { try { localStorage.setItem("gefarming", JSON.stringify(F)); } catch (e) {} };

let fIdx = null;
const fFind = n => {
  if (!mapping) return null;
  if (!fIdx) fIdx = new Map(mapping.map(it => [it.name.toLowerCase(), it]));
  return fIdx.get(n.toLowerCase()) || null;
};
const fBuy = it => { if (!it) return null; const p = latest[it.id] || {}, v = hour[it.id] || {}; return p.high || v.avgHighPrice || null; };
const fSell = it => { if (!it) return null; const p = latest[it.id] || {}, v = hour[it.id] || {}; const lo = p.low || v.avgLowPrice; return lo ? lo - tax(it.id, lo) : null; };

// Gemiddeld aantal herbs per patch (formule van de OSRS Wiki, "Variable crop yield")
function herbYield(low, high, lvl, lives) {
  const ib = F.sec ? 0.1 : 0;
  let lo = Math.floor(low * (1 + ib)), hi = Math.floor(high * (1 + ib));
  if (F.attas) { lo = Math.floor(lo * 1.05); hi = Math.floor(hi * 1.05); }
  const save = (1 + Math.floor(lo * (99 - lvl) / 98 + hi * (lvl - 1) / 98 + 0.5)) / 256;
  return lives / (1 - save);
}

function farming() {
  if (!mapping) return;
  const lvl = Math.max(1, Math.min(99, Math.round(num(F.lvl)) || 70));
  const c = COMPOST[+F.compost] || COMPOST[0];
  const cIt = c[0] ? fFind(c[0]) : null, cCost = cIt ? (fBuy(cIt) || 0) : 0;
  const lives = 3 + c[2];
  const rows = HERBS.map(([name, seed, grimy, req, pxp, hxp, lo, hi]) => {
    const sIt = fFind(seed), gIt = fFind(grimy);
    const sP = fBuy(sIt), gP = fSell(gIt), y = herbYield(lo, hi, lvl, lives);
    const profit = sP != null && gP != null ? y * gP - sP - cCost : null;
    return {name, sIt, gIt, req, sP, gP, y, profit, xp: pxp + y * hxp, ok: req <= lvl};
  });

  // Avantoe-contract
  const av = rows.find(r => r.name === "Avantoe");
  $("fav").innerHTML = [
    [av.sP ? gp(av.sP) + " gp" : "–", "avantoe seed kopen (direct)"],
    [av.y.toFixed(1).replace(".", ","), `herbs per patch (gemiddeld, ${esc(c[1].toLowerCase())}${F.sec ? ", magic secateurs" : ""})`],
    [av.gP ? gp(av.gP) + " gp" : "–", "per grimy avantoe (verkopen, na belasting)"],
    [av.profit != null ? (av.profit >= 0 ? "+" : "") + short(av.profit) + " gp" : "–", "winst per patch, na seed" + (cCost ? " en compost" : "")]
  ].map(([b, s]) => `<div class="kpi"><b>${b}</b><span>${s}</span></div>`).join("");

  // Herb run: wat levert elke herb op
  const n = Math.max(1, Math.min(10, Math.round(num(F.patches)) || 1));
  const can = rows.filter(r => r.ok && r.profit != null).sort((a, b) => b.profit - a.profit);
  const best = can[0];
  $("fbest").innerHTML = best
    ? `Beste herb op level ${lvl}: <b>${esc(best.name)}</b>, ongeveer <b>${short(best.profit)} gp</b> per patch` + (n > 1 ? `, dus ${short(best.profit * n)} gp per run van ${n} patches.` : ".")
    : "Nog geen herbs met prijsdata op dit level.";
  rows.sort((a, b) => (b.ok - a.ok) || ((b.profit ?? -1e12) - (a.profit ?? -1e12)));
  $("fbody").innerHTML = rows.map(r => `<tr class="${r.ok ? "" : "lock"}">
    <td>${r.gIt ? `<img src="${icon(r.gIt)}" alt="" loading="lazy" onerror="this.style.visibility='hidden'"><a href="${wiki(r.gIt.id)}" target="_blank" rel="noopener">${esc(r.name)}</a>` : esc(r.name)}${r === best ? ' <span class="tag req">beste</span>' : ""}</td>
    <td>${r.req}${r.ok ? "" : " 🔒"}</td><td>${r.sP != null ? gp(r.sP) : "–"}</td><td>${r.gP != null ? gp(r.gP) : "–"}</td>
    <td>${r.y.toFixed(1).replace(".", ",")}</td>
    <td class="${r.profit == null ? "" : r.profit >= 0 ? "win" : "loss"}">${r.profit != null ? gp(r.profit) : "–"}</td>
    <td>${gp(r.xp)}</td></tr>`).join("");
  $("fcost").textContent = cIt ? `${c[1]} kost nu ${gp(cCost)} gp per patch en is meegerekend.` : "Zonder compost heb je 3 oogst-levens in plaats van 6 (ultracompost).";
}

const syncF = () => {
  $("fLvl").value = F.lvl; $("fCompost").value = F.compost; $("fSec").checked = F.sec; $("fAttas").checked = F.attas; $("fPatches").value = F.patches;
};
for (const [id, k] of [["fLvl", "lvl"], ["fPatches", "patches"]]) $(id).addEventListener("input", () => { F[k] = $(id).value; saveF(); farming(); });
$("fCompost").addEventListener("change", () => { F.compost = $("fCompost").value; saveF(); farming(); });
for (const [id, k] of [["fSec", "sec"], ["fAttas", "attas"]]) $(id).addEventListener("change", () => { F[k] = $(id).checked; saveF(); farming(); });
syncF();

// Keuze Smithing / Farming binnen de Skills-tab
const showSkill = s => {
  for (const b of document.querySelectorAll("[data-sk]")) b.setAttribute("aria-pressed", b.dataset.sk === s);
  for (const k of ["smithing", "farming", "slayer"]) $("sk-" + k).hidden = s !== k;
  try { localStorage.setItem("geskillpick", s); } catch (e) {}
  if (!$("tab-skills").hidden && location.hash !== "#" + s) history.replaceState(null, "", "#" + s);
};
for (const b of document.querySelectorAll("[data-sk]")) b.addEventListener("click", () => showSkill(b.dataset.sk));
// Onderdelen binnen een skill (bijv. Slayer: teller, monsters, masters); de laatste keuze blijft bewaard
let SUB = {};
try { SUB = JSON.parse(localStorage.getItem("gesub") || "{}") || {}; } catch (e) {}
for (const nav of document.querySelectorAll("[data-subnav]")) {
  const skill = nav.dataset.subnav, btns = [...nav.querySelectorAll("[data-sub]")];
  const show = k => {
    for (const b of btns) {
      b.setAttribute("aria-pressed", b.dataset.sub === k);
      document.querySelector(`[data-panel="${skill}-${b.dataset.sub}"]`).hidden = b.dataset.sub !== k;
    }
  };
  for (const b of btns) b.addEventListener("click", () => {
    show(b.dataset.sub); SUB[skill] = b.dataset.sub;
    try { localStorage.setItem("gesub", JSON.stringify(SUB)); } catch (e) {}
  });
  show(btns.some(b => b.dataset.sub === SUB[skill]) ? SUB[skill] : btns[0].dataset.sub);
}
showSkill(["#farming", "#smithing", "#slayer"].includes(location.hash) ? location.hash.slice(1) : (localStorage.getItem("geskillpick") || "smithing"));
addEventListener("hashchange", () => { if (["#farming", "#smithing", "#slayer"].includes(location.hash)) showSkill(location.hash.slice(1)); });

/* ---------- Tree run ---------- */
// Bron: OSRS Wiki. [naam, seed, sapling, level, plant-xp, check-xp, groeitijd, betaling (aantal, item, tekst)]
const TREES = [
  ["Oak", "Acorn", "Oak sapling", 15, 14, 467.3, "2 u 40 min", [1, "Tomatoes(5)", "1 mand tomaten"]],
  ["Willow", "Willow seed", "Willow sapling", 30, 25, 1456.5, "4 u", [1, "Apples(5)", "1 mand appels"]],
  ["Maple", "Maple seed", "Maple sapling", 45, 45, 3403.4, "5 u 20 min", [1, "Oranges(5)", "1 mand sinaasappels"]],
  ["Yew", "Yew seed", "Yew sapling", 60, 81, 7069.9, "6 u 5 min", [10, "Cactus spine", "10 cactus spines"]],
  ["Magic", "Magic seed", "Magic sapling", 75, 145.5, 13768.3, "8 u", [25, "Coconut", "25 coconuts"]]
];
const FRUITS = [
  ["Apple", "Apple tree seed", "Apple sapling", 27, 22, 1199.5, "16 u", [9, "Sweetcorn", "9 sweetcorn"]],
  ["Banana", "Banana tree seed", "Banana sapling", 33, 28, 1750.5, "16 u", [4, "Apples(5)", "4 manden appels"]],
  ["Orange", "Orange tree seed", "Orange sapling", 39, 35.5, 2470.2, "16 u", [3, "Strawberries(5)", "3 manden aardbeien"]],
  ["Curry", "Curry tree seed", "Curry sapling", 42, 40, 2906.9, "16 u", [5, "Bananas(5)", "5 manden bananen"]],
  ["Pineapple", "Pineapple seed", "Pineapple sapling", 51, 57, 4605, "16 u", [10, "Watermelon", "10 watermelons"]],
  ["Papaya", "Papaya tree seed", "Papaya sapling", 57, 72, 6146.6, "16 u", [10, "Pineapple", "10 pineapples"]],
  ["Palm", "Palm tree seed", "Palm sapling", 68, 110.5, 10150.1, "16 u", [15, "Papaya fruit", "15 papaya fruit"]],
  ["Dragonfruit", "Dragonfruit tree seed", "Dragonfruit sapling", 81, 140, 17335, "16 u", [15, "Coconut", "15 coconuts"]]
];
const T_DEF = {trees: "6", fruits: "4", pay: true};
let T = {...T_DEF};
try { Object.assign(T, JSON.parse(localStorage.getItem("getreerun") || "{}")); } catch (e) {}
const saveT = () => { try { localStorage.setItem("getreerun", JSON.stringify(T)); } catch (e) {} };

function treeRows(list, lvl) {
  return list.map(([name, seed, sap, req, pxp, cxp, time, [pn, pItem, pTxt]]) => {
    const sP = fBuy(fFind(seed)), spP = fBuy(fFind(sap));
    const buy = [sP, spP].filter(v => v != null);
    const plant = buy.length ? Math.min(...buy) : null;
    const pay = fBuy(fFind(pItem)), payCost = pay != null ? pay * pn : null;
    const cost = plant == null ? null : plant + (T.pay ? (payCost || 0) : 0);
    const xp = pxp + cxp;
    return {name, it: fFind(sap), req, ok: req <= lvl, plant, payCost, pTxt, cost, xp, time, gpxp: cost != null ? cost / xp : null,
      via: spP != null && plant === spP ? "sapling" : "seed"};
  });
}

function treeRun() {
  if (!mapping) return;
  const lvl = Math.max(1, Math.min(99, Math.round(num(F.lvl)) || 70));
  const nT = Math.max(0, Math.min(7, Math.round(num(T.trees)))), nF = Math.max(0, Math.min(7, Math.round(num(T.fruits))));
  const tr = treeRows(TREES, lvl), fr = treeRows(FRUITS, lvl);
  // Beste = hoogste level dat je kunt planten (meeste xp per boom)
  const pick = rows => rows.filter(r => r.ok && r.cost != null).sort((a, b) => b.xp - a.xp)[0] || null;
  const bt = pick(tr), bf = pick(fr);
  const runXp = (bt ? bt.xp * nT : 0) + (bf ? bf.xp * nF : 0), runCost = (bt ? bt.cost * nT : 0) + (bf ? bf.cost * nF : 0);
  $("tkpis").innerHTML = [
    [bt ? esc(bt.name) : "–", bt ? `beste boom op ${lvl} (${gp(bt.xp)} xp per stuk)` : "geen boom op dit level"],
    [bf ? esc(bf.name) : "–", bf ? `beste fruitboom (${gp(bf.xp)} xp per stuk)` : "geen fruitboom op dit level"],
    [short(runXp) + " xp", `per run (${nT} bomen + ${nF} fruitbomen)`],
    [short(runCost) + " gp", `kosten per run${T.pay ? ", met betalen aan de boer" : ""}`]
  ].map(([b, s]) => `<div class="kpi"><b>${b}</b><span>${s}</span></div>`).join("");
  const body = (rows, best) => rows.slice().reverse().map(r => `<tr class="${r.ok ? "" : "lock"}">
    <td>${r.it ? `<img src="${icon(r.it)}" alt="" loading="lazy" onerror="this.style.visibility='hidden'"><a href="${wiki(r.it.id)}" target="_blank" rel="noopener">${esc(r.name)}</a>` : esc(r.name)}${r === best ? ' <span class="tag req">beste</span>' : ""}</td>
    <td>${r.req}${r.ok ? "" : " 🔒"}</td><td>${gp(r.xp)}</td><td>${r.plant != null ? gp(r.plant) + (r.via === "sapling" ? " (sapling)" : "") : "–"}</td>
    <td>${esc(r.pTxt)}${r.payCost != null ? ` (${short(r.payCost)})` : ""}</td><td>${r.gpxp != null ? r.gpxp.toFixed(1).replace(".", ",") : "–"}</td><td>${r.time}</td></tr>`).join("");
  $("tbody").innerHTML = body(tr, bt);
  $("frbody").innerHTML = body(fr, bf);
}

const syncT = () => { $("tTrees").value = T.trees; $("tFruits").value = T.fruits; $("tPay").checked = T.pay; };
for (const [id, k] of [["tTrees", "trees"], ["tFruits", "fruits"]]) $(id).addEventListener("input", () => { T[k] = $(id).value; saveT(); treeRun(); });
$("tPay").addEventListener("change", () => { T.pay = $("tPay").checked; saveT(); treeRun(); });
$("fLvl").addEventListener("input", () => treeRun());
syncT();

// Route: vinkjes onthouden
let TR = {};
try { TR = JSON.parse(localStorage.getItem("getreeroute") || "{}"); } catch (e) {}
const routeBoxes = [...document.querySelectorAll("[data-tr]")];
for (const c of routeBoxes) {
  c.checked = !!TR[c.dataset.tr];
  c.addEventListener("change", () => { TR[c.dataset.tr] = c.checked; try { localStorage.setItem("getreeroute", JSON.stringify(TR)); } catch (e) {} });
}
$("treset").addEventListener("click", () => { TR = {}; for (const c of routeBoxes) c.checked = false; try { localStorage.removeItem("getreeroute"); } catch (e) {} });

/* ---------- Kaartje met groene stip (tegels van de OSRS Wiki-kaart) ---------- */
let MAPVER = "2026-11-25_b", mapVerChecked = false;
const MAPZ = 2, TILE = 256;
async function checkMapVersion() {
  if (mapVerChecked) return; mapVerChecked = true;
  try {
    const r = await fetch("https://oldschool.runescape.wiki/api.php?action=parse&text=%7B%7BMap%7C3193,3231%7D%7D&prop=text&contentmodel=wikitext&format=json&origin=*");
    const m = JSON.stringify(await r.json()).match(/versions\/([^/]+)\/tiles/);
    if (m && m[1] !== MAPVER) { MAPVER = m[1]; for (const el of document.querySelectorAll(".minimap")) drawMap(el); }
  } catch (e) {}
}
function drawMap(box) {
  const x = +box.dataset.x, y = +box.dataset.y, mid = +(box.dataset.m || 0), s = 2 ** MAPZ;
  const W = box.clientWidth || 320, H = box.clientHeight || 240;
  // Pixelpositie op de wereldkaart (noord = boven); midden van het vakje
  const px = (x + 0.5) * s, py = -(y + 0.5) * s;
  const left = px - W / 2, top = py - H / 2;
  const tx0 = Math.floor(left / TILE), tx1 = Math.floor((left + W) / TILE);
  const ty0 = Math.floor(top / TILE), ty1 = Math.floor((top + H) / TILE);
  let html = "";
  for (let tx = tx0; tx <= tx1; tx++) for (let ty = ty0; ty <= ty1; ty++) {
    const src = `https://maps.runescape.wiki/osrs/versions/${MAPVER}/tiles/rendered/${mid}/${MAPZ}/${+(box.dataset.p || 0)}_${tx}_${-ty - 1}.png`;
    html += `<img src="${src}" alt="" style="left:${tx * TILE - left}px;top:${ty * TILE - top}px" onerror="this.style.visibility='hidden'">`;
  }
  box.innerHTML = html + `<span class="pin" style="left:${W / 2}px;top:${H / 2}px"></span>`;
}
function bindMap(a) {
  const m = a.getAttribute("href").match(/#\d+\/(-?\d+)\/(\d+)\/(\d+)\/(\d+)/);
  if (!m || a.dataset.bound) return; // twee keer koppelen = open en meteen weer dicht
  a.dataset.bound = 1;
  a.removeAttribute("target"); a.setAttribute("role", "button"); a.setAttribute("aria-expanded", "false");
  a.addEventListener("click", e => {
    e.preventDefault();
    const label = a.closest(".pk"), open = label.nextElementSibling?.classList.contains("mapwrap");
    for (const w of document.querySelectorAll(".mapwrap")) { w.previousElementSibling.querySelector(".maplink").setAttribute("aria-expanded", "false"); w.remove(); }
    if (open) return;
    const wrap = document.createElement("div");
    wrap.className = "mapwrap";
    wrap.innerHTML = `<div class="minimap" data-m="${m[1]}" data-p="${m[2]}" data-x="${m[3]}" data-y="${m[4]}"></div><p class="note">De groene stip is de plek. Kaart: OSRS Wiki.</p>`;
    label.after(wrap); a.setAttribute("aria-expanded", "true");
    drawMap(wrap.firstChild); checkMapVersion();
    wrap.scrollIntoView({block: "nearest", behavior: "smooth"});
  });
}
for (const a of document.querySelectorAll(".maplink")) bindMap(a);

/* ---------- Slayer: bloodvelds ---------- */
// Mijn outfit: staat één keer hier en komt in elke kaart met data-outfit. [vinkje, plaatje, naam, label, soort, uitleg, GE-prijs tonen]
const OUTFIT = [
  ["n-helm", "Slayer_helmet_%28i%29", "Slayer helmet (i)", "hoofd", "opt", "15% meer magic damage op je taak, alleen met de (i)"],
  ["n-occ", "Occult_necklace", "Occult necklace", "heb je", "own", "nek, +5% damage"],
  ["n-dtop", "Dagon%27hai_robe_top", "Dagon'hai robe top", "heb je", "own", "+1% damage, +2 prayer"],
  ["n-dbot", "Dagon%27hai_robe_bottom", "Dagon'hai robe bottom", "heb je", "own", "+1% damage, +2 prayer"],
  ["n-spear", "Blue_Moon_spear", "Blue Moon spear", "heb je", "own", "tweehandig, +5% damage"],
  ["n-cape", "Saradomin_cape", "Saradomin cape", "heb je", "own", "later imbued via Mage Arena II: +2% damage"],
  ["n-boot", "Mystic_boots", "Mystic boots", "kopen", "req", "dure boots geven hier geen hogere hit", 1],
  ["n-mglov", "Mystic_gloves", "Mystic gloves", "voor nu", "req", "tot je Barrows gloves hebt", 1],
  ["n-ring", "Seers_ring", "Seers ring", "heb je", "own", "ring"],
  ["n-glov", "Barrows_gloves", "Barrows gloves", "later halen", "opt", "quest Recipe for Disaster afmaken: 175 quest points en 70 Cooking"]
];
for (const box of document.querySelectorAll("[data-outfit]")) box.innerHTML = `<h2 style="margin:0">Mijn magic-outfit</h2>
  <p class="sub" style="margin:6px 0 12px">Voor Ice Burst en Ice Barrage. Je hebt er Desert Treasure I voor nodig.</p>
  <div class="pack">${OUTFIT.map(([k, img, n, tag, cls, d, ge]) => `<label class="pk"><input type="checkbox" data-sl="${k}"><img src="https://oldschool.runescape.wiki/images/${img}.png" alt="" width="32" height="32" loading="lazy" onerror="this.style.visibility='hidden'"><span><b>${esc(n)}</b><span class="tag ${cls}">${tag}</span><small>${ge ? `<span data-gp="${esc(n)}">–</span> · ` : ""}${esc(d)}</small></span></label>`).join("")}</div>
  <p class="note"><b>Zo zet je het aan:</b> wissel naar Ancient Magicks, doe je spear aan, open je aanvalsstijl, kies <b>Autocast</b> en dan je spell.</p>`;
let SLP = {};
try { SLP = JSON.parse(localStorage.getItem("geslayerpack") || "{}"); } catch (e) {}
const slBoxes = [...document.querySelectorAll("[data-sl]")];
const syncSl = () => { for (const c of slBoxes) c.checked = !!SLP[c.dataset.sl]; };
for (const c of slBoxes) {
  c.checked = !!SLP[c.dataset.sl];
  c.addEventListener("change", () => { SLP[c.dataset.sl] = c.checked; syncSl(); try { localStorage.setItem("geslayerpack", JSON.stringify(SLP)); } catch (e) {} });
}
for (const b of document.querySelectorAll(".slreset")) b.addEventListener("click", () => {
  for (const c of b.closest(".mon").querySelectorAll("[data-sl]")) delete SLP[c.dataset.sl];
  syncSl();
  try { localStorage.setItem("geslayerpack", JSON.stringify(SLP)); } catch (e) {}
});
function slayer() {
  if (!mapping) return;
  const p = fBuy(fFind("Prayer potion(4)"));
  for (const e of document.querySelectorAll(".slpp")) e.textContent = p ? gp(p) + " gp" : "–";
  // Ice Burst: 4 water, 4 chaos en 2 death runes per keer
  const r = ["Water rune", "Chaos rune", "Death rune"].map(n => fBuy(fFind(n)));
  const burst = r.every(Boolean) ? gp(4 * r[0] + 4 * r[1] + 2 * r[2]) + " gp" : "–";
  for (const e of document.querySelectorAll(".iceb")) e.textContent = burst;
  // Ice Barrage: 6 water, 4 death en 2 blood runes per keer
  const bl = fBuy(fFind("Blood rune"));
  const barr = r[0] && r[2] && bl ? gp(6 * r[0] + 4 * r[2] + 2 * bl) + " gp" : "–";
  for (const e of document.querySelectorAll(".ibar")) e.textContent = barr;
  for (const e of document.querySelectorAll("[data-gp]")) { const v = fBuy(fFind(e.dataset.gp)); e.textContent = v ? gp(v) + " gp" : "–"; }
}

// Taken op rij: welke taak ben je en wanneer komt de volgende bonus
const S_MULT = [[1000, 50], [250, 35], [100, 25], [50, 15], [10, 5]];
const taskMult = n => (S_MULT.find(([k]) => n % k === 0) || [0, 1])[1];
function streak() {
  const raw = $("strk").value.trim(), msg = $("strkmsg"), done = parseInt(raw.replace(/\./g, ""), 10);
  if (!/^[\d.]+$/.test(raw) || !(done >= 0)) {
    msg.className = "streakmsg"; msg.textContent = raw ? "Vul een heel getal in, bijvoorbeeld 37." : "Vul je aantal in, dan zie je bij welke taak je Konar moet hebben.";
    $("strkkpis").innerHTML = ""; return;
  }
  const cur = done + 1, next = Math.ceil(cur / 10) * 10, mult = taskMult(next), left = next - cur;
  const du = 15 * mult, ko = 18 * mult;
  msg.className = "streakmsg" + (left === 0 ? " now" : "");
  msg.innerHTML = left === 0
    ? `Taak <b>${gp(cur)}</b> is je <b>bonustaak</b>. Haal deze bij <b>Konar</b>. Heb je hem al van een andere master, maak hem dan gewoon af.`
    : `Je bent bij taak <b>${gp(cur)}</b>. Doe eerst nog <b>${left} ${left === 1 ? "taak" : "taken"}</b> bij <b>Duradel</b> en haal taak <b>${gp(next)}</b> bij <b>Konar</b>.`;
  $("strkkpis").innerHTML = [["Taak " + gp(next), "je volgende bonustaak"], [gp(ko) + " punten", "als je die taak van Konar krijgt"], [gp(du) + " punten", "als je die taak van Duradel krijgt"]]
    .map(([b, t]) => `<div class="kpi"><b>${b}</b><span>${t}</span></div>`).join("");
}
const saveStreak = () => { try { localStorage.setItem("gestreak", $("strk").value); } catch (e) {} streak(); };
try { $("strk").value = localStorage.getItem("gestreak") || ""; } catch (e) {}
$("strk").addEventListener("input", saveStreak);
$("strkplus").addEventListener("click", () => { $("strk").value = (parseInt($("strk").value.replace(/\./g, ""), 10) || 0) + 1; saveStreak(); });
streak();
