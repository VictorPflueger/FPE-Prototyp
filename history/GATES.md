# Gates: FPE-Lotse 1.0.0, a new prototype on Vici 2.0

OWNS: index.html, favicon.svg, css/**, js/**, data/**, tools/**, vici/**, tests/**, history/**, README.md, DESIGN.md, .github/workflows/**

Scope: FPE-Lotse, a new simulation-only prototype on Vici 2.0 (ViciDesign main bc5a0e6), in German throughout (lang="de"), that shows in five visual steps how an AI assistant at the infrastructure manager clears the backlog of Feinplanungsergebnisse (FPE): it sorts the backlog by deadline and impact, drafts one FPE per train run across every construction site on its route, checks every draft before it leaves, and a planner releases them; merged to main. The case comes from the press release of DIE GÜTERBAHNEN and mofair of 9 December 2026 and DB InfraGO's own statements; every real figure is cited with its source, everything else is synthetic and labelled.

Run every check from the repository's root, with a ViciDesign checkout of bc5a0e6 at ../ViciDesign and Playwright's global modules on NODE_PATH (/opt/node22/lib/node_modules here). Run gate-check from the root with --cwd . --jobs 1: the commands are written from the root, and the browser suites collide when run side by side.

- [x] G1: Vici's page check passes on index.html (release, linked files, no 1.x names, byline, writing, guide, AI notice, exhibits, counts, storage, policy, parts)
  CHECK: node ../ViciDesign/integrations/claude/skills/vici/scripts/check-page.mjs index.html
  EXPECT: PAGE OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=cbb4cfb886b43b725e56940cd302d0b311a9c83dcc82a05ce768cb9f82a528ac; exit=0; EXPECT=matched; output-sha256=24f679203125be4bb8fa9b03a03267cb2bb619084889ebe7cd25e8989910a278; output-bytes=297; shell=/bin/sh; cwd=/home/user/fpe-prototyp; path=a3f33130818a/16 entries

- [x] G2: vici/dist and vici/assets are byte for byte ViciDesign bc5a0e6's, and the page loads nothing from another host
  CHECK: node tests/vici-copy.mjs
  EXPECT: VICI COPY OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=1fa831f33ac384276615a307f44a245b7ee77d9a68a55ae3b5fe06830b92ef57; exit=0; EXPECT=matched; output-sha256=c0431e19812bf1237e89f55ed7fb7c28c16c4b625aa73403fc10dba57c6bf3e7; output-bytes=61; shell=/bin/sh; cwd=/home/user/fpe-prototyp; path=a3f33130818a/16 entries

- [x] G3: the engine is right, each figure measured against an independent recount: working days and holidays, each train's deadline (z-8 weeks passenger, z-5 weeks freight), the merge of construction sites into train runs, the order by deadline and impact, the schedule of each plan and its on-time count, the drafts' times and measures, and the nine findings of the check
  CHECK: node tests/engine.mjs
  EXPECT: ENGINE OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=5d7d188e8573d0233f87f05ce59c683109671c9656bf84f9fbe3a256e3bc7cd7; exit=0; EXPECT=matched; output-sha256=c19661eb3ec12d355680c11082fd487a082cbd99da7eb3067b1a1169fa96d904; output-bytes=92; shell=/bin/sh; cwd=/home/user/fpe-prototyp; path=a3f33130818a/16 entries

- [x] G4: the story holds: five steps, each with a claim of 60 characters at most with its mark, an ask of 80 at most, two labelled exhibits of which at least one is a picture (map, chart, bars or diagram), every decision moves the key figure it names, Undo puts it back, and the guide's figures are the ones the walk shows
  CHECK: node tests/story.mjs
  EXPECT: STORY OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=4d643d5ae7ffef54849f4e1ea4720bebd6b4371794fdb26cc574e9d0a96bbcb0; exit=0; EXPECT=matched; output-sha256=440341e14045f09dfca21f1c68c7877821f71f818af182abba7ea17fbe9e94b2; output-bytes=54; shell=/bin/sh; cwd=/home/user/fpe-prototyp; path=a3f33130818a/16 entries

- [x] G5: nothing advances by itself: the guide and every step before and after its decision held 30 s without input, no countdown or Play control, a planted auto-press caught
  CHECK: node history/idle-gate.mjs
  EXPECT: IDLE GATE OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=5f48f33f71f958970257cff4aefb933b000627e56526d592bfedfee63e6942b4; exit=0; EXPECT=matched; output-sha256=619cd5c3de7aa022ea9d20b3d1439a7c3468c5283014fb261b7487bf73993752; output-bytes=952; shell=/bin/sh; cwd=/home/user/fpe-prototyp; path=a3f33130818a/16 entries

- [x] G6: Vici's checks (exhibits, counts, byline, writing, panels, short forms, names not ids, no advance, AI notice, unknowns) hold on every rendered screen of both paths, the list and the guide, and the browser keeps only vc-theme and vc-guide; each check first caught a planted mistake
  CHECK: node history/run-checks.mjs
  EXPECT: RUN CHECKS OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=ce37af854db1a127ab9256bd58a765083877310e2e359b14c4dda48b1cd00c14; exit=0; EXPECT=matched; output-sha256=6c32e977c2d85364fd441730656fa49461ccf3bd97e4c2803b4f2c3883069998; output-bytes=704; shell=/bin/sh; cwd=/home/user/fpe-prototyp; path=a3f33130818a/16 entries

- [x] G7: the layout fits: at 1280 × 720 and 1024 × 768, light and dark, band on one row, claim in two lines, bar and byline in view, exhibits above the bar, every option above the bar; at 375 and 320 px nothing runs wider than the screen and the decision bar is pinned to the bottom in one row, 30 % of the screen at most
  CHECK: node history/layout.mjs
  EXPECT: LAYOUT OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=9376fae3e880840ab62f233efff5d07f71f62a0542135614816357d40661a34c; exit=0; EXPECT=matched; output-sha256=8d511fd9c587bc3d38163df202eecf178c37bc17903e3d69f98b15f20cc46ff1; output-bytes=225; shell=/bin/sh; cwd=/home/user/fpe-prototyp; path=a3f33130818a/16 entries

- [x] G8: the How it works guide passes Vici's browser test
  CHECK: node history/guide-check.mjs
  EXPECT: GUIDE BEHAVIOUR OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=e590da91bbedc73ad58df4dd1bab2b919544a620b83c969119a8d4c034115382; exit=0; EXPECT=matched; output-sha256=c2be80191a7f06b9a71a79cb1c6f77ec895f141b67de0dd36f8d7efcd6625588; output-bytes=148; shell=/bin/sh; cwd=/home/user/fpe-prototyp; path=a3f33130818a/16 entries

- [x] G9: keyboard alone walks all five steps and every decision with a visible focus ring at each stop, the claim takes the focus after the guide closes, and with reduced motion nothing animates; Vici's colour roles keep 4.5:1 for the page's own text pairs in both themes
  CHECK: node history/a11y.mjs
  EXPECT: A11Y OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=206ae488d8190a01a8aee082c0443840ab4b377261d743181d67017f292380db; exit=0; EXPECT=matched; output-sha256=f6cfaa7c8e51f3820dfee56add7cab79f01df3236fd3ba7db52103c38ae5987c; output-bytes=216; shell=/bin/sh; cwd=/home/user/fpe-prototyp; path=a3f33130818a/16 entries

- [x] G10: German throughout on every screen, in the guide and the list: lang="de", Vici's German labels (Erstellt von, So funktioniert der Prototyp, Abbildung), no English interface words, no dashes as punctuation, sentences of 25 words at most
  CHECK: node history/words.mjs
  EXPECT: WORDS OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=92ff8d29415a0de34ca560c6ae3bde620b41e7ac0f0bdf9a5b57a0c27922cfed; exit=0; EXPECT=matched; output-sha256=95ba7ee5d81efc226a748caf80fc04f82cdd6640dbe2e4db8c0a35953c19ed4d; output-bytes=208; shell=/bin/sh; cwd=/home/user/fpe-prototyp; path=a3f33130818a/16 entries

- [x] G11: simulation only: SIMULATION in the band, no live control, no key field, and a full walk makes no request to another host
  CHECK: node tests/simulation-only.mjs
  EXPECT: SIMULATION ONLY OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=74264b3232417542f8cbfb5f57aaba39c434f6bc0b2e7bcc53d950813b24557a; exit=0; EXPECT=matched; output-sha256=d623af280ac746c61a4a3ca3540506de13c543af57db1de44db9a4138042ab52; output-bytes=65; shell=/bin/sh; cwd=/home/user/fpe-prototyp; path=a3f33130818a/16 entries

- [x] G12: the page icon (favicon, band, loading screen) is Vici's timetable, the icon proposed for the website card
  CHECK: node tests/page-icon.mjs
  EXPECT: PAGE ICON OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=3bfb2a0889b6ba1f172463353913634a00393836fe9d1236b0a12825be39a5d5; exit=0; EXPECT=matched; output-sha256=7947f6b34ee883590edfa99214551b831094bb4de7c687b1bd539d700c3d06a9; output-bytes=13; shell=/bin/sh; cwd=/home/user/fpe-prototyp; path=a3f33130818a/16 entries

- [x] G13: README and DESIGN.md say what is real and what is synthetic, name version 1.0.0 and the Vici commit, and the page links nowhere to its own repository
  CHECK: node tests/docs.mjs
  EXPECT: DOCS OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=da61df6a3d67e16fa71295ffae1ac3b8863afa03071572dbbbe9f55afd91b9b1; exit=0; EXPECT=matched; output-sha256=19a0e3bf6b510e1f141b992a7af59e17fee9c7246373fd6b5729e8be239a52fc; output-bytes=8; shell=/bin/sh; cwd=/home/user/fpe-prototyp; path=a3f33130818a/16 entries

- [x] G14: every real figure on the page (62 % and 81 % of the construction timetables by end of January and February, 94 %, 80 % and 33 % delivered by 19 November, the deadlines z-8 and z-5, about 28,000 construction sites and about 500 railway undertakings) matches its source and links to it
  CHECK: node tests/facts.mjs
  EXPECT: FACTS OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=a2279d1ec64409d396b068bad26b39b4c3ab430b936d63921fc627c0179a1537; exit=0; EXPECT=matched; output-sha256=bb115c6a95daddc3c869ae724e1bd8e18d0954e897a6ea7498c8d0b53ee200d9; output-bytes=101; shell=/bin/sh; cwd=/home/user/fpe-prototyp; path=a3f33130818a/16 entries

- [x] G15: every review skill in the project instructions ran on the page (impeccable audit and critique, unslop, accessibility review, UX heuristics, refactoring UI, design audit, Steve Jobs review), and every finding is fixed or answered in history/REVIEW.md
  EVIDENCE: 2026-12-09, history/REVIEW.md lists each lens, every finding fixed or answered; genjutsu:design-audit is not installed here, its lens applied by hand (stated in REVIEW.md)

- [x] G16: an independent partner review of the page returns the verdict "ready"
  EVIDENCE: 2026-12-09, round 5 of the partner review (all 8 paths at 1280 × 720): READY; rounds 1 to 4 and their fixes in history/REVIEW.md

- [x] G17: screenshots of every step at 1920 × 1080, 1280 × 720 and 375 px, light and dark, are in history/screenshots (the pull request links them)
  CHECK: node history/shots.mjs --check
  EXPECT: SHOTS OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=105d04b4e21b3d2abea0843b2e87cc3cce5279b8ba96289edbfa8cabcfae48ce; exit=0; EXPECT=matched; output-sha256=e4048c209ff2e5a7931523bbbb2c72c1342f2bbcd92d1701980bedde2ba9f257; output-bytes=90; shell=/bin/sh; cwd=/home/user/fpe-prototyp; path=a3f33130818a/16 entries

- [x] G18: CI is green on the pull request's head commit
  EVIDENCE: 2026-12-09, PR #1 head 9ec8830: both check runs "Vici's checks, engine, story, screens, layout, guide, keyboard, words and the idle gate in Chromium" completed success

- [x] G19: merged by hand to main
  EVIDENCE: 2026-12-09 23:50 UTC, PR #1 merged by hand as 9ece91a after CI green on a8b7fc2

- [x] G20: GitHub Pages serves 1.0.0 and the live-site workflow walks the simulation there (pending: Victor switches Pages on on 10 December 2026)
  EVIDENCE: 2026-12-10 07:24 UTC, Pages on (Victor); live-site workflow run 48495237164 on 9ece91a: "https://VictorPflueger.github.io/FPE-Prototyp/ serves this commit, and the simulation walks to the effect. LIVE SITE OK"
