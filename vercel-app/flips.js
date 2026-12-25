const API = "https://prices.runescape.wiki/api/v1/osrs";
const DEF = {mode:"mem", bank:"5m", minVol:"200", minWin:"2", minRoi:"0", maxAge:"30", basis:"latest", auto:true, sort:"pot", dir:-1};
const TAX_FREE = new Set([13190]); // Old school bond
const COLS = [
  ["naam","Item"],["inkoop","Bied"],["verkoop","Verkoop voor"],["tax","Belasting"],["winst","Winst/st"],
  ["roi","ROI %"],["vol","Vol/1u traagste kant"],["limiet","Limiet"],["pot","Pot. 4u"],["age","Leeftijd"]
];
let S = {...DEF};
try { Object.assign(S, JSON.parse(localStorage.getItem("geflip2") || "{}")); } catch (e) {}
let mapping = null, latest = {}, hour = {}, rows = [], timer = null, fetchedAt = 0;

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
// Leest "13,5m", "13.5M", "500k", "1b", "2 miljoen", "13.500.000" of "135000000"
const amt = v => {
  let t = String(v).toLowerCase().replace(/\s|gp/g, "");
  if (!t) return 0;
  const m = t.match(/^([\d.,]+)(k|m|b|mil|miljoen|mld|miljard)?$/);
  if (!m) return NaN;
  const mult = {k:1e3, m:1e6, mil:1e6, miljoen:1e6, b:1e9, mld:1e9, miljard:1e9}[m[2]] || 1;
  let d = m[1];
  if (mult > 1) d = d.replace(",", ".");
  else d = /^\d{1,3}([.,]\d{3})+$/.test(d) ? d.replace(/[.,]/g, "") : d.replace(",", ".");
  const n = parseFloat(d) * mult;
  return isNaN(n) ? NaN : Math.round(n);
};
const num = v => { const n = amt(v); return isNaN(n) ? 0 : n; };
const words = n => n >= 1e9 ? (n/1e9).toLocaleString("nl-NL", {maximumFractionDigits: 2}) + " miljard" : n >= 1e6 ? (n/1e6).toLocaleString("nl-NL", {maximumFractionDigits: 2}) + " miljoen" : n >= 1e3 ? (n/1e3).toLocaleString("nl-NL", {maximumFractionDigits: 1}) + " duizend" : String(n);
const gp = n => Math.round(n).toLocaleString("nl-NL");
const short = n => { const a = Math.abs(n); return a >= 1e6 ? (n/1e6).toFixed(a >= 1e7 ? 1 : 2).replace(".", ",") + "M" : a >= 1e4 ? Math.round(n/1e3) + "K" : gp(n); };
const ago = s => s < 60 ? s + " s" : s < 3600 ? Math.round(s/60) + " min" : Math.round(s/3600) + " u";
const icon = it => "https://oldschool.runescape.wiki/images/" + encodeURIComponent(it.icon.replace(/ /g, "_"));
const wiki = id => "https://prices.runescape.wiki/osrs/item/" + id;
const tax = (id, p) => TAX_FREE.has(id) || p < 50 ? 0 : Math.min(Math.floor(p * 0.02), 5e6);
const save = () => { try { localStorage.setItem("geflip2", JSON.stringify(S)); } catch (e) {} };

async function get(path) {
  const r = await fetch(API + path);
  if (!r.ok) { const e = new Error("code " + r.status); e.http = true; throw e; }
  return r.json();
}

async function load() {
  $("dot").className = "dot busy"; $("stat").textContent = "Ophalen…";
  try {
    const [m, l, h] = await Promise.all([mapping ? mapping : get("/mapping"), get("/latest"), get("/1h")]);
    mapping = m; latest = l.data; hour = h.data; fetchedAt = Date.now();
    $("dot").className = "dot ok";
    nameIdx = null;
    compute();
    skills();
    if (typeof hespori === "function") hespori();
    if (typeof farming === "function") farming();
    if (typeof treeRun === "function") treeRun();
    if (typeof slayer === "function") slayer();
    if (typeof coach === "function") coach();
  } catch (e) {
    $("dot").className = "dot err";
    $("stat").textContent = e.http
      ? "De Wiki-prijzenserver gaf een fout (" + e.message + "). Probeer het over een minuut opnieuw."
      : "Geen verbinding met de Wiki. Geen internet, of geopend in het voorbeeldvenster van de Claude-app? Open dit bestand in Chrome, Safari of Firefox.";
  }
}

