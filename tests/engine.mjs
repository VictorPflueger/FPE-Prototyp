// The engine is right: each figure the page shows is measured here a second way, from data/case.js alone, and
// compared with js/engine.js. Nothing here calls the engine to make the expected value.
//   - the data is what tools/build-data.mjs writes;
//   - working days: weekends and the five days off around Christmas and New Year drop out;
//   - deadlines: first construction day on the route, minus 8 weeks (passenger) or 5 weeks (freight);
//   - one FPE per train run: 120 plans for 217 site-train pairs;
//   - the schedule: a day-by-day count of the planners' hours, for each order and way of working;
//   - the AI's order keeps as many on time as an independent Moore and Hodgson count allows, and more than by receipt;
//   - the nine findings, each recounted from the data, and none left after the corrections;
//   - the example draft's times.
// Prints ENGINE OK. Usage: node tests/engine.mjs
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";
import vm from "node:vm";
import { APP_ROOT } from "./lib/harness.mjs";

const E = createRequire(import.meta.url)(path.join(APP_ROOT, "js", "engine.js"));
const box = { window: {} };
vm.createContext(box);
vm.runInContext(readFileSync(path.join(APP_ROOT, "data", "case.js"), "utf8"), box);
const D = box.window.FPE_DATA;
const fails = [];
const eq = (what, got, want) => { if (JSON.stringify(got) !== JSON.stringify(want)) fails.push(`${what}: engine ${JSON.stringify(got)}, recount ${JSON.stringify(want)}`); };

// the data is the generator's
try { execFileSync(process.execPath, [path.join(APP_ROOT, "tools", "build-data.mjs"), "--check"], { encoding: "utf8" }); } catch (e) { fails.push(`data/case.js differs from tools/build-data.mjs: ${e.stdout}`); }

// ---- dates, a second way: JavaScript's own calendar -----------------------------------------------------------
const day = (iso) => new Date(`${iso}T12:00:00Z`);
const iso = (d) => d.toISOString().slice(0, 10);
const off = new Set(D.holidays);
const isWork = (d) => d.getUTCDay() % 6 !== 0 && !off.has(iso(d));
const workList = [];
for (let d = day(D.today); workList.length < 120; d = new Date(d.getTime() + 864e5)) if (isWork(d)) workList.push(iso(d));
eq("the first ten working days", E.workdays(D.today, 10, D.holidays), workList.slice(0, 10));
if (workList.slice(0, 15).includes("2026-12-24") || workList.includes("2027-01-01")) fails.push("a day off counts as a working day");
eq("working days up to 11 January", E.workdaysUntil(D.today, "2027-01-11", D.holidays), workList.filter((d) => d <= "2027-01-11").length);
if (workList.filter((d) => d <= "2027-01-11").length !== 17) fails.push(`17 working days to 11 January expected, counted ${workList.filter((d) => d <= "2027-01-11").length}`);

// ---- deadlines ------------------------------------------------------------------------------------------------
const startOf = Object.fromEntries(D.sites.map((s) => [s.key, s.start]));
const due = (t) => { const first = t.route.map((k) => startOf[k]).sort()[0]; const d = day(first); d.setUTCDate(d.getUTCDate() - 7 * (t.kind === "spnv" ? 8 : 5)); return iso(d); };
for (const t of D.trains) eq(`deadline of ${t.key}`, E.deadline(D, t), due(t));
const dueCounts = {};
for (const t of D.trains) dueCounts[due(t)] = (dueCounts[due(t)] || 0) + 1;
eq("deadlines", Object.entries(dueCounts).sort(), [["2026-12-21", 16], ["2027-01-04", 14], ["2027-01-11", 70], ["2027-01-25", 20]]);

// ---- one FPE per train run ---------------------------------------------------------------------------------------
const pairs = D.trains.reduce((s, t) => s + t.route.length, 0);
eq("train runs", D.trains.length, 120);
eq("site-train pairs merged into 120 plans", pairs, 217);
eq("drafts", E.drafts(D).length, 120);

// ---- the schedule, day by day -----------------------------------------------------------------------------------
const cap = D.effort.planners * D.effort.hoursPerPlanner;
const manual = (t) => D.effort.manualBase + D.effort.manualPerSite * t.route.length;
function recount(order, hours) {
  const out = new Map();
  let i = 0, left = hours(order[0]);
  for (const d of workList) {
    let room = cap;
    while (i < order.length && room + 1e-9 >= left) { room -= left; out.set(order[i].key, d); i += 1; if (i < order.length) left = hours(order[i]); }
    if (i < order.length) { left -= room; }
    if (i >= order.length) break;
  }
  return order.filter((t) => out.get(t.key) <= due(t)).length;
}
const receipt = [...D.trains].sort((a, b) => a.received - b.received);
const flagged = new Set();
const recountFindings = [];
eq("on time by receipt, by hand", E.plan(D, { order: "receipt", way: "hand" }).onTime, recount(receipt, manual));
eq("on time by the AI's order, by hand", E.plan(D, { order: "priority", way: "hand" }).onTime, recount(E.byPriority(D), manual));
eq("hours by hand", Math.round(E.plan(D, { way: "hand" }).total * 10) / 10, Math.round(D.trains.reduce((s, t) => s + manual(t), 0) * 10) / 10);

