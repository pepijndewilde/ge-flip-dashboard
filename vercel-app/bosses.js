/* ---------- Bosspagina: alles over één boss, zonder door te klikken naar de Wiki ---------- */
const WIKI = "https://oldschool.runescape.wiki/images/";
const BID = {magic: ["Protect_from_Magic", "Protect from Magic"], missiles: ["Protect_from_Missiles", "Protect from Missiles"], melee: ["Protect_from_Melee", "Protect from Melee"]};
const bid = p => p ? `<span class="bid"><img src="${WIKI}${BID[p][0]}.png" alt="">${BID[p][1]}</span>` : "";
const groot = f => `<img src="${WIKI}thumb/${f}.png/300px-${f}.png" alt="" loading="lazy" onerror="this.onerror=null;this.src='${WIKI}${f}.png'">`;
const stappen = a => `<ol class="steps">${a.map(s => `<li>${s}</li>`).join("")}</ol>`;

/* Zulrah: getekende kaartjes, camera naar het zuiden */
const Z_KLEUR = {g: ["Groen", "missiles", "magic"], b: ["Blauw", "magic", "ranged"], r: ["Rood", null, "magic"], j: ["Jad", null, "magic"]};
const Z_PLEK = {m: ["midden", 60, 58], z: ["zuid", 60, 6], w: ["west", 109, 54], o: ["oost", 11, 54]};
const Z_JIJ = {
  ol: [[36, 72]], os: [[40, 41]], t: [[60, 27]], ws: [[80, 41]], wl: [[84, 72]], olx: [[31, 61], [40, 74]], wlx: [[89, 61], [80, 74]],
  oo: "M36 73 L36 52 Q36 46 39 41", ww: "M84 73 L84 52 Q84 46 81 41", tr: "M40 41 A24 24 0 0 1 80 41"
};
const Z_WAAR = {ol: "punt links", os: "schouder links", t: "boven in de bocht", ws: "schouder rechts", wl: "punt rechts", olx: "punt links, stap heen en weer", wlx: "punt rechts, stap heen en weer", oo: "ergens op het linkerbeen", ww: "ergens op het rechterbeen", tr: "loop van links naar rechts"};
function zulKaart([k, p, j], i) {
  const [, x, y] = Z_PLEK[p], jij = Z_JIJ[j];
  return `<svg viewBox="0 -8 120 92" role="img" aria-label="Zulrah ${Z_PLEK[p][0]}, jij ${Z_WAAR[j]}"><path d="M36 78V50A24 24 0 0 1 84 50V78" class="zland"/><circle cx="${x}" cy="${y}" r="10" class="z${k}"/>${typeof jij === "string" ? `<path d="${jij}" class="zlijn"/>${j === "tr" ? `<path d="M74 41L82 46L83 35Z" class="zjij"/>` : ""}` : jij.map(([a, b]) => `<circle cx="${a}" cy="${b}" r="5" class="zjij"/>`).join("")}</svg>`;
}
let ZV = 2; // volgorde 3 is het makkelijkst om mee te leren
const zulFases = () => `<ol class="zfases">${ZUL[ZV][2].map((f, i) => { const [naam, pr, val] = Z_KLEUR[f[0]]; return `<li><b>${i + 1}. ${naam}, ${Z_PLEK[f[1]][0]}</b>${zulKaart(f, i)}<span>Jij: ${Z_WAAR[f[2]]}</span><span>${f[3]}</span><span class="zdoe">Val aan met ${val}</span>${f[0] === "j" ? `<span class="bid">Wissel prayer na elk schot</span>` : pr ? bid(pr) : `<span class="bid">Geen prayer nodig</span>`}</li>`; }).join("")}</ol>`;
const zulBlok = () => `<section id="b-extra"><h2>De vier volgordes</h2><p>Kijk naar fase 2. <b>Groen</b>: volgorde 3. <b>Blauw</b>: volgorde 4. <b>Rood</b>: volgorde 1 of 2, dat zie je pas in fase 4. Daar staat groen in het zuiden (1) of in het westen (2).</p>
  <div class="cseg vol" role="group" aria-label="Volgorde">${ZUL.map((z, i) => `<button type="button" data-zul="${i}" aria-pressed="${i === ZV}">${i + 1}</button>`).join("")}</div>
  <p><b>${ZUL[ZV][0]}.</b> ${ZUL[ZV][1]}.</p><p class="zleg"><span class="zstip"></span>Hier sta jij. De gekleurde stip is Zulrah. Boven is het zuiden, rechts is het westen.</p>${zulFases()}
  <p class="cdim">Na de laatste fase komt hij groen terug in het midden en begint er een nieuwe volgorde.</p></section>`;

