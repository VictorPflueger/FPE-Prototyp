// Synthetic case of the Feinplaner, written by tools/build-data.mjs. Do not edit by hand: change the script.
window.FPE_DATA = {
 "note": "Synthetic case: the works, the train runs, the undertakings and the effort are invented. The stations, the deadlines z-8 and z-5 and the press figures are real.",
 "today": "2026-12-14",
 "holidays": [
  "2026-12-24",
  "2026-12-25",
  "2026-12-26",
  "2026-12-31",
  "2027-01-01"
 ],
 "effort": {
  "planners": 2,
  "hoursPerPlanner": 6,
  "manualBase": 1,
  "manualPerSite": 1.2,
  "aiReview": 0.25,
  "aiPerFinding": 0.5,
  "aiDraftMinutes": 4
 },
 "rules": {
  "weeksPassenger": 8,
  "weeksFreight": 5,
  "loopStation": "Remagen",
  "loopLength": 690,
  "longLoopStation": "Koblenz-Lützel",
  "longLoopLength": 750,
  "longLoopPlus": 6,
  "plusDetourA": 14,
  "plusBusA": 25,
  "plusSingle": 6,
  "plusNight": 8,
  "minHeadway": 3,
  "headwayShift": 4
 },
 "sites": [
  {
   "key": "A",
   "label": "Gleiserneuerung",
   "kind": "closed",
   "from": "Neuwied",
   "to": "Koblenz-Ehrenbreitstein",
   "start": "2027-02-15",
   "end": "2027-03-07",
   "stops": [
    "Neuwied",
    "Engers",
    "Bendorf",
    "Vallendar",
    "Koblenz-Ehrenbreitstein"
   ],
   "km": [
    104,
    116
   ]
  },
  {
   "key": "B",
   "label": "Brückenarbeiten",
   "kind": "single",
   "from": "Oberlahnstein",
   "to": "Kaub",
   "start": "2027-03-01",
   "end": "2027-03-28",
   "crossing": "St. Goarshausen",
   "km": [
    126,
    155
   ]
  },
  {
   "key": "C",
   "label": "Oberleitungsarbeiten",
   "kind": "night",
   "from": "Lorch",
   "to": "Rüdesheim",
   "start": "2027-03-15",
   "end": "2027-03-28",
   "nightFrom": "22:00",
   "nightTo": "05:00",
   "crossing": "Assmannshausen",
   "km": [
    161,
    172
   ]
  }
 ],
 "evus": {
  "kranich": "Kranich Cargo",
  "nordlicht": "Nordlicht Rail",
  "basalt": "Basalt Rail",
  "chemtrans": "Chemtrans Schiene",
  "stahlweg": "Stahlweg Logistik",
  "kiesel": "Rheinkiesel Bahn",
  "regio": "Rheinsteig Regio"
 },
 "trains": [
  {
   "kind": "sgv",
   "cargo": "Energie",
   "evu": "kiesel",
   "from": "Duisburg",
   "to": "Mannheim",
   "dep": "03:05",
   "arr": "08:26",
   "length": 560,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 150,
   "atLorch": "06:40",
   "received": 9,
   "key": "t001",
   "periodTo": "2027-04-30"
  },
  {
   "kind": "sgv",
   "cargo": "Container",
   "evu": "nordlicht",
   "from": "Duisburg",
   "to": "Mannheim",
   "dep": "09:43",
   "arr": "14:45",
   "length": 740,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 150,
   "atLorch": "13:18",
   "received": 42,
   "key": "t002"
  },
  {
   "kind": "sgv",
   "cargo": "Chemie",
   "evu": "basalt",
   "from": "Duisburg",
   "to": "Mannheim",
   "dep": "04:20",
   "arr": "09:06",
   "length": 500,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 150,
   "atLorch": "07:55",
   "received": 114,
   "key": "t003"
  },
  {
   "kind": "sgv",
   "cargo": "Chemie",
   "evu": "chemtrans",
   "from": "Duisburg",
   "to": "Mannheim",
   "dep": "10:19",
   "arr": "15:28",
   "length": 600,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 150,
   "atLorch": "13:54",
   "received": 8,
   "key": "t004"
  },
  {
   "kind": "sgv",
   "cargo": "Metall",
   "evu": "basalt",
   "from": "Duisburg",
   "to": "Mannheim",
   "dep": "10:56",
   "arr": "16:13",
   "length": 720,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 150,
   "atLorch": "14:31",
   "received": 97,
   "key": "t005"
  },
  {
   "kind": "sgv",
   "cargo": "Metall",
   "evu": "basalt",
   "from": "Duisburg",
   "to": "Mannheim",
   "dep": "11:53",
   "arr": "17:08",
   "length": 560,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 150,
   "atLorch": "15:28",
   "received": 68,
   "key": "t006"
  },
  {
   "kind": "sgv",
   "cargo": "Metall",
   "evu": "basalt",
   "from": "Duisburg",
   "to": "Mannheim",
   "dep": "11:16",
   "arr": "16:14",
   "length": 480,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 150,
   "atLorch": "14:51",
   "received": 26,
   "key": "t007"
  },
  {
   "kind": "sgv",
   "cargo": "Metall",
   "evu": "stahlweg",
   "from": "Duisburg",
   "to": "Mannheim",
   "dep": "16:04",
   "arr": "21:06",
   "length": 540,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 150,
   "atLorch": "19:39",
   "received": 103,
   "key": "t008"
  },
  {
   "kind": "sgv",
   "cargo": "Chemie",
   "evu": "chemtrans",
   "from": "Duisburg",
   "to": "Mannheim",
   "dep": "10:38",
   "arr": "15:58",
   "length": 560,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 150,
   "atLorch": "14:13",
   "received": 107,
   "key": "t009"
  },
  {
   "kind": "sgv",
   "cargo": "Metall",
   "evu": "basalt",
   "from": "Duisburg",
   "to": "Mannheim",
   "dep": "08:07",
   "arr": "13:23",
   "length": 500,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 150,
   "atLorch": "11:42",
   "received": 77,
   "key": "t010"
  },
  {
   "kind": "sgv",
   "cargo": "Energie",
   "evu": "nordlicht",
   "from": "Duisburg",
   "to": "Mannheim",
   "dep": "04:56",
   "arr": "09:55",
   "length": 440,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 150,
   "atLorch": "08:31",
   "received": 18,
   "key": "t011"
  },
  {
   "kind": "sgv",
   "cargo": "Energie",
   "evu": "kiesel",
   "from": "Duisburg",
   "to": "Mannheim",
   "dep": "13:11",
   "arr": "18:10",
   "length": 520,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 150,
   "atLorch": "16:46",
   "received": 85,
   "key": "t012"
  },
  {
   "kind": "sgv",
   "cargo": "Container",
   "evu": "kranich",
   "from": "Duisburg",
   "to": "Mannheim",
   "dep": "10:01",
   "arr": "15:03",
   "length": 660,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 150,
   "atLorch": "13:36",
   "received": 43,
   "key": "t013"
  },
  {
   "kind": "sgv",
   "cargo": "Chemie",
   "evu": "basalt",
   "from": "Duisburg",
   "to": "Mannheim",
   "dep": "18:56",
   "arr": "00:05",
   "length": 460,
   "route": [
    "A",
    "B",
    "C"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 150,
   "atLorch": "22:31",
   "received": 109,
   "key": "t014"
  },
  {
   "kind": "sgv",
   "cargo": "Container",
   "evu": "nordlicht",
   "from": "Duisburg",
   "to": "Mannheim",
   "dep": "05:54",
   "arr": "11:01",
   "length": 580,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 150,
   "atLorch": "09:29",
   "received": 104,
   "key": "t015"
  },
  {
   "kind": "sgv",
   "cargo": "Energie",
   "evu": "nordlicht",
   "from": "Duisburg",
   "to": "Mannheim",
   "dep": "09:04",
   "arr": "14:26",
   "length": 620,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 150,
   "atLorch": "12:39",
   "received": 94,
   "key": "t016"
  },
  {
   "kind": "sgv",
   "cargo": "Chemie",
   "evu": "chemtrans",
   "from": "Duisburg",
   "to": "Mannheim",
   "dep": "15:44",
   "arr": "20:52",
   "length": 640,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 150,
   "atLorch": "19:19",
   "received": 31,
   "key": "t017"
  },
  {
   "kind": "sgv",
   "cargo": "Container",
   "evu": "kranich",
   "from": "Duisburg",
   "to": "Mannheim",
   "dep": "01:09",
   "arr": "06:04",
   "length": 560,
   "route": [
    "A",
    "B",
    "C"
   ],
   "recorded": [
    "A",
    "B",
    "C"
   ],
   "toMerge": 150,
   "atLorch": "04:44",
   "received": 102,
   "key": "t018"
  },
  {
   "kind": "sgv",
   "cargo": "Metall",
   "evu": "stahlweg",
   "from": "Köln",
   "to": "Ludwigshafen",
   "dep": "08:43",
   "arr": "12:47",
   "length": 500,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 95,
   "atLorch": "11:23",
   "received": 80,
   "key": "t019"
  },
  {
   "kind": "sgv",
   "cargo": "Metall",
   "evu": "basalt",
   "from": "Köln",
   "to": "Ludwigshafen",
   "dep": "19:12",
   "arr": "23:02",
   "length": 620,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 95,
   "atLorch": "21:52",
   "received": 83,
   "key": "t020"
  },
  {
   "kind": "sgv",
   "cargo": "Container",
   "evu": "kranich",
   "from": "Köln",
   "to": "Ludwigshafen",
   "dep": "18:15",
   "arr": "22:06",
   "length": 420,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 95,
   "atLorch": "20:55",
   "received": 19,
   "key": "t021"
  },
  {
   "kind": "sgv",
   "cargo": "Chemie",
   "evu": "basalt",
   "from": "Köln",
   "to": "Ludwigshafen",
   "dep": "12:29",
   "arr": "16:49",
   "length": 500,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 95,
   "atLorch": "15:09",
   "received": 82,
   "key": "t022"
  },
  {
   "kind": "sgv",
   "cargo": "Metall",
   "evu": "basalt",
   "from": "Köln",
   "to": "Ludwigshafen",
   "dep": "23:35",
   "arr": "03:48",
   "length": 640,
   "route": [
    "A",
    "B",
    "C"
   ],
   "recorded": [
    "A",
    "B",
    "C"
   ],
   "toMerge": 95,
   "atLorch": "02:15",
   "received": 92,
   "key": "t023"
  },
  {
   "kind": "sgv",
   "cargo": "Chemie",
   "evu": "chemtrans",
   "from": "Köln",
   "to": "Ludwigshafen",
   "dep": "15:41",
   "arr": "19:31",
   "length": 500,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 95,
   "atLorch": "18:21",
   "received": 101,
   "key": "t024"
  },
  {
   "kind": "sgv",
   "cargo": "Metall",
   "evu": "stahlweg",
   "from": "Köln",
   "to": "Ludwigshafen",
   "dep": "06:29",
   "arr": "10:40",
   "length": 580,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 95,
   "atLorch": "09:09",
   "received": 87,
   "key": "t025"
  },
  {
   "kind": "sgv",
   "cargo": "Container",
   "evu": "nordlicht",
   "from": "Köln",
   "to": "Ludwigshafen",
   "dep": "00:30",
   "arr": "04:39",
   "length": 500,
   "route": [
    "A",
    "B",
    "C"
   ],
   "recorded": [
    "A",
    "B",
    "C"
   ],
   "toMerge": 95,
   "atLorch": "03:10",
   "received": 11,
   "key": "t026"
  },
  {
   "kind": "sgv",
   "cargo": "Chemie",
   "evu": "chemtrans",
   "from": "Köln",
   "to": "Ludwigshafen",
   "dep": "18:34",
   "arr": "22:24",
   "length": 420,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 95,
   "atLorch": "21:14",
   "received": 70,
   "key": "t027"
  },
  {
   "kind": "sgv",
   "cargo": "Energie",
   "evu": "nordlicht",
   "from": "Köln",
   "to": "Ludwigshafen",
   "dep": "17:18",
   "arr": "21:45",
   "length": 460,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 95,
   "atLorch": "19:58",
   "received": 29,
   "key": "t028"
  },
  {
   "kind": "sgv",
   "cargo": "Chemie",
   "evu": "chemtrans",
   "from": "Köln",
   "to": "Ludwigshafen",
   "dep": "17:37",
   "arr": "21:39",
   "length": 560,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 95,
   "atLorch": "20:17",
   "received": 63,
   "key": "t029"
  },
  {
   "kind": "sgv",
   "cargo": "Chemie",
   "evu": "chemtrans",
   "from": "Köln",
   "to": "Ludwigshafen",
   "dep": "07:46",
   "arr": "12:08",
   "length": 600,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 95,
   "atLorch": "10:26",
   "received": 21,
   "key": "t030"
  },
  {
   "kind": "sgv",
   "cargo": "Chemie",
   "evu": "basalt",
   "from": "Köln",
   "to": "Ludwigshafen",
   "dep": "18:53",
   "arr": "23:06",
   "length": 660,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 95,
   "atLorch": "21:33",
   "received": 110,
   "key": "t031"
  },
  {
   "kind": "sgv",
   "cargo": "Chemie",
   "evu": "chemtrans",
   "from": "Köln",
   "to": "Ludwigshafen",
   "dep": "19:32",
   "arr": "23:28",
   "length": 420,
   "route": [
    "A",
    "B",
    "C"
   ],
   "recorded": [
    "A",
    "B",
    "C"
   ],
   "toMerge": 95,
   "atLorch": "22:12",
   "received": 46,
   "key": "t032"
  },
  {
   "kind": "sgv",
   "cargo": "Metall",
   "evu": "stahlweg",
   "from": "Köln",
   "to": "Ludwigshafen",
   "dep": "13:08",
   "arr": "17:15",
   "length": 680,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 95,
   "atLorch": "15:48",
   "received": 116,
   "key": "t033"
  },
  {
   "kind": "sgv",
   "cargo": "Energie",
   "evu": "kiesel",
   "from": "Köln",
   "to": "Ludwigshafen",
   "dep": "00:48",
   "arr": "04:56",
   "length": 660,
   "route": [
    "A",
    "B",
    "C"
   ],
   "recorded": [
    "A",
    "B",
    "C"
   ],
   "toMerge": 95,
   "atLorch": "03:28",
   "received": 4,
   "key": "t034"
  },
  {
   "kind": "sgv",
   "cargo": "Metall",
   "evu": "stahlweg",
   "from": "Köln",
   "to": "Ludwigshafen",
   "dep": "14:46",
   "arr": "19:06",
   "length": 620,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 95,
   "atLorch": "17:26",
   "received": 62,
   "key": "t035"
  },
  {
   "kind": "sgv",
   "cargo": "Energie",
   "evu": "kiesel",
   "from": "Köln",
   "to": "Ludwigshafen",
   "dep": "03:41",
   "arr": "07:35",
   "length": 440,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 95,
   "atLorch": "06:21",
   "received": 37,
   "key": "t036"
  },
  {
   "kind": "sgv",
   "cargo": "Metall",
   "evu": "stahlweg",
   "from": "Köln",
   "to": "Ludwigshafen",
   "dep": "05:33",
   "arr": "09:55",
   "length": 480,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 95,
   "atLorch": "08:13",
   "received": 91,
   "key": "t037"
  },
  {
   "kind": "sgv",
   "cargo": "Metall",
   "evu": "stahlweg",
   "from": "Köln",
   "to": "Ludwigshafen",
   "dep": "03:04",
   "arr": "06:59",
   "length": 440,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 95,
   "atLorch": "05:44",
   "received": 106,
   "key": "t038"
  },
  {
   "kind": "sgv",
   "cargo": "Chemie",
   "evu": "basalt",
   "from": "Duisburg",
   "to": "Basel",
   "dep": "14:26",
   "arr": "19:13",
   "length": 560,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 150,
   "atLorch": "18:01",
   "received": 111,
   "key": "t039"
  },
  {
   "kind": "sgv",
   "cargo": "Container",
   "evu": "kiesel",
   "from": "Duisburg",
   "to": "Basel",
   "dep": "09:24",
   "arr": "14:36",
   "length": 520,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 150,
   "atLorch": "12:59",
   "received": 90,
   "key": "t040"
  },
  {
   "kind": "sgv",
   "cargo": "Energie",
   "evu": "kiesel",
   "from": "Duisburg",
   "to": "Basel",
   "dep": "13:29",
   "arr": "18:21",
   "length": 480,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 150,
   "atLorch": "17:04",
   "received": 65,
   "key": "t041"
  },
  {
   "kind": "sgv",
   "cargo": "Metall",
   "evu": "stahlweg",
   "from": "Duisburg",
   "to": "Basel",
   "dep": "22:01",
   "arr": "03:25",
   "length": 540,
   "route": [
    "A",
    "B",
    "C"
   ],
   "recorded": [
    "A",
    "B",
    "C"
   ],
   "toMerge": 150,
   "atLorch": "01:36",
   "received": 69,
   "key": "t042"
  },
  {
   "kind": "sgv",
   "cargo": "Chemie",
   "evu": "basalt",
   "from": "Duisburg",
   "to": "Basel",
   "dep": "15:04",
   "arr": "20:00",
   "length": 600,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 150,
   "atLorch": "18:39",
   "received": 22,
   "key": "t043"
  },
  {
   "kind": "sgv",
   "cargo": "Container",
   "evu": "nordlicht",
   "from": "Duisburg",
   "to": "Basel",
   "dep": "04:01",
   "arr": "09:09",
   "length": 460,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 150,
   "atLorch": "07:36",
   "received": 81,
   "key": "t044"
  },
  {
   "kind": "sgv",
   "cargo": "Metall",
   "evu": "stahlweg",
   "from": "Duisburg",
   "to": "Basel",
   "dep": "00:13",
   "arr": "05:07",
   "length": 620,
   "route": [
    "A",
    "B",
    "C"
   ],
   "recorded": [
    "A",
    "B",
    "C"
   ],
   "toMerge": 150,
   "atLorch": "03:48",
   "received": 28,
   "key": "t045"
  },
  {
   "kind": "sgv",
   "cargo": "Chemie",
   "evu": "basalt",
   "from": "Duisburg",
   "to": "Basel",
   "dep": "07:10",
   "arr": "12:22",
   "length": 660,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 150,
   "atLorch": "10:45",
   "received": 67,
   "key": "t046"
  },
  {
   "kind": "sgv",
   "cargo": "Energie",
   "evu": "kiesel",
   "from": "Duisburg",
   "to": "Basel",
   "dep": "23:17",
   "arr": "04:11",
   "length": 460,
   "route": [
    "A",
    "B",
    "C"
   ],
   "recorded": [
    "A",
    "B",
    "C"
   ],
   "toMerge": 150,
   "atLorch": "02:52",
   "received": 71,
   "key": "t047"
  },
  {
   "kind": "sgv",
   "cargo": "Chemie",
   "evu": "basalt",
   "from": "Duisburg",
   "to": "Basel",
   "dep": "01:29",
   "arr": "06:44",
   "length": 620,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 150,
   "atLorch": "05:04",
   "received": 51,
   "key": "t048"
  },
  {
   "kind": "sgv",
   "cargo": "Energie",
   "evu": "nordlicht",
   "from": "Duisburg",
   "to": "Basel",
   "dep": "05:15",
   "arr": "10:14",
   "length": 620,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 150,
   "atLorch": "08:50",
   "received": 112,
   "key": "t049"
  },
  {
   "kind": "sgv",
   "cargo": "Container",
   "evu": "nordlicht",
   "from": "Duisburg",
   "to": "Basel",
   "dep": "07:09",
   "arr": "12:01",
   "length": 520,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 150,
   "atLorch": "10:44",
   "received": 36,
   "key": "t050"
  },
  {
   "kind": "sgv",
   "cargo": "Chemie",
   "evu": "chemtrans",
   "from": "Duisburg",
   "to": "Basel",
   "dep": "22:59",
   "arr": "04:17",
   "length": 520,
   "route": [
    "A",
    "B",
    "C"
   ],
   "recorded": [
    "A",
    "B",
    "C"
   ],
   "toMerge": 150,
   "atLorch": "02:34",
   "received": 25,
   "key": "t051"
  },
  {
   "kind": "sgv",
   "cargo": "Container",
   "evu": "kranich",
   "from": "Duisburg",
   "to": "Basel",
   "dep": "19:15",
   "arr": "00:20",
   "length": 540,
   "route": [
    "A",
    "B",
    "C"
   ],
   "recorded": [
    "A",
    "B",
    "C"
   ],
   "toMerge": 150,
   "atLorch": "22:50",
   "received": 35,
   "key": "t052"
  },
  {
   "kind": "sgv",
   "cargo": "Energie",
   "evu": "kiesel",
   "from": "Duisburg",
   "to": "Basel",
   "dep": "03:43",
   "arr": "08:47",
   "length": 660,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": 150,
   "atLorch": "07:18",
   "received": 49,
   "key": "t053"
  },
  {
   "kind": "sgv",
   "cargo": "Metall",
   "evu": "stahlweg",
   "from": "Duisburg",
   "to": "Basel",
   "dep": "19:35",
   "arr": "00:23",
   "length": 620,
   "route": [
    "A",
    "B",
    "C"
   ],
   "recorded": [
    "A",
    "B",
    "C"
   ],
   "toMerge": 150,
   "atLorch": "23:10",
   "received": 41,
   "key": "t054"
  },
  {
   "kind": "sgv",
   "cargo": "Metall",
   "evu": "stahlweg",
   "from": "Duisburg",
   "to": "Basel",
   "dep": "21:42",
   "arr": "02:43",
   "length": 600,
   "route": [
    "A",
    "B",
    "C"
   ],
   "recorded": [
    "A",
    "B",
    "C"
   ],
   "toMerge": 150,
   "atLorch": "01:17",
   "received": 61,
   "key": "t055"
  },
  {
   "kind": "sgv",
   "cargo": "Metall",
   "evu": "basalt",
   "from": "Köln",
   "to": "Gießen",
   "dep": "04:20",
   "arr": "07:39",
   "length": 400,
   "route": [
    "A"
   ],
   "recorded": [
    "A"
   ],
   "toMerge": 95,
   "atLorch": null,
   "received": 98,
   "key": "t056"
  },
  {
   "kind": "sgv",
   "cargo": "Metall",
   "evu": "basalt",
   "from": "Köln",
   "to": "Gießen",
   "dep": "09:40",
   "arr": "13:20",
   "length": 460,
   "route": [
    "A"
   ],
   "recorded": [
    "A"
   ],
   "toMerge": 95,
   "atLorch": null,
   "received": 3,
   "key": "t057"
  },
  {
   "kind": "sgv",
   "cargo": "Container",
   "evu": "kiesel",
   "from": "Köln",
   "to": "Gießen",
   "dep": "01:45",
   "arr": "05:16",
   "length": 580,
   "route": [
    "A"
   ],
   "recorded": [
    "A"
   ],
   "toMerge": 95,
   "atLorch": null,
   "received": 2,
   "key": "t058"
  },
  {
   "kind": "sgv",
   "cargo": "Energie",
   "evu": "nordlicht",
   "from": "Köln",
   "to": "Gießen",
   "dep": "07:26",
   "arr": "11:14",
   "length": 540,
   "route": [
    "A"
   ],
   "recorded": [
    "A"
   ],
   "toMerge": 95,
   "atLorch": null,
   "received": 38,
   "key": "t059"
  },
  {
   "kind": "sgv",
   "cargo": "Container",
   "evu": "kiesel",
   "from": "Köln",
   "to": "Gießen",
   "dep": "14:44",
   "arr": "18:05",
   "length": 580,
   "route": [
    "A"
   ],
   "recorded": [
    "A"
   ],
   "toMerge": 95,
   "atLorch": null,
   "received": 76,
   "key": "t060"
  },
  {
   "kind": "sgv",
   "cargo": "Container",
   "evu": "nordlicht",
   "from": "Köln",
   "to": "Gießen",
   "dep": "03:22",
   "arr": "07:08",
   "length": 520,
   "route": [
    "A"
   ],
   "recorded": [
    "A"
   ],
   "toMerge": 95,
   "atLorch": null,
   "received": 45,
   "key": "t061"
  },
  {
   "kind": "sgv",
   "cargo": "Chemie",
   "evu": "basalt",
   "from": "Köln",
   "to": "Gießen",
   "dep": "02:44",
   "arr": "05:54",
   "length": 540,
   "route": [
    "A"
   ],
   "recorded": [
    "A"
   ],
   "toMerge": 95,
   "atLorch": null,
   "received": 93,
   "key": "t062"
  },
  {
   "kind": "sgv",
   "cargo": "Chemie",
   "evu": "chemtrans",
   "from": "Köln",
   "to": "Gießen",
   "dep": "13:47",
   "arr": "17:31",
   "length": 580,
   "route": [
    "A"
   ],
   "recorded": [
    "A"
   ],
   "toMerge": 95,
   "atLorch": null,
   "received": 24,
   "key": "t063"
  },
  {
   "kind": "sgv",
   "cargo": "Energie",
   "evu": "kiesel",
   "from": "Köln",
   "to": "Gießen",
   "dep": "16:19",
   "arr": "19:34",
   "length": 400,
   "route": [
    "A"
   ],
   "recorded": [
    "A"
   ],
   "toMerge": 95,
   "atLorch": null,
   "received": 54,
   "key": "t064"
  },
  {
   "kind": "sgv",
   "cargo": "Energie",
   "evu": "nordlicht",
   "from": "Köln",
   "to": "Gießen",
   "dep": "09:20",
   "arr": "12:50",
   "length": 460,
   "route": [
    "A"
   ],
   "recorded": [
    "A"
   ],
   "toMerge": 95,
   "atLorch": null,
   "received": 1,
   "key": "t065"
  },
  {
   "kind": "sgv",
   "cargo": "Metall",
   "evu": "stahlweg",
   "from": "Köln",
   "to": "Gießen",
   "dep": "17:55",
   "arr": "21:15",
   "length": 660,
   "route": [
    "A"
   ],
   "recorded": [
    "A"
   ],
   "toMerge": 95,
   "atLorch": null,
   "received": 86,
   "key": "t066"
  },
  {
   "kind": "sgv",
   "cargo": "Container",
   "evu": "nordlicht",
   "from": "Köln",
   "to": "Gießen",
   "dep": "01:06",
   "arr": "04:34",
   "length": 540,
   "route": [
    "A"
   ],
   "recorded": [
    "A"
   ],
   "toMerge": 95,
   "atLorch": null,
   "received": 40,
   "key": "t067"
  },
  {
   "kind": "sgv",
   "cargo": "Container",
   "evu": "nordlicht",
   "from": "Köln",
   "to": "Gießen",
   "dep": "13:28",
   "arr": "16:40",
   "length": 580,
   "route": [
    "A"
   ],
   "recorded": [
    "A"
   ],
   "toMerge": 95,
   "atLorch": null,
   "received": 33,
   "key": "t068"
  },
  {
   "kind": "sgv",
   "cargo": "Container",
   "evu": "nordlicht",
   "from": "Köln",
   "to": "Gießen",
   "dep": "07:08",
   "arr": "10:53",
   "length": 540,
   "route": [
    "A"
   ],
   "recorded": [
    "A"
   ],
   "toMerge": 95,
   "atLorch": null,
   "received": 79,
   "key": "t069"
  },
  {
   "kind": "sgv",
   "cargo": "Metall",
   "evu": "stahlweg",
   "from": "Köln",
   "to": "Gießen",
   "dep": "23:16",
   "arr": "03:02",
   "length": 520,
   "route": [
    "A"
   ],
   "recorded": [
    "A"
   ],
   "toMerge": 95,
   "atLorch": null,
   "received": 113,
   "key": "t070"
  },
  {
   "kind": "sgv",
   "cargo": "Chemie",
   "evu": "basalt",
   "from": "Gießen",
   "to": "Mainz",
   "dep": "16:27",
   "arr": "20:03",
   "length": 560,
   "route": [
    "B"
   ],
   "recorded": [
    "B"
   ],
   "toMerge": null,
   "atLorch": "18:17",
   "received": 27,
   "key": "t071"
  },
  {
   "kind": "sgv",
   "cargo": "Metall",
   "evu": "stahlweg",
   "from": "Gießen",
   "to": "Mainz",
   "dep": "22:18",
   "arr": "01:44",
   "length": 500,
   "route": [
    "B",
    "C"
   ],
   "recorded": [
    "B",
    "C"
   ],
   "toMerge": null,
   "atLorch": "00:08",
   "received": 99,
   "key": "t072"
  },
  {
   "kind": "sgv",
   "cargo": "Container",
   "evu": "kranich",
   "from": "Gießen",
   "to": "Mainz",
   "dep": "06:00",
   "arr": "09:31",
   "length": 460,
   "route": [
    "B"
   ],
   "recorded": [
    "B"
   ],
   "toMerge": null,
   "atLorch": "07:50",
   "received": 20,
   "key": "t073"
  },
  {
   "kind": "sgv",
   "cargo": "Energie",
   "evu": "nordlicht",
   "from": "Gießen",
   "to": "Mainz",
   "dep": "02:59",
   "arr": "06:21",
   "length": 520,
   "route": [
    "B",
    "C"
   ],
   "recorded": [
    "B",
    "C"
   ],
   "toMerge": null,
   "atLorch": "04:49",
   "received": 84,
   "key": "t074"
  },
  {
   "kind": "sgv",
   "cargo": "Container",
   "evu": "nordlicht",
   "from": "Gießen",
   "to": "Mainz",
   "dep": "23:17",
   "arr": "02:31",
   "length": 600,
   "route": [
    "B",
    "C"
   ],
   "recorded": [
    "B",
    "C"
   ],
   "toMerge": null,
   "atLorch": "01:07",
   "received": 17,
   "key": "t075"
  },
  {
   "kind": "sgv",
   "cargo": "Container",
   "evu": "nordlicht",
   "from": "Gießen",
   "to": "Mainz",
   "dep": "10:53",
   "arr": "13:57",
   "length": 640,
   "route": [
    "B"
   ],
   "recorded": [
    "B"
   ],
   "toMerge": null,
   "atLorch": "12:43",
   "received": 58,
   "key": "t076"
  },
  {
   "kind": "sgv",
   "cargo": "Container",
   "evu": "nordlicht",
   "from": "Gießen",
   "to": "Mainz",
   "dep": "01:29",
   "arr": "04:59",
   "length": 620,
   "route": [
    "B",
    "C"
   ],
   "recorded": [
    "B",
    "C"
   ],
   "toMerge": null,
   "atLorch": "03:19",
   "received": 56,
   "key": "t077"
  },
  {
   "kind": "sgv",
   "cargo": "Container",
   "evu": "nordlicht",
   "from": "Gießen",
   "to": "Mainz",
   "dep": "07:42",
   "arr": "11:08",
   "length": 660,
   "route": [
    "B"
   ],
   "recorded": [
    "B"
   ],
   "toMerge": null,
   "atLorch": "09:32",
   "received": 75,
   "key": "t078"
  },
  {
   "kind": "sgv",
   "cargo": "Container",
   "evu": "kranich",
   "from": "Gießen",
   "to": "Mainz",
   "dep": "05:40",
   "arr": "08:40",
   "length": 400,
   "route": [
    "B"
   ],
   "recorded": [
    "B"
   ],
   "toMerge": null,
   "atLorch": "07:30",
   "received": 108,
   "key": "t079"
  },
  {
   "kind": "sgv",
   "cargo": "Metall",
   "evu": "stahlweg",
   "from": "Gießen",
   "to": "Mainz",
   "dep": "13:50",
   "arr": "17:01",
   "length": 600,
   "route": [
    "B"
   ],
   "recorded": [
    "B"
   ],
   "toMerge": null,
   "atLorch": "15:40",
   "received": 13,
   "key": "t080"
  },
  {
   "kind": "sgv",
   "cargo": "Chemie",
   "evu": "chemtrans",
   "from": "Gießen",
   "to": "Mainz",
   "dep": "02:53",
   "arr": "06:14",
   "length": 480,
   "route": [
    "B",
    "C"
   ],
   "recorded": [
    "B",
    "C"
   ],
   "toMerge": null,
   "atLorch": "04:43",
   "received": 47,
   "key": "t081"
  },
  {
   "kind": "sgv",
   "cargo": "Container",
   "evu": "kranich",
   "from": "Gießen",
   "to": "Mainz",
   "dep": "21:01",
   "arr": "00:31",
   "length": 660,
   "route": [
    "B",
    "C"
   ],
   "recorded": [
    "B",
    "C"
   ],
   "toMerge": null,
   "atLorch": "22:51",
   "received": 64,
   "key": "t082"
  },
  {
   "kind": "sgv",
   "cargo": "Energie",
   "evu": "kiesel",
   "from": "Gießen",
   "to": "Mainz",
   "dep": "12:54",
   "arr": "16:07",
   "length": 560,
   "route": [
    "B"
   ],
   "recorded": [
    "B"
   ],
   "toMerge": null,
   "atLorch": "14:44",
   "received": 78,
   "key": "t083"
  },
  {
   "kind": "sgv",
   "cargo": "Chemie",
   "evu": "chemtrans",
   "from": "Gießen",
   "to": "Mainz",
   "dep": "03:32",
   "arr": "07:10",
   "length": 680,
   "route": [
    "B"
   ],
   "recorded": [
    "B"
   ],
   "toMerge": null,
   "atLorch": "05:22",
   "received": 55,
   "key": "t084"
  },
  {
   "kind": "sgv",
   "cargo": "Energie",
   "evu": "nordlicht",
   "from": "Gießen",
   "to": "Mainz",
   "dep": "21:09",
   "arr": "00:31",
   "length": 540,
   "route": [
    "B",
    "C"
   ],
   "recorded": [
    "B",
    "C"
   ],
   "toMerge": null,
   "atLorch": "22:59",
   "received": 12,
   "key": "t085"
  },
  {
   "kind": "sgv",
   "cargo": "Chemie",
   "evu": "basalt",
   "from": "Gießen",
   "to": "Mainz",
   "dep": "16:52",
   "arr": "20:10",
   "length": 540,
   "route": [
    "B"
   ],
   "recorded": [
    "B"
   ],
   "toMerge": null,
   "atLorch": "18:42",
   "received": 60,
   "key": "t086"
  },
  {
   "kind": "sgv",
   "cargo": "Energie",
   "evu": "nordlicht",
   "from": "Gießen",
   "to": "Mainz",
   "dep": "02:41",
   "arr": "06:00",
   "length": 460,
   "route": [
    "B",
    "C"
   ],
   "recorded": [
    "B",
    "C"
   ],
   "toMerge": null,
   "atLorch": "04:31",
   "received": 34,
   "key": "t087"
  },
  {
   "kind": "sgv",
   "cargo": "Energie",
   "evu": "nordlicht",
   "from": "Gießen",
   "to": "Mainz",
   "dep": "10:53",
   "arr": "14:03",
   "length": 460,
   "route": [
    "B"
   ],
   "recorded": [
    "B"
   ],
   "toMerge": null,
   "atLorch": "12:43",
   "received": 30,
   "key": "t088"
  },
  {
   "kind": "sgv",
   "cargo": "Chemie",
   "evu": "chemtrans",
   "from": "Gießen",
   "to": "Mainz",
   "dep": "05:19",
   "arr": "08:51",
   "length": 620,
   "route": [
    "B"
   ],
   "recorded": [
    "B"
   ],
   "toMerge": null,
   "atLorch": "07:09",
   "received": 32,
   "key": "t089"
  },
  {
   "kind": "sgv",
   "cargo": "Energie",
   "evu": "kiesel",
   "from": "Gießen",
   "to": "Mainz",
   "dep": "05:30",
   "arr": "08:57",
   "length": 400,
   "route": [
    "B"
   ],
   "recorded": [
    "B"
   ],
   "toMerge": null,
   "atLorch": "07:20",
   "received": 95,
   "key": "t090"
  },
  {
   "kind": "spnv",
   "cargo": null,
   "evu": "regio",
   "from": "Neuwied",
   "to": "Wiesbaden",
   "dep": "05:10",
   "arr": "07:10",
   "length": 70,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": null,
   "atLorch": "06:35",
   "received": 89,
   "key": "t091",
   "busStops": {
    "A": [
     "Neuwied",
     "Engers",
     "Vallendar",
     "Koblenz-Ehrenbreitstein"
    ]
   }
  },
  {
   "kind": "spnv",
   "cargo": null,
   "evu": "regio",
   "from": "Neuwied",
   "to": "Wiesbaden",
   "dep": "06:22",
   "arr": "08:22",
   "length": 70,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": null,
   "atLorch": "07:47",
   "received": 6,
   "key": "t092",
   "busStops": {
    "A": [
     "Neuwied",
     "Engers",
     "Vallendar",
     "Koblenz-Ehrenbreitstein"
    ]
   }
  },
  {
   "kind": "spnv",
   "cargo": null,
   "evu": "regio",
   "from": "Neuwied",
   "to": "Wiesbaden",
   "dep": "07:34",
   "arr": "09:34",
   "length": 70,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": null,
   "atLorch": "08:59",
   "received": 66,
   "key": "t093"
  },
  {
   "kind": "spnv",
   "cargo": null,
   "evu": "regio",
   "from": "Neuwied",
   "to": "Wiesbaden",
   "dep": "08:46",
   "arr": "10:46",
   "length": 70,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": null,
   "atLorch": "10:11",
   "received": 73,
   "key": "t094"
  },
  {
   "kind": "spnv",
   "cargo": null,
   "evu": "regio",
   "from": "Neuwied",
   "to": "Wiesbaden",
   "dep": "09:58",
   "arr": "11:58",
   "length": 70,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": null,
   "atLorch": "11:23",
   "received": 39,
   "key": "t095"
  },
  {
   "kind": "spnv",
   "cargo": null,
   "evu": "regio",
   "from": "Neuwied",
   "to": "Wiesbaden",
   "dep": "11:10",
   "arr": "13:10",
   "length": 70,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": null,
   "atLorch": "12:35",
   "received": 105,
   "key": "t096"
  },
  {
   "kind": "spnv",
   "cargo": null,
   "evu": "regio",
   "from": "Neuwied",
   "to": "Wiesbaden",
   "dep": "12:22",
   "arr": "14:22",
   "length": 70,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": null,
   "atLorch": "13:47",
   "received": 23,
   "key": "t097"
  },
  {
   "kind": "spnv",
   "cargo": null,
   "evu": "regio",
   "from": "Neuwied",
   "to": "Wiesbaden",
   "dep": "13:34",
   "arr": "15:34",
   "length": 70,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": null,
   "atLorch": "14:59",
   "received": 7,
   "key": "t098"
  },
  {
   "kind": "spnv",
   "cargo": null,
   "evu": "regio",
   "from": "Neuwied",
   "to": "Wiesbaden",
   "dep": "14:46",
   "arr": "16:46",
   "length": 70,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": null,
   "atLorch": "16:11",
   "received": 16,
   "key": "t099"
  },
  {
   "kind": "spnv",
   "cargo": null,
   "evu": "regio",
   "from": "Neuwied",
   "to": "Wiesbaden",
   "dep": "15:58",
   "arr": "17:58",
   "length": 70,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": null,
   "atLorch": "17:23",
   "received": 48,
   "key": "t100"
  },
  {
   "kind": "spnv",
   "cargo": null,
   "evu": "regio",
   "from": "Neuwied",
   "to": "Wiesbaden",
   "dep": "17:10",
   "arr": "19:10",
   "length": 70,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": null,
   "atLorch": "18:35",
   "received": 57,
   "key": "t101"
  },
  {
   "kind": "spnv",
   "cargo": null,
   "evu": "regio",
   "from": "Neuwied",
   "to": "Wiesbaden",
   "dep": "18:22",
   "arr": "20:22",
   "length": 70,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": null,
   "atLorch": "19:47",
   "received": 72,
   "key": "t102"
  },
  {
   "kind": "spnv",
   "cargo": null,
   "evu": "regio",
   "from": "Neuwied",
   "to": "Wiesbaden",
   "dep": "19:34",
   "arr": "21:34",
   "length": 70,
   "route": [
    "A",
    "B"
   ],
   "recorded": [
    "A",
    "B"
   ],
   "toMerge": null,
   "atLorch": "20:59",
   "received": 74,
   "key": "t103"
  },
  {
   "kind": "spnv",
   "cargo": null,
   "evu": "regio",
   "from": "Neuwied",
   "to": "Wiesbaden",
   "dep": "20:46",
   "arr": "22:46",
   "length": 70,
   "route": [
    "A",
    "B",
    "C"
   ],
   "recorded": [
    "A",
    "B",
    "C"
   ],
   "toMerge": null,
   "atLorch": "22:11",
   "received": 5,
   "key": "t104"
  },
  {
   "kind": "spnv",
   "cargo": null,
   "evu": "regio",
   "from": "Neuwied",
   "to": "Wiesbaden",
   "dep": "21:58",
   "arr": "23:58",
   "length": 70,
   "route": [
    "A",
    "B",
    "C"
   ],
   "recorded": [
    "A",
    "B",
    "C"
   ],
   "toMerge": null,
   "atLorch": "23:23",
   "received": 96,
   "key": "t105"
  },
  {
   "kind": "spnv",
   "cargo": null,
   "evu": "regio",
   "from": "Neuwied",
   "to": "Wiesbaden",
   "dep": "23:10",
   "arr": "01:10",
   "length": 70,
   "route": [
    "A",
    "B",
    "C"
   ],
   "recorded": [
    "A",
    "B",
    "C"
   ],
   "toMerge": null,
   "atLorch": "00:35",
   "received": 88,
   "key": "t106"
  },
  {
   "kind": "spnv",
   "cargo": null,
   "evu": "regio",
   "from": "Oberlahnstein",
   "to": "Wiesbaden",
   "dep": "05:35",
   "arr": "07:05",
   "length": 70,
   "route": [
    "B"
   ],
   "recorded": [
    "B"
   ],
   "toMerge": null,
   "atLorch": "06:30",
   "received": 52,
   "key": "t107"
  },
  {
   "kind": "spnv",
   "cargo": null,
   "evu": "regio",
   "from": "Oberlahnstein",
   "to": "Wiesbaden",
   "dep": "06:58",
   "arr": "08:28",
   "length": 70,
   "route": [
    "B"
   ],
   "recorded": [
    "B"
   ],
   "toMerge": null,
   "atLorch": "07:53",
   "received": 10,
   "key": "t108"
  },
  {
   "kind": "spnv",
   "cargo": null,
   "evu": "regio",
   "from": "Oberlahnstein",
   "to": "Wiesbaden",
   "dep": "08:21",
   "arr": "09:51",
   "length": 70,
   "route": [
    "B"
   ],
   "recorded": [
    "B"
   ],
   "toMerge": null,
   "atLorch": "09:16",
   "received": 50,
   "key": "t109"
  },
  {
   "kind": "spnv",
   "cargo": null,
   "evu": "regio",
   "from": "Oberlahnstein",
   "to": "Wiesbaden",
   "dep": "09:44",
   "arr": "11:14",
   "length": 70,
   "route": [
    "B"
   ],
   "recorded": [
    "B"
   ],
   "toMerge": null,
   "atLorch": "10:39",
   "received": 118,
   "key": "t110"
  },
  {
   "kind": "spnv",
   "cargo": null,
   "evu": "regio",
   "from": "Oberlahnstein",
   "to": "Wiesbaden",
   "dep": "11:07",
   "arr": "12:37",
   "length": 70,
   "route": [
    "B"
   ],
   "recorded": [
    "B"
   ],
   "toMerge": null,
   "atLorch": "12:02",
   "received": 100,
   "key": "t111"
  },
  {
   "kind": "spnv",
   "cargo": null,
   "evu": "regio",
   "from": "Oberlahnstein",
   "to": "Wiesbaden",
   "dep": "12:30",
   "arr": "14:00",
   "length": 70,
   "route": [
    "B"
   ],
   "recorded": [
    "B"
   ],
   "toMerge": null,
   "atLorch": "13:25",
   "received": 15,
   "key": "t112"
  },
  {
   "kind": "spnv",
   "cargo": null,
   "evu": "regio",
   "from": "Oberlahnstein",
   "to": "Wiesbaden",
   "dep": "13:53",
   "arr": "15:23",
   "length": 70,
   "route": [
    "B"
   ],
   "recorded": [
    "B"
   ],
   "toMerge": null,
   "atLorch": "14:48",
   "received": 120,
   "key": "t113"
  },
  {
   "kind": "spnv",
   "cargo": null,
   "evu": "regio",
   "from": "Oberlahnstein",
   "to": "Wiesbaden",
   "dep": "15:17",
   "arr": "16:47",
   "length": 70,
   "route": [
    "B"
   ],
   "recorded": [
    "B"
   ],
   "toMerge": null,
   "atLorch": "16:12",
   "received": 117,
   "key": "t114"
  },
  {
   "kind": "spnv",
   "cargo": null,
   "evu": "regio",
   "from": "Oberlahnstein",
   "to": "Wiesbaden",
   "dep": "16:40",
   "arr": "18:10",
   "length": 70,
   "route": [
    "B"
   ],
   "recorded": [
    "B"
   ],
   "toMerge": null,
   "atLorch": "17:35",
   "received": 14,
   "key": "t115"
  },
  {
   "kind": "spnv",
   "cargo": null,
   "evu": "regio",
   "from": "Oberlahnstein",
   "to": "Wiesbaden",
   "dep": "18:03",
   "arr": "19:33",
   "length": 70,
   "route": [
    "B"
   ],
   "recorded": [
    "B"
   ],
   "toMerge": null,
   "atLorch": "18:58",
   "received": 59,
   "key": "t116"
  },
  {
   "kind": "spnv",
   "cargo": null,
   "evu": "regio",
   "from": "Oberlahnstein",
   "to": "Wiesbaden",
   "dep": "19:26",
   "arr": "20:56",
   "length": 70,
   "route": [
    "B"
   ],
   "recorded": [
    "B"
   ],
   "toMerge": null,
   "atLorch": "20:21",
   "received": 53,
   "key": "t117"
  },
  {
   "kind": "spnv",
   "cargo": null,
   "evu": "regio",
   "from": "Oberlahnstein",
   "to": "Wiesbaden",
   "dep": "20:49",
   "arr": "22:19",
   "length": 70,
   "route": [
    "B"
   ],
   "recorded": [
    "B"
   ],
   "toMerge": null,
   "atLorch": "21:44",
   "received": 119,
   "key": "t118"
  },
  {
   "kind": "spnv",
   "cargo": null,
   "evu": "regio",
   "from": "Oberlahnstein",
   "to": "Wiesbaden",
   "dep": "22:12",
   "arr": "23:42",
   "length": 70,
   "route": [
    "B",
    "C"
   ],
   "recorded": [
    "B",
    "C"
   ],
   "toMerge": null,
   "atLorch": "23:07",
   "received": 115,
   "key": "t119"
  },
  {
   "kind": "spnv",
   "cargo": null,
   "evu": "regio",
   "from": "Oberlahnstein",
   "to": "Wiesbaden",
   "dep": "23:35",
   "arr": "01:05",
   "length": 70,
   "route": [
    "B",
    "C"
   ],
   "recorded": [
    "B",
    "C"
   ],
   "toMerge": null,
   "atLorch": "00:30",
   "received": 44,
   "key": "t120"
  }
 ],
 "press": {
  "date": "2026-12-09",
  "url": "https://mofair.de/",
  "title": "Pressemitteilung DIE GÜTERBAHNEN und mofair, 9. Dezember 2026",
  "endJanuary": 62,
  "endFebruary": 81
 },
 "db": {
  "url": "https://www.deutschebahn.com/de/presse/pressestart_zentrales_uebersicht/DB-InfraGO-fuehrt-neue-Fahrplan-IT-nach-EU-Standard-ein-Verzoegerungen-bei-Uebermittlung-von-Baufahrplaenen-14098344",
  "title": "DB InfraGO, Pressemitteilung zur neuen Fahrplan-IT",
  "asOf": "2026-11-19",
  "regional": 94,
  "longDistance": 80,
  "freight": 33,
  "sites": 28000,
  "undertakings": 500
 },
 "deadlines": {
  "url": "https://www.dbinfrago.com/resource/blob/13960854/c2ef1baa470daf1696f4256eee5f280e/KOMBau-Einfuehrung-zu-GPE-FPE-data.pdf",
  "title": "DB InfraGO, KOMBau: Einführung zu GPE und FPE"
 }
};
