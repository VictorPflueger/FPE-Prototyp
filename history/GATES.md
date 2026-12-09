# Gates: FPE-Lotse 1.0.0, a new prototype on Vici 2.0

OWNS: index.html, favicon.svg, css/**, js/**, data/**, tools/**, vici/**, tests/**, history/**, README.md, DESIGN.md, .github/workflows/**

Scope: FPE-Lotse, a new simulation-only prototype on Vici 2.0 (ViciDesign main bc5a0e6), in German throughout (lang="de"), that shows in five visual steps how an AI assistant at the infrastructure manager clears the backlog of Feinplanungsergebnisse (FPE): it sorts the backlog by deadline and impact, drafts one FPE per train run across every construction site on its route, checks every draft before it leaves, and a planner releases them; merged to main. The case comes from the press release of DIE GÜTERBAHNEN and mofair of 9 December 2026 and DB InfraGO's own statements; every real figure is cited with its source, everything else is synthetic and labelled.

Run every check from the repository's root, with a ViciDesign checkout of bc5a0e6 at ../ViciDesign and Playwright's global modules on NODE_PATH (/opt/node22/lib/node_modules here). Run gate-check from the root with --cwd . --jobs 1: the commands are written from the root, and the browser suites collide when run side by side.

- [ ] G1: Vici's page check passes on index.html (release, linked files, no 1.x names, byline, writing, guide, AI notice, exhibits, counts, storage, policy, parts)
  CHECK: node ../ViciDesign/integrations/claude/skills/vici/scripts/check-page.mjs index.html
  EXPECT: PAGE OK

- [ ] G2: vici/dist and vici/assets are byte for byte ViciDesign bc5a0e6's, and the page loads nothing from another host
  CHECK: node tests/vici-copy.mjs
  EXPECT: VICI COPY OK

- [ ] G3: the engine is right, each figure measured against an independent recount: working days and holidays, each train's deadline (z-8 weeks passenger, z-5 weeks freight), the merge of construction sites into train runs, the order by deadline and impact, the schedule of each plan and its on-time count, the drafts' times and measures, and the nine findings of the check
  CHECK: node tests/engine.mjs
  EXPECT: ENGINE OK

- [ ] G4: the story holds: five steps, each with a claim of 60 characters at most with its mark, an ask of 80 at most, two labelled exhibits of which at least one is a picture (map, chart, bars or diagram), every decision moves the key figure it names, Undo puts it back, and the guide's figures are the ones the walk shows
  CHECK: node tests/story.mjs
  EXPECT: STORY OK

- [ ] G5: nothing advances by itself: the guide and every step before and after its decision held 30 s without input, no countdown or Play control, a planted auto-press caught
  CHECK: node history/idle-gate.mjs
  EXPECT: IDLE GATE OK

- [ ] G6: Vici's checks (exhibits, counts, byline, writing, panels, short forms, names not ids, no advance, AI notice, unknowns) hold on every rendered screen of both paths, the list and the guide, and the browser keeps only vc-theme and vc-guide; each check first caught a planted mistake
  CHECK: node history/run-checks.mjs
  EXPECT: RUN CHECKS OK

- [ ] G7: the layout fits: at 1280 × 720 and 1024 × 768, light and dark, band on one row, claim in two lines, bar and byline in view, exhibits above the bar, every option above the bar; at 375 and 320 px nothing runs wider than the screen and the decision bar is pinned to the bottom in one row, 30 % of the screen at most
  CHECK: node history/layout.mjs
  EXPECT: LAYOUT OK

- [ ] G8: the How it works guide passes Vici's browser test
  CHECK: node history/guide-check.mjs
  EXPECT: GUIDE BEHAVIOUR OK

- [ ] G9: keyboard alone walks all five steps and every decision with a visible focus ring at each stop, the claim takes the focus after the guide closes, and with reduced motion nothing animates; Vici's colour roles keep 4.5:1 for the page's own text pairs in both themes
  CHECK: node history/a11y.mjs
  EXPECT: A11Y OK

- [ ] G10: German throughout on every screen, in the guide and the list: lang="de", Vici's German labels (Erstellt von, So funktioniert der Prototyp, Abbildung), no English interface words, no dashes as punctuation, sentences of 25 words at most
  CHECK: node history/words.mjs
  EXPECT: WORDS OK

- [ ] G11: simulation only: SIMULATION in the band, no live control, no key field, and a full walk makes no request to another host
  CHECK: node tests/simulation-only.mjs
  EXPECT: SIMULATION ONLY OK

- [ ] G12: the page icon (favicon, band, loading screen) is Vici's timetable, the icon proposed for the website card
  CHECK: node tests/page-icon.mjs
  EXPECT: PAGE ICON OK

- [ ] G13: README and DESIGN.md say what is real and what is synthetic, name version 1.0.0 and the Vici commit, and the page links nowhere to its own repository
  CHECK: node tests/docs.mjs
  EXPECT: DOCS OK

- [ ] G14: every real figure on the page (62 % and 81 % of the construction timetables by end of January and February, 94 %, 80 % and 33 % delivered by 19 November, the deadlines z-8 and z-5, about 28,000 construction sites and about 500 railway undertakings) matches its source and links to it
  CHECK: node tests/facts.mjs
  EXPECT: FACTS OK

- [x] G15: every review skill in the project instructions ran on the page (impeccable audit and critique, unslop, accessibility review, UX heuristics, refactoring UI, design audit, Steve Jobs review), and every finding is fixed or answered in history/REVIEW.md
  EVIDENCE: 2026-12-09, history/REVIEW.md lists each lens, every finding fixed or answered; genjutsu:design-audit is not installed here, its lens applied by hand (stated in REVIEW.md)

- [x] G16: an independent partner review of the page returns the verdict "ready"
  EVIDENCE: 2026-12-09, round 5 of the partner review (all 8 paths at 1280 × 720): READY; rounds 1 to 4 and their fixes in history/REVIEW.md

- [ ] G17: screenshots of every step at 1920 × 1080, 1280 × 720 and 375 px, light and dark, are in history/screenshots (the pull request links them)
  CHECK: node history/shots.mjs --check
  EXPECT: SHOTS OK

- [ ] G18: CI is green on the pull request's head commit

- [ ] G19: merged by hand to main

- [ ] G20: GitHub Pages serves 1.0.0 and the live-site workflow walks the simulation there (pending: Victor switches Pages on on 10 December 2026)
