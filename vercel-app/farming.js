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
  $("sk-smithing").hidden = s !== "smithing"; $("sk-farming").hidden = s !== "farming";
  try { localStorage.setItem("geskillpick", s); } catch (e) {}
  if (!$("tab-skills").hidden && location.hash !== "#" + s) history.replaceState(null, "", "#" + s);
};
for (const b of document.querySelectorAll("[data-sk]")) b.addEventListener("click", () => showSkill(b.dataset.sk));
showSkill(location.hash === "#farming" ? "farming" : location.hash === "#smithing" ? "smithing" : (localStorage.getItem("geskillpick") || "smithing"));
addEventListener("hashchange", () => { if (["#farming", "#smithing"].includes(location.hash)) showSkill(location.hash.slice(1)); });
