// Feinplaner: the page. Five steps, each a claim, two exhibits and the decision bar. The figures come from
// js/engine.js on the synthetic case in data/case.js. Nothing moves on by itself: every step opens on a click
// or a key, and nothing on the page runs on a timer.
// No storage: the state lives in this page's memory; only Vici keeps vc-theme and vc-guide.
(function () {
  "use strict";
  const E = window.Engine;
  const D = window.FPE_DATA;
  const G = window.Glossary;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const N = D.trains.length;
  const FRIDAY = "2026-12-18";

  // ---- the case, worked out once ----------------------------------------------------------------------
  const DRAFTS = E.drafts(D);
  const CHECK = E.check(D, DRAFTS);
  const FIXED = E.check(D, E.corrected(D));
  const FLAGGED = new Set(CHECK.findings.map((f) => f.train));
  const BASE = E.plan(D, { order: "receipt", way: "hand" });
  const byKey = new Map(D.trains.map((t) => [t.key, t]));
  const trainName = (t) => E.name(D, t).replace(", ab ", ", ab\u00a0");
  const site = (k) => E.siteOf(D, k);
  // The example on step 2: the first train of the AI's order that carries goods for industry past all three
  // construction sites and has no flaw, so its draft shows the merge of three sites into one plan.
  const EXAMPLE = E.byPriority(D).find((t) => t.kind === "sgv" && E.impact(t) === 3 && t.route.length === 3 && !FLAGGED.has(t.key));
  const SITE_WORDS = { closed: "gesperrt", single: "eingleisig", night: "nachts eingleisig" };

  const STEPS = [
    { id: "rueckstand", label: "Rückstand" }, { id: "entwerfen", label: "Entwerfen" }, { id: "pruefen", label: "Prüfen" },
    { id: "freigeben", label: "Freigeben" }, { id: "wirkung", label: "Wirkung" }
  ];
  const IDS = STEPS.map((s) => s.id);

  // ---- state: in memory only ----------------------------------------------------------------------------
  const fresh = () => ({ step: "rueckstand", reached: 0, order: null, way: null, checked: false, fix: null, released: false, log: [] });
  let S = fresh();
  const log = (time, who, what, stage = IDS.indexOf(S.step)) => S.log.push({ time, who, what, stage });
  /** Undo on a step takes back its decision and everything decided after it: later steps build on it. */
  function undoFrom(k) {
    if (k <= 0) S.order = null;
    if (k <= 1) S.way = null;
    if (k <= 2) { if (k < 2) S.checked = false; S.fix = null; }
    S.released = false;
    S.log = S.log.filter((l) => l.stage < k || (k === 2 && l.who === "KI" && l.stage === 2));
    S.reached = k;
  }

  const planNow = () => E.plan(D, { order: S.order || "receipt", way: S.way || "hand" });
  const sentBy = (p, day) => p.rows.filter((r) => r.sent <= day).length;
  const hoursText = (h) => (h >= 100 ? E.num(Math.round(h)) : E.num(h, h % 1 ? 1 : 0));

  // ---- key figures ----------------------------------------------------------------------------------------
  function figures() {
    const p = planNow();
    const ontimeNote = S.released ? (S.way === "ai" ? "vor der Frist angekommen" : "Prognose, Rest von Hand") : S.way === "ai" ? "Prognose mit der KI" : S.order === "priority" ? "Prognose, nach Frist sortiert" : "Prognose, wie heute";
    let clean = "0";
    let cleanNote = S.way ? "noch nicht geprüft" : "noch kein Entwurf";
    if (S.checked) {
      clean = String(S.fix === "fix" ? N : N - FLAGGED.size);
      cleanNote = S.fix === "fix" ? `${CHECK.findings.length} Mängel behoben` : S.fix === "skip" ? `${CHECK.findings.length} Mängel gehen mit` : `${FLAGGED.size} mit Mangel`;
    }
    return {
      "kpi-ontime": { value: String(p.onTime), note: ontimeNote },
      "kpi-hours": { value: hoursText(p.total), note: S.way === "ai" ? "prüfen statt schreiben" : "alles von Hand" },
      "kpi-clean": { value: clean, note: cleanNote },
      "kpi-sent": { value: S.released ? String(sentBy(p, FRIDAY)) : "0", note: S.released ? (S.way === "ai" && p.onTime === N ? `alle bis ${E.dateShort(p.last)}` : "bis Freitag, 18.12.") : "noch nichts freigegeben" }
    };
  }
  const UNDOABLE = new Set(["kpi-ontime", "kpi-hours", "kpi-clean"]);
  const UNITS = { "kpi-ontime": `von ${N}`, "kpi-hours": "h", "kpi-clean": `von ${N}`, "kpi-sent": `von ${N}` };
  const shown = {};
  const first = {};
  /** Writes the key figures. mark: a person's action moved them, so the changed ones get the highlighter and
   *  keep their old value struck through; back at the first value, the struck value goes. */
  function drawFigures(mark) {
    for (const [id, v] of Object.entries(figures())) {
      const el = $(id);
      const value = el.querySelector(".vc-stat__value");
      if (!(id in first)) first[id] = v.value;
      $(`${id}-note`).textContent = v.note;
      if (shown[id] === v.value) continue;
      const before = shown[id];
      shown[id] = v.value;
      let was = value.querySelector(".vc-stat__was");
      if (mark && before !== undefined && (v.value !== first[id] || !UNDOABLE.has(id))) {
        if (!was) { was = document.createElement("s"); was.className = "vc-stat__was"; value.prepend(was); }
        was.innerHTML = `<span class="vc-visually-hidden">vorher </span>${esc(first[id])} ${esc(UNITS[id])}<span class="vc-visually-hidden">, jetzt</span>`;
      } else if (was && v.value === first[id] && UNDOABLE.has(id)) was.remove();
      if (window.Vici && window.Vici.figure) window.Vici.figure(el, v.value, { mark: !!mark && before !== undefined });
      else value.querySelector(".vc-stat__unit").previousSibling.textContent = v.value;
    }
  }

  // ---- small drawing helpers ------------------------------------------------------------------------------
  const icon = (name, extra = "") => `<span class="vc-icon vc-icon--${name}${extra}" aria-hidden="true"></span>`;
  const count = (n, words, filter, label) => `<button type="button" class="vc-count" data-vc-open="trains" aria-haspopup="dialog" data-filter="${esc(filter)}"${label ? ` aria-label="${esc(label)}"` : ""}>${n}${words ? `&nbsp;${words}` : ""}</button>`;
  const runs = (n) => (n === 1 ? "Zugfahrt" : "Zugfahrten");
  const ai = (title, body) => `<div class="vc-callout vc-callout--ai"><span class="vc-callout__cell" aria-hidden="true">${icon("sparkle")}</span><div class="vc-callout__body"><p class="vc-callout__title">${title}</p>${body}</div></div>`;
  const pressLink = `<a href="${esc(D.press.url)}">Pressemitteilung von Die Güterbahnen und mofair, 9.12.2026</a>`;
  const dbLink = `<a href="${esc(D.db.url)}">Pressemitteilung der Deutschen Bahn</a>`;

  // Charts are drawn at the width they are shown, so their words stay at 14 px. Each is a function of width.
  const charts = new Map();
  function chartHost(id, draw) { charts.set(id, draw); return `<div class="chart" id="${id}"></div>`; }
  function drawCharts() {
    for (const [id, draw] of charts) {
      const host = $(id);
      if (!host) { charts.delete(id); continue; }
      const w = Math.max(260, Math.floor(host.getBoundingClientRect().width));
      if (host.dataset.w === String(w)) continue;
      host.dataset.w = String(w);
      host.innerHTML = draw(w);
    }
  }
  let resizeTimer = 0;
  window.addEventListener("resize", () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(drawCharts, 80); });

  // ---- the corridor map -------------------------------------------------------------------------------------
  // Both banks of the Middle Rhine as two lines, north on the left. The right bank carries the three construction
  // sites; the left bank is the detour. Stations sit at fixed shares of the width, not to scale.
  const RIGHT = [["Köln", 0], ["Neuwied", 0.33], ["Koblenz-Ehrenbreitstein", 0.44], ["Oberlahnstein", 0.5], ["Kaub", 0.64], ["Lorch", 0.72], ["Rüdesheim", 0.8], ["Wiesbaden", 1]];
  const LEFT = [["Köln", 0], ["Bonn", 0.12], ["Remagen", 0.24], ["Koblenz-Lützel", 0.44], ["Bingen", 0.8], ["Mainz", 1]];
  const at = (list, name) => list.find((s) => s[0] === name)[1];
  function corridorMap(mode) {
    return (w) => {
      const narrow = w < 600;
      const L = 14, R = 14, h = Math.round(Math.min(240, Math.max(narrow ? 184 : 168, w * 0.2)));
      const x = (f) => L + f * (w - L - R);
      const yR = narrow ? 78 : Math.round(h * 0.37), yL = h - 44;
      const shownRight = narrow ? ["Köln", "Neuwied", "Kaub", "Wiesbaden"] : ["Köln", "Neuwied", "Oberlahnstein", "Rüdesheim", "Wiesbaden"];
      const shownLeft = narrow ? ["Remagen", "Mainz"] : ["Bonn", "Remagen", "Koblenz-Lützel", "Bingen", "Mainz"];
      // Labels keep clear of the bridges: off to the side at both ends, and away from the Koblenz bridge.
      const anchor = (f, name) => (f === 0 || name === "Oberlahnstein" ? "start" : f === 1 || name === "Koblenz-Lützel" ? "end" : "middle");
      const shift = (f, name) => (f === 0 ? 6 : f === 1 ? -6 : name === "Oberlahnstein" ? 4 : name === "Koblenz-Lützel" ? -6 : 0);
      const label = (list, name, y, cls = "ax halo") => { const f = at(list, name); return `<text class="${cls}" x="${x(f) + shift(f, name)}" y="${y}" text-anchor="${anchor(f, name)}">${esc(name)}</text>`; };
      const train = mode === "train";
      const sites = D.sites.map((s, i) => {
        const a = x(at(RIGHT, s.from)), b = x(at(RIGHT, s.to));
        const cls = train ? "site site--rest" : "site";
        // On a phone the three labels would run into each other: every other one sits a line higher.
        const ly = yR - 16 - (narrow && i % 2 ? 18 : 0);
        return `<rect class="${cls}" x="${a}" y="${yR - 7}" width="${b - a}" height="14"/>` +
          `<text class="lab${train ? " muted" : " pt"}" x="${(a + b) / 2}" y="${ly}" text-anchor="middle">${SITE_WORDS[s.kind]}</text>`;
      }).join("");
      // the bridges: Köln, Koblenz (Lützel to Oberlahnstein) and Mainz to Wiesbaden
      const bridges = `<line class="bridge" x1="${x(0)}" x2="${x(0)}" y1="${yR}" y2="${yL}"/><line class="bridge" x1="${x(at(LEFT, "Koblenz-Lützel"))}" x2="${x(at(RIGHT, "Oberlahnstein"))}" y1="${yL}" y2="${yR}"/><line class="bridge" x1="${x(1)}" x2="${x(1)}" y1="${yR}" y2="${yL}"/>`;
      const dots = (list, y) => list.map(([, f]) => `<rect class="stn" x="${x(f) - 3}" y="${y - 3}" width="6" height="6"/>`).join("");
      let route = "";
      let words;
      if (train) {
        const path = [[x(0), yR], [x(0), yL], [x(at(LEFT, "Koblenz-Lützel")), yL], [x(at(RIGHT, "Oberlahnstein")), yR], [x(1), yR]];
        route = `<polyline class="route-old" points="${x(0)},${yR} ${x(1)},${yR}"/><polyline class="route" points="${path.map((p) => p.join(",")).join(" ")}"/>`;
        words = `Karte: ${trainName(EXAMPLE)}. Regulär über die rechte Rheinstrecke. Im Baufahrplan über die linke Rheinstrecke bis Koblenz-Lützel um die Sperrung herum, dann zurück nach rechts, eingleisig zwischen Oberlahnstein und Kaub und nachts zwischen Lorch und Rüdesheim.`;
      } else {
        words = `Karte des Mittelrheins: rechte Rheinstrecke oben, linke Rheinstrecke unten. Drei Baustellen auf der rechten Strecke: ${D.sites.map((s) => `zwischen ${s.from} und ${s.to} ${SITE_WORDS[s.kind]} ab ${E.dateShort(s.start)}`).join(", ")}.`;
      }
      return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(words)}">
        <text class="lab muted" x="${x(0)}" y="${yR - (narrow ? 58 : 44)}">Rechte Rheinstrecke</text>
        <text class="lab muted" x="${x(0)}" y="${h - 6}">Linke Rheinstrecke</text>
        ${bridges}
        <line class="track" x1="${x(0)}" x2="${x(1)}" y1="${yR}" y2="${yR}"/>
        <line class="track" x1="${x(0)}" x2="${x(1)}" y1="${yL}" y2="${yL}"/>
        ${route}${sites}${dots(RIGHT, yR)}${dots(LEFT, yL)}
        ${shownRight.map((n) => label(RIGHT, n, yR + 24)).join("")}
        ${shownLeft.map((n) => label(LEFT, n, yL - 12)).join("")}
      </svg>`;
    };
  }

  // ---- the end of the detour: diverted trains on one day ------------------------------------------------------
  function mergeStrip(marked) {
    return (w) => {
      const big = w > 700;
      const h = big ? 160 : 132, L = 14, R = 14, y = big ? 84 : 70;
      const x = (m) => L + (m / 1440) * (w - L - R);
      const list = DRAFTS.filter((d) => d.measures.some((m) => m.site === "A" && m.type === "Umleitung")).map((d) => ({ d, t: byKey.get(d.train), m: E.minutesOf(E.mergeTime(D, byKey.get(d.train), d)) }));
      const hits = new Set(marked ? CHECK.findings.filter((f) => f.rule === "headway").flatMap((f) => [f.train, f.other]) : []);
      const ticks = [0, 6, 12, 18, 24].map((hh) => `<line class="grid" x1="${x(hh * 60)}" x2="${x(hh * 60)}" y1="${y - 26}" y2="${y + 26}"/><text class="ax" x="${x(hh * 60)}" y="${y + 46}" text-anchor="${hh === 0 ? "start" : hh === 24 ? "end" : "middle"}">${String(hh).padStart(2, "0")}:00</text>`).join("");
      const pairs = marked ? CHECK.findings.filter((f) => f.rule === "headway").map((f) => [list.find((r) => r.t.key === f.other), list.find((r) => r.t.key === f.train)]) : [];
      const brackets = pairs.map(([a, b]) => `<path class="call" d="M${x(a.m) - 3},${y - 22} V${y - 28} H${x(b.m) + 3} V${y - 22}"/>`).join("");
      const marks = list.map((r) => `<rect class="${hits.has(r.t.key) ? "dot" : "dot-rest"}" x="${x(r.m) - 2}" y="${y - (hits.has(r.t.key) ? 16 : 12)}" width="${hits.has(r.t.key) ? 4 : 3}" height="${hits.has(r.t.key) ? 32 : 24}"/>`).join("");
      const words = marked
        ? `${list.length} umgeleitete Güterzüge am Ende der Umleitung in Koblenz-Lützel über einen Tag. Drei Paare folgen sich nach 1 bis 2 Minuten, mindestens 3 sind nötig.`
        : `${list.length} umgeleitete Güterzüge am Ende der Umleitung in Koblenz-Lützel über einen Tag, gleichmäßig verteilt.`;
      return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(words)}">
        <text class="lab muted" x="${L}" y="16">${w < 420 ? "Ankunft in Koblenz-Lützel" : marked ? "Regel Mindestzugfolgezeit: Ankunft am Ende der Umleitung" : "Ankunft am Ende der Umleitung, Koblenz-Lützel"}</text>
        <line class="track" x1="${L}" x2="${w - R}" y1="${y}" y2="${y}"/>
        ${ticks}${marks}${brackets}
        ${marked ? `<text class="lab pt halo" x="${w - R}" y="${y - 36}" text-anchor="end">3 Paare zu dicht</text>` : ""}
      </svg>`;
    };
  }

  // ---- the delivery chart: sent FPE per day against what falls due --------------------------------------------
  function deliveryChart(w) {
    const p = planNow();
    const until = "2027-02-08";
    const h = Math.round(Math.min(400, Math.max(236, w * 0.36))), L = 40, R = w < 520 ? 16 : 132, T = 20, B = 34;
    const days = E.daysBetween(D.today, until);
    const x = (iso) => L + (E.daysBetween(D.today, iso) / days) * (w - L - R);
    const y = (v) => T + (1 - v / N) * (h - T - B);
    // Each line stops the day after its last change, so the three do not run together along the top.
    const upTo = (cs, key) => { const i = cs.findIndex((c) => c[key] === N); return i < 0 ? cs : cs.slice(0, Math.min(cs.length, i + 2)); };
    const line = (rows) => upTo(E.curve(D, rows, until), "sent").map((c) => `${x(c.day)},${y(c.sent)}`).join(" ");
    const lastDue = BASE.rows.map((r) => r.due).sort().pop();
    const due = upTo(E.curve(D, BASE.rows, until), "due").map((c) => `${x(c.day)},${y(c.due)}`).join(" ");
    const same = (S.order || "receipt") === "receipt" && (S.way || "hand") === "hand";
    const ticks = ["2026-12-14", "2027-01-01", "2027-01-15", "2027-02-01"].map((d) => `<line class="grid" x1="${x(d)}" x2="${x(d)}" y1="${T}" y2="${h - B}"/><text class="ax" x="${x(d)}" y="${h - 12}" text-anchor="${d === D.today ? "start" : "middle"}">${E.dateShort(d)}</text>`).join("");
    const yt = [0, 60, 120].map((v) => `<text class="ax" x="${L - 8}" y="${y(v) + 5}" text-anchor="end">${v}</text>`).join("");
    const words = `Gesendete Baufahrpläne über die Zeit. Ihr Weg: alle ${N} bis ${E.dateShort(p.last)}, ${p.onTime} vor ihrer Frist.${same ? "" : ` Wie heute: alle bis ${E.dateShort(BASE.last)}, ${BASE.onTime} vor ihrer Frist.`} Die gestrichelte Linie zeigt, wie viele bis zu jedem Tag fällig sind.`;
    return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(words)}">
      ${ticks}${yt}
      <polyline class="due" points="${due}"/>
      ${same ? "" : `<polyline class="rest" points="${line(BASE.rows)}"/>`}
      <polyline class="point" points="${line(p.rows)}"/>
      ${w < 520 ? "" : `<text class="lab muted halo" x="${x(lastDue) + 6}" y="${y(N) - 6}">alle fällig, ${E.dateShort(lastDue)}</text>`}
      ${w < 520 ? "" : `<text class="lab pt halo" x="${Math.min(x(p.last) + 8, w - R - 4)}" y="${y(N) + 22}" text-anchor="${x(p.last) + 120 > w - R ? "end" : "start"}">Ihr Weg</text>`}
      ${same || w < 520 ? "" : `<text class="lab muted halo" x="${x("2027-01-11")}" y="${y(sentBy(BASE, "2027-01-11")) + 22}" text-anchor="middle">wie heute</text>`}
    </svg>`;
  }

  // ---- lead time per group: today against your way --------------------------------------------------------------
  function leadChart(w) {
    const p = planNow();
    const rows = [["Güterzüge für die Industrie", BASE.leadIndustry, p.leadIndustry], ["Regionalzüge", BASE.leadPassenger, p.leadPassenger], ["Alle Zugfahrten", BASE.lead, p.lead]];
    const narrow = w < 520;
    const L = narrow ? 12 : 200, R = 40, rowH = narrow ? 58 : w > 900 ? 72 : 44, T = 30;
    const h = T + rows.length * rowH + 30;
    // A dumbbell needs no zero: the axis spans the days where the dots are.
    const lo = 30, hi = 80;
    const x = (v) => L + ((Math.min(hi, Math.max(lo, v)) - lo) / (hi - lo)) * (w - L - R);
    const body = rows.map(([name, a, b], i) => {
      const yy = T + i * rowH + (narrow ? 34 : 22);
      const ly = narrow ? yy - 18 : yy + 5;
      const head = `<text class="lab" x="${narrow ? L : L - 14}" y="${ly}" text-anchor="${narrow ? "start" : "end"}">${esc(name)}</text>`;
      // Nothing moved: one dot, one number, no line.
      if (Math.round(a) === Math.round(b)) return `${head}
        <rect class="dot-rest" x="${x(a) - 5}" y="${yy - 5}" width="10" height="10"/>
        <text class="ax" x="${x(a) + 10}" y="${yy + 5}">${Math.round(a)}, unverändert</text>`;
      return `${head}
        <line class="call" x1="${x(a)}" x2="${x(b)}" y1="${yy}" y2="${yy}"/>
        <rect class="dot-rest" x="${x(a) - 5}" y="${yy - 5}" width="10" height="10"/>
        <rect class="dot" x="${x(b) - 6}" y="${yy - 6}" width="12" height="12"/>
        <text class="ax" x="${x(a) - 10}" y="${yy + 5}" text-anchor="end">${Math.round(a)}</text>
        <text class="lab pt" x="${x(b) + 10}" y="${yy + 5}">${Math.round(b)}</text>`;
    }).join("");
    const ticks = [30, 40, 50, 60, 70, 80].map((v) => `<line class="grid" x1="${x(v)}" x2="${x(v)}" y1="${T - 6}" y2="${h - 26}"/><text class="ax" x="${x(v)}" y="${h - 8}" text-anchor="middle">${v}</text>`).join("");
    const words = `Vorlauf in Tagen zwischen Baufahrplan und erstem Bautag, Achse von ${lo} bis ${hi}. ${rows.map(([n, a, b]) => `${n}: heute ${Math.round(a)}, Ihr Weg ${Math.round(b)}`).join(". ")}.`;
    return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(words)}">
      ${ticks}
      <text class="ax" x="${w - R}" y="${T - 14}" text-anchor="end">Tage Vorlauf</text>
      ${body}
    </svg>`;
  }
  const leadLegend = `<ul class="legend"><li><span class="key key--rest" aria-hidden="true"></span>Wie heute: nach Eingang, von Hand</li><li><span class="key key--point" aria-hidden="true"></span>Ihr Weg</li></ul>`;

  // ---- the steps ---------------------------------------------------------------------------------------------------
  // Each returns { claim: [before, mark, after], lead, stage, story, bar }.
  const next = (id) => ({ id: "act-next", nav: true, label: `Weiter: ${STEPS[IDS.indexOf(id)].label}`, icon: "arrow-right", primary: true, run: () => { unlock(IDS.indexOf(id)); go(id, true); } });
  const undo = (k) => (S.released ? [] : [{ id: "act-undo", label: "Rückgängig", run: () => undoFrom(k) }]);
  function unlock(i) { S.reached = Math.max(S.reached, i); }

  const VIEWS = {
    rueckstand() {
      const sorted = E.plan(D, { order: "priority", way: "hand" });
      const dues = [...new Set(D.trains.map((t) => E.deadline(D, t)))].sort();
      const max = Math.max(...dues.map((d) => D.trains.filter((t) => E.deadline(D, t) === d).length));
      const bars = `<div class="vc-bars" role="img" aria-label="Fristen der ${N} Baufahrpläne: ${dues.map((d) => `bis ${E.dateShort(d)} ${D.trains.filter((t) => E.deadline(D, t) === d).length}`).join(", ")}.">${dues.map((d, i) => {
        const n = D.trains.filter((t) => E.deadline(D, t) === d).length;
        const kind = D.trains.filter((t) => E.deadline(D, t) === d)[0].kind === "spnv" ? "Regionalzüge" : "Güterzüge";
        return `<div class="vc-bars__row${i === 0 ? " is-point" : ""}"><span class="vc-bars__label">bis ${E.dateShort(d)} <small>${kind}${i === 0 ? ", nächste Frist" : ""}</small></span><span class="vc-bars__track"><span class="vc-bars__bar" data-value="${(n / max) * 100}"></span></span><span class="vc-bars__value">${count(n, "", `due:${d}`, `${n} Zugfahrten mit Frist bis ${E.dateShort(d)}`)}</span></div>`;
      }).join("")}</div>`;
      const picked = S.order;
      const compare = `<div class="compare">
        <div class="compare-col${picked === "receipt" ? " is-now" : ""}"><p class="compare-h">Nach Eingang, wie heute</p><p class="compare-v">${BASE.onTime} von ${N}</p><p class="compare-n">rechtzeitig, das Team arbeitet von oben nach unten</p></div>
        <div class="compare-col${picked === "priority" ? " is-now" : ""}"><p class="compare-h">Nach Frist, mit KI</p><p class="compare-v">${sorted.onTime} von ${N}</p><p class="compare-n">rechtzeitig, mit derselben Arbeit</p></div>
      </div>`;
      const why = ai("Was die KI dabei tut", `<p>Die KI liest aus jeder Bestellung Frist, Laufweg und Baustellen. Die Reihenfolge rechnet ein bewährtes Verfahren: frühe Fristen zuerst, was ohnehin zu spät käme, nach hinten. Kein Bahnunternehmen wird bevorzugt.</p>`);
      const siteCounts = `<p class="counts">Zugfahrten je Baustelle: ${D.sites.map((s) => { const n = D.trains.filter((t) => t.route.includes(s.key)).length; return `${SITE_WORDS[s.kind]} ${count(n, "", `site:${s.key}`, `${n} Zugfahrten, ${SITE_WORDS[s.kind]} zwischen ${s.from} und ${s.to} ab ${E.dateShort(s.start)}`)}`; }).join(", ")}.</p>`;
      return {
        claim: S.order === "priority" ? ["Sortiert schafft das Team ", `${sorted.onTime} statt ${BASE.onTime}`, " rechtzeitig."]
          : S.order === "receipt" ? ["Nach Eingang kommen nur ", `${BASE.onTime} von ${N}`, " rechtzeitig an."]
            : ["", `${N} Zugfahrten`, " warten auf ihren Baufahrplan."],
        lead: `Jede Zugfahrt braucht für die Bauzeit ein FPE. Ohne diesen Baufahrplan planen Bahnunternehmen weder Personal noch Loks (${pressLink}).`,
        stage: { title: "Die Fristen und drei Baustellen am Mittelrhein", html: bars + chartHost("chart-map", corridorMap("all")) + siteCounts, source: "Quelle: synthetischer Fall auf echten Bahnhöfen. Baustellen und Züge sind erfunden, die Karte ist nicht maßstäblich." },
        story: { title: "Zwei Reihenfolgen für denselben Rückstand", html: compare + why, source: `Quelle: Simulation. Fristen 8 Wochen vor dem ersten Bautag für Personenzüge, 5 Wochen für Güterzüge, Vorgabe der Netzgesellschaft. Zwei Planer mit je 6 h am Tag (Annahme).` },
        bar: S.order
          ? { text: S.order === "priority" ? `${sorted.onTime} kommen rechtzeitig, ${N - sorted.onTime} nicht. Als Nächstes schreibt die KI die Entwürfe.` : "So bleibt es wie heute. Als Nächstes schreibt die KI die Entwürfe.", actions: [next("entwerfen"), ...undo(0)] }
          : { text: "Wählen Sie, in welcher Reihenfolge das Team den Rückstand abarbeitet.", actions: [
              { id: "act-sort", label: "Nach Frist sortieren", icon: "sort", primary: true, run: () => { S.order = "priority"; log("08:05", "Sie", "Reihenfolge nach Frist übernommen"); unlock(1); } },
              { id: "act-keep", label: "Nach Eingang lassen", run: () => { S.order = "receipt"; log("08:05", "Sie", "Reihenfolge nach Eingang gelassen"); unlock(1); } }
            ] }
      };
    },

    entwerfen() {
      const d = E.draft(D, EXAMPLE);
      const hand = E.manualHours(D, EXAMPLE);
      const p = planNow();
      const handPlan = E.plan(D, { order: S.order || "receipt", way: "hand" });
      const aiPlan = E.plan(D, { order: S.order || "receipt", way: "ai" });
      // The result first: the timetable on its worst day, then each site with its own days.
      const rows = [
        ["Fahrplan", `ab ${d.dep}, an spätestens ${d.arr} statt ${EXAMPLE.arr}: höchstens ${d.plus} min mehr, ${E.dateShort(d.peakFrom)} bis ${E.dateShort(d.peakTo)}`],
        ...d.measures.map((m) => [esc(site(m.site).label), `${esc(m.text)}, ${E.dateShort(m.from)} bis ${E.dateShort(m.to)}, ${m.plus} min mehr`]),
        ["Verkehrstage", `täglich, ${E.dateShort(d.from)} bis ${E.dateShort(d.to, true)}`],
        ["Bahnunternehmen", esc(E.evu(D, EXAMPLE))]
      ];
      const sheet = `<div class="vc-table-wrap"><table class="vc-table vc-table--compact draft"><tbody>${rows.map(([h, v], i) => `<tr${i === 0 ? ' class="is-point"' : ""}><th scope="row">${h}</th><td>${v}</td></tr>`).join("")}</tbody></table></div>`;
      const compare = `<div class="compare compare--line">
        <div class="compare-col${S.way === "hand" ? " is-now" : ""}"><p class="compare-h">Von Hand</p><p class="compare-v">${hoursText(handPlan.total)} h</p><p class="compare-n">fertig am ${E.dateShort(handPlan.last, true)}</p></div>
        <div class="compare-col${S.way === "ai" ? " is-now" : ""}"><p class="compare-h">Entwurf der KI, das Team prüft</p><p class="compare-v">${hoursText(aiPlan.total)} h</p><p class="compare-n">fertig am ${E.dateShort(aiPlan.last, true)}</p></div>
      </div>`;
      return {
        claim: S.way === "ai" ? ["Mit Entwürfen der KI bleiben ", `${hoursText(p.total)} Stunden`, " Arbeit."]
          : S.way === "hand" ? ["Von Hand ist das Team erst am ", E.dateLong(p.last, false), " fertig."]
            : ["Von Hand kostet der Rückstand ", `${hoursText(handPlan.total)} Stunden`, "."],
        lead: `Mit der neuen Planungssoftware bekommt jede Zugfahrt ein FPE über alle Baustellen auf ihrem Weg. Von Hand dauert das bei drei Baustellen ${E.num(hand, 1)} h.`,
        stage: { title: `Ein Güterzug, drei Baustellen, ein Baufahrplan`, html: chartHost("chart-route", corridorMap("train")) + `<ul class="legend"><li><span class="key key--point" aria-hidden="true"></span>Weg im Baufahrplan</li><li><span class="key key--dash" aria-hidden="true"></span>Regulärer Weg</li><li><span class="key key--rest" aria-hidden="true"></span>Baustelle</li></ul>`, source: "Quelle: synthetischer Fall auf echten Bahnhöfen. Fahrzeiten und Umleitung sind erfunden." },
        story: { title: "Der Entwurf der KI und die Arbeit dahinter", html: compare + ai(`${S.way === "hand" ? "So sähe der Entwurf der KI aus" : "Entwurf der KI"}: ${esc(trainName(EXAMPLE))}`, sheet), source: `Quelle: Simulation. Annahmen: von Hand ${E.num(D.effort.manualBase, 1)} h je Baufahrplan und ${E.num(D.effort.manualPerSite, 1)} h je Baustelle. Mit der KI 15 min Durchsicht je Entwurf, 30 min mehr je Mangel.` },
        bar: S.way
          ? { text: S.way === "ai" ? "Die Entwürfe stehen. Als Nächstes prüft die KI jeden davon." : "Das Team schreibt von Hand weiter. Vorher prüft die KI die Daten jeder Zugfahrt.", actions: [next("pruefen"), ...undo(1)] }
          : { text: "Lassen Sie die KI alle Entwürfe schreiben, oder arbeiten Sie von Hand weiter.", actions: [
              { id: "act-ai", label: `Alle ${N} entwerfen lassen`, icon: "sparkle", primary: true, run: () => { S.way = "ai"; log("08:10", "Sie", `KI entwirft alle ${N} Baufahrpläne`); log("08:14", "KI", `${N} Entwürfe geschrieben`); unlock(2); } },
              { id: "act-hand", label: "Weiter von Hand", run: () => { S.way = "hand"; log("08:10", "Sie", "Weiter von Hand"); unlock(2); } }
            ] }
      };
    },

    pruefen() {
      const rules = `<div class="vc-table-wrap"><table class="vc-table vc-table--compact rules"><thead><tr><th scope="col">Regel</th><th scope="col">Was die KI vergleicht</th></tr></thead><tbody>
        <tr><th scope="row">${E.RULES[0].name}</th><td>Laufweg der Zugfahrt mit allen Baustellen der Bauplanung</td></tr>
        <tr><th scope="row">${E.RULES[1].name}</th><td>Zuglänge mit der Länge der Überholgleise auf der Umleitung</td></tr>
        <tr><th scope="row">${E.RULES[2].name}</th><td>Jede Umleitung mit allen anderen, mindestens ${D.rules.minHeadway} min Abstand am Ende der Umleitung</td></tr>
        <tr><th scope="row">${E.RULES[3].name}</th><td>Ersatzbusse mit allen Bahnhöfen im gesperrten Abschnitt</td></tr>
        <tr><th scope="row">${E.RULES[4].name}</th><td>Verkehrstage mit der Bauzeit</td></tr>
        <tr><th scope="row">${E.RULES[5].name}</th><td>Neue Fahrzeit mit der im Regelfahrplan</td></tr>
      </tbody></table></div>`;
      const hand = S.way === "hand";
      if (!S.checked) {
        return {
          claim: hand ? ["Vor dem Entwurf prüft die KI die Daten von ", `${N} Zugfahrten`, "."] : ["Vor dem Versand prüft die KI ", `${N} Entwürfe`, "."],
          lead: hand ? "Laut den Verbänden sind selbst pünktliche Baufahrpläne oft nicht nutzbar. Die KI prüft die Daten, bevor das Team von Hand entwirft."
            : "Laut den Verbänden sind selbst pünktliche Baufahrpläne oft nicht nutzbar. Die KI prüft jeden Entwurf, bevor er hinausgeht.",
          stage: { title: "Umgeleitete Güterzüge am Ende der Umleitung", html: chartHost("chart-merge", mergeStrip(false)), source: hand ? "Quelle: Daten der Simulation, ein Tag im Bauzeitraum." : "Quelle: Entwürfe der Simulation, ein Tag im Bauzeitraum." },
          story: { title: hand ? "Sechs Regeln für die Daten jeder Zugfahrt" : "Sechs Regeln für jeden Entwurf", html: rules, source: `Quelle: Simulation. Die Regeln stehen für die Prüfung, die heute ein Mensch macht. Kritik an der Qualität: ${pressLink}.` },
          bar: { text: hand ? "Lassen Sie die KI die Daten jeder Zugfahrt gegen sechs Regeln prüfen." : "Lassen Sie die KI jeden Entwurf gegen sechs Regeln prüfen.", actions: [{ id: "act-check", label: `Alle ${N} prüfen`, icon: "search", primary: true, run: () => { S.checked = true; log("08:16", "KI", hand ? `Daten von ${N} Zugfahrten geprüft, ${CHECK.findings.length} Mängel` : `${N} Entwürfe geprüft, ${CHECK.findings.length} Mängel`); } }] }
        };
      }
      const max = Math.max(...CHECK.perRule.map((r) => r.count));
      const top = CHECK.perRule.reduce((a, b) => (b.count > a.count ? b : a));
      const bars = `<div class="vc-bars" role="img" aria-label="Mängel je Regel: ${CHECK.perRule.map((r) => `${r.name} ${r.count}`).join(", ")}.">${CHECK.perRule.map((r) => `<div class="vc-bars__row${r === top ? " is-point" : ""}"><span class="vc-bars__label">${esc(r.name)}</span><span class="vc-bars__track"><span class="vc-bars__bar" data-value="${(r.count / max) * 100}"></span></span><span class="vc-bars__value">${r.count}</span></div>`).join("")}</div>`;
      const fixed = S.fix === "fix";
      const list = `<div class="vc-table-wrap"><table class="vc-table vc-table--compact findings"><thead><tr><th scope="col">Zugfahrt</th><th scope="col">Mangel</th><th scope="col">Korrektur der KI</th></tr></thead><tbody>${CHECK.findings.map((f) => `<tr><th scope="row">${esc(trainName(byKey.get(f.train)))}</th><td>${esc(f.what)}</td><td>${fixed ? icon("check", " vc-icon--xs") + " " : ""}${esc(f.fix)}</td></tr>`).join("")}</tbody></table></div>`;
      const sum = `<p class="counts">${count(FLAGGED.size, runs(FLAGGED.size), "flagged")} mit Mangel, ${count(N - FLAGGED.size, runs(2), "clean")} ohne. Regel sechs findet nichts: geprüft, kein Mangel.${S.fix === "fix" ? ` Nach der Korrektur: ${FIXED.findings.length} Mängel.` : ""}</p>`;
      return {
        claim: S.fix === "fix" ? (hand ? ["Die Daten aller ", `${N} Zugfahrten`, " halten jetzt jede Regel."] : ["Alle ", `${N} Entwürfe`, " halten jetzt jede Regel."])
          : S.fix === "skip" ? (hand ? ["Die Daten von ", `${FLAGGED.size} Zugfahrten`, " behalten ihren Mangel."] : ["", `${FLAGGED.size} Baufahrpläne`, " gehen mit Mangel hinaus."])
            : ["Die Prüfung findet ", `${CHECK.findings.length} Mängel`, hand ? ` in den Daten von ${N} Zugfahrten.` : ` in ${N} Entwürfen.`],
        lead: "Die Mängel stammen aus den Daten: zu dichte Zugfolgen, eine nachgemeldete Baustelle, veraltete Zuglängen, lückenhafte Buspläne, falsche Verkehrstage. Die KI schlägt je Mangel eine Korrektur vor.",
        stage: { title: "Mängel je Regel", html: bars + chartHost("chart-merge", mergeStrip(true)), source: hand ? "Quelle: Prüfung der Simulation über die Daten aller Zugfahrten." : "Quelle: Prüfung der Simulation über alle Entwürfe." },
        story: { title: "Jeder Mangel mit der Korrektur der KI", html: sum + list, source: "Quelle: Simulation. Neun Mängel sind mit Absicht in den synthetischen Daten versteckt." },
        bar: S.fix
          ? { text: S.fix === "fix" ? (hand ? "Die Daten sind sauber. Als Nächstes geben Sie frei, was das Team schafft." : "Alle Entwürfe sind sauber. Als Nächstes geben Sie frei.") : hand ? `Die Daten von ${FLAGGED.size} Zugfahrten tragen einen Mangel. Als Nächstes geben Sie frei, was das Team schafft.` : `${FLAGGED.size} Entwürfe tragen einen Mangel. Als Nächstes geben Sie frei.`, actions: [next("freigeben"), ...undo(2)] }
          : { text: `Übernehmen Sie die ${CHECK.findings.length} Korrekturen der KI, oder gehen Sie ohne Korrektur weiter.`, actions: [
              { id: "act-fix", label: "Korrekturen übernehmen", icon: "check", primary: true, run: () => { S.fix = "fix"; log("08:20", "Sie", `${CHECK.findings.length} Korrekturen der KI übernommen`); unlock(3); } },
              { id: "act-skip", label: "Ohne Korrektur weiter", run: () => { S.fix = "skip"; log("08:20", "Sie", "Ohne Korrektur weiter"); unlock(3); } }
            ] }
      };
    },

    freigeben() {
      const p = planNow();
      const friday = sentBy(p, FRIDAY);
      const ai = S.way === "ai";
      const byEvu = Object.keys(D.evus).map((k) => {
        const rows = p.rows.filter((r) => r.train.evu === k);
        return { k, name: D.evus[k], n: rows.length, friday: rows.filter((r) => r.sent <= FRIDAY).length, last: rows.map((r) => r.sent).sort().pop(), late: rows.filter((r) => !r.onTime).length };
      }).filter((e) => e.n).sort((a, b) => b.n - a.n);
      // "Bis Freitag" says something only where not every plan is done by Friday.
      const allFriday = byEvu.every((e) => e.friday === e.n);
      const mid = allFriday ? { h: "Rechtzeitig", v: (e) => e.n - e.late } : { h: "Bis Freitag fertig", v: (e) => e.friday };
      const table = `<div class="vc-table-wrap"><table class="vc-table vc-table--compact send"><thead><tr><th scope="col">Bahnunternehmen</th><th scope="col" class="vc-num">Baufahrpläne</th><th scope="col" class="vc-num">${mid.h}</th><th scope="col">Fertig bis</th></tr></thead><tbody>${byEvu.map((e) => `<tr><th scope="row">${esc(e.name)}</th><td class="vc-num">${count(e.n, "", `evu:${e.k}`, `${e.n} Baufahrpläne von ${e.name}`)}</td><td class="vc-num">${mid.v(e)}</td><td>${E.dateShort(e.last)}${e.late ? `, ${e.late} zu spät` : ""}</td></tr>`).join("")}</tbody></table></div>`;
      const logList = `<details class="log" open><summary>Protokoll, ${S.log.length} Einträge</summary><ol>${S.log.map((l) => `<li><time>14.12. ${l.time}</time> ${esc(l.who)}: ${esc(l.what)}</li>`).join("")}</ol></details>`;
      const legend = `<ul class="legend"><li><span class="key key--point" aria-hidden="true"></span>Ihr Weg</li>${(S.order || "receipt") === "receipt" && !ai ? "" : '<li><span class="key key--rest" aria-hidden="true"></span>Wie heute</li>'}<li><span class="key key--dash" aria-hidden="true"></span>Fällig</li></ul>`;
      return {
        claim: S.released ? (ai && friday === N ? [`Bis ${E.dateShort(p.last)} sind `, `alle ${N}`, " beim Bahnunternehmen."] : [ai ? "Bis Freitag sind " : "Bis Freitag sind erst ", `${friday} von ${N}`, ai ? " beim Bahnunternehmen." : " angekommen."])
          : ai ? ["Erst Ihre Freigabe schickt ", `${N} Baufahrpläne`, " los."] : ["Von Hand sind bis Freitag nur ", `${friday} von ${N}`, " fertig."],
        lead: ai ? `Die KI sendet nichts allein. Ein Planer sieht jeden Entwurf durch, 15 min je Stück, und gibt frei. Das Protokoll hält fest, wer was freigegeben hat.`
          : "Ein Planer gibt frei, was fertig ist. Das Protokoll hält fest, wer was freigegeben hat.",
        stage: { title: "Gesendete Baufahrpläne gegen ihre Fristen", html: legend + chartHost("chart-send", deliveryChart), source: `Quelle: Simulation, ${N} Zugfahrten, Arbeitstage ohne Feiertage. Rechtzeitig: ${p.onTime} von ${N}.` },
        story: { title: "Versand an die Bahnunternehmen", html: table + (S.log.length ? logList : ""), source: "Quelle: Simulation. Alle Bahnunternehmen sind erfunden." },
        bar: S.released
          ? { text: "Gesendet und protokolliert. Zum Schluss: was das den Bahnunternehmen bringt.", actions: [next("wirkung")] }
          : { text: ai ? `Geben Sie frei, nach Durchsicht jedes Entwurfs. ${S.fix === "skip" ? `${FLAGGED.size} davon tragen einen Mangel.` : `${CHECK.findings.length} Mängel sind korrigiert.`}` : `Geben Sie frei, was das Team bis Freitag schafft: ${friday} von ${N}.`, actions: [
              { id: "act-release", label: ai ? `Alle ${N} nach Durchsicht freigeben` : `${friday} freigeben`, icon: "check", primary: true, run: () => { S.released = true; log("08:25", "Sie", ai ? `Freigabe nach Durchsicht je Entwurf, Versand bis ${E.dateShort(p.last)}` : `${friday} Baufahrpläne freigegeben, der Rest folgt von Hand`); unlock(4); } }
            ] }
      };
    },

    wirkung() {
      const p = planNow();
      const gain = Math.round(p.lead - BASE.lead);
      const lateBase = BASE.late;
      const r0 = (v) => Math.round(v);
      const cmp = (a, b, unit = "") => (r0(a) === r0(b) ? `unverändert ${r0(a)}${unit}` : `${r0(b)} statt ${r0(a)}${unit}`);
      // A benefit is claimed only where every plan arrives in time; a day more with 31 late is no benefit.
      const better = (a, b) => p.late === 0 && r0(b) > r0(a);
      const stillLate = p.late ? ` Noch ${p.late} Baufahrpläne kommen zu spät.` : "";
      const lateInd = (pl) => pl.rows.filter((r) => E.impact(r.train) === 3 && !r.onTime).length;
      const rows = [
        ["Planung von Personal und Loks", `Vorlauf vor dem ersten Bautag im Schnitt: ${cmp(BASE.lead, p.lead, " Tage")}. ${better(BASE.lead, p.lead) ? "Dienst- und Umlaufpläne passen wieder in die Fristen der Mitbestimmung." : `Dienstpläne bleiben unsicher.${stillLate}`}`],
        ["Information der Fahrgäste", `Vorlauf der Regionalzüge: ${cmp(BASE.leadPassenger, p.leadPassenger, " Tage")}. ${better(BASE.leadPassenger, p.leadPassenger) ? "Fahrgäste erfahren es vorher, nicht am Bahnsteig." : r0(p.leadPassenger) === r0(BASE.leadPassenger) ? "Fahrgäste erfahren es so spät wie heute." : `Früher als heute, doch noch ${p.rows.filter((r) => r.train.kind === "spnv" && !r.onTime).length} Regionalzüge kommen zu spät.`}`],
        ["Lieferketten der Industrie", `Vorlauf der Güterzüge für Chemie, Stahl und Energie: ${cmp(BASE.leadIndustry, p.leadIndustry, " Tage")}. Zu spät: ${cmp(lateInd(BASE), lateInd(p))}.`],
        ["Was die KI nicht löst", "Sie schafft keine Kapazität im Netz und repariert keine Bauplanung. Sie macht Unterlagen schneller und sauberer."]
      ];
      const table = `<div class="vc-table-wrap"><table class="vc-table vc-table--compact effects"><tbody>${rows.map(([h, d], i) => `<tr${i === 0 && gain >= 1 ? ' class="is-point"' : ""}><th scope="row">${h}</th><td>${d}</td></tr>`).join("")}</tbody></table></div>`;
      const skipped = S.fix === "skip" ? `<p class="stage-note">${S.way === "hand" ? `${FLAGGED.size} Baufahrpläne gehen mit Mangel hinaus, sobald das Team sie fertig hat.` : `${FLAGGED.size} Baufahrpläne gingen mit Mangel hinaus.`} Die Bahnunternehmen müssen sie zurückfragen.</p>` : "";
      return {
        claim: gain >= 2 ? ["Die Bahnunternehmen gewinnen ", `${gain} Tage`, " Vorlauf."] : gain === 1 ? ["Von Hand wird der Vorlauf nur ", "1 Tag länger", "."] : ["Von Hand bleibt der Vorlauf bei ", `${Math.round(p.lead)} Tagen`, "."],
        lead: `Die Verbände nennen drei Folgen fehlender Baufahrpläne. ${p.late === 0 ? "So verändert der Feinplaner jede davon." : p.late === lateBase ? "Auf diesem Weg ändert sich keine davon." : "Auf diesem Weg ändert sich wenig."} Zu spät wie heute: ${lateBase} von ${N}, auf Ihrem Weg: ${p.late}.`,
        stage: { title: "Vorlauf zwischen Baufahrplan und erstem Bautag", html: leadLegend + chartHost("chart-lead", leadChart), source: "Quelle: Simulation. Vorlauf je Zugfahrt, im Schnitt über die Gruppe." },
        story: { title: "Die drei Folgen aus der Pressemitteilung", html: table + skipped, source: `Quelle: ${pressLink}, die drei Problembereiche. Zahlen aus der Simulation.` },
        bar: { text: "Das ist der ganze Ablauf. Beginnen Sie von vorn, um einen anderen Weg zu zeigen.", actions: [{ id: "act-restart", nav: true, label: "Von vorn beginnen", icon: "refresh", primary: true, run: () => restart() }] }
      };
    }
  };

  // ---- short forms: each written out where it first appears on a step -------------------------------------------
  const TERMS = G.GLOSSARY.map((g) => ({ ...g, re: new RegExp(`(?<![\\p{L}\\p{N}-])${g.term}(?![\\p{L}\\p{N}-])`, "u") }));
  function writeOut(roots) {
    const done = new Set();
    for (const root of roots) {
      if (!root) continue;
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentElement.closest("svg, code, pre, [data-vc-verbatim], .vc-visually-hidden, [hidden]") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
      const nodes = [];
      for (let n = walker.nextNode(); n; n = walker.nextNode()) nodes.push(n);
      for (const node of nodes) for (const g of TERMS) {
        if (done.has(g.term)) continue;
        const m = g.re.exec(node.nodeValue);
        if (!m) continue;
        done.add(g.term);
        const rest = node.nodeValue.slice(m.index + g.term.length);
        if (/^\s?\(/.test(rest)) continue;
        node.nodeValue = `${node.nodeValue.slice(0, m.index + g.term.length)} (${g.long})${rest}`;
      }
    }
  }

  // ---- drawing a step ---------------------------------------------------------------------------------------------
  function setClaim([before, mark, after]) { $("claim").innerHTML = `${esc(before)}<mark>${esc(mark)}</mark>${esc(after)}`; }
  function setBar({ text, actions }, focusBar) {
    $("move-text").textContent = text;
    const box = $("move-actions");
    box.replaceChildren(...actions.map((a) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = a.id;
      // The highlighter ring marks an open decision only; a plain Weiter is a primary button without it.
      btn.className = `vc-button${a.primary ? (a.nav ? "" : " vc-attention") : " vc-button--secondary"}`;
      if (a.icon) btn.insertAdjacentHTML("afterbegin", icon(a.icon));
      btn.append(a.label);
      btn.addEventListener("click", () => {
        a.run();
        if (a.nav) return;
        render(true);
        // Tell a screen reader what the decision did: the new claim and what comes next.
        announce("");
        requestAnimationFrame(() => announce(`${$("claim").innerText} ${$("move-text").innerText}`));
      });
      return btn;
    }));
    if (focusBar) (box.querySelector(".vc-attention") || box.querySelector("button:not(.vc-button--secondary)") || box.querySelector("button"))?.focus({ preventScroll: true });
  }

  let lastStep = null;
  /** Draws the step on screen from the state. moved: a person's action changed it. */
  function render(moved) {
    const k = IDS.indexOf(S.step);
    const v = VIEWS[S.step]();
    document.body.dataset.step = S.step;
    setClaim(v.claim);
    $("lead").innerHTML = v.lead;
    $("relation").hidden = k !== 0;
    const n = k + 1;
    $("stage-no").textContent = `Abbildung ${n}.1`;
    $("story-no").textContent = `Abbildung ${n}.2`;
    $("stage-title").textContent = v.stage.title;
    $("story-title").textContent = v.story.title;
    const openDetails = [...document.querySelectorAll("#body details[open]")].map((d) => d.className);
    $("stage-body").innerHTML = v.stage.html;
    $("story-body").innerHTML = v.story.html;
    for (const d of document.querySelectorAll("#body details")) if (openDetails.includes(d.className)) d.open = true;
    $("stage-source").innerHTML = esc(v.stage.source).replace(/&lt;a href=&quot;([^&]+)&quot;&gt;(.*?)&lt;\/a&gt;/g, '<a href="$1">$2</a>');
    $("story-source").innerHTML = esc(v.story.source).replace(/&lt;a href=&quot;([^&]+)&quot;&gt;(.*?)&lt;\/a&gt;/g, '<a href="$1">$2</a>');
    for (const bar of document.querySelectorAll(".vc-bars__bar[data-value]")) bar.style.setProperty("--value", bar.dataset.value);
    drawCharts();
    const barFocus = moved && $("move").contains(document.activeElement);
    setBar(v.bar, barFocus || (moved && document.activeElement === document.body));
    writeOut([document.querySelector(".vc-screen__head"), $("body"), $("move")]);
    for (const li of document.querySelectorAll("#steps .vc-step")) {
      const i = IDS.indexOf(li.dataset.step);
      const b = li.querySelector("button");
      li.classList.toggle("vc-step--current", i === k);
      li.classList.toggle("vc-step--done", i < S.reached && i !== k);
      if (i === k) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current");
      b.disabled = i > S.reached;
    }
    drawFigures(moved);
    // The claim takes the focus on a step change and is read then; the live region names only the step.
    if (lastStep !== S.step) announce(`Schritt ${n} von ${STEPS.length}, ${STEPS[k].label}`);
    lastStep = S.step;
  }
  function announce(t) { $("announce").textContent = t; }

  /** Opens a step. A step opens only once the one before it is done: nothing skips ahead. */
  function go(id, byPerson) {
    const k = IDS.indexOf(id);
    if (k < 0 || k > S.reached) return;
    if (id !== S.step && window.Vici && window.Vici.figure) for (const el of document.querySelectorAll(".vc-figures [data-vc-changed]")) window.Vici.figure(el, undefined, { mark: false });
    S.step = id;
    render(byPerson);
    const url = new URL(location.href);
    if (k === 0) url.searchParams.delete("step"); else url.searchParams.set("step", id);
    history.replaceState(null, "", url);
    if (byPerson) { $("body").scrollTop = 0; window.scrollTo(0, 0); $("claim").focus({ preventScroll: true }); }
  }

  function restart() {
    S = fresh();
    for (const key of Object.keys(shown)) delete shown[key];
    for (const id of Object.keys(first)) { const s = $(id).querySelector(".vc-stat__was"); if (s) s.remove(); }
    go("rueckstand", true);
  }

  /** A link to a step (?step=pruefen) opens it with every step before it done the way the guide shows. */
  function openAt(id) {
    const k = IDS.indexOf(id);
    if (k >= 1) { S.order = "priority"; log("08:05", "Sie", "Reihenfolge nach Frist übernommen", 0); }
    if (k >= 2) { S.way = "ai"; log("08:10", "Sie", `KI entwirft alle ${N} Baufahrpläne`, 1); log("08:14", "KI", `${N} Entwürfe geschrieben`, 1); }
    if (k >= 3) { S.checked = true; S.fix = "fix"; log("08:16", "KI", `${N} Entwürfe geprüft, ${CHECK.findings.length} Mängel`, 2); log("08:20", "Sie", `${CHECK.findings.length} Korrekturen der KI übernommen`, 2); }
    if (k >= 4) { S.released = true; log("08:25", "Sie", `Freigabe nach Durchsicht je Entwurf, Versand bis ${E.dateShort(E.plan(D, { order: "priority", way: "ai" }).last)}`, 3); }
    S.reached = Math.max(0, k);
    S.step = k >= 0 ? id : "rueckstand";
  }

  // ---- wiring -------------------------------------------------------------------------------------------------------
  for (const li of document.querySelectorAll("#steps .vc-step")) li.querySelector("button").addEventListener("click", () => go(li.dataset.step, true));
  document.addEventListener("keydown", (e) => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    if (document.querySelector("dialog[open]")) return;
    // The step keys work only where no control wants them: the page, the claim or a step in the band.
    const t = e.target;
    if (!(t === document.body || t === document.documentElement || t.id === "claim" || t.id === "main" || (t.closest && t.closest("#steps")))) return;
    const k = IDS.indexOf(S.step);
    let to = null;
    if (e.key === "ArrowRight" || e.key === "PageDown") to = IDS[k + 1];
    else if (e.key === "ArrowLeft" || e.key === "PageUp") to = IDS[k - 1];
    else if (e.key === "Home") to = IDS[0];
    if (!to || IDS.indexOf(to) > S.reached) return;
    e.preventDefault();
    go(to, true);
  });
  // Counts open the train runs they count.
  document.addEventListener("click", (e) => {
    const c = e.target.closest && e.target.closest(".vc-count[data-filter]");
    if (c) fillTrains(c.dataset.filter);
  }, true);
  function fillTrains(filter) {
    const [kind, value] = filter.split(":");
    const p = planNow();
    const sent = new Map(p.rows.map((r) => [r.train.key, r]));
    let list = D.trains;
    let title = `Alle Zugfahrten: ${N}`;
    if (kind === "due") { list = D.trains.filter((t) => E.deadline(D, t) === value); title = `Frist bis ${E.dateShort(value, true)}: ${list.length} ${runs(list.length)}`; }
    if (kind === "site") { const s = site(value); list = D.trains.filter((t) => t.route.includes(value)); title = `${s.label} zwischen ${s.from} und ${s.to}: ${list.length} ${runs(list.length)}`; }
    if (kind === "flagged") { list = D.trains.filter((t) => FLAGGED.has(t.key)); title = `Mit Mangel: ${list.length} ${runs(list.length)}`; }
    if (kind === "clean") { list = D.trains.filter((t) => !FLAGGED.has(t.key)); title = `Ohne Mangel: ${list.length} ${runs(list.length)}`; }
    if (kind === "evu") { list = D.trains.filter((t) => t.evu === value); title = `${D.evus[value]}: ${list.length} ${runs(list.length)}`; }
    const sorted = [...list].sort((a, b) => E.deadline(D, a).localeCompare(E.deadline(D, b)) || trainName(a).localeCompare(trainName(b), "de"));
    $("trains-title").textContent = title;
    const showEvu = kind !== "evu";
    $("trains-body").innerHTML = `<div class="vc-table-wrap"><table class="vc-table vc-table--compact"><thead><tr><th scope="col">Zugfahrt</th><th scope="col">Frist</th><th scope="col">Fertig am</th><th scope="col">Baustellen</th>${showEvu ? '<th scope="col">Bahnunternehmen</th>' : ""}</tr></thead><tbody>${sorted.map((t) => { const r = sent.get(t.key); return `<tr><th scope="row">${esc(trainName(t))}</th><td>${E.dateShort(r.due)}</td><td>${E.dateShort(r.sent)}${r.onTime ? "" : ", zu spät"}</td><td>${E.routeSites(D, t).map((s) => `${s.from} bis ${s.to}`).join(", ")}</td>${showEvu ? `<td>${esc(E.evu(D, t))}</td>` : ""}</tr>`; }).join("")}</tbody></table></div><p class="vc-help">Synthetische Daten. Fertig am: auf dem Weg, den Sie gewählt haben.</p>`;
  }
  // After the guide closes on start, the claim takes the focus, so the first Tab goes into the step. Opened
  // from the band, Vici gives the focus back to the band's button, and that stays.
  $("guide").addEventListener("close", () => setTimeout(() => {
    const idle = !document.activeElement || document.activeElement === document.body || document.activeElement === document.documentElement;
    if (idle && !document.querySelector("dialog[open]")) $("claim").focus({ preventScroll: true });
  }, 0));

  // ---- start ----------------------------------------------------------------------------------------------------------
  const asked = new URL(location.href).searchParams.get("step");
  if (asked && IDS.includes(asked)) openAt(asked);
  render(false);
  document.documentElement.dataset.boot = "ready";
  const boot = $("boot");
  boot.dataset.state = "done";
  setTimeout(() => boot.remove(), reduced() ? 0 : 300);

  // For the tests: the state and the figures, read only.
  window.Feinplaner = { state: () => JSON.parse(JSON.stringify(S)), figures, ids: IDS };
})();