function compute() {
  if (!mapping) return;
  const now = Date.now() / 1000, bank = num(S.bank), minVol = num(S.minVol), minWin = num(S.minWin), minRoi = num(S.minRoi), maxAge = num(S.maxAge) * 60;
  rows = [];
  for (const it of mapping) {
    if (S.mode === "f2p" && it.members) continue;
    if (S.mode === "mem" && !it.members) continue;
    const p = latest[it.id], v = hour[it.id];
    if (!p || !v) continue;
    let lo, hi;
    if (S.basis === "avg") { lo = v.avgLowPrice; hi = v.avgHighPrice; }
    else {
      // Voorzichtig: één uitschieter in de laatste trade telt niet, vergelijk met het uurgemiddelde
      lo = v.avgLowPrice ? Math.max(p.low, v.avgLowPrice) : p.low;
      hi = v.avgHighPrice ? Math.min(p.high, v.avgHighPrice) : p.high;
    }
    if (!lo || !hi) continue;
    // Net voor de rest: 1 gp boven de laagste prijs bieden, 1 gp onder de hoogste verkopen
    const ruim = hi - lo >= 4;
    const inkoop = ruim ? lo + 1 : lo, verkoop = ruim ? hi - 1 : hi;
    const age = Math.round(now - Math.min(p.highTime || 0, p.lowTime || 0));
    if (S.basis === "latest" && maxAge && age > maxAge) continue;
    if (bank && inkoop > bank) continue;
    const t = tax(it.id, verkoop), winst = verkoop - t - inkoop;
    // vk = insta-verkopen (daar koop jij van), ko = insta-kopen (daar verkoop jij aan).
    // Een flip is zo snel als de traagste kant, dus tel niet op maar neem het minimum.
    const vk = v.lowPriceVolume || 0, ko = v.highPriceVolume || 0, vol = Math.min(vk, ko);
    const roi = winst / inkoop * 100;
    if (winst < minWin || vol < minVol || roi < minRoi || hi <= lo) continue;
    const limiet = it.limit || 0;
    const betaalbaar = bank ? Math.floor(bank / inkoop) : Infinity;
    const aantal = Math.min(limiet || vol * 4, vol * 4, betaalbaar);
    rows.push({id: it.id, it, naam: it.name, mem: it.members, inkoop, verkoop, tax: t, winst, roi, vol, vk, ko, limiet, aantal, pot: winst * aantal, age});
  }
  render();
}

