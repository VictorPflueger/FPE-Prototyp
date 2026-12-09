# Sources of the real figures

The Feinplaner's case is synthetic. These figures on the page are real; each line quotes its source. `tests/facts.mjs`
checks that the page shows each figure, links its source, and that `data/case.js` holds the same value.

| Figure | On the page | Source | Quote |
|---|---|---|---|
| press.endJanuary = 62 | Step 1 lead, guide "Was echt ist" | Pressemitteilung DIE GÜTERBAHNEN und mofair, 9. Dezember 2026 (PDF Victor shared; publisher site https://mofair.de/) | „Nach Aussage der DB InfraGO werden bis Ende Januar 2027 nur 62 Prozent und bis Ende Februar erst 81 Prozent dieser Baufahrpläne zur Verfügung stehen.“ |
| press.endFebruary = 81 | Guide "Was echt ist" | same | same |
| db.regional = 94, db.longDistance = 80, db.freight = 33, as of 19 November 2026 | Guide "Was echt ist" | Deutsche Bahn press release "DB InfraGO führt neue Fahrplan-IT nach EU-Standard ein" (URL in data/case.js, db.url) | Stand 19. November: 94 % der Baufahrpläne mit Frist zum Jahresende an den Regionalverkehr, 80 % an den Fernverkehr, 33 % an den Güterverkehr geliefert |
| db.sites = 28000, db.undertakings = 500 | Guide "Was echt ist" | same | rund 28.000 Baustellen im Jahr, Daten an rund 500 Eisenbahnverkehrsunternehmen |
| rules.weeksPassenger = 8, rules.weeksFreight = 5 | Step 1 source, guide | DB InfraGO, "KOMBau: Einführung zu GPE und FPE" (URL in data/case.js, deadlines.url) | Erstes FPE: Frist z-8; für den SGV z-5 |

Not verified from this sandbox: the direct address of the press release on mofair.de (the host is blocked here),
so the page links the publisher's site and names the release by title and date.
