# Feinplaner

Ein Prototyp von Victor Pflüger, gebaut mit Vici 2.0. Version 1.0.0.

Zum Fahrplanwechsel am 13. Dezember 2026 fehlen Tausende Baufahrpläne. Ohne ihr Feinplanungsergebnis (FPE) können
Bahnunternehmen weder Personal noch Loks verlässlich planen, Fahrgäste nicht rechtzeitig informieren und Güterzüge
für die Industrie nicht sicher fahren. Der Feinplaner zeigt in fünf Schritten, wie eine KI auf der Seite der
Netzgesellschaft den Rückstand abarbeitet:

1. **Rückstand.** Die KI sortiert 120 Zugfahrten nach Frist und Wirkung. Mit derselben Arbeit kommen 89 statt 62
   Baufahrpläne rechtzeitig an.
2. **Entwerfen.** Die KI schreibt je Zugfahrt einen Baufahrplan über alle Baustellen auf ihrem Weg. Die Arbeit des
   Teams sinkt von 380 auf 34,5 Stunden.
3. **Prüfen.** Die KI prüft jeden Entwurf gegen sechs Regeln, findet neun Mängel aus den Daten und schlägt je Mangel
   eine Korrektur vor. Sie entscheiden, ob sie übernommen wird.
4. **Freigeben.** Ein Mensch gibt frei, das Protokoll hält fest, wer was freigegeben hat. Bis Freitag sind alle 120
   Baufahrpläne beim Bahnunternehmen.
5. **Wirkung.** Die Bahnunternehmen gewinnen 24 Tage Vorlauf, für jede der drei Folgen, die die Verbände nennen.

Nichts geht von selbst weiter: jeder Schritt öffnet sich auf einen Klick oder eine Taste.

## Was echt ist und was nicht

- **Echt:** die Lage und die Zahlen aus der Pressemitteilung von Die Güterbahnen und mofair vom 9. Dezember 2026
  (62 % der Baufahrpläne bis Ende Januar, 81 % bis Ende Februar), die Zahlen der Deutschen Bahn zum Stand
  19. November 2026 (94 %, 80 % und 33 % geliefert, rund 28.000 Baustellen im Jahr, rund 500 Bahnunternehmen),
  die Fristen für das erste FPE (8 Wochen vor dem Ereignis für Personenzüge, 5 Wochen für Güterzüge) und die
  Bahnhöfe am Mittelrhein. Jede Zahl mit ihrer Quelle steht in `history/SOURCES.md`.
- **Synthetisch:** drei Baustellen am rechten Rheinufer, 120 Zugfahrten (90 Güterzüge, 30 Regionalzüge), sieben
  erfundene Bahnunternehmen, neun absichtlich versteckte Mängel in den Daten, der Aufwand je Baufahrplan und die
  Größe des Teams. `tools/build-data.mjs` erzeugt sie mit festem Startwert.
- **Simuliert:** die KI. Reihenfolge, Entwürfe und Prüfung rechnet `js/engine.js` im Browser aus. Die Seite ruft
  kein Sprachmodell auf, verbindet sich mit keinem Server und speichert nichts außer Vicis Theme und Guide. Es gibt
  keinen Live-Modus und keinen API-Schlüssel.

## Aufbau

| Datei | Was sie ist |
|---|---|
| `index.html` | Die Seite: Band, Aussage mit Kennzahlen, zwei Abbildungen je Schritt, Entscheidungsleiste, Guide, Byline |
| `js/app.js` | Die fünf Schritte, die Kennzahlen, die Liste hinter jeder Zahl |
| `js/engine.js` | Rechenkern: Fristen, Reihenfolge, Zeitplan, Entwürfe, Prüfung |
| `js/glossary.js` | Jede Abkürzung mit Langform |
| `data/case.js` | Der synthetische Fall, erzeugt von `tools/build-data.mjs` |
| `vici/` | Vici 2.0, unverändert kopiert von ViciDesign `bc5a0e6` |
| `tests/`, `history/` | Tests und Gate-Orakel, `history/GATES.md` ist das Gate-Ledger |

## Tests

Mit ViciDesign `bc5a0e6` unter `../ViciDesign` und Playwright global installiert:

```sh
NODE_PATH="$(npm root -g)" node tests/run-all.mjs
```

Die GitHub-Action `tests` führt dieselben Suiten bei jedem Push aus, `live site` prüft die veröffentlichte Seite.

Erstellt von Victor Pflüger.