function render() {
  const q = $("q").value.trim().toLowerCase();
  const list = rows.filter(r => !q || r.naam.toLowerCase().includes(q));
  list.sort((a, b) => { const x = a[S.sort], y = b[S.sort]; return (typeof x === "string" ? x.localeCompare(y) : x - y) * S.dir; });

  const top = [...rows].sort((a, b) => b.pot - a.pot).slice(0, 12);
  const max = top[0] ? top[0].pot : 1;
  $("bars").innerHTML = top.length ? top.map(r =>
    `<a class="bar" href="${wiki(r.id)}" target="_blank" rel="noopener" style="color:inherit;text-decoration:none" title="${esc(r.naam)}: ${gp(r.aantal)} stuks × ${gp(r.winst)} gp">
      <img src="${icon(r.it)}" alt="" loading="lazy" onerror="this.style.visibility='hidden'"><span class="n">${esc(r.naam)}</span>
      <span class="track"><span class="fill" style="display:block;width:${Math.max(2, r.pot / max * 100).toFixed(1)}%"></span></span>
      <span class="v">${short(r.pot)} gp</span></a>`).join("")
    : `<div class="empty">Geen items voldoen aan je filters. Verlaag het minimale volume of de minimale winst.</div>`;

  const sum = top.slice(0, 8).reduce((s, r) => s + r.pot, 0);
  const best = top[0];
  const roiBest = [...rows].filter(r => r.vol >= 1000).sort((a, b) => b.roi - a.roi)[0];
  $("kpis").innerHTML = [
    [rows.length, "items met winst"],
    [best ? short(best.pot) + " gp" : "–", best ? "beste: " + esc(best.naam) : "beste flip"],
    [short(sum) + " gp", "top 8 samen per 4 u"],
    [roiBest ? roiBest.roi.toFixed(1).replace(".", ",") + "%" : "–", roiBest ? "hoogste ROI bij ≥1.000/u: " + esc(roiBest.naam) : "hoogste ROI"]
  ].map(([b, s]) => `<div class="kpi"><b>${b}</b><span>${s}</span></div>`).join("");

  $("head").innerHTML = COLS.map(([k, l]) => `<th tabindex="0" data-k="${k}" class="${S.sort === k ? "on" : ""}" aria-sort="${S.sort === k ? (S.dir > 0 ? "ascending" : "descending") : "none"}">${l}${S.sort === k ? (S.dir > 0 ? " ▲" : " ▼") : ""}</th>`).join("");
  const shown = list.slice(0, 300);
  $("body").innerHTML = shown.length ? shown.map(r => `<tr>
    <td><img src="${icon(r.it)}" alt="" loading="lazy" onerror="this.style.visibility='hidden'"><a href="${wiki(r.id)}" target="_blank" rel="noopener">${esc(r.naam)}</a>${r.mem ? ' <span class="mem">M</span>' : ""}</td>
    <td>${gp(r.inkoop)}</td><td>${gp(r.verkoop)}</td><td>${gp(r.tax)}</td>
    <td class="win">${gp(r.winst)}</td><td>${r.roi.toFixed(2).replace(".", ",")}</td>
    <td title="${gp(r.vk)} insta-verkopen, ${gp(r.ko)} insta-kopen per uur">${gp(r.vol)}</td><td>${r.limiet ? gp(r.limiet) : "?"}</td>
    <td class="win">${gp(r.pot)}</td><td class="${r.age > 1800 ? "old" : ""}">${ago(r.age)}</td></tr>`).join("")
    : `<tr><td colspan="10" class="empty" style="display:table-cell">Niets gevonden.</td></tr>`;
  $("cnt").textContent = list.length > 300 ? `Top 300 van ${gp(list.length)} items` : `${gp(list.length)} items`;
  plan();
  tick();
}

let PLAN = {n: 0, inv: 0, win: 0}; // samenvatting voor het overzicht
function plan() {
  const bank = num(S.bank), slots = S.mode === "f2p" ? 3 : 8;
  $("psub").textContent = bank
    ? `Met ${words(bank)} gp en ${slots} GE-slots (${S.mode === "f2p" ? "F2P" : "members"}). Verdeeld over je slots, zodat één item nooit je hele bank opslokt.`
    : `Vul je bank in om een koopplan te krijgen.`;
  let left = bank || 0, pool = rows.slice(), picks = [];
  for (let i = 0; i < slots && bank; i++) {
    const budget = left / (slots - i);
    let best = null;
    for (const r of pool) {
      const n = Math.min(r.limiet || r.vol, r.vol, Math.floor(budget / r.inkoop));
      if (n < 1) continue;
      const g = n * r.winst;
      if (!best || g > best.g) best = {r, n, g};
    }
    if (!best) break;
    picks.push(best);
    left -= best.n * best.r.inkoop;
    pool = pool.filter(r => r !== best.r);
  }
  $("cards").innerHTML = picks.length ? picks.map(({r, n, g}, i) => {
    const kanten = `${short(r.vk)} verkopers en ${short(r.ko)} kopers per uur.`;
    const scheef = Math.max(r.vk, r.ko) > r.vol * 4;
    const snel = scheef ? `<p class="tip warn">Scheef: ${kanten} De ${r.ko < r.vk ? "verkoop" : "inkoop"} kan lang duren.</p>`
      : `<p class="tip">${kanten}</p>`;
    // Aanname: je pakt ongeveer een kwart van wat er per uur aan de traagste kant gebeurt
    const uren = n / (r.vol * 0.25);
    const duur = uren < 0.25 ? "minder dan 15 min" : uren < 1 ? `ongeveer ${Math.round(uren * 60 / 5) * 5} min` : `ongeveer ${uren.toLocaleString("nl-NL", {maximumFractionDigits: 1})} uur`;
    const oud = r.age > 600 ? `<p class="tip warn">Prijs is ${ago(r.age)} oud: check eerst de marge in de GE.</p>` : "";
    return `<article class="card">
      <div class="hd"><span class="nr">${i + 1}</span><img src="${icon(r.it)}" alt="" width="24" height="24" onerror="this.style.visibility='hidden'"><a href="${wiki(r.id)}" target="_blank" rel="noopener">${esc(r.naam)}</a>${r.mem ? ' <span class="mem">M</span>' : ""}</div>
      <div class="prices"><div class="buy"><span>Bied</span><b>${gp(r.inkoop)} gp</b></div><div class="sell"><span>Verkoop voor</span><b>${gp(r.verkoop)} gp</b></div></div>
      <dl class="facts">
        <dt>Aantal</dt><dd>${gp(n)} stuks</dd>
        <dt>Kost</dt><dd>${short(n * r.inkoop)} gp</dd>
        <dt>Winst per stuk</dt><dd>${gp(r.winst)} gp (na ${gp(r.tax)} belasting)</dd>
        <dt>Kopen duurt</dt><dd>${duur}</dd>
        <dt>Verwachte winst</dt><dd class="win"><b>${short(g)} gp</b></dd>
      </dl>
      ${snel}${oud}</article>`;
  }).join("") : `<div class="empty">${bank ? "Niets te kopen met deze filters. Verlaag het minimale volume of de minimale winst." : "Vul hierboven je bank in, bijvoorbeeld 13,5m."}</div>`;
  const inv = picks.reduce((s, p) => s + p.n * p.r.inkoop, 0), win = picks.reduce((s, p) => s + p.g, 0);
  PLAN = {n: picks.length, inv, win};
  $("psum").innerHTML = picks.length ? `<span>Totaal inzetten: <b style="color:var(--gold)">${short(inv)} gp</b></span><span>Verwachte winst: <b>${short(win)} gp</b></span><span>Over in bank: ${short(bank - inv)} gp</span>` : "";
}