/* Cerberus: wat er bij aanval 1 tot en met 28 komt */
const CERB = Array.from({length: 28}, (_, i) => { const n = i + 1; return [n, n % 10 === 1 ? "drie" : n % 7 === 0 ? "ziel" : n % 5 === 0 ? "lava" : ""]; });
const cerbBlok = () => `<section id="b-extra"><h2>Schema: aanval 1 tot en met 28</h2><p><b>Drie op een rij</b> komt altijd. De <b>zielen</b> komen alleen onder de 400 hitpoints en de <b>lava</b> alleen onder de 200. Soms slaat ze er een over.</p>
  <ol class="cerb">${CERB.map(([n, s]) => `<li class="${s}"><b>${n}</b>${{drie: "drie op rij", ziel: "zielen", lava: "lava", "": "gewoon"}[s]}</li>`).join("")}</ol>
  <p><b>Tip zonder zielen:</b> breng haar tot net boven de 400 en wacht tot aanval 14 begint. Sla daarna door. Dan heb je tot aanval 28 geen zielen. Dit is langzamer, maar scheelt veel prayer potions.</p></section>`;

const barBlok = () => `<section id="b-extra"><h2>De puzzel op de laatste deur</h2><p>Er zijn vier puzzels. Het <b>groene vak</b> is steeds het goede antwoord. De antwoorden kunnen in het spel op een andere plek staan, dus kijk naar de vorm.</p><img class="breed" src="${WIKI}thumb/Barrows_Puzzles.png/900px-Barrows_Puzzles.png" alt="De vier deurpuzzels met het goede antwoord groen omrand" loading="lazy"></section>`;
const EXTRA = {zulrah: zulBlok, cerberus: cerbBlok, barrows: barBlok};

function gearBlok(kit, taak) {
  // Een slayer helmet werkt alleen op een taak; bij andere bosses dus een gewone helm
  const helm = ["", "Neitiznot_faceguard", "Je beste helm"];
  return `<ul class="bgear">${OUTFITS[kit][2].split(" ").filter(k => k !== "ags").map(k => { const gewoon = /^helmi?$/.test(k) && !taak, g = gewoon ? helm : GEAR[k]; return `<li class="${gewoon || heb(k) ? "" : "mis"}">${plaatje(g[1], "ci groot")}<span><b>${esc(g[2])}</b><small>${gewoon ? "slayer helmet alleen op een taak" : heb(k) ? "heb je" : "niet aangevinkt"}</small></span></li>`; }).join("")}</ul>`;
}
function invBlok(inv) {
  const vak = inv.flatMap(([f, n, a]) => Array.from({length: a}, () => `<span title="${esc(n)}">${f ? `<img src="${WIKI}${f}.png" alt="">` : ""}</span>`)).join("");
  return `<div class="binv"><div class="vakjes" role="img" aria-label="Inventory met 28 vakjes">${vak}</div><ul>${inv.map(([f, n, a, w]) => `<li>${f ? `<img src="${WIKI}${f}.png" alt="">` : "<i></i>"}<span><b>${a > 1 ? a + "x " : ""}${esc(n)}</b><small>${w}</small></span></li>`).join("")}</ul></div>`;
}
function eisBlok(b) {
  const l = Object.entries(b.eis).map(([s, n]) => [(lvl(s) ?? 0) >= n, `${n} ${s}`, lvl(s) == null ? "" : `jij ${lvl(s)}`]);
  if (b.quest) { const q = questKlaar(b.quest); l.push([b.n > 0 || q === true, b.quest + (b.deels ? " " + b.deels : ""), b.n > 0 || q === true ? "" : q === false ? "nog doen" : "weet ik nog niet"]); }
  if (b.extra) l.push([null, b.extra, b.wanneer || "elke keer"]);
  if (!l.length) return "<p>Geen levels of quests.</p>";
  return `<ul class="beis">${l.map(([ok, t, x]) => `<li class="${ok ? "ok" : ok === null ? "let" : "nee"}"><b>${t}</b>${x ? `<small>${x}</small>` : ""}</li>`).join("")}</ul>`;
}

