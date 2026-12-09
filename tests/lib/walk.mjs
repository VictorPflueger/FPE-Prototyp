// The walks every browser oracle takes: each path presses what a presenter would press, from the backlog to the
// effect, and hands every screen on the way to the caller. The main path is the guide's; the other path takes
// every other choice (order by receipt, Undo, drafts by hand, no corrections, Undo again, release of what is done
// by hand, and starting again), so the checks see every screen the page can draw.
import { openApp } from "./harness.mjs";

export const STEPS = ["rueckstand", "entwerfen", "pruefen", "freigeben", "wirkung"];

const MAIN = [
  ["rueckstand, before", null], ["rueckstand, sorted by deadline", "#act-sort"],
  ["entwerfen, before", "#act-next"], ["entwerfen, drafted by the AI", "#act-ai"],
  ["pruefen, before", "#act-next"], ["pruefen, checked", "#act-check"], ["pruefen, corrected", "#act-fix"],
  ["freigeben, before", "#act-next"], ["freigeben, released", "#act-release"],
  ["wirkung", "#act-next"]
];
const OTHER = [
  ["rueckstand, kept by receipt", "#act-keep"], ["rueckstand, undone", "#act-undo"], ["rueckstand, kept again", "#act-keep"],
  ["entwerfen, before", "#act-next"], ["entwerfen, by hand", "#act-hand"],
  ["pruefen, before", "#act-next"], ["pruefen, checked", "#act-check"], ["pruefen, without corrections", "#act-skip"],
  ["pruefen, undone", "#act-undo"], ["pruefen, without corrections again", "#act-skip"],
  ["freigeben, before, by hand", "#act-next"], ["freigeben, released by hand", "#act-release"],
  ["wirkung, by hand", "#act-next"], ["rueckstand, started again", "#act-restart"]
];
export const PATHS = { main: MAIN, other: OTHER };

/** Lets a click's drawing finish: nothing on the page runs on a timer, so a short wait is enough. */
export async function settle(p) {
  await p.waitForFunction(() => !document.querySelector("#move-actions:empty"), null, { timeout: 10000 });
  await p.waitForTimeout(100);
}

/** Walks one path in a fresh page and calls visit(page, label) on every screen. */
export async function walk(browser, base, path, visit, opts = {}) {
  const p = await openApp(browser, base, { query: "?guide=0", ...opts });
  for (const [label, act] of PATHS[path]) {
    if (typeof act === "string") await p.click(act);
    else if (act) await act(p);
    await settle(p);
    await visit(p, `${path}: ${label}`);
  }
  return p;
}
