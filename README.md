# National Water Data Atlas

A national atlas of open water data in the United States, built on the nine [Internet of Water Principles](https://internetofwater.org/internet-of-water-principles/). It maps where states, tribes and coalition partners stand, proposes how to measure progress, adapts EU-style water security indicators, and lays out the costs and benefits of water data modernization.

**Live site:** https://ggearheart.github.io/National_Water_Data_Atlas/

Companion to the [California Open Water Data Atlas](https://ggearheart.github.io/CA_Open_Water_Data_Atlas/).

## Structure

- `index.html` — landing page: state tile map (water data laws, Internet of Water hub projects, western rights exchange) and the plate index
- `plates/` — one page per plate
  - I `principles.html` — the nine principles verbatim, a measure for each, definitions, CARE for tribal data
  - II `network.html` — coalition partners and roles
  - III `metrics.html` — measures of success with baselines and proposed 2030 targets
  - IV `measure.html` — grouping by principle, 0–3 rubric, editable state × data type grid
  - V `security.html` — WEI+, WFD water body status and cost recovery, mapped to U.S. sources
  - VI `costs.html` — benefit-cost evidence, stakeholder panels, program calculator
  - VII `california.html` — CDFA-led farm water quality reporting into Water Board systems
  - VIII `next.html` — five moves to 2030
  - `sources.html` — sources and limits
- `assets/atlas.css`, `assets/atlas.js` — shared styles, data and renderers (no build step, no dependencies). Each block in `atlas.js` runs only on the page that holds its element; edit the data arrays there to update content.

## Run locally

```bash
python3 -m http.server 8077
```

Not an official publication of any agency. Status judgments, targets and draft grid scores are proposals and open to correction.
