# Design: Feinplaner 1.0.0

Built on Vici 2.0 (ViciDesign main `bc5a0e6`, copied unchanged into `vici/`). This file records only what the
Feinplaner adds on top of Vici's own DESIGN.md.

## Surface

A prototype: an AI works, a person decides. Vici's app layout (`vc-screen`): the merlot band with the timetable
icon, SIMULATION and five steps; the claim with its figure under the highlighter and four key figures top right;
two numbered exhibits ("Abbildung n.1, n.2"), left what the data shows, right what the AI does; the decision bar;
the byline in the screen's foot. German throughout, `lang="de"`, Vici's German labels.

## Colour

Grey for everything not in question, the point colour for the one thing each exhibit is about (the construction
sites on step 1, the route in the plan on step 2, the rule with most findings on step 3, your way on steps 4 and 5).
Info colour and the sparkle only on what the AI wrote, sorted or found (`vc-callout--ai`). No colour written out:
every colour is a role token, so light and dark both hold.

## Pictures

- Step 1: a schematic of both banks of the Middle Rhine (not to scale), three construction sites on the right bank;
  bars of the backlog by deadline.
- Step 2: the same schematic with one freight train's route in the plan against its regular route.
- Step 3: bars of findings per rule; a strip of diverted trains at the end of the detour over one day.
- Step 4: sent plans over time against what falls due.
- Step 5: a dumbbell of lead time, today against your way.

Charts are drawn at the width they show, so their words stay at 14 px.

## Rules kept

No auto-advance; Undo on every decision until the release, and nothing sent can be taken back. Every count is a
button that opens the train runs it counts. Short forms (FPE, InfraGO) are written out where each first appears on a
step. Train runs appear by name, never by key. On phones the decision bar is pinned to the bottom in one row.