// Moore and Hodgson, a second time: the most jobs that can be on time, by deadline, dropping the longest
let kept = [], used = 0;
for (const t of [...D.trains].sort((a, b) => due(a).localeCompare(due(b)))) {
  kept.push(t); used += manual(t);
  if (used > workList.filter((d) => d <= due(t)).length * cap + 1e-9) { const m = kept.reduce((a, b) => (manual(b) > manual(a) ? b : a)); kept = kept.filter((x) => x !== m); used -= manual(m); }
}
eq("on time by the AI's order is the most possible", E.plan(D, { order: "priority", way: "hand" }).onTime, kept.length);
if (kept.length <= recount(receipt, manual)) fails.push("the AI's order keeps no more on time than the order of receipt");

// ---- the findings, recounted from the data --------------------------------------------------------------------------
const A = D.sites.find((s) => s.key === "A");
for (const t of D.trains) {
  if (t.route.some((k) => !t.recorded.includes(k))) recountFindings.push(["sites", t.key]);
  if (t.kind === "sgv" && t.route.includes("A") && t.length > D.rules.loopLength) recountFindings.push(["length", t.key]);
  if (t.busStops && t.busStops.A && A.stops.some((s) => !t.busStops.A.includes(s))) recountFindings.push(["stops", t.key]);
  const last = t.route.map((k) => D.sites.find((s) => s.key === k).end).sort().pop();
  if (t.periodTo && t.periodTo > last) recountFindings.push(["days", t.key]);
}
const mins = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };
const merges = D.trains.filter((t) => t.kind === "sgv" && t.route.includes("A")).map((t) => ({ t, m: (mins(t.dep) + t.toMerge) % 1440 })).sort((a, b) => a.m - b.m || a.t.key.localeCompare(b.t.key));
for (let i = 1; i < merges.length; i++) if (merges[i].m - merges[i - 1].m < D.rules.minHeadway) recountFindings.push(["headway", merges[i].t.key]);
const engineFindings = E.check(D, E.drafts(D)).findings.map((f) => [f.rule, f.train]);
const key = (l) => l.map((x) => x.join(":")).sort();
eq("the findings", key(engineFindings), key(recountFindings));
eq("nine findings", recountFindings.length, 9);
eq("findings after the corrections", E.check(D, E.corrected(D)).findings.length, 0);
for (const [, k] of recountFindings) flagged.add(k);
eq("drafts with a flaw", flagged.size, 9);
const aiHours = 120 * D.effort.aiReview + 9 * D.effort.aiPerFinding;
eq("hours with the AI", E.plan(D, { way: "ai" }).total, aiHours);
eq("on time with the AI", E.plan(D, { order: "priority", way: "ai" }).onTime, recount(E.byPriority(D), (t) => D.effort.aiReview + (flagged.has(t.key) ? D.effort.aiPerFinding : 0)));

// ---- the example draft -------------------------------------------------------------------------------------------------
const ex = E.byPriority(D).find((t) => t.kind === "sgv" && E.impact(t) === 3 && t.route.length === 3 && !flagged.has(t.key));
const d = E.draft(D, ex);
// Recount the worst day by walking every calendar day of the works: only sites in work that day add up.
const extra = { A: D.rules.plusDetourA, B: D.rules.plusSingle, C: D.rules.plusNight };
let plus = 0, peakDays = [];
for (let day = new Date("2027-02-01T12:00:00Z"); day <= new Date("2027-04-30T12:00:00Z"); day.setUTCDate(day.getUTCDate() + 1)) {
  const iso = day.toISOString().slice(0, 10);
  const sum = D.sites.filter((s) => ex.route.includes(s.key) && s.start <= iso && iso <= s.end).reduce((a, s) => a + extra[s.key], 0);
  if (sum > plus) { plus = sum; peakDays = [iso]; } else if (sum === plus && sum > 0) peakDays.push(iso);
}
eq("the example's extra minutes on its worst day", d.plus, plus);
eq("the worst day is not the sum of all three sites", plus < extra.A + extra.B + extra.C, true);
eq("the worst stretch starts", d.peakFrom, peakDays[0]);
eq("each measure has its own period", d.measures.every((m) => m.from && m.to && m.from <= m.to), true);
eq("the example's arrival", d.arr, (() => { const m = (mins(ex.arr) + plus) % 1440; return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`; })());

for (const f of fails) console.log(`FAIL  ${f}`);
if (fails.length) process.exit(1);
console.log(`120 train runs, ${pairs} site-train pairs, ${recountFindings.length} findings, schedules recounted day by day.`);
console.log("ENGINE OK");
