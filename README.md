# STU2103 · E-Portfolio 2 — editing guide

Static site, no build step. Open `index.html` in a browser.

**Member 5's sections are written. Members 1–4's sections are structured placeholders.**

```
portfolio2/
├── index.html          Overview — the case, the rooms, the question, contents
├── introduction.html   §1 Introduction, objectives  +  §2a Commodity profiles   (Member 1)
├── storage.html        §2b Storage decision                                     (Member 2)
├── packaging.html      §2c Humidity, packaging & atmosphere                     (Member 3)
├── monitoring.html     §2d 5-day checklist  +  §2e Predicted losses             (Member 4)
├── conclusion.html     §3 Conclusion, references, contribution log              (Member 5)
├── assets/
│   ├── css/style.css   All styling — tokens at the top
│   ├── js/data.js      ← the only file you edit for data
│   ├── js/site.js      Renderers (tables, figures, references)
│   └── img/            Put the four diagrams here
└── README.md
```

## 1. How placeholders work

Any empty value in `data.js` is `null`, and `null` renders as an em dash (**—**) in
a table, or as a dashed "being written" panel on the page. So you never have to
delete placeholder text — you fill a value and it replaces the dash.

Search the site for **—** to find every unfinished cell, and for the word
**pending** to find every unfinished paragraph.

## 2. What each member needs to supply

| Member | Page | What they fill |
|---|---|---|
| 1 | `introduction.html` | Problem statement text; three objectives; the commodity values in `data.js` → `commodities` |
| 2 | `storage.html` | Allocation matrix (Table 2); the chilling and ethylene trade-off text; `data.js` → `rooms.assign` |
| 3 | `packaging.html` | Humidity table (Table 3); MAP decision; sweating and fermentation text |
| 4 | `monitoring.html` | Checklist rows in `data.js` → `checklist`; predicted loss table; discussion |
| 5 (you) | `conclusion.html` | Already drafted — update the paragraph marked “Align with §2b” once Member 2 decides |

When a member's content is in, set `done: true` for their entry in
`data.js` → `group`. The status badge on the conclusion page flips to **complete**.

## 3. The four required visuals

The brief demands a title and a source credit on every table, diagram and
photograph. Each figure is a placeholder until you save the file:

| Figure | File to save in `assets/img/` | Owner |
|---|---|---|
| 1 Commodity comparison chart | `fig01-commodity-comparison.png` | Member 1 |
| 2 Room allocation diagram | `fig02-room-allocation.png` | Member 2 |
| 3 Packaging and atmosphere plan | `fig03-packaging-map.png` | Member 3 |
| 4 Cause-and-effect of the compromise | `fig04-loss-pathway.png` | Member 4 |

Titles and source credits come from `data.js` → `figures`, so editing the caption
there updates the page. Credit anything that is not the group's own work.

## 4. Tables

- **Table 1** commodity requirements — generated from `data.js` → `commodities`
- **Table 4** five-day checklist — generated from `data.js` → `checklist`
- **Table 5** contribution log — generated from `data.js` → `group`
- **Tables 2 and 3** (allocation matrix, humidity plan) are written directly in
  `storage.html` and `packaging.html` — edit the `<tr>` rows.

## 5. Before submitting

- [ ] Members 1–4 content in; every em dash and “pending” panel replaced.
- [ ] Four figures saved with the filenames above; titles and credits checked.
- [ ] Member 2's allocation reflected in the conclusion (“Align with §2b”).
- [ ] Real names and matric numbers in `data.js` → `group`.
- [ ] At least four cited sources — five are listed; make sure each is actually
      cited in the member's text, not only in the list.
- [ ] UNIMAS cover page with names, matric numbers and the live link.
- [ ] Publish (Netlify Drop / GitHub Pages) and put the URL on the cover page.

## 6. Notes

- No external libraries or fonts — works offline and on `file://`.
- Sidebar becomes a “Sections” menu below 980 px.
- Print (Ctrl+P) drops the sidebar and keeps tables and figures whole.
- Animations shorten, rather than switch off, when the OS requests reduced motion.