/* ---------- Skills: Smithing ---------- */
const K_DEF = {sm:"mem", from:"70", to:"99", goal:"cheap", price:"fast", alch:false, smelt:false, vol:true};
let K = {...K_DEF};
try { Object.assign(K, JSON.parse(localStorage.getItem("geskills2") || "{}")); } catch (e) {}
const saveK = () => { try { localStorage.setItem("geskills2", JSON.stringify(K)); } catch (e) {} };
let nameIdx = null;
const norm = s => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const find = n => {
  if (!mapping) return null;
  if (!nameIdx) nameIdx = new Map(mapping.map(it => [norm(it.name), it]));
  return nameIdx.get(norm(n)) || null;
};
// XP per level (officiële OSRS-formule): XPL[99] = 13.034.431
const XPL = (() => { const t = [0, 0]; let p = 0; for (let n = 1; n < 99; n++) { p += Math.floor(n + 300 * Math.pow(2, n / 7)); t.push(Math.floor(p / 4)); } return t; })();

const METALS = [
  {key:"mithril", bar:"Mithril bar", pre:"Mithril", xp:50, base:50},
  {key:"adamant", bar:"Adamantite bar", pre:"Adamant", xp:62.5, base:70},
  {key:"rune", bar:"Runite bar", pre:"Rune", xp:75, base:85}
];
// [item, bars, aantal per keer, level boven basis, rune-level]
const SMITH = [
  ["dagger",1,1,0,85],["axe",1,1,1,86],["mace",1,1,2,87],["med helm",1,1,3,88],["bolts (unf)",1,10,3,88],
  ["sword",1,1,4,89],["dart tip",1,10,4,89],["nails",1,15,4,89],["arrowtips",1,15,5,90],["scimitar",2,1,5,90],
  ["limbs",1,1,6,91],["longsword",2,1,6,91],["full helm",2,1,7,92],["knife",1,5,7,92],["sq shield",2,1,8,93],
  ["warhammer",3,1,9,94],["battleaxe",3,1,10,95],["chainbody",3,1,11,96],["kiteshield",3,1,12,97],["claws",2,1,13,98],
  ["2h sword",3,1,14,99],["platelegs",3,1,16,99],["plateskirt",3,1,16,99],["platebody",5,1,18,99]
];
const smithName = (m, s) => s === "limbs" ? {mithril:"Mithril", adamant:"Adamantite", rune:"Runite"}[m.key] + " limbs"
  : s === "bolts (unf)" && m.key === "rune" ? "Runite bolts (unf)" : m.pre + " " + s;
const SMELT = [
  {label:"Steel bar (oven)", bar:"Steel bar", ores:[["Iron ore",1],["Coal",2]], lvl:30, xp:17.5},
  {label:"Gold bar (oven)", bar:"Gold bar", ores:[["Gold ore",1]], lvl:40, xp:22.5},
  {label:"Mithril bar (oven)", bar:"Mithril bar", ores:[["Mithril ore",1],["Coal",4]], lvl:50, xp:30},
  {label:"Adamantite bar (oven)", bar:"Adamantite bar", ores:[["Adamantite ore",1],["Coal",6]], lvl:70, xp:37.5},
  {label:"Runite bar (oven)", bar:"Runite bar", ores:[["Runite ore",1],["Coal",8]], lvl:85, xp:50},
  {label:"Gold bar (Blast Furnace, goldsmith gauntlets)", bar:"Gold bar", ores:[["Gold ore",1]], lvl:40, xp:56.2, mem:true},
  {label:"Steel bar (Blast Furnace)", bar:"Steel bar", ores:[["Iron ore",1],["Coal",1]], lvl:30, xp:17.5, mem:true},
  {label:"Mithril bar (Blast Furnace)", bar:"Mithril bar", ores:[["Mithril ore",1],["Coal",2]], lvl:50, xp:30, mem:true},
  {label:"Adamantite bar (Blast Furnace)", bar:"Adamantite bar", ores:[["Adamantite ore",1],["Coal",3]], lvl:70, xp:37.5, mem:true},
  {label:"Runite bar (Blast Furnace)", bar:"Runite bar", ores:[["Runite ore",1],["Coal",4]], lvl:85, xp:50, mem:true}
];

