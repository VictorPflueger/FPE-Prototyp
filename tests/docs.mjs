// README and DESIGN.md say what is real and what is synthetic, name version 1.0.0 and the pinned Vici commit,
// and agree with the data; the page links nowhere to its own repository.
// Prints DOCS OK. Usage: node tests/docs.mjs
import { readFileSync, existsSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { APP_ROOT } from "./lib/harness.mjs";

export const VERSION = "1.0.0";
const fails = [];
const read = (f) => readFileSync(path.join(APP_ROOT, f), "utf8");
const readme = read("README.md");
if (!existsSync(path.join(APP_ROOT, "DESIGN.md"))) fails.push("no DESIGN.md");
const design = existsSync(path.join(APP_ROOT, "DESIGN.md")) ? read("DESIGN.md") : "";
if (!readme.includes(`Version ${VERSION}`)) fails.push(`README does not name version ${VERSION}`);
for (const [doc, text] of [["README", readme], ["DESIGN.md", design]]) if (!text.includes("bc5a0e6")) fails.push(`${doc} does not name the Vici commit bc5a0e6`);
for (const w of ["Synthetisch", "Echt", "Simuliert", "keinen Live-Modus"]) if (!readme.includes(w)) fails.push(`README does not say "${w}"`);
const box = { window: {} };
vm.createContext(box);
vm.runInContext(read("data/case.js"), box);
const D = box.window.FPE_DATA;
if (!readme.includes(`${D.trains.length} Zugfahrten`)) fails.push(`README's count of train runs is not ${D.trains.length}`);
if (!readme.includes(`${D.sites.length} Baustellen`) && !readme.includes("drei Baustellen")) fails.push("README does not name the construction sites");
for (const f of ["index.html", "README.md", "DESIGN.md", "js/app.js"]) {
  if (/github\.com\/VictorPflueger\/FPE-Prototyp|victorpflueger\.github\.io\/FPE-Prototyp/i.test(read(f))) fails.push(`${f} links to the project's own repository or site`);
}
for (const f of fails) console.log(`FAIL  ${f}`);
if (fails.length) process.exit(1);
console.log("DOCS OK");
