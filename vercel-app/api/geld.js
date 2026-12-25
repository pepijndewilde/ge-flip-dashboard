// Alle geldmethodes van de OSRS Wiki, met winst en levels. De Wiki rekent de winst zelf uit met actuele GE-prijzen.
const BRON = "https://oldschool.runescape.wiki/api.php?action=parse&page=Money%20making%20guide&prop=text&format=json";
const tekst = h => h.replace(/<[^>]*>/g, " ").replace(/&amp;/g, "&").replace(/&#0?39;|&#x27;/g, "'").replace(/&#160;|&nbsp;/g, " ").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();
const minuten = t => { const m = t.match(/(\d+):(\d+):(\d+)/); return m ? +m[1] * 60 + +m[2] + m[3] / 60 : null; };

// Levels staan per regel in de cel; een regel met "recommended" is een advies, de rest is verplicht
function levels(cel) {
  const eis = {}, advies = {};
  for (const regel of cel.split(/<li>|<br/)) {
    const doel = /recommend|strongly|optional/i.test(tekst(regel)) ? advies : eis;
    for (const m of regel.matchAll(/data-skill="([A-Za-z]+)"\s+data-level="(\d+)/g)) doel[m[1]] = Math.max(doel[m[1]] || 0, +m[2]);
  }
  return {eis, advies};
}

function lees(html) {
  const uur = [], herhaal = [];
  for (const [, rij] of html.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)) {
    const link = rij.match(/<a href="(\/w\/Money_making_guide\/[^"]+)"[^>]*>([^<]+)<\/a>/);
    if (!link) continue;
    const c = [...rij.matchAll(/<td([^>]*)>([\s\S]*?)<\/td>/g)];
    const w = i => c[i] && (c[i][1].match(/data-sort-value="(-?[\d.]+)"/) || [])[1];
    if (!w(1)) continue;
    const m = {naam: tekst(link[2]), url: "https://oldschool.runescape.wiki" + link[1], gp: Math.round(w(1))};
    if (c.length >= 6 && minuten(tekst(c[2][2])) != null) {
      herhaal.push({...m, min: minuten(tekst(c[2][2])), elke: minuten(tekst(c[4][2])), ...levels(c[5][2])});
    } else if (c.length >= 5) {
      uur.push({...m, ...levels(c[2][2]), soort: tekst(c[3][2]), tempo: tekst(c[4][2])});
    }
  }
  return {uur, herhaal};
}

module.exports = async (req, res) => {
  try {
    const r = await fetch(BRON, {headers: {"User-Agent": "osrs-dashboard"}, signal: AbortSignal.timeout(20000)});
    if (!r.ok) throw new Error("code " + r.status);
    const uit = lees((await r.json()).parse.text["*"]);
    if (uit.uur.length < 50) throw new Error("onverwachte pagina");
    res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=86400");
    res.status(200).json(uit);
  } catch (e) {
    res.status(502).json({fout: "De geldmethodes van de Wiki zijn nu niet op te halen."});
  }
};
