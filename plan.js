// Saisonplan-Daten. Hier ändern, wenn sich Termine verschieben (oder direkt im Kalender unter „Spiele bearbeiten“).
// Kein automatischer Import: Spielplan Stand 30.11.2026 aus deb-online.live und del-2.org; Statistik wird von Hand eingetragen.
window.PLAN = {
  asOf: '30.11.2026',
  player: {
    name: 'Yannick Schaarmann', first: 'Yannick', number: 29, position: 'Torhüter', catches: '',
    club: 'Starbulls Rosenheim', league: 'U17 (#29) · U20 DNL (#29, Backup) · DEL2 (#32, Backup)', clubLogo: 'SBR'
  },
  range: { start: '2026-09-01', end: '2027-08-31' },
  // Teams, für die Yannick spielt (Spalte 6 im Spielplan)
  cats: { U17: 'Rosenheim U17', U20: 'Rosenheim U20', DEL2: 'Rosenheim DEL2' },
  // Offizielle Spielpläne je Team (Link in der Spielkarte, wenn kein Spielbericht hinterlegt ist)
  schedules: {
    U17: 'https://deb-online.live/liga/herren/u17/?divisionId=22655',
    U20: 'https://deb-online.live/liga/herren/u20-dnl/?divisionId=22654',
    DEL2: 'https://del-2.org/spielplan/'
  },
  schedule: 'https://deb-online.live/liga/herren/u17/?divisionId=22655',

  phases: [
    { key: 'saison', from: '2026-09-01', to: '2027-04-15' },
    { key: 'urlaub', from: '2027-04-16', to: '2027-04-30' },
    { key: 'sommer', from: '2027-05-01', to: '2027-07-31' },
    { key: 'trans',  from: '2027-08-01', to: '2027-08-31', label: 'Eis-Vorbereitung' }
  ],
  ice: [],
  // Kürzel: [Name, Stadt, Badge-Text]. Logo-Datei: logos/<KÜRZEL>.png
  teams: {
    SBR: ['Starbulls Rosenheim', 'Rosenheim', 'SBR'],
    SCB: ['SC Bietigheim-Bissingen', 'Bietigheim', 'SCB'], JAM: ['Jungadler Mannheim', 'Mannheim', 'JAM'],
    ECT: ['EC Bad Tölz', 'Bad Tölz', 'ECT'], SERC: ['Schwenninger ERC', 'Schwenningen', 'SER'],
    ESVK: ['ESV Kaufbeuren', 'Kaufbeuren', 'ESV'], KEV: ['Krefelder EV', 'Krefeld', 'KEV'],
    ERCI: ['ERC Ingolstadt', 'Ingolstadt', 'ERC'], EJB: ['Eisbären Juniors Berlin', 'Berlin', 'EJB'],
    EVL: ['EV Landshut', 'Landshut', 'EVL'], DRE: ['Dresdner Eislöwen', 'Dresden', 'DRE'],
    AEV: ['Augsburger EV', 'Augsburg', 'AEV'], KEC: ['Kölner Junghaie', 'Köln', 'KEC'],
    EVR: ['Jung-Eisbären Regensburg', 'Regensburg', 'EVR'], DEG: ['Düsseldorfer EG', 'Düsseldorf', 'DEG'],
    IEC: ['Iserlohner EC', 'Iserlohn', 'IEC'], EVF: ['EV Füssen', 'Füssen', 'EVF'],
    // DEL2
    FRB: ['EHC Freiburg', 'Freiburg', 'FRB'], EBR: ['Eisbären Regensburg', 'Regensburg', 'EBR'],
    LFX: ['Lausitzer Füchse', 'Weißwasser', 'LFX'], MEM: ['ECDC Memmingen Indians', 'Memmingen', 'MEM'],
    ECN: ['EC Bad Nauheim', 'Bad Nauheim', 'ECN'], EPC: ['Eispiraten Crimmitschau', 'Crimmitschau', 'EPC'],
    RVT: ['Ravensburg Towerstars', 'Ravensburg', 'RVT'], BDW: ['Blue Devils Weiden', 'Weiden', 'BDW'],
    ECK: ['EC Kassel Huskies', 'Kassel', 'ECK']
  },

  // [Datum, Uhrzeit, H/A, Gegner-Kürzel, Name (nur bei X), Team U17/U20/DEL2, Spielbericht-URL, (frei)]
  // Vergangene Spiele: nur die, in denen Yannick im Spielbericht stand (Einsatz oder Backup).
  // Künftige: alle Spiele der U17 (Meisterrunde). U20- und DEL2-Einsätze bei Nominierung unter „Spiele bearbeiten“ ergänzen.
  games: [
    ["2026-09-05", "16:30", "H", "SCB", "", "U17", "https://deb-online.live/spielbericht/?gameId=6197d584-fcc1-4d80-a8b9-6b833abcffb1&divisionId=21351", ""],
    ["2026-09-12", "16:30", "H", "JAM", "", "U17", "https://deb-online.live/spielbericht/?gameId=37b4ddb4-a013-432f-b99d-ff97f5387e38&divisionId=21351", ""],
    ["2026-09-26", "20:00", "A", "ECT", "", "U17", "https://deb-online.live/spielbericht/?gameId=a3c81f21-1067-4111-b0d4-0c3946241ded&divisionId=21351", ""],
    ["2026-10-04", "10:30", "H", "SCB", "", "U20", "https://deb-online.live/spielbericht/?gameId=2fd86678-e0e4-4b64-aaa8-8861f5c4ee9f&divisionId=21357", ""],
    ["2026-10-11", "13:00", "A", "ERCI", "", "U20", "https://deb-online.live/spielbericht/?gameId=8aa1c93a-6b42-41f4-8e85-cea6f9487762&divisionId=21357", ""],
    ["2026-10-17", "16:00", "A", "SERC", "", "U17", "https://deb-online.live/spielbericht/?gameId=29a90354-7a38-4bc8-8d06-cc079eb0005a&divisionId=21351", ""],
    ["2026-10-18", "11:00", "A", "SERC", "", "U17", "https://deb-online.live/spielbericht/?gameId=825876f7-0284-41d8-ab23-00876f11029c&divisionId=21351", ""],
    ["2026-10-24", "16:30", "H", "ESVK", "", "U17", "https://deb-online.live/spielbericht/?gameId=c399aec4-4c62-47bc-8674-ccbcc526401b&divisionId=22655", ""],
    ["2026-11-01", "11:40", "A", "EVF", "", "U20", "https://deb-online.live/spielbericht/?gameId=cebe0591-1870-49e1-bfba-054d90deb437&divisionId=22654", ""],
    ["2026-11-14", "16:30", "A", "KEV", "", "U17", "https://deb-online.live/spielbericht/?gameId=9e1bd0de-4462-4e40-adcd-6f67b3369a47&divisionId=22655", ""],
    ["2026-11-15", "11:00", "A", "KEV", "", "U17", "https://deb-online.live/spielbericht/?gameId=20ce85b9-61d1-449c-b530-b89b9d57b28a&divisionId=22655", ""],
    ["2026-11-20", "19:30", "H", "FRB", "", "DEL2", "https://del-2.org/spiel/ehc-freiburg_8584", ""],
    ["2026-11-21", "19:30", "H", "ESVK", "", "U20", "https://deb-online.live/spielbericht/?gameId=ab0fdc38-cf53-41a8-ab6f-709e76acc0ca&divisionId=22654", ""],
    ["2026-11-22", "17:00", "A", "EBR", "", "DEL2", "https://del-2.org/spiel/eisbaren-regensburg_8590", ""],
    ["2026-11-28", "16:30", "H", "ECT", "", "U17", "https://deb-online.live/spielbericht/?gameId=2afa2ae2-e3ac-45a5-a4b6-dcefd03bbd00&divisionId=22655", ""],
    ["2026-11-29", "17:00", "A", "LFX", "", "DEL2", "https://del-2.org/spiel/lausitzer-fuechse_8603", ""],
    ["2026-12-05", "16:30", "H", "EJB", "", "U17", "https://deb-online.live/spielbericht/?gameId=30dfa8f6-7367-490d-b5fb-a8f36267127d&divisionId=22655", ""],
    ["2026-12-06", "10:30", "H", "EJB", "", "U17", "https://deb-online.live/spielbericht/?gameId=8dd3cf07-6c2f-4743-be3d-58ff996546f8&divisionId=22655", ""],
    ["2026-12-19", "13:00", "A", "EVL", "", "U17", "https://deb-online.live/spielbericht/?gameId=02c22f90-696f-4f7b-8fff-acc18fc684f2&divisionId=22655", ""],
    ["2026-12-20", "13:00", "A", "EVL", "", "U17", "https://deb-online.live/spielbericht/?gameId=0cf1daa0-ee04-48d3-9aad-d356ce451043&divisionId=22655", ""],
    ["2027-01-06", "16:30", "H", "ERCI", "", "U17", "https://deb-online.live/spielbericht/?gameId=4733fe4f-b0ad-476f-a6f4-4cadb427b480&divisionId=22655", ""],
    ["2027-01-09", "19:45", "A", "JAM", "", "U17", "https://deb-online.live/spielbericht/?gameId=6baa1a3c-c8ba-412b-b523-5894b453c7d6&divisionId=22655", ""],
    ["2027-01-10", "14:00", "A", "JAM", "", "U17", "https://deb-online.live/spielbericht/?gameId=eadeb23c-2a67-4030-bfd8-34066b2566b8&divisionId=22655", ""],
    ["2027-01-16", "16:30", "H", "DRE", "", "U17", "https://deb-online.live/spielbericht/?gameId=862455ab-686a-4b76-91a6-f38dc49b9b74&divisionId=22655", ""],
    ["2027-01-17", "10:30", "H", "DRE", "", "U17", "https://deb-online.live/spielbericht/?gameId=467ec00d-4433-4aae-8a1a-12b352823499&divisionId=22655", ""],
    ["2027-01-23", "15:15", "A", "AEV", "", "U17", "https://deb-online.live/spielbericht/?gameId=2b36bab2-5ba2-433e-b6d5-7fa316117cb8&divisionId=22655", ""],
    ["2027-01-24", "14:30", "A", "AEV", "", "U17", "https://deb-online.live/spielbericht/?gameId=f8d7317b-34af-4872-bdcb-b1cefbedc49c&divisionId=22655", ""],
    ["2027-01-30", "19:30", "H", "KEC", "", "U17", "https://deb-online.live/spielbericht/?gameId=3fda37d1-b3a8-42d8-b43a-7b3cabb1fd41&divisionId=22655", ""],
    ["2027-01-31", "10:30", "H", "KEC", "", "U17", "https://deb-online.live/spielbericht/?gameId=bf9ecf36-67bd-4ad2-b744-74cc690fcc7c&divisionId=22655", ""],
    ["2027-02-06", "11:30", "A", "EVR", "", "U17", "https://deb-online.live/spielbericht/?gameId=a258a0cd-3115-40be-b29b-25e0dafabd52&divisionId=22655", ""],
    ["2027-02-07", "14:30", "A", "EVR", "", "U17", "https://deb-online.live/spielbericht/?gameId=4a713032-e497-4272-8f33-87e29e2fbe62&divisionId=22655", ""],
    ["2027-02-20", "16:30", "H", "ERCI", "", "U17", "https://deb-online.live/spielbericht/?gameId=cc62fc86-241c-4148-af6c-ca26939f0e73&divisionId=22655", ""],
    ["2027-02-27", "16:30", "H", "DEG", "", "U17", "https://deb-online.live/spielbericht/?gameId=ece20b06-ca78-4685-9640-724e76fbc922&divisionId=22655", ""],
    ["2027-02-28", "10:30", "H", "DEG", "", "U17", "https://deb-online.live/spielbericht/?gameId=9217c9e0-0939-404c-8ffc-c2f8bb245d0f&divisionId=22655", ""]
  ]
};
