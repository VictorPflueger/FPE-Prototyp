// The story holds, on the main path in Chromium:
//   - five steps; each screen has a claim of 60 characters at most with its figure marked, an ask in the bar of
//     80 characters at most, two panels each with its label and one exhibit, numbered by the step (Abbildung n.1,
//     n.2), and at least one picture: the map, a chart or bars;
//   - every decision moves the key figure it names, with the highlighter; Undo puts it back, and back at the start
//     the struck old value goes;
//   - the guide's figures are the figures the walk shows, and every button the presenter's script names exists.
// Prints STORY OK. Usage: NODE_PATH=<global modules> node tests/story.mjs
import { APP_ROOT, launchBrowser, serveStatic, openApp } from "./lib/harness.mjs";
import { STEPS, settle } from "./lib/walk.mjs";

const PICTURES = ".chart svg, .vc-bars";
// [button, the figure it must move, what the figure reads after]
const MOVES = [
  ["#act-sort", ["kpi-ontime", "89"]], ["#act-next", null],
  ["#act-ai", ["kpi-hours", "34,5"]], ["#act-next", null],
  ["#act-check", ["kpi-clean", "111"]], ["#act-fix", ["kpi-clean", "120"]], ["#act-next", null],
  ["#act-release", ["kpi-sent", "120"]], ["#act-next", null]
];
const FIGS = ["kpi-ontime", "kpi-hours", "kpi-clean", "kpi-sent"];
const fails = [];
const { base, close } = await serveStatic(APP_ROOT, 0);
const browser = await launchBrowser();
const p = await openApp(browser, base, { query: "?guide=0" });
const value = (id) => p.evaluate((i) => { const v = document.querySelector(`#${i} .vc-stat__value`).cloneNode(true); v.querySelectorAll(".vc-stat__was, .vc-stat__unit").forEach((x) => x.remove()); return v.textContent.trim(); }, id);
const screen = () => p.evaluate((pics) => ({
  step: document.body.dataset.step,
  claim: document.querySelector("#claim").innerText.trim(),
  mark: document.querySelector("#claim mark")?.innerText.trim(),
  ask: document.querySelector("#move-text").innerText.trim(),
  panels: [...document.querySelectorAll("[data-vc-panel]")].map((x) => ({ label: x.querySelector(".vc-panel-label")?.innerText.trim(), no: x.querySelector(".vc-exhibit__no")?.innerText.trim() })),
  pictures: document.querySelectorAll(`.vc-screen__body :is(${pics})`).length,
  buttons: [...document.querySelectorAll("#move button")].map((b) => b.innerText.trim())
}), PICTURES);
const seen = new Set();
const buttons = new Set();
const shownFigures = new Set();
const look = async () => {
  const s = await screen();
  seen.add(s.step);
  s.buttons.forEach((b) => buttons.add(b));
  const n = STEPS.indexOf(s.step) + 1;
  if (s.claim.length > 60) fails.push(`${s.step}: claim of ${s.claim.length} characters: "${s.claim}"`);
  if (!s.mark || !s.claim.includes(s.mark)) fails.push(`${s.step}: claim without its mark`);
  if (s.ask.length > 80) fails.push(`${s.step}: ask of ${s.ask.length} characters: "${s.ask}"`);
  if (s.panels.length !== 2 || s.panels.some((x) => !x.label) || s.panels.map((x) => x.no).join() !== `Abbildung ${n}.1,Abbildung ${n}.2`) fails.push(`${s.step}: panels ${JSON.stringify(s.panels)}`);
  if (!s.pictures) fails.push(`${s.step}: no picture on the screen`);
  for (const id of FIGS) shownFigures.add(`${id}=${await value(id)}`);
};
await look();
for (const [sel, move] of MOVES) {
  const before = move ? await value(move[0]) : null;
  await p.click(sel);
  await settle(p);
  if (sel === "#act-next" && (await p.evaluate(() => document.querySelectorAll(".vc-figures [data-vc-changed]").length))) fails.push(`a new step (${await p.evaluate(() => document.body.dataset.step)}) still shows the last step's highlighter`);
  if (move) {
    const after = await value(move[0]);
    if (after === before) fails.push(`${sel} did not move ${move[0]} (${before})`);
    if (after !== move[1]) fails.push(`${sel}: ${move[0]} reads ${after}, not ${move[1]}`);
    const marked = await p.evaluate((i) => !!document.querySelector(`#${i} mark`) || !!document.querySelector(`#${i}[data-vc-changed]`), move[0]);
    if (!marked) fails.push(`${sel}: ${move[0]} moved without the highlighter`);
  }
  await look();
}
if (STEPS.some((s) => !seen.has(s))) fails.push(`steps never shown: ${STEPS.filter((s) => !seen.has(s))}`);
// once released, nothing offers Undo: what is sent stays sent
for (const st of ["rueckstand", "entwerfen", "pruefen"]) {
  await p.click(`#steps [data-step='${st}'] button`); await settle(p);
  if (await p.evaluate(() => !!document.querySelector("#act-undo"))) fails.push(`after the release, ${st} still offers Undo`);
}
// Undo in a fresh walk: each takes back its own decision and what came after
{
  const q = await openApp(browser, base, { query: "?guide=0" });
  const v = (id) => q.evaluate((i) => { const x = document.querySelector(`#${i} .vc-stat__value`).cloneNode(true); x.querySelectorAll(".vc-stat__was, .vc-stat__unit").forEach((y) => y.remove()); return x.textContent.trim(); }, id);
  for (const s of ["#act-sort", "#act-next", "#act-ai", "#act-next", "#act-check", "#act-fix"]) { await q.click(s); await settle(q); }
  await q.click("#act-undo"); await settle(q);
  if ((await v("kpi-clean")) !== "111") fails.push(`Undo on the corrections: Geprüft ohne Mangel reads ${await v("kpi-clean")}, not 111`);
  await q.click("#steps [data-step='entwerfen'] button"); await settle(q);
  await q.click("#act-undo"); await settle(q);
  if ((await v("kpi-hours")) !== "380") fails.push(`Undo on the drafts: Arbeit im Team reads ${await v("kpi-hours")}, not 380`);
  if ((await v("kpi-clean")) !== "0") fails.push(`Undo on the drafts leaves Geprüft ohne Mangel at ${await v("kpi-clean")}`);
  if (await q.evaluate(() => !document.querySelector("#steps [data-step='pruefen'] button").disabled)) fails.push("Undo on the drafts leaves the check step open");
  await q.click("#steps [data-step='rueckstand'] button"); await settle(q);
  await q.click("#act-undo"); await settle(q);
  if ((await v("kpi-ontime")) !== "62") fails.push(`Undo on the order: Rechtzeitig reads ${await v("kpi-ontime")}, not 62`);
  if (await q.evaluate(() => !!document.querySelector("#kpi-ontime .vc-stat__was, #kpi-hours .vc-stat__was"))) fails.push("Undo brought the figures back to the start, and a struck old value still shows");
  if (q.errors.length) fails.push(`page errors in the Undo walk ${q.errors.join(" | ")}`);
  await q.context().close();
}
// the guide against the walk
const guide = await p.evaluate(() => Object.fromEntries([...document.querySelectorAll("#guide [data-fig]")].map((x) => [x.dataset.fig, x.textContent.trim()])));
const want = { "ontime-receipt": "kpi-ontime=62", "ontime-sorted": "kpi-ontime=89", "ontime-ai": "kpi-ontime=120", "hours-hand": "kpi-hours=380", "hours-ai": "kpi-hours=34,5", "clean-checked": "kpi-clean=111", "sent-ai": "kpi-sent=120" };
for (const [fig, kv] of Object.entries(want)) {
  const shownValue = kv.split("=")[1];
  if (!guide[fig] || !guide[fig].startsWith(shownValue)) fails.push(`guide ${fig} reads "${guide[fig]}", the walk shows ${shownValue}`);
  if (!shownFigures.has(kv)) fails.push(`the walk never shows ${kv}`);
}
const script = await p.evaluate(() => [...document.querySelectorAll("#guide .vc-guide__path strong")].map((s) => s.textContent));
for (const line of script) {
  const m = line.match(/Drücken Sie (.+?)\.$/);
  if (m) for (const b of m[1].split(", dann ")) if (!buttons.has(b)) fails.push(`the guide says press "${b}", which no button reads`);
}
if (script.length !== 5) fails.push(`the presenter's script has ${script.length} steps, not 5`);
if (p.errors.length) fails.push(`page errors ${p.errors.join(" | ")}`);
await browser.close();
await close();
for (const f of fails) console.log(`FAIL  ${f}`);
if (fails.length) process.exit(1);
console.log(`5 steps, ${MOVES.filter((m) => m[1]).length} figure moves and 3 Undos checked.`);
console.log("STORY OK");