// Koop- en verkoopprijs, snel (insta) of geduldig (bieden)
const px = (it, side) => {
  const p = latest[it.id] || {}, v = hour[it.id] || {};
  // Bescherming tegen troll-trades: de laatste trade telt alleen als die binnen 25% van het uurgemiddelde ligt
  const near = (x, avg) => x && (!avg || Math.abs(x - avg) / avg <= 0.25);
  const lo = near(p.low, v.avgLowPrice) ? p.low : (v.avgLowPrice || null);
  const hi = near(p.high, v.avgHighPrice) ? p.high : (v.avgHighPrice || null);
  if (!lo || !hi) return null;
  if (K.price === "fast") return side === "buy" ? hi : lo;
  return side === "buy" ? Math.min(lo + 1, hi) : Math.max(hi - 1, lo);
};
// Beste manier om één stuk kwijt te raken: GE (na belasting) of high alch (min nature rune)
const sellUnit = (it, nat) => {
  const opts = [];
  const v = hour[it.id] || {}, vol = (v.highPriceVolume || 0) + (v.lowPriceVolume || 0);
  const s = px(it, "sell");
  if (s && (!K.vol || vol >= 20)) opts.push({v: s - tax(it.id, s), via: "GE"});
  if (K.alch && nat && it.highalch) opts.push({v: it.highalch - nat, via: "Alch"});
  return opts.sort((a, b) => b.v - a.v)[0] || null;
};

function methods() {
  const out = [], f2p = K.sm === "f2p";
  const natIt = find("Nature rune"), nat = natIt ? px(natIt, "buy") : null;
  for (const m of METALS) {
    const barIt = find(m.bar); if (!barIt) continue;
    const barP = px(barIt, "buy"); if (!barP) continue;
    for (const [s, bars, qty, off, rl] of SMITH) {
      const it = find(smithName(m, s)); if (!it) continue;
      if (f2p && (it.members || barIt.members)) continue;
      const u = sellUnit(it, nat); if (!u) continue;
      const lvl = m.key === "rune" ? rl : m.base + off;
      const xpA = bars * m.xp, cost = bars * barP, rev = qty * u.v;
      const perInv = Math.floor(27 / bars), sec = perInv * 3 + 12;
      out.push({it, label: it.name + (qty > 1 ? ` (${qty} per keer)` : ""), kind: "smith", lvl, xpA, bars, qty,
        buyName: barIt.name, buyP: barP, sellP: u.v, via: u.via, cost, rev, profit: rev - cost,
        gpxp: (rev - cost) / xpA, xph: 3600 / sec * perInv * xpA});
    }
  }
  if (K.smelt) for (const r of SMELT) {
    if (f2p && r.mem) continue;
    const barIt = find(r.bar); if (!barIt) continue;
    let cost = 0, ok = true, desc = [];
    for (const [n, c] of r.ores) {
      const o = find(n), p = o && px(o, "buy");
      if (!p) { ok = false; break; }
      cost += p * c; desc.push(`${c}× ${n}`);
    }
    if (!ok) continue;
    const u = sellUnit(barIt, null); if (!u) continue;
    out.push({it: barIt, label: r.label, kind: "smelt", lvl: r.lvl, xpA: r.xp, bars: 1, qty: 1,
      buyName: desc.join(" + "), buyP: cost, sellP: u.v, via: u.via, cost, rev: u.v, profit: u.v - cost,
      gpxp: (u.v - cost) / r.xp, xph: null});
  }
  return out;
}

const questFor = m => /dart tip/i.test(m.it.name) ? "een groot deel van The Tourist Trap" : / claws$/i.test(m.it.name) ? "Death Plateau" : "";
const better = (a, b) => K.goal === "fast"
  ? ((b.xph || 0) - (a.xph || 0)) || (b.gpxp - a.gpxp)
  : (b.gpxp - a.gpxp) || ((b.xph || 0) - (a.xph || 0));
const lv = v => Math.max(1, Math.min(99, Math.round(num(v)) || 1));

