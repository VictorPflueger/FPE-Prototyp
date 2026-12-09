# Reviews of Feinplaner 1.0.0

Every review in the project instructions ran on the page, each as its own read-only reviewer on the code, the
screenshots and a live Playwright walk. Each finding is listed below as fixed (with where) or answered (with why).

## Lenses run

| Lens | How | Result |
| --- | --- | --- |
| impeccable audit and critique | skill loaded; `impeccable detect` plus critique on both paths | 18 findings with refactoring-ui and unslop, below |
| unslop | skill loaded | no slop (no gradients, glows, emoji, hype); empty band at 1920 and chart hierarchy findings |
| refactoring-ui | skill loaded | 9/10; whitespace unbalanced at 1920 and 1280 × 720 |
| genjutsu:design-audit | not installed in this environment; its lens (motion, polish) applied by hand | nothing material; motion is deliberately absent |
| design:accessibility-review (WCAG 2.2 AA) | skill loaded; axe-core in both themes, 320 to 1920 px, 400 % zoom, keyboard, reduced motion | axe 0 violations apart from Vici's stepper; 17 findings, below |
| ux-design:ux-heuristics | skill loaded, with the accessibility review | in the 17 above |
| ux-design:steve-jobs-design-review and partner review | five rounds | round 1 NOT READY 7/10, round 2 NOT READY 8/10, rounds 3 and 4 NOT READY (copy on side paths), round 5 READY |
| Vici check-page.mjs | G1 | PAGE OK |

## Partner review

Round 1 (7/10):
1. Draft added delays of sites that never overlap (+28 min). Fixed: js/engine.js `worst()` counts only sites in work on the same day; every measure shows its own period; the Fahrplan row reads "höchstens 20 min mehr, 01.03. bis 07.03." tests/engine.mjs recounts it day by day.
2. 62 % next to the figure 62 von 120. Fixed: the step 1 lead no longer quotes it; the guide's "Erfunden" row says the forecast is no reference to the associations' 62 Prozent.
3. Release at 08:25 for work done by 16.12. Fixed: button "Alle 120 nach Durchsicht freigeben", log "Freigabe nach Durchsicht je Entwurf, Versand bis 16.12.", lead names the 15 min review per draft.
4. Hand path step 5 "42 statt 42". Fixed: "unverändert", no benefit sentences, one dot in the chart.
5. Hand path step 4 lead and the Rechtzeitig note. Fixed.
6. Sorting is no AI. Fixed: the callout says the AI reads deadline, route and sites from each order and a proven method computes the order.
7. Key exhibits below the fold at 1280 × 720. Fixed: step 1 shows the deadline bars first, counts are the bar values; step 2 compact comparison, draft starts with the Fahrplan row; layout gate G7 holds every option above the bar.
8. German and rail terms. Fixed: no nested brackets, rule names "erfasst", "Mindestzugfolgezeit eingehalten", "Fahrzeit nicht kürzer als im Regelfahrplan", step 3 lead lists every flaw type, guide wording, step 5 Dienst- und Umlaufpläne. "Fahrplan-IT" is written "Planungssoftware" because Vici's short-form check reads the hyphenated word as a short form.
9. Who is "Sie". Fixed: "Sie sind Feinplaner bei der Netzgesellschaft."
10. Small items. Fixed: the step 1 claim after going back; guide script fits. Answered: the press link goes to the mofair.de homepage because the release page could not be reached to confirm its address; the highlighter after Undo is Vici's rule (Undo marks like any change); "Kohlezug nach Ludwigshafen" stays, the line mix is synthetic; the work note keeps "prüfen statt schreiben" (the assumption of 15 min per draft is in the step 2 source and the guide, a longer note squeezed the claim to three lines).

Round 2 (8/10):
1. "Chemie, Stahl und Energie vor Fahrgästen" reads as discrimination between railway undertakings. Fixed: impact taken out of every comparator in js/engine.js (still 89 on time); the callout says "Kein Bahnunternehmen wird bevorzugt."
2. Hand path checked 120 drafts that do not exist. Fixed: on that path the AI checks the data of 120 train runs.
3. Benefits claimed for one day more. Fixed: benefit sentences only where no plan is late; otherwise the count still late.
4. 62 von 120 against 62 %. Answered above (guide note) rather than retuning the synthetic case, which every gate and the guide are measured on.
5. "bis Freitag" against "Fertig bis 16.12.". Fixed: "Bis 16.12. sind alle 120 beim Bahnunternehmen."

