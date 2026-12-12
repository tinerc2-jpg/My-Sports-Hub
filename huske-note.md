# Huske-note (2. dec 2026)

**Mål:** My Sports Hub – sportsapp til Tine på Vercel (https://sportshubdk-sigma.vercel.app); robot opdaterer live.json. Nu: udbrede appen.

**Beslutninger:**
- Design: mørk navy + pink, Google-stil. Hjemmeholdet altid først. Al ny tekst på dansk.
- Test ALT lokalt (telefon+computer, login, holdside, tilføj hold, vinduer) og vis skærmbilleder før udlægning; tjek live-appen bagefter.
- Konto-login (api/, Upstash Redis delt med Kapitly, `msh:`-nøgler). Admin-dashboard: /admin.html (bruger Admin).
- main deployer automatisk til Vercel. GitHub Pages slukket; gamle adresse sender videre.

**Gjort 12/11:** login/admin-rettelser; hele appen på dansk; del resultat/live som billede.

**Gjort 12/11 (2), live:** påmindelseskort efter holdvalg; Rune-rangering fra Wikipedia (#433); Opdatér-knap giver besked; "Forstået – log ind" fører til konto-kortet.

**Næste idéer:** eget domæne (fx mysportshub.dk), del i fangrupper (GOG, FC Fredericia).

**2/12:** EHF-feed viser ustartede kampe som 0–0 → blev gemt som uafgjort og stoppede live (GOG–Kielce). Rettet (#160–#162). Robot kører kun fuldt kl. 6/8/14/20 – ny kode kommer først der; `FULL_AFTER` i robot-when.mjs tvinger én fuld kørsel, og det kørende job skal annulleres (Tine trykker Cancel – Claude må ikke).

**12/12:** Live-scores var 5–10 min forsinket (GitHub-grænse + cache). Ny `/api/live` på Vercel → maks ~15 s (#165).
