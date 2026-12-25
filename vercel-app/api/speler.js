// Levels en boss-kills van de officiële hiscores, plus quests via WikiSync als de speler dat aan heeft staan.
// Loopt via de server, omdat de hiscores geen verzoeken vanuit een browser toestaan.
const UA = {headers: {"User-Agent": "osrs-dashboard"}};
const haal = async url => {
  const r = await fetch(url, {...UA, signal: AbortSignal.timeout(8000)});
  if (r.status === 404 || r.status === 400) return null;
  if (!r.ok) throw new Error("code " + r.status);
  return r.json();
};

module.exports = async (req, res) => {
  const naam = String((req.query && req.query.naam) || "").trim();
  if (!/^[A-Za-z0-9 _-]{1,12}$/.test(naam)) return res.status(400).json({fout: "Geen geldige spelersnaam."});
  const q = encodeURIComponent(naam);
  const [hs, ws] = await Promise.allSettled([
    haal("https://secure.runescape.com/m=hiscore_oldschool/index_lite.json?player=" + q),
    haal("https://sync.runescape.wiki/runelite/player/" + q + "/STANDARD")
  ]);
  if (hs.status === "rejected") return res.status(502).json({fout: "De hiscores reageren nu niet."});
  if (!hs.value) return res.status(404).json({fout: "Deze speler staat niet op de hiscores."});
  const skills = {}, kills = {};
  for (const s of hs.value.skills) skills[s.name] = {level: Math.max(1, s.level), xp: Math.max(0, s.xp)};
  for (const a of hs.value.activities) if (a.score > 0) kills[a.name] = a.score;
  // WikiSync: 0 = niet begonnen, 1 = bezig, 2 = klaar
  const quests = ws.status === "fulfilled" && ws.value && ws.value.quests ? ws.value.quests : null;
  res.setHeader("Cache-Control", "s-maxage=120, stale-while-revalidate=600");
  res.status(200).json({naam: hs.value.name || naam, skills, kills, quests});
};
