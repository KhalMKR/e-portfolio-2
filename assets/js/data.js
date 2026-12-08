/* ============================================================================
   STU2103 · E-PORTFOLIO 2 — DATA FILE
   ----------------------------------------------------------------------------
   THIS IS THE ONLY FILE YOU NEED TO EDIT FOR DATA.
   Prose lives in the HTML pages; facts, tables, figures and references live here.

   Current state: the case facts and Member 5's sections are real; Members 1–4's
   findings are placeholders (null) until they send their content. A null value
   renders as "—" in tables and as the placeholder panel on each page.

   Sections:
     A. case         – scenario facts from the brief
     B. rooms        – the three storage options
     C. commodities  – the three produce lines (Member 1)
     D. checklist    – 5-day monitoring rows (Member 4)
     E. figures      – labelled visuals (titles + source credits)
     F. references   – ≥4 credible sources
     G. group        – contribution log
   ========================================================================== */

window.PORTFOLIO = {

  /* A. CASE ---------------------------------------------------------------- */
  case: {
    title: "Cold chain allocation for papaya, broccoli and cucumber",
    subtitle: "Five days, three rooms, one compromised decision",
    days: 5,
    commoditiesShort: ["Papaya", "Broccoli", "Cucumber"],
    // The six failure modes named in the brief
    risks: ["Wilting", "Condensation", "Fermentation", "Chilling injury", "Rapid ripening", "Decay"]
  },

  /* B. ROOMS --------------------------------------------------------------- */
  rooms: [
    { key: "cold",    temp: "5 °C",  label: "Cold room",     note: "One unit. Below the chilling threshold of papaya and cucumber.", assign: null },
    { key: "cool",    temp: "12 °C", label: "Cool room",     note: "One unit. Close to papaya and cucumber optimum; too warm for broccoli.", assign: null },
    { key: "ambient", temp: "27 °C", label: "Ambient area",  note: "Approximate. Accelerates ripening, water loss and decay in all three.", assign: null }
  ],

  /* C. COMMODITIES (Member 1) ---------------------------------------------
     Fill these from the Produce Facts sheets and cite them in the credit line.
     Leave a value null until it is verified — the table shows "—".
     ---------------------------------------------------------------------- */
  commodities: [
    {
      name: "Papaya",
      botanical: "Carica papaya",
      stage: "Mature green",
      optimum: null,        // e.g. "10–13 °C"
      rh: null,             // e.g. "85–90 %"
      ethylene: null,       // e.g. "Moderate producer"
      sensitive: null,      // e.g. "Sensitive"
      chilling: null,       // e.g. "Below 10 °C"
      role: null,           // e.g. "Climacteric — ripens after harvest"
      example: true
    },
    { name: "Broccoli", botanical: "Brassica oleracea var. italica", stage: "Fresh-cut head", optimum: null, rh: null, ethylene: null, sensitive: null, chilling: null, role: null, example: false },
    { name: "Cucumber", botanical: "Cucumis sativus", stage: "Fresh", optimum: null, rh: null, ethylene: null, sensitive: null, chilling: null, role: null, example: false }
  ],

  /* D. FIVE-DAY CHECKLIST (Member 4) --------------------------------------
     One object per day. `checks` may be null until filled.
     ---------------------------------------------------------------------- */
  checklist: [
    { day: 1, checks: null, warnings: null, actions: null, example: true },
    { day: 2, checks: null, warnings: null, actions: null },
    { day: 3, checks: null, warnings: null, actions: null },
    { day: 4, checks: null, warnings: null, actions: null },
    { day: 5, checks: null, warnings: null, actions: null }
  ],

  /* E. FIGURES ------------------------------------------------------------
     Every table, diagram and photograph needs a title and a source credit.
     src: path under assets/img/ ; title/source shown in the caption.
     ---------------------------------------------------------------------- */
  figures: {
    cropComparison: { file: "fig01-commodity-comparison.png", num: "Figure 1", title: "Commodity comparison: temperature, humidity and ethylene", source: "Group original — Member 1, drawn from the sources in §3." },
    roomAllocation: { file: "fig02-room-allocation.png", num: "Figure 2", title: "Room allocation for the three commodities", source: "Group original — Member 2." },
    packaging:      { file: "fig03-packaging-map.png", num: "Figure 3", title: "Packaging and atmosphere plan, including MAP allocation", source: "Group original — Member 3." },
    lossPathway:    { file: "fig04-loss-pathway.png", num: "Figure 4", title: "Cause-and-effect pathway from compromise to loss", source: "Group original — Member 4." }
  },

  /* F. REFERENCES ---------------------------------------------------------- */
  references: [
    {
      authors: "Kader, A. A. (Ed.)",
      year: "2002",
      title: "Postharvest technology of horticultural crops",
      source: "3rd ed. University of California, Agriculture and Natural Resources",
      url: ""
    },
    {
      authors: "Paull, R. E., & Duarte, O.",
      year: "2011",
      title: "Tropical fruits",
      source: "2nd ed. CABI",
      url: "https://doi.org/10.1079/9781845936723.0000"
    },
    {
      authors: "Thompson, A. K.",
      year: "2010",
      title: "Controlled atmosphere storage of fruits and vegetables",
      source: "2nd ed. CABI",
      url: "https://doi.org/10.1079/9781845936464.0000"
    },
    {
      authors: "UC Davis Postharvest Technology Center",
      year: "n.d.",
      title: "Produce facts sheets: papaya, broccoli, cucumber",
      source: "University of California, Davis",
      url: "https://postharvest.ucdavis.edu/produce-facts"
    },
    {
      authors: "Wills, R. B. H., & Golding, J. B.",
      year: "2016",
      title: "Postharvest: An introduction to the physiology and handling of fruit and vegetables",
      source: "6th ed. UNSW Press / CABI",
      url: ""
    }
  ],

  /* G. GROUP (contribution log) -------------------------------------------
     Member 5 builds the site; the rest match the lecturer's role sheet.
     ---------------------------------------------------------------------- */
  group: [
    { n: 1, section: "Introduction, objectives & commodity profiles", job: "Problem, loss causes, 2–3 objectives; temperature, RH, ethylene and chilling limits for all three crops; 1 comparison visual.", who: "Member 1", done: false },
    { n: 2, section: "Storage decision", job: "Assign crops to the 5 °C, 12 °C and 27 °C rooms; explain the ethylene and chilling trade-offs; 1 allocation diagram.", who: "Member 2", done: false },
    { n: 3, section: "Humidity, packaging & atmosphere", job: "Choose RH controls and who receives the limited MAP; benefits vs risks (sweating, fermentation); 1 packaging diagram.", who: "Member 3", done: false },
    { n: 4, section: "5-day checklist & predicted losses", job: "Day 1–5 checks, warning signs and fixes; expected losses under the room compromises; 1 cause-and-effect diagram.", who: "Member 4", done: false },
    { n: 5, section: "Conclusion, references, group log & website", job: "Summary, ≥4 references, contribution log, build and publish the site.", who: "Member 5", done: true }
  ]
};