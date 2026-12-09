// Every short form the Feinplaner shows, with its long form and where it comes from. js/app.js writes each one out
// where it first appears on a step (writeOut), and history/run-checks.mjs holds every screen to that and to this
// list. NAMES lists names that only look like short forms: stations with a hyphen and two capitals.
(function (root) {
  "use strict";
  const GLOSSARY = [
    { term: "FPE", long: "das Feinplanungsergebnis", source: "DB InfraGO, KOMBau: Einführung zu GPE und FPE" },
    { term: "InfraGO", long: "Netzgesellschaft der Deutschen Bahn", source: "DB InfraGO AG, Betreiberin des Schienennetzes" }
  ];
  const NAMES = [
    { term: "Koblenz-Ehrenbreitstein", what: "Bahnhof am rechten Rheinufer in Koblenz" },
    { term: "Koblenz-Lützel", what: "Güterbahnhof am linken Rheinufer in Koblenz" },
    { term: "St. Goarshausen", what: "Bahnhof am rechten Rheinufer" },
  ];
  const api = { GLOSSARY, NAMES };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.Glossary = api;
})(typeof window !== "undefined" ? window : globalThis);
