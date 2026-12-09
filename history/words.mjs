// Gate oracle: German throughout, on every screen of both paths, in the guide, the list a count opens and the
// page's title and description.
//   - the page says lang="de", and Vici's German labels stand where Vici sets them: "Erstellt von" on the byline,
//     "So funktioniert der Prototyp" on the guide, "Abbildung" on every exhibit, "Zurück" and "Weiter" in the guide;
//   - no English interface word (the list below; the invented undertakings' names "Rail" and "Cargo" are names);
//   - no dash as punctuation: no en or em dash, and no hyphen with a space on both sides;
//   - a sentence has 25 words at most.
// Controls: a planted English "Next", a planted dash and a planted 30-word sentence must each be caught.
// Prints WORDS OK. Usage: NODE_PATH=<global modules> node history/words.mjs
import { APP_ROOT, launchBrowser, serveStatic, openApp } from "../tests/lib/harness.mjs";
import { walk } from "../tests/lib/walk.mjs";

const ENGLISH = /\b(the|and|with|your|step|next|back|undo|close|exhibit|source|built by|how it works|key figures?|turn|loading|theme|dark|light|start over|release|draft|check|deadline|backlog)\b/i;

const units = () => [...document.querySelectorAll(".vc-screen__head, .vc-screen__body, #move, dialog[open], .vc-screen__foot, .vc-header")].flatMap((root) =>
  [...root.querySelectorAll("h1, h2, h3, p, li, td, th, figcaption, label, legend, summary, button, .vc-bars__label, caption, text, .vc-step__label, .vc-tooltip")]
    .filter((el) => !el.closest("pre, [data-vc-verbatim]"))
    .map((el) => (el.textContent || "").replace(/\s+/g, " ").trim()))
  .filter(Boolean);

function problemsOf(list) {
  const out = [];
  for (const text of list) {
    for (const s of text.split(/(?<=[.!?])\s+(?=[A-ZÄÖÜ0-9„"])/)) {
      const words = s.split(/\s+/).filter((w) => /[\p{L}0-9€%]/u.test(w)).length;
      if (words > 25) out.push(`${words} words, more than 25: "${s.slice(0, 80)}…"`);
    }
    if (/[–—]|\s-\s/.test(text)) out.push(`a dash as punctuation: "${text.slice(0, 80)}"`);
    const en = text.replace(/\b(Rail|Cargo|Regio)\b/g, "").match(ENGLISH);
    if (en) out.push(`English word "${en[0]}": "${text.slice(0, 60)}"`);
  }
  return out;
}

{
  const caught = [
    ["an English Next", problemsOf(["Next: Prüfen"]).length > 0],
    ["an en dash", problemsOf(["Der Zug hält – die Baustelle wartet."]).length > 0],
    ["a 30-word sentence", problemsOf(["Dieser Satz ist mit Absicht hier eingesetzt und hat viel zu viele Wörter in sich, damit die Prüfung mehr als fünfundzwanzig davon zählen muss, und zwar heute noch und hier."]).length > 0],
    ["a clean sentence passes", problemsOf(["Das Team arbeitet den Rückstand von Hand ab."]).length === 0]
  ];
  for (const [w, fine] of caught) console.log(`${fine ? "PASS" : "FAIL"}  control: ${w}`);
  if (caught.some(([, fine]) => !fine)) process.exit(1);
}

const { base, close } = await serveStatic(APP_ROOT, 0);
const browser = await launchBrowser();
const problems = [];
let screens = 0;
let blocks = 0;
for (const path of ["main", "other"]) {
  const p = await walk(browser, base, path, async (pg, label) => {
    await pg.evaluate(() => document.querySelectorAll("#body details").forEach((d) => { d.open = true; }));
    const list = await pg.evaluate(units);
    screens += 1;
    blocks += list.length;
    for (const x of problemsOf(list)) problems.push(`${label}: ${x}`);
    const labels = await pg.evaluate(() => [...document.querySelectorAll(".vc-exhibit__no")].map((x) => x.textContent));
    if (labels.some((l) => !/^Abbildung \d\.\d$/.test(l))) problems.push(`${label}: exhibit numbers ${labels.join(", ")}`);
  });
  if (path === "main") {
    await p.click("#steps [data-step='rueckstand'] button");
    await p.click(".vc-count[data-filter^='due']");
    await p.waitForSelector("#trains[open]");
    for (const x of problemsOf(await p.evaluate(units))) problems.push(`the list: ${x}`);
  }
  await p.context().close();
}
{
  const p = await openApp(browser, base, {});
  await p.waitForSelector("#guide[open]");
  const list = await p.evaluate(() => [...document.querySelectorAll("#guide h2, #guide h3, #guide p, #guide li, #guide td, #guide th, #guide caption, #guide button")].map((el) => el.textContent.replace(/\s+/g, " ").trim()).filter(Boolean));
  for (const x of problemsOf(list)) problems.push(`the guide: ${x}`);
  const s = await p.evaluate(() => ({
    lang: document.documentElement.lang,
    byline: document.querySelector(".vc-byline__label")?.textContent.trim(),
    title: document.querySelector("#guide-title")?.textContent.trim(),
    back: document.querySelector("[data-vc-guide-back]")?.textContent.trim(),
    next: document.querySelector("[data-vc-guide-next]")?.textContent.trim(),
    meta: [document.title, document.querySelector('meta[name="description"]').content]
  }));
  if (s.lang !== "de") problems.push(`lang is "${s.lang}", not de`);
  if (s.byline !== "Erstellt von") problems.push(`the byline says "${s.byline}"`);
  if (s.title !== "So funktioniert der Prototyp") problems.push(`the guide is titled "${s.title}"`);
  if (s.back !== "Zurück" || s.next !== "Weiter") problems.push(`the guide's buttons read "${s.back}" and "${s.next}"`);
  for (const x of problemsOf(s.meta)) problems.push(`title or description: ${x}`);
  await p.context().close();
}
await browser.close();
await close();
const unique = [...new Set(problems)];
for (const x of unique.slice(0, 60)) console.log(`FAIL  ${x}`);
console.log(`\n${screens} screens, the list and the guide, ${blocks} text blocks: ${unique.length} problem(s).`);
if (unique.length) process.exit(1);
console.log("WORDS OK");