function skills() {
  syncK();
  if (!mapping) return;
  const all = methods();
  let from = lv(K.from), to = lv(K.to);
  if (to <= from) to = Math.min(99, from + 1);
  if (from >= 99) from = 98;

  // Per level de beste methode kiezen, dan opeenvolgende levels samenvoegen tot stukken
  const segs = [];
  for (let L = from; L < to; L++) {
    const pool = all.filter(m => m.lvl <= L && (K.goal !== "fast" || m.xph));
    const best = pool.sort(better)[0] || null;
    const last = segs[segs.length - 1];
    if (last && last.m === best) last.to = L + 1;
    else segs.push({from: L, to: L + 1, m: best});
  }
  let tXp = 0, tWin = 0, tHrs = 0, hrsKnown = true;
  for (const s of segs) {
    s.xp = XPL[s.to] - XPL[s.from];
    tXp += s.xp;
    if (!s.m) { hrsKnown = false; continue; }
    s.acts = Math.ceil(s.xp / s.m.xpA);
    s.win = s.acts * s.m.profit;
    s.hrs = s.m.xph ? s.xp / s.m.xph : null;
    tWin += s.win;
    if (s.hrs == null) hrsKnown = false; else tHrs += s.hrs;
  }
  const uur = h => h < 1 ? `ongeveer ${Math.max(5, Math.round(h * 60 / 5) * 5)} min` : `ongeveer ${h.toLocaleString("nl-NL", {maximumFractionDigits: 1})} uur`;
  const signed = n => `<span class="${n >= 0 ? "win" : "loss"}">${n >= 0 ? "+" : "−"}${short(Math.abs(n))} gp</span>`;

  $("ssub").textContent = `Van level ${from} naar ${to}: ${gp(tXp)} xp. ${K.sm === "f2p" ? "Alleen F2P-items, te maken bij een aambeeld (bijvoorbeeld Varrock West, vlak bij de bank)." : "Members: alle items en methodes."} ${K.goal === "fast" ? "Gekozen op de meeste xp per uur." : "Gekozen op het minste verlies (of de meeste winst) per xp."}`;
  $("route").innerHTML = segs.map((s, i) => {
    if (!s.m) return `<article class="card"><div class="hd"><span class="nr">${i + 1}</span>Level ${s.from} → ${s.to}</div><p class="tip warn">Geen methode met prijsdata. Zet "Alleen items die genoeg verhandeld worden" uit of kies Members.</p></article>`;
    const m = s.m;
    const koop = m.kind === "smith" ? `Koop ${gp(s.acts * m.bars)}× ${esc(m.buyName)}` : `Per bar: ${esc(m.buyName)}`;
    return `<article class="card">
      <div class="hd"><span class="nr">${i + 1}</span><img src="${icon(m.it)}" alt="" width="24" height="24" onerror="this.style.visibility='hidden'"><a href="${wiki(m.it.id)}" target="_blank" rel="noopener">${esc(m.label)}</a>${m.it.members ? ' <span class="mem">M</span>' : ""}</div>
      <p class="lvl">Level ${s.from} → ${s.to} · ${gp(s.xp)} xp</p>
      <div class="prices"><div class="buy"><span>${koop}</span><b>${gp(m.buyP)} gp</b></div><div class="sell"><span>${m.via === "Alch" ? "High alch (min nature rune)" : "Verkoop voor (na belasting)"}</span><b>${gp(m.sellP)} gp</b></div></div>
      <dl class="facts">
        <dt>Aantal keer maken</dt><dd>${gp(s.acts)}×</dd>
        <dt>Geld nodig</dt><dd>${short(s.acts * m.cost)} gp</dd>
        <dt>Per keer</dt><dd>${signed(m.profit)}</dd>
        <dt>Per xp</dt><dd>${m.gpxp.toFixed(2).replace(".", ",")} gp</dd>
        <dt>Duur</dt><dd>${s.hrs != null ? uur(s.hrs) : "–"}</dd>
        <dt>Totaal</dt><dd><b>${signed(s.win)}</b></dd>
      </dl>
      ${questFor(m) ? `<p class="tip">Quest nodig: ${questFor(m)}.</p>` : ""}
      ${m.via === "GE" && m.kind === "smith" && s.acts * m.qty > ((hour[m.it.id] || {}).highPriceVolume || 0) * 24 ? `<p class="tip warn">Je maakt meer dan er per dag via insta-kopen verhandeld wordt. Verkopen kan dagen duren of de prijs drukken.</p>` : ""}
    </article>`;
  }).join("") || `<div class="empty">Geen route gevonden.</div>`;
  $("ssum").innerHTML = segs.length ? `<span>Totaal: ${signed(tWin)}</span><span>Gemiddeld: ${tXp ? (tWin / tXp).toFixed(2).replace(".", ",") : 0} gp per xp</span><span>Tijd: ${hrsKnown ? uur(tHrs) : "deels onbekend"}</span>` : "";

  // Alleen wat je NU kunt maken, met tot welk level het de moeite waard is
  const list = all.filter(m => m.lvl <= from).sort(better);
  for (const m of list) {
    const up = all.filter(n => n.lvl > from && n.lvl < to && better(n, m) < 0).sort((a, b) => a.lvl - b.lvl || better(a, b))[0];
    m.until = up ? up.lvl : to; m.next = up || null;
  }
  const top = list[0];
  $("skpis").innerHTML = [
    [list.length, "methodes op level " + from],
    [top ? (top.gpxp >= 0 ? "+" : "") + top.gpxp.toFixed(2).replace(".", ",") : "–", top ? "beste gp/xp nu: " + esc(top.label) : "beste"],
    [top ? top.until : "–", top && top.next ? "handig tot level " + top.until + ", daarna: " + esc(top.next.label) : "handig tot je doel (level " + to + ")"]
  ].map(([b, s]) => `<div class="kpi"><b>${b}</b><span>${s}</span></div>`).join("");
  $("mt").textContent = `Wat je kunt maken: level ${from} → ${to}`;
  $("sbody").innerHTML = list.map(m => `<tr>
    <td><img src="${icon(m.it)}" alt="" loading="lazy" onerror="this.style.visibility='hidden'"><a href="${wiki(m.it.id)}" target="_blank" rel="noopener">${esc(m.label)}</a>${m.it.members ? ' <span class="mem">M</span>' : ""}</td>
    <td>${m.lvl}</td><td>${gp(m.xpA)}</td><td>${gp(m.cost)}</td><td>${gp(m.rev)}${m.via === "Alch" ? " (alch)" : ""}</td>
    <td class="${m.profit >= 0 ? "win" : "loss"}">${gp(m.profit)}</td><td class="${m.gpxp >= 0 ? "win" : "loss"}">${m.gpxp.toFixed(2).replace(".", ",")}</td>
    <td>${m.xph ? short(m.xph) : "–"}</td><td title="${m.next ? "Dan beter: " + esc(m.next.label) : "Niets beters voor je doel"}">${m.next ? "level " + m.until : "tot je doel"}</td></tr>`).join("") || `<tr><td colspan="9" class="empty" style="display:table-cell">Op dit level is er nog niets met prijsdata. Smithing-methodes in dit overzicht beginnen bij level 30 (steel, alleen met smelten aan) en 50 (mithril).</td></tr>`;
}

