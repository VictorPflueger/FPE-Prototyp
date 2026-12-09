// Builds data/case.js, the synthetic case of the Feinplaner: three construction sites on the right bank of the
// Middle Rhine (real stations, invented works), 120 train runs of invented railway undertakings that pass them,
// and nine flaws planted in the source data that the check must find. Seeded, so the file is the same each run.
// Usage: node tools/build-data.mjs          writes data/case.js
//        node tools/build-data.mjs --check  fails when data/case.js differs from what this script writes
import { writeFileSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
let seed = 20261209;
const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
const pick = (a) => a[Math.floor(rnd() * a.length)];
const hhmm = (m) => { const t = ((Math.round(m) % 1440) + 1440) % 1440; return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`; };
const inNight = (m) => { const t = ((m % 1440) + 1440) % 1440; return t >= 22 * 60 || t < 5 * 60; };

const sites = [
  { key: "A", label: "Gleiserneuerung", kind: "closed", from: "Neuwied", to: "Koblenz-Ehrenbreitstein", start: "2027-02-15", end: "2027-03-07", stops: ["Neuwied", "Engers", "Bendorf", "Vallendar", "Koblenz-Ehrenbreitstein"], km: [104, 116] },
  { key: "B", label: "Brückenarbeiten", kind: "single", from: "Oberlahnstein", to: "Kaub", start: "2027-03-01", end: "2027-03-28", crossing: "St. Goarshausen", km: [126, 155] },
  { key: "C", label: "Oberleitungsarbeiten", kind: "night", from: "Lorch", to: "Rüdesheim", start: "2027-03-15", end: "2027-03-28", nightFrom: "22:00", nightTo: "05:00", crossing: "Assmannshausen", km: [161, 172] }
];
const evus = {
  kranich: "Kranich Cargo", nordlicht: "Nordlicht Rail", basalt: "Basalt Rail", chemtrans: "Chemtrans Schiene",
  stahlweg: "Stahlweg Logistik", kiesel: "Rheinkiesel Bahn", regio: "Rheinsteig Regio"
};
// freight lines: [from, to, sites passed before the night check, minutes from departure to the merge point of
// the detour around A (null: no A), minutes to Lorch (null: not past Lorch), cargo mix, undertakings]
const FREIGHT = [
  { from: "Duisburg", to: "Mannheim", base: ["A", "B"], toMerge: 150, toLorch: 215, n: 18 },
  { from: "Köln", to: "Ludwigshafen", base: ["A", "B"], toMerge: 95, toLorch: 160, n: 20 },
  { from: "Duisburg", to: "Basel", base: ["A", "B"], toMerge: 150, toLorch: 215, n: 17 },
  { from: "Köln", to: "Gießen", base: ["A"], toMerge: 95, toLorch: null, n: 15 },
  { from: "Gießen", to: "Mainz", base: ["B"], toMerge: null, toLorch: 110, n: 20 }
];
const CARGOS = [["Container", ["kranich", "nordlicht", "kiesel"]], ["Chemie", ["chemtrans", "basalt"]], ["Metall", ["stahlweg", "basalt"]], ["Energie", ["kiesel", "nordlicht"]]];
const REGIO = [
  { from: "Neuwied", to: "Wiesbaden", base: ["A", "B"], toLorch: 85, run: 120, n: 16 },
  { from: "Oberlahnstein", to: "Wiesbaden", base: ["B"], toLorch: 55, run: 90, n: 14 }
];

// Departures of the trains that take the detour around A: their merge times sit 18 to 26 min apart, so the
// check finds only the three pairs planted below.
const trains = [];
const aLines = FREIGHT.filter((f) => f.toMerge !== null);
const aCount = aLines.reduce((s, f) => s + f.n, 0);
let merge = 12;
const mergeSlots = [];
for (let i = 0; i < aCount; i++) { mergeSlots.push(merge); merge += 18 + Math.floor(rnd() * 3); }
// three planted conflicts: pull one train to 2, 1 and 2 min behind the one before it
const conflictAt = [9, 31, 52];
const gaps = [2, 1, 2];
conflictAt.forEach((i, k) => { mergeSlots[i] = mergeSlots[i - 1] + gaps[k]; });
// shuffle the slots over the A lines
const slotOrder = mergeSlots.map((m, i) => ({ m, i, r: rnd() })).sort((a, b) => a.r - b.r);
let slot = 0;
for (const f of FREIGHT) {
  for (let i = 0; i < f.n; i++) {
    const [cargo, owners] = pick(CARGOS);
    let dep;
    let slotIndex = null;
    if (f.toMerge !== null) { const s = slotOrder[slot++]; dep = s.m - f.toMerge; slotIndex = s.i; }
    else dep = 30 + Math.floor(rnd() * 1380);
    const route = [...f.base];
    if (f.toLorch !== null && inNight(dep + f.toLorch)) route.push("C");
    trains.push({
      kind: "sgv", cargo, evu: pick(owners), from: f.from, to: f.to, dep: hhmm(dep),
      arr: hhmm(dep + (f.toLorch || 120) + 70 + Math.floor(rnd() * 40)), length: 400 + 20 * Math.floor(rnd() * 15),
      route, recorded: [...route], toMerge: f.toMerge, atLorch: f.toLorch !== null ? hhmm(dep + f.toLorch) : null, slot: slotIndex
    });
  }
}
for (const r of REGIO) {
  for (let i = 0; i < r.n; i++) {
    const dep = 5 * 60 + 10 + Math.round(i * ((18 * 60) / (r.n - 1))) + (r.from === "Neuwied" ? 0 : 25);
    const route = [...r.base];
    if (inNight(dep + r.toLorch)) route.push("C");
    trains.push({ kind: "spnv", cargo: null, evu: "regio", from: r.from, to: r.to, dep: hhmm(dep), arr: hhmm(dep + r.run), length: 70, route, recorded: [...route], toMerge: null, atLorch: hhmm(dep + r.toLorch), slot: null });
  }
}
// the order the backlog came in, and keys the page never shows
const order = trains.map((t, i) => ({ i, r: rnd() })).sort((a, b) => a.r - b.r);
order.forEach((o, k) => { trains[o.i].received = k + 1; });
trains.forEach((t, i) => { t.key = `t${String(i + 1).padStart(3, "0")}`; });

// ---- the nine planted flaws, each on a train of its own -------------------------------------------------
const used = new Set();
const take = (pred) => { const t = trains.find((x) => !used.has(x.key) && pred(x)); used.add(t.key); return t; };
// three conflicts: the later train of each planted pair
for (const i of conflictAt) used.add(trains.find((t) => t.slot === i).key);
// two trains too long for the passing loop at Remagen; every other freight train stays at 690 m or less
for (const t of trains) if (t.kind === "sgv" && t.length > 690) t.length = 680;
take((t) => t.kind === "sgv" && t.route.includes("A") && t.cargo === "Container").length = 740;
take((t) => t.kind === "sgv" && t.route.includes("A") && t.cargo === "Metall").length = 720;
// two regional trains whose replacement-bus list from the bus planning lacks Bendorf
for (let k = 0; k < 2; k++) { const t = take((x) => x.kind === "spnv" && x.route.includes("A")); t.busStops = { A: sites[0].stops.filter((s) => s !== "Bendorf") }; }
// one freight train recorded before the night works were added
const late = take((t) => t.kind === "sgv" && t.route.includes("C") && t.route.includes("A"));
late.recorded = late.route.filter((k) => k !== "C");
// one freight train whose days run past the works
const longer = take((t) => t.kind === "sgv" && t.route.length === 2 && t.route.includes("A"));
longer.periodTo = "2027-04-30";
for (const t of trains) delete t.slot;

const D = {
  note: "Synthetic case: the works, the train runs, the undertakings and the effort are invented. The stations, the deadlines z-8 and z-5 and the press figures are real.",
  today: "2026-12-14",
  holidays: ["2026-12-24", "2026-12-25", "2026-12-26", "2026-12-31", "2027-01-01"],
  effort: { planners: 2, hoursPerPlanner: 6, manualBase: 1.0, manualPerSite: 1.2, aiReview: 0.25, aiPerFinding: 0.5, aiDraftMinutes: 4 },
  rules: {
    weeksPassenger: 8, weeksFreight: 5, loopStation: "Remagen", loopLength: 690, longLoopStation: "Koblenz-Lützel", longLoopLength: 750, longLoopPlus: 6,
    plusDetourA: 14, plusBusA: 25, plusSingle: 6, plusNight: 8, minHeadway: 3, headwayShift: 4
  },
  sites, evus, trains,
  press: {
    date: "2026-12-09",
    url: "https://mofair.de/",
    title: "Pressemitteilung DIE GÜTERBAHNEN und mofair, 9. Dezember 2026",
    endJanuary: 62, endFebruary: 81
  },
  db: {
    url: "https://www.deutschebahn.com/de/presse/pressestart_zentrales_uebersicht/DB-InfraGO-fuehrt-neue-Fahrplan-IT-nach-EU-Standard-ein-Verzoegerungen-bei-Uebermittlung-von-Baufahrplaenen-14098344",
    title: "DB InfraGO, Pressemitteilung zur neuen Fahrplan-IT",
    asOf: "2026-11-19", regional: 94, longDistance: 80, freight: 33, sites: 28000, undertakings: 500
  },
  deadlines: {
    url: "https://www.dbinfrago.com/resource/blob/13960854/c2ef1baa470daf1696f4256eee5f280e/KOMBau-Einfuehrung-zu-GPE-FPE-data.pdf",
    title: "DB InfraGO, KOMBau: Einführung zu GPE und FPE"
  }
};

const text = `// Synthetic case of the Feinplaner, written by tools/build-data.mjs. Do not edit by hand: change the script.
window.FPE_DATA = ${JSON.stringify(D, null, 1)};
`;
const file = path.join(ROOT, "data", "case.js");
if (process.argv.includes("--check")) {
  const now = readFileSync(file, "utf8");
  if (now !== text) { console.log("FAIL  data/case.js differs from tools/build-data.mjs"); process.exit(1); }
  console.log("DATA OK");
} else {
  writeFileSync(file, text);
  console.log(`wrote data/case.js: ${trains.length} train runs, ${trains.filter((t) => t.kind === "sgv").length} freight, ${trains.filter((t) => t.route.includes("C")).length} at night past Lorch`);
}
