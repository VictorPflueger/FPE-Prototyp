// Feinplaner: the engine. Pure functions on the synthetic case in data/case.js, the same in the browser and in
// Node (tests/engine.mjs recounts every figure independently). No randomness here: data/case.js is fixed.
//
// What it works out:
//   - working days from the simulation's today, without weekends and the holidays in the data;
//   - each train run's deadline: the first day of the first construction site on its route, minus 8 weeks for a
//     passenger train and 5 weeks for a freight train (DB InfraGO's deadlines z-8 and z-5 for the first FPE);
//   - the planners' work in hours: by hand per construction site on the route, with the AI as a review per draft;
//   - the schedule of a plan (an order of the backlog and a way of working) and how many FPE reach their
//     railway undertaking before the deadline;
//   - one draft FPE per train run across every construction site on its route, and the check of every draft.
(function (root) {
  "use strict";

  // ---- dates ---------------------------------------------------------------------------------------
  const DAY = 86400000;
  const toMs = (iso) => Date.parse(`${iso}T00:00:00Z`);
  const toIso = (ms) => new Date(ms).toISOString().slice(0, 10);
  const addDays = (iso, n) => toIso(toMs(iso) + n * DAY);
  const weekday = (iso) => new Date(toMs(iso)).getUTCDay(); // 0 Sunday … 6 Saturday
  const MONTHS = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
  const WEEKDAYS = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];
  /** "14.12." or with year "14.12.2026". */
  const dateShort = (iso, year = false) => { const [y, m, d] = iso.split("-"); return `${d}.${m}.${year ? y : ""}`; };
  /** "14. Dezember 2026" or "14. Dezember". */
  const dateLong = (iso, year = true) => { const [y, m, d] = iso.split("-").map(Number); return `${d}. ${MONTHS[m - 1]}${year ? ` ${y}` : ""}`; };
  const weekdayName = (iso) => WEEKDAYS[weekday(iso)];
  const daysBetween = (a, b) => Math.round((toMs(b) - toMs(a)) / DAY);

  /** Is this a working day for the planners? */
  function isWorkday(iso, holidays) {
    const w = weekday(iso);
    return w !== 0 && w !== 6 && !holidays.includes(iso);
  }
  /** The working days from `from` (included) on, as many as asked. */
  function workdays(from, count, holidays) {
    const out = [];
    let d = from;
    while (out.length < count) { if (isWorkday(d, holidays)) out.push(d); d = addDays(d, 1); }
    return out;
  }
  /** Working days from `from` up to and including `to`. */
  function workdaysUntil(from, to, holidays) {
    let n = 0;
    for (let d = from; d <= to; d = addDays(d, 1)) if (isWorkday(d, holidays)) n += 1;
    return n;
  }

  // ---- numbers in German ---------------------------------------------------------------------------
  /** 1234.5 → "1.234,5"; digits after the comma as asked. */
  function num(v, digits = 0) {
    const s = Math.abs(v).toFixed(digits);
    const [int, frac] = s.split(".");
    const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return `${v < 0 ? "−" : ""}${grouped}${frac ? `,${frac}` : ""}`;
  }
  const hours = (h) => `${num(h, h < 10 && h % 1 ? 1 : 0)} h`;
  /** "02:14" + 23 → "02:37" (wraps past midnight). */
  function addMinutes(hhmm, plus) {
    const [h, m] = hhmm.split(":").map(Number);
    const t = (((h * 60 + m + plus) % 1440) + 1440) % 1440;
    return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
  }
  const minutesOf = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };

  // ---- the case ------------------------------------------------------------------------------------
  const siteOf = (D, key) => D.sites.find((s) => s.key === key);
  /** The construction sites a train passes, in route order. */
  const routeSites = (D, t) => D.sites.filter((s) => t.route.includes(s.key));
  /** The first day of the first construction site on the train's route. */
  const firstWork = (D, t) => routeSites(D, t).map((s) => s.start).sort()[0];
  /** The FPE deadline: z-8 weeks for passenger trains, z-5 for freight (DB InfraGO, first FPE). */
  function deadline(D, t) {
    const weeks = t.kind === "spnv" ? D.rules.weeksPassenger : D.rules.weeksFreight;
    return addDays(firstWork(D, t), -7 * weeks);
  }
  /** Hours a planner needs for one FPE by hand: a base, and each construction site on the route on top. */
  const manualHours = (D, t) => D.effort.manualBase + D.effort.manualPerSite * t.route.length;
  /** Hours with the AI: a planner reviews each draft, and each finding of the check on top. */
  const aiHours = (D, t, findings) => D.effort.aiReview + D.effort.aiPerFinding * findings.filter((f) => f.train === t.key).length;

  /** How much a train matters to the economy: freight for industry 3, passengers 2, the rest 1. Used only to report the industry group in step 5; it never changes the order. */
  function impact(t) {
    if (t.kind === "sgv" && ["Chemie", "Metall", "Energie"].includes(t.cargo)) return 3;
    if (t.kind === "spnv") return 2;
    return 1;
  }
  /** The backlog as it came in: today's order. */
  const byReceipt = (D) => [...D.trains].sort((a, b) => a.received - b.received);
  /** Deadline first; among equal deadlines, the train with more construction sites. No railway undertaking and no cargo goes first. */
  const edf = (D) => [...D.trains].sort((a, b) => deadline(D, a).localeCompare(deadline(D, b)) || b.route.length - a.route.length || a.received - b.received);
  /**
   * The AI's order, so that as many FPE as possible reach their deadline (Moore and Hodgson's rule): take the
   * trains by deadline; whenever one would be late, move the one that costs the most hours so far to the end,
   * the longest job first among equals. What moves to the end follows by deadline.
   */
  function byPriority(D) {
    const capacity = D.effort.planners * D.effort.hoursPerPlanner;
    const kept = [];
    const moved = [];
    let used = 0;
    for (const t of edf(D)) {
      kept.push(t);
      used += manualHours(D, t);
      if (used > workdaysUntil(D.today, deadline(D, t), D.holidays) * capacity + 1e-9) {
        const drop = [...kept].sort((a, b) => manualHours(D, b) - manualHours(D, a) || b.received - a.received)[0];
        kept.splice(kept.indexOf(drop), 1);
        used -= manualHours(D, drop);
        moved.push(drop);
      }
    }
    const order = (a, b) => deadline(D, a).localeCompare(deadline(D, b)) || a.received - b.received;
    return [...kept, ...moved.sort(order)];
  }

  /**
   * Works the backlog in `order`. `hoursOf(t)` is the work per FPE; the planners have `capacity` hours a working
   * day. An FPE is sent on the day its work ends. Returns, per train, the day sent and whether it is on time.
   */
  function schedule(D, order, hoursOf) {
    const capacity = D.effort.planners * D.effort.hoursPerPlanner;
    const days = workdays(D.today, 400, D.holidays);
    let used = 0;
    return order.map((t) => {
      used += hoursOf(t);
      const day = days[Math.max(0, Math.ceil(used / capacity - 1e-9) - 1)];
      const due = deadline(D, t);
      return { train: t, sent: day, due, onTime: day <= due, hours: hoursOf(t) };
    });
  }
  /** The plan a person chose: order "receipt" or "priority", way "hand" or "ai". */
  function plan(D, { order = "receipt", way = "hand" } = {}) {
    const findings = check(D, drafts(D)).findings;
    const list = order === "priority" ? byPriority(D) : byReceipt(D);
    const rows = schedule(D, list, way === "ai" ? (t) => aiHours(D, t, findings) : (t) => manualHours(D, t));
    const total = rows.reduce((s, r) => s + r.hours, 0);
    const last = rows.map((r) => r.sent).sort().pop();
    const lead = (sel) => { const r = rows.filter(sel); return r.length ? r.reduce((s, x) => s + daysBetween(x.sent, firstWork(D, x.train)), 0) / r.length : 0; };
    return {
      rows, total, last,
      onTime: rows.filter((r) => r.onTime).length,
      late: rows.filter((r) => !r.onTime).length,
      lead: lead(() => true),
      leadIndustry: lead((r) => impact(r.train) === 3),
      leadPassenger: lead((r) => r.train.kind === "spnv")
    };
  }
  /** Sent FPE per calendar day, counted up, from today to `until`. */
  function curve(D, rows, until) {
    const out = [];
    for (let d = D.today; d <= until; d = addDays(d, 1)) out.push({ day: d, sent: rows.filter((r) => r.sent <= d).length, due: rows.filter((r) => r.due <= d).length });
    return out;
  }

  // ---- the drafts ----------------------------------------------------------------------------------
  /** What a construction site does to one train run. */
  function measure(D, t, site) {
    const R = D.rules;
    if (site.kind === "closed") {
      return t.kind === "sgv"
        ? { site: site.key, type: "Umleitung", plus: R.plusDetourA, text: `Umleitung über die linke Rheinstrecke, Überholung in ${R.loopStation}` }
        : { site: site.key, type: "Ersatzbusse", plus: R.plusBusA, text: `Teilausfall zwischen ${site.from} und ${site.to}, Ersatzbusse mit Halt in ${site.stops.join(", ")}` };
    }
    if (site.kind === "single") return { site: site.key, type: "Eingleisig", plus: R.plusSingle, text: `Eingleisig zwischen ${site.from} und ${site.to}, Kreuzung in ${site.crossing}` };
    return { site: site.key, type: "Eingleisig", plus: R.plusNight, text: `Nachts eingleisig zwischen ${site.from} und ${site.to}, Kreuzung in ${site.crossing}` };
  }

  /**
   * The draft FPE for one train run, made from the source data as it is: the construction sites recorded for the
   * train, its departure, length and days. One FPE covers every site on the run (DB InfraGO's train-run logic).
   */
  function draft(D, t) {
    const recorded = D.sites.filter((s) => t.recorded.includes(s.key));
    const measures = recorded.map((s) => {
      const m = measure(D, t, s);
      if (m.type === "Ersatzbusse" && t.busStops && t.busStops[s.key]) m.text = `Teilausfall zwischen ${s.from} und ${s.to}, Ersatzbusse mit Halt in ${t.busStops[s.key].join(", ")}`;
      if (m.type === "Umleitung" && s.kind === "closed" && t.loop) m.text = `Umleitung über die linke Rheinstrecke, Überholung in ${t.loop}`;
      return m;
    });
    for (const m of measures) { const s = siteOf(D, m.site); m.from = s.start; m.to = s.end; }
    const peak = worst(measures);
    const plus = peak.plus + (t.shift || 0);
    const first = recorded.map((s) => s.start).sort()[0];
    const last = recorded.map((s) => s.end).sort().pop();
    return {
      train: t.key, measures, plus, peakFrom: peak.from, peakTo: peak.to,
      dep: addMinutes(t.dep, t.shift || 0), arr: addMinutes(t.arr, plus),
      from: t.periodFrom || first, to: t.periodTo || last,
      loop: t.loop || D.rules.loopStation,
      busStops: t.busStops || null
    };
  }
  const drafts = (D) => D.trains.map((t) => draft(D, t));

  /**
   * The worst day of a run: sites whose works overlap add up their minutes, sites on different days do not.
   * Returns the most extra minutes on any one day and the first stretch of days on which that happens.
   */
  function worst(measures) {
    if (!measures.length) return { plus: 0, from: null, to: null };
    const days = [...new Set(measures.flatMap((m) => [m.from, m.to]))].sort();
    let best = { plus: -1, from: null, to: null };
    for (const d of days) {
      const on = measures.filter((m) => m.from <= d && d <= m.to);
      const plus = on.reduce((s, m) => s + m.plus, 0);
      if (plus > best.plus) best = { plus, from: on.map((m) => m.from).sort().pop(), to: on.map((m) => m.to).sort()[0] };
    }
    return best;
  }

  /** When a diverted freight train reaches the merge point of the detour around site A. */
  const mergeTime = (D, t, d) => addMinutes(d.dep, t.toMerge);

  /**
   * The six rules every draft must keep before it leaves. Returns every finding with the AI's correction, and the
   * count per rule (a rule with none shows 0, it was checked).
   */
  const RULES = [
    { id: "sites", name: "Alle Baustellen auf dem Laufweg erfasst" },
    { id: "length", name: "Zuglänge passt ins Überholgleis" },
    { id: "headway", name: "Mindestzugfolgezeit eingehalten" },
    { id: "stops", name: "Ersatzbusse halten an jedem Bahnhof" },
    { id: "days", name: "Verkehrstage liegen in der Bauzeit" },
    { id: "runtime", name: "Fahrzeit nicht kürzer als im Regelfahrplan" }
  ];
  function check(D, list) {
    const R = D.rules;
    const findings = [];
    const byKey = new Map(D.trains.map((t) => [t.key, t]));
    for (const d of list) {
      const t = byKey.get(d.train);
      // every site on the route has a measure
      for (const s of routeSites(D, t)) if (!d.measures.some((m) => m.site === s.key)) {
        const m = measure(D, t, s);
        findings.push({ rule: "sites", train: t.key, what: `Baustelle zwischen ${s.from} und ${s.to} fehlt in den Daten der Zugfahrt`, fix: `${m.text} ergänzen, ${m.plus} min mehr`, fixPlus: m.plus, site: s.key });
      }
      // the train fits the passing loop on the detour
      if (d.measures.some((m) => m.site === "A" && m.type === "Umleitung") && d.loop === R.loopStation && t.length > R.loopLength) {
        findings.push({ rule: "length", train: t.key, what: `${num(t.length)} m Zug, Überholgleis in ${R.loopStation} hat ${num(R.loopLength)} m`, fix: `Überholung in ${R.longLoopStation} (${num(R.longLoopLength)} m), ${R.longLoopPlus} min mehr`, fixPlus: R.longLoopPlus });
      }
      // passenger: replacement buses stop at every station of the closed section
      if (t.kind === "spnv") for (const m of d.measures.filter((x) => x.type === "Ersatzbusse")) {
        const s = siteOf(D, m.site);
        const stops = (d.busStops && d.busStops[s.key]) || s.stops;
        const missing = s.stops.filter((x) => !stops.includes(x));
        if (missing.length) findings.push({ rule: "stops", train: t.key, what: `Ersatzbusse ohne Halt in ${missing.join(", ")}`, fix: `Halt in ${missing.join(", ")} ergänzen`, fixPlus: 0 });
      }
      // days inside the works
      const sites = routeSites(D, t);
      const first = sites.map((s) => s.start).sort()[0];
      const last = sites.map((s) => s.end).sort().pop();
      if (d.from < first || d.to > last) findings.push({ rule: "days", train: t.key, what: `Verkehrstage bis ${dateShort(d.to, true)}, Bauzeit endet ${dateShort(last, true)}`, fix: `Verkehrstage auf ${dateShort(first)} bis ${dateShort(last, true)} kürzen`, fixPlus: 0 });
      // no draft faster than the timetable
      if (d.plus < 0) findings.push({ rule: "runtime", train: t.key, what: "Fahrzeit kürzer als geplant", fix: "Fahrzeit prüfen", fixPlus: 0 });
    }
    // headway at the merge point of the detour: two diverted trains at least R.minHeadway minutes apart
    const diverted = list.filter((d) => d.measures.some((m) => m.site === "A" && m.type === "Umleitung"))
      .map((d) => ({ d, at: minutesOf(mergeTime(D, byKey.get(d.train), d)) })).sort((a, b) => a.at - b.at || a.d.train.localeCompare(b.d.train));
    for (let i = 1; i < diverted.length; i++) {
      const gap = diverted[i].at - diverted[i - 1].at;
      if (gap < R.minHeadway) {
        const t = byKey.get(diverted[i].d.train);
        const other = byKey.get(diverted[i - 1].d.train);
        findings.push({ rule: "headway", train: t.key, other: other.key, what: `${gap} min hinter ${name(D, other)} am Ende der Umleitung, mindestens ${R.minHeadway} min nötig`, fix: `Abfahrt ${R.headwayShift} min später, ${addMinutes(diverted[i].d.dep, R.headwayShift)}`, fixPlus: R.headwayShift, shift: R.headwayShift });
      }
    }
    const perRule = RULES.map((r) => ({ ...r, count: findings.filter((f) => f.rule === r.id).length }));
    return { findings, perRule, clean: list.length - new Set(findings.map((f) => f.train)).size };
  }

  /** The drafts with the AI's corrections taken over: the data put right, then drafted again. */
  function corrected(D) {
    const fixes = check(D, drafts(D)).findings;
    const trains = D.trains.map((t) => {
      const mine = fixes.filter((f) => f.train === t.key);
      if (!mine.length) return t;
      const u = { ...t, recorded: [...t.recorded] };
      for (const f of mine) {
        if (f.rule === "sites") u.recorded = D.sites.filter((s) => t.route.includes(s.key)).map((s) => s.key);
        if (f.rule === "length") u.loop = D.rules.longLoopStation;
        if (f.rule === "stops") u.busStops = null;
        if (f.rule === "days") { u.periodFrom = null; u.periodTo = null; }
        if (f.rule === "headway") u.shift = (u.shift || 0) + f.shift;
      }
      return u;
    });
    // the longer passing loop costs time on top of the detour
    return trains.map((t) => {
      const d = draft(D, t);
      if (t.loop === D.rules.longLoopStation) {
        const a = d.measures.find((m) => m.site === "A");
        if (a) a.plus += D.rules.longLoopPlus;
        const peak = worst(d.measures);
        d.plus = peak.plus + (t.shift || 0); d.peakFrom = peak.from; d.peakTo = peak.to; d.arr = addMinutes(t.arr, d.plus);
      }
      return d;
    });
  }

  // ---- words ---------------------------------------------------------------------------------------
  const CARGO = { Container: "Containerzug", Chemie: "Kesselzug", Metall: "Stahlzug", Energie: "Kohlezug" };
  /** A train run by its name, never by a number: what it is, from where to where, and when it leaves. */
  function name(D, t) {
    const what = t.kind === "spnv" ? "Regionalbahn" : CARGO[t.cargo];
    return `${what} ${t.from} nach ${t.to}, ab ${t.dep}`;
  }
  const evu = (D, t) => D.evus[t.evu];

  const api = {
    toIso, addDays, dateShort, dateLong, weekdayName, daysBetween, isWorkday, workdays, workdaysUntil,
    num, hours, addMinutes, minutesOf,
    siteOf, routeSites, firstWork, deadline, manualHours, aiHours, impact, byReceipt, byPriority, schedule, plan, curve,
    edf, measure, draft, drafts, worst, check, corrected, mergeTime, RULES, name, evu, CARGO
  };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.Engine = api;
})(typeof window !== "undefined" ? window : globalThis);