function syncK() {
  $("sFrom").value = K.from; $("sTo").value = K.to; $("sGoal").value = K.goal; $("sPrice").value = K.price;
  $("sAlch").checked = K.alch; $("sSmelt").checked = K.smelt; $("sVol").checked = K.vol;
  for (const b of document.querySelectorAll("[data-sm]")) b.setAttribute("aria-pressed", b.dataset.sm === K.sm);
}
for (const b of document.querySelectorAll("[data-sm]")) b.addEventListener("click", () => { K.sm = b.dataset.sm; saveK(); skills(); });
for (const [id, k] of [["sFrom","from"],["sTo","to"],["sGoal","goal"],["sPrice","price"]]) $(id).addEventListener("change", () => { K[k] = $(id).value; saveK(); skills(); });
for (const [id, k] of [["sAlch","alch"],["sSmelt","smelt"],["sVol","vol"]]) $(id).addEventListener("change", () => { K[k] = $(id).checked; saveK(); skills(); });
$("sform").addEventListener("submit", e => e.preventDefault());

// Onderdelen; de hash in de adresbalk is de bron, zodat links en de terugknop werken
const TABS = ["home", "geld", "skills", "bosses", "gear", "flips"];
const TAB_HASH = {"#farming": "skills", "#smithing": "skills", "#slayer": "skills"};
const tabFromHash = () => location.hash.startsWith("#boss-") ? "bosses" : TAB_HASH[location.hash] || (TABS.includes(location.hash.slice(1)) ? location.hash.slice(1) : "home");
const showTab = t => {
  for (const a of document.querySelectorAll("[data-tab]")) { if (a.dataset.tab === t) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); }
  for (const id of TABS) $("tab-" + id).hidden = t !== id;
  $("tab-bosses").classList.toggle("een", location.hash.startsWith("#boss-")); // één boss of de hele lijst
  $("hesp").hidden = location.hash !== "#boss-hespori"; // de droptabel hoort bij de Hespori-pagina
};
const naarHash = () => { showTab(tabFromHash()); scrollTo(0, 0); };
if (location.hash === "#hespori") history.replaceState(null, "", "#boss-hespori"); // oude link
showTab(tabFromHash());
addEventListener("hashchange", naarHash);

syncForm(); syncK(); setAuto(); load();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