const baasUitHash = () => location.hash.startsWith("#boss-") ? BAAS.find(b => b.id === location.hash.slice(6)) : null;
function tekenBaas() {
  const b0 = baasUitHash();
  if (!b0) { $("baas").innerHTML = ""; return; }
  const b = baasStatus(b0), g = GIDS[b.id];
  const feit = (k, v) => `<div><dt>${k}</dt><dd>${v}</dd></div>`;
  $("baas").innerHTML = `<a class="terug" href="#bosses">Alle bosses</a>
  <header class="bkop"><div><h1>${b.naam}</h1><p>${g.kort}</p>${label(b)}</div>${groot(b.img)}</header>
  <dl class="bfeit">${feit("Solo of groep", g.met[0])}${b.id === "hespori" ? feit("Waarde per kill", HESP ? short(HESP) + " gp" : "–") : feit("Winst per uur", b.gp ? short(b.gp) + " gp" : "–")}${feit("Jouw kills", gp(b.n))}${feit("Hitpoints", g.hp)}${feit("Hoogste klap", g.max)}${feit("Zwak tegen", g.zwak)}${feit("Prayer", g.bid[1])}${b.taak ? feit("Telt voor slayer-taak", b.taak[0].toUpperCase() + b.taak.slice(1)) : ""}</dl>
  <div class="bspring">${[["b-voor", "Voorbereiden"], ["b-aanval", "Aanvallen"], g.extra && ["b-extra", {zulrah: "Volgordes", cerberus: "Schema", barrows: "Puzzel"}[g.extra]], ["b-gevecht", "Het gevecht"], ["b-drops", "Drops"]].filter(Boolean).map(([i, t]) => `<button type="button" data-spring="${i}">${t}</button>`).join("")}</div>
  <div class="ctwee gelijk" id="b-voor"><section><h2>Wat heb je nodig?</h2>${eisBlok(b)}<h2 class="bruim">Solo of groep?</h2><p><b>${g.met[0]}.</b> ${g.met[1]}</p></section><section><h2>Zo kom je er</h2>${stappen(g.reis)}</section></div>
  <div class="ctwee gelijk"><section><h2>Je inventory</h2>${invBlok(g.inv)}</section>
  <section><h2>Je gear</h2>${g.kit ? gearBlok(g.kit, b.eis.Slayer) : ""}${g.kit2 ? `<h3>Om te wisselen</h3>${gearBlok(g.kit2, b.eis.Slayer)}` : ""}<p>${g.kitNote}</p><h2 class="bruim">Vlak voor je begint</h2>${stappen(g.klaar)}</section></div>
  <section id="b-aanval"><h2>Aanvallen: wat zie je en wat doe je?</h2><div class="baanval">${g.aanval.map(a => `<article>${groot(a.i)}<div><h3>${a.n}</h3><p>${a.z}</p><p class="doe">${a.d}</p><p class="bonder">${bid(a.p)}<span>Schade: ${a.s}</span></p></div></article>`).join("")}</div></section>
  ${g.extra ? EXTRA[g.extra]() : ""}
  <div class="ctwee gelijk" id="b-gevecht"><section><h2>Het gevecht, stap voor stap</h2>${stappen(g.gevecht)}</section><section><h2>Dit gaat vaak fout</h2><ul class="bfout">${g.fout.map(f => `<li>${f}</li>`).join("")}</ul></section></div>
  <section id="b-drops"><h2>Goede drops</h2>${g.dropNote ? `<p>${g.dropNote}</p>` : ""}<ul class="bdrop">${g.drops.map(([n, q, k]) => { const it = mapping ? fFind(n) : null, p = it ? fSell(it) : null; return `<li>${it ? `<img src="${icon(it)}" alt="" loading="lazy" onerror="this.style.visibility='hidden'">` : "<i></i>"}<span><b>${esc(n)}</b><small>${q === "1" ? "" : q + " stuks, "}${k}</small></span><b>${p ? short(p) + " gp" : "–"}</b></li>`; }).join("")}</ul><p class="cdim">Prijs per stuk na belasting. Uitleg en plaatjes: OSRS Wiki (CC BY-NC-SA 3.0).</p></section>`;
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-zul],[data-spring]"); if (!b) return;
  if (b.dataset.spring) $(b.dataset.spring).scrollIntoView({behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth"});
  else { ZV = +b.dataset.zul; $("b-extra").outerHTML = zulBlok(); document.querySelector(`[data-zul="${ZV}"]`).focus({preventScroll: true}); }
});
addEventListener("hashchange", tekenBaas);
