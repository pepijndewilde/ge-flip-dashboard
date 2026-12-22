/* ---------- Slayer: alle monsters ---------- */
// Gegevens staan in slayer-data.js (SLAYER). De uitgebreide bloodveld-kaart staat in index.html en schuift hier op zijn plek in de lijst.
const STYLE = {Stab: "melee (stab)", Slash: "melee (slash)", Crush: "melee (crush)", Melee: "melee", Magic: "magic", Ranged: "ranged", Dragonfire: "dragonfire", "Icy breath": "ijsadem", "Magical melee": "melee tegen je magic defence", "Magical ranged": "ranged tegen je magic defence", "Ranged melee": "melee tegen je ranged defence", "Typeless ranged": "ranged", "Typeless slash": "melee (slash)", Bleed: "bloeding", Reach: "melee"};
const range = v => Array.isArray(v) ? v[0] + " tot " + v[1] : v;
const wikiImg = f => "https://oldschool.runescape.wiki/images/" + encodeURIComponent(f.replace(/ /g, "_")).replace(/'/g, "%27");
const wikiPage = n => "https://oldschool.runescape.wiki/w/" + encodeURI(n.replace(/ /g, "_")).replace(/'/g, "%27");
const slMonsters = $("slmonsters"), blood = $("mon-bloodveld");

function monCard(t) {
  const el = document.createElement("details");
  el.className = "mon";
  const mas = TIER.filter(m => t.mas[m]).map(m => [m, t.mas[m]]);
  const sub = [t.lvl > 1 ? t.lvl + " Slayer" : "Geen Slayer-level nodig", mas.map(([m]) => m).join(", ")].filter(Boolean).join(" · ");
  el.innerHTML = `<summary><img src="${wikiImg(t.img)}" alt="" width="40" height="40" loading="lazy" onerror="this.style.visibility='hidden'"><span><b>${t.n}</b><small>${sub}</small></span></summary><div class="monbody"></div>`;
  // Pas opbouwen als de kaart opengaat: ruim 100 tabellen vooraf is traag op een telefoon
  el.addEventListener("toggle", () => { if (el.open && !el.lastChild.childElementCount) { el.lastChild.innerHTML = monBody(t, mas); el.lastChild.querySelectorAll(".maplink").forEach(wireMap); } });
  return el;
}
const TIER = ["Turael", "Spria", "Mazchna", "Vannaka", "Chaeldar", "Konar", "Nieve", "Duradel", "Krystilia", "Mortimer"];
function monBody(t, mas) {
  const styles = a => [...new Set(a.map(s => STYLE[s] || s.toLowerCase()))].join(", ") || "–";
  const rows = t.mon.map(([n, lvl, hp, hit, st, weak, slvl, xp]) => `<tr><td>${n}</td><td class="r">${slvl > 1 ? slvl : "–"}</td><td class="r">${range(lvl)}</td><td class="r">${range(hp)}</td><td class="r">${xp ? range(xp) : "–"}</td><td class="r">${range(hit)}</td><td>${styles(st)}</td><td>${weak ? `${weak[0]} (+${weak[1]}%)` : "–"}</td></tr>`).join("");
  const facts = [
    t.need && `<p class="pray"><b>Meenemen:</b> ${t.need}.</p>`,
    t.req.length && `<p class="note"><b>Eisen voor deze taak:</b> ${t.req.join(", ")}.</p>`,
    ...t.unlock.map(u => `<p class="note"><b>Eerst vrijspelen met slayer-punten:</b> ${u}.</p>`)
  ].filter(Boolean).join("");
  const table = rows && `<div class="montab"><table><thead><tr><th>Monster</th><th class="r">Slayer</th><th class="r">Combat</th><th class="r">HP</th><th class="r">Slayer-xp</th><th class="r">Max hit</th><th>Valt aan met</th><th>Zwak voor spell</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  const places = t.where.map(([naam, van, n, map, pl, x, y, wild]) => `<label class="pk"><span><b>${naam}</b>${wild ? '<span class="tag wild">Wilderness</span>' : ""}<small>${n} ${n === 1 ? "monster" : "monsters"}${van.length ? ": " + van.join(", ") : ""}</small></span>${map === null ? "" : `<a class="maplink" href="https://maps.runescape.wiki/osrs/#2/${map}/${pl}/${x}/${y}" aria-label="Kaart van ${naam}">Kaart</a>`}</label>`).join("");
  const masters = mas.map(([m, a]) => `<tr><td>${m}</td><td>${a[0] === a[1] ? a[0] : a[0] + " tot " + a[1]}</td><td>${a[2] ? a[2] + " tot " + a[3] : "–"}</td><td class="r">${a[4] || "–"}</td></tr>`).join("");
  return facts + (table || "")
    + (places ? `<h2>Waar ze zitten</h2><div class="pack">${places}</div>${t.more ? `<p class="note">En nog ${t.more} andere ${t.more === 1 ? "plek" : "plekken"}, zie de Wiki.</p>` : ""}` : "")
    + (t.konar.length ? `<p class="note"><b>Van Konar</b> moet je de taak doen op één van deze plekken: ${t.konar.join(", ")}.</p>` : "")
    + `<h2>Wie geeft deze taak</h2><div class="montab"><table><thead><tr><th>Master</th><th>Aantal</th><th>Verlengd</th><th class="r">Weight</th></tr></thead><tbody>${masters}</tbody></table></div>`
    + (t.alt ? `<p class="note"><b>Telt ook mee:</b> ${t.alt}.</p>` : "")
    + `<p class="note"><a href="${wikiPage(t.wiki)}" target="_blank" rel="noopener">Meer op de OSRS Wiki</a></p>`;
}

const slCards = SLAYER.map(t => ({t, el: t.n === "Bloodveld" ? blood : monCard(t)}));
for (const c of slCards) slMonsters.append(c.el);
{ // De bloodveld-kaart heeft al een route en paklijst; daaronder komen dezelfde gegevens als bij de rest
  const t = SLAYER.find(t => t.n === "Bloodveld"), more = document.createElement("div");
  more.innerHTML = "<h2>Alle bloodveld-gegevens</h2>" + monBody(t, TIER.filter(m => t.mas[m]).map(m => [m, t.mas[m]]));
  blood.querySelector(".monbody").append(more); more.querySelectorAll(".maplink").forEach(wireMap);
}
const slMasters = TIER;
$("slmaster").insertAdjacentHTML("beforeend", slMasters.map(m => `<option>${m}</option>`).join(""));

let SLF = {};
try { SLF = JSON.parse(localStorage.getItem("geslayerfilter") || "{}") || {}; } catch (e) {}
$("sllvl").value = SLF.lvl || "";
if (slMasters.includes(SLF.master)) $("slmaster").value = SLF.master;
function slFilter() {
  const q = $("slq").value.trim().toLowerCase(), lvl = parseInt($("sllvl").value, 10), master = $("slmaster").value;
  try { localStorage.setItem("geslayerfilter", JSON.stringify({lvl: $("sllvl").value, master})); } catch (e) {}
  let n = 0;
  for (const {t, el} of slCards) {
    const ok = (!q || (t.n + " " + t.mon.map(m => m[0]).join(" ")).toLowerCase().includes(q)) && (!(lvl > 0) || t.lvl <= lvl) && (!master || master in (t.mas));
    el.hidden = !ok; n += ok;
  }
  $("slcount").textContent = n ? `${n} van de ${slCards.length} taken` : "Geen taak gevonden. Pas je zoekwoord, level of master aan.";
}
for (const id of ["slq", "sllvl", "slmaster"]) $(id).addEventListener("input", slFilter);
slFilter();