Rounds 3 and 4: side-path copy (passenger row, AI + skip bar, hand + skip claim and bar, hand path sources, title and finding text). All fixed. Round 5: READY.

## Design lenses (impeccable, unslop, refactoring-ui)

1. Hand path step 5. Fixed (partner 4).
2. Rechtzeitig note after release. Fixed.
3. Struck value showed the previous step. Fixed: it shows the start value, so 62 → 120 reads as the whole change.
4. Empty band at 1920 × 1080. Fixed: map, delivery chart, dumbbell and merge strip grow with their width.
5. Step 1 head too tall at 1280 × 720. Fixed: one-sentence lead; the left/right line hides at short heights.
6. "Links … Rechts" on phones. Fixed: hidden under 1000 px.
7. Map labels on the bridges. Fixed: offsets, halo, Koblenz-Lützel anchored at its end.
8. Site labels overlap at 375. Fixed: every other label one line higher.
9. "fällig" label ambiguous. Fixed: lines stop after their last change; "alle fällig, 25.01." at the last due date.
10. "Bis Freitag" column redundant on the AI path. Fixed: replaced by "Rechtzeitig" where every plan is out by Friday.
11. Source attribution. Fixed (partner 2).
12. FPE introduced late. Fixed: step 1 lead.
13. AI column not marked. Fixed: info colour.
14. Merge strip not tied to its rule; pairs read as ticks. Fixed: title names the rule, brackets over each pair.
15. Hand path "Entwurf der KI". Fixed: "So sähe der Entwurf der KI aus".
16. Accent bar unexplained. Fixed: "nächste Frist".
17. Dumbbell from 0. Fixed: axis 30 to 80.
18. Train list clutter. Fixed: no company column under a company filter, no break in "ab 05:10".

## Accessibility and heuristics

1. Reflow at 400 % zoom. Fixed: bar pinned only from 480 px height; band static below.
2. Focus under the phone band. Fixed: `--vc-scroll-offset: 9rem` under 1000 px.
3. Decisions not announced. Fixed: the live region reads the new claim and the next step after each decision.
4. Text spacing clamp. Fixed: clamp removed.
5. Map labels. Fixed (design 8).
6. Counts named by a bare number. Fixed: each carries a name that starts with its visible number.
7. Struck value read without meaning. Fixed: "vorher … , jetzt" for screen readers.
8. Theme toggle name. Fixed: "Dunkles Design".
9. Source. Fixed.
10. Train list at 320. Fixed: useful columns first; the scroll region is focusable and named.
11. Strip title clipped at 320. Fixed: short title.
12. "14.12." on the "0". Fixed: first tick anchored at its start.
13. Two rings in the bar. Fixed: the highlighter ring marks open decisions only.
14. Claim read twice. Fixed: the live region names only the step.
15. Release without seeing a draft. Answered: the release now says "nach Durchsicht" and the step 4 lead and bar name the review of every draft; the findings list of step 3 shows each corrected draft.
16. Many Tabs to the decision. Answered: arrow keys move between steps, as the guide says; low priority.
17. Undo with the back arrow. Fixed: no icon.

## For Vici

- Stepper targets 15 × 29 px on phones (WCAG 2.5.8).
- `.vc-attention` ring looks like the focus ring.
- The band wraps to three rows on phones; `--vc-scroll-offset` default 5rem is too small there.
- Bars draw quarter gridlines without values.
- `vc-stat__was`: say whether the struck value is the previous value or the start value.
- No guidance on letting exhibit charts grow on presentation screens.
- Guide dialog at 320 × 256 leaves about 50 px of content.
- A scrolling dialog body is not made focusable.
- No undo icon.
- Short-form check flags hyphenated German words and station names (Koblenz-Lützel, Fahrplan-IT, KI-Modell).
