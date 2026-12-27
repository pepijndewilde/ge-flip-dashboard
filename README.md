# OSRS dashboard

Dagelijkse coach voor Old School RuneScape: wat je nu het beste kunt doen met jouw levels, geld verdienen, skills, bosses, gear en live Grand Exchange-flips.

- Prijzen: [OSRS Wiki prices API](https://prices.runescape.wiki), rechtstreeks vanuit de browser.
- Levels en kills: de officiële hiscores via `api/speler.js`. Quests komen van WikiSync, als de speler die RuneLite-plugin aan heeft.
- Winst per uur: de Money making guide van de OSRS Wiki via `api/geld.js`.

Open de pagina met `?speler=<naam>` om een speler in te stellen. De naam, vinkjes en voortgang blijven bewaard in de browser.

Live: https://osrs-dashboard-nl.vercel.app (ook: https://ge-flip-dashboard.vercel.app)

De code staat in `vercel-app/`. De oude GitHub Pages-link stuurt door naar Vercel.

Opnieuw online zetten na een wijziging:

    cd vercel-app && npx vercel --prod
