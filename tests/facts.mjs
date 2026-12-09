// The real figures on the page match their source and link to it (history/SOURCES.md lists each with its quote):
//   62 % and 81 % (press release of 9 December 2026), 94 %, 80 % and 33 % delivered by 19 November, about 28,000
//   construction sites a year and about 500 railway undertakings (Deutsche Bahn), the deadlines 8 and 5 weeks.
// Each figure is read from data/case.js, must equal the value quoted in history/SOURCES.md, and must show on the page
// (step 1 or the guide) next to a link to its source. Control: a wrong figure planted in the page must be caught.
// Prints FACTS OK. Usage: NODE_PATH=<global modules> node tests/facts.mjs
import { readFileSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { APP_ROOT, launchBrowser, serveStatic, openApp } from "./lib/harness.mjs";

const box = { window: {} };
vm.createContext(box);
vm.runInContext(readFileSync(path.join(APP_ROOT, "data", "case.js"), "utf8"), box);
const D = box.window.FPE_DATA;
const sources = readFileSync(path.join(APP_ROOT, "history", "SOURCES.md"), "utf8");
const fails = [];
// the data against the quotes
const quoted = [
  [D.press.endJanuary, /bis Ende Januar 2027 nur (\d+) Prozent/], [D.press.endFebruary, /bis Ende Februar erst (\d+) Prozent/],
  [D.db.regional, /(\d+) % der Baufahrpläne mit Frist zum Jahresende an den Regionalverkehr/], [D.db.longDistance, /(\d+) % an den Fernverkehr/],
  [D.db.freight, /(\d+) % an den Güterverkehr/], [D.db.sites, /rund (\d+)\.(\d+) Baustellen/], [D.db.undertakings, /rund (\d+) Eisenbahnverkehrsunternehmen/],
  [D.rules.weeksPassenger, /Erstes FPE: Frist z-(\d+)/], [D.rules.weeksFreight, /für den SGV z-(\d+)/]
];
for (const [value, re] of quoted) {
  const m = sources.match(re);
  const n = m ? Number(m.slice(1).join("")) : NaN;
  if (n !== value) fails.push(`data holds ${value}, the source quote says ${m ? m.slice(1).join("") : "nothing"} (${re})`);
}
// the page shows each figure next to its link
const want = (D) => [
  [`${D.press.endJanuary} %`, D.press.url], [`${D.press.endFebruary} %`, D.press.url],
  [`${D.db.regional} %`, D.db.url], [`${D.db.longDistance} %`, D.db.url], [`${D.db.freight} %`, D.db.url],
  ["28.000 Baustellen", D.db.url], ["500 Bahnunternehmen", D.db.url],
  [`${D.rules.weeksPassenger} Wochen für Personenzüge`, D.deadlines.url], [`${D.rules.weeksFreight} Wochen für Güterzüge`, D.deadlines.url]
];
const probe = (pairs) => {
  const out = [];
  for (const [text, url] of pairs) {
    const blocks = [...document.querySelectorAll("#lead, #guide td, .vc-exhibit__source")].filter((el) => el.textContent.replace(/\s+/g, " ").includes(text));
    if (!blocks.length) { out.push(`"${text}" is not on the page`); continue; }
    if (!blocks.some((el) => [...el.querySelectorAll("a")].some((a) => a.href === url))) out.push(`"${text}" stands without a link to ${url}`);
  }
  return out;
};
const { base, close } = await serveStatic(APP_ROOT, 0);
const browser = await launchBrowser();
const p = await openApp(browser, base, { query: "?guide=0" });
fails.push(...(await p.evaluate(probe, want(D))));
// control: a wrong figure must be caught
await p.evaluate(() => { const td = [...document.querySelectorAll("#guide td")].find((x) => x.textContent.includes("33 %")); td.innerHTML = td.innerHTML.replace("33 %", "35 %"); });
const ctl = await p.evaluate(probe, want(D));
if (!ctl.some((x) => x.includes("33 %"))) fails.push("control: a changed figure was not caught");
else console.log("PASS  control: a changed figure is caught");
await browser.close();
await close();
for (const f of fails) console.log(`FAIL  ${f}`);
if (fails.length) process.exit(1);
console.log(`${want(D).length} real figures on the page, each with its source.`);
console.log("FACTS OK");