function tick() {
  if (fetchedAt && $("dot").className === "dot ok") $("stat").textContent = "Bijgewerkt " + ago(Math.round((Date.now() - fetchedAt) / 1000)) + " geleden";
}

function setAuto() {
  clearInterval(timer);
  if (S.auto) timer = setInterval(load, 60000);
}

function syncForm() {
  for (const k of ["bank", "minVol", "minWin", "minRoi", "maxAge", "basis"]) $(k).value = S[k];
  $("auto").checked = S.auto;
  for (const b of document.querySelectorAll("[data-m]")) b.setAttribute("aria-pressed", b.dataset.m === S.mode);
  $("maxAge").disabled = S.basis === "avg";
  const b = amt(S.bank);
  $("bankTxt").textContent = isNaN(b) ? "Niet herkend. Typ bijvoorbeeld 13,5m, 500k of 1b." : b ? `= ${gp(b)} gp (${words(b)})` : "";
  $("bankTxt").className = isNaN(b) ? "hint bad" : "hint";
}

for (const b of document.querySelectorAll("[data-m]")) b.addEventListener("click", () => { S.mode = b.dataset.m; syncForm(); save(); compute(); });
for (const c of document.querySelectorAll("#chips button")) c.addEventListener("click", () => { S.bank = c.dataset.v; syncForm(); save(); compute(); });
for (const k of ["bank", "minVol", "minWin", "minRoi", "maxAge", "basis"]) $(k).addEventListener("input", () => { S[k] = $(k).value; syncForm(); save(); compute(); });
$("auto").addEventListener("change", () => { S.auto = $("auto").checked; save(); setAuto(); });
$("reset").addEventListener("click", () => { S = {...DEF}; syncForm(); save(); setAuto(); compute(); });
$("refresh").addEventListener("click", load);
$("filters").addEventListener("submit", e => e.preventDefault());
$("q").addEventListener("input", render);
const sortBy = k => { if (S.sort === k) S.dir = -S.dir; else { S.sort = k; S.dir = k === "naam" ? 1 : -1; } save(); render(); };
$("head").addEventListener("click", e => { const th = e.target.closest("th"); if (th) sortBy(th.dataset.k); });
$("head").addEventListener("keydown", e => { const th = e.target.closest("th"); if (th && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); sortBy(th.dataset.k); } });
setInterval(tick, 5000);

