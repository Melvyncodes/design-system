# Proof Signals

A small HTML and CSS design system for print-job status. [Open the specimen workbench](https://melvyncodes.github.io/design-system/).

Pick **Files on hold**, then **Action notice**. The specimen and reusable HTML show the hold label and the instruction to replace a missing image. Switch to Compact tag when space is limited. Each of the three states has both formats and a visible label.

## Use in another page

Download `kit.css` beside your own HTML file. Copy the displayed link into the document head and the component into the body. The exported components need only that stylesheet. Its scoped classes use two custom properties (named design tokens), `--ps-ink` and `--ps-stock`, so a status has the same colors everywhere. A tag suits a job row. A notice suits a job detail view where someone needs to act.

## Run locally

From this repository run `python -m http.server 8000` and open http://localhost:8000/. Run `node --test` with Node 20 or newer. The tests cover labels, action text, invalid inputs and text contrast. Choices live in the page until reload. Job stages are examples. Connecting a production print queue would require a separate data source.

## Design references

The GOV.UK Design System uses words on noninteractive tags and gives colors functional roles. Its published purple, magenta and teal shade/tint pairs supply the inks and light stocks in this kit. The studio pairs a deep purple canvas (#2a1950) with light paper (#f6f5fa) and a white mount. Hold uses #651b3e on #f4d7e5. Ready uses #0b4144 on #d0e6e7. Review uses #3f2577 on #ddd6ec. [Tag](https://design-system.service.gov.uk/components/tag/) · [Colour](https://design-system.service.gov.uk/styles/colour/)

GitHub Primer uses proportional type for the interface, distinguishes sizes and weights, and specifies relative units. GOV.UK uses GDS Transport in its services. This independent project uses the locally available system sans serif for status text and Consolas or monospace for specimen labels and code. No external fonts are loaded. The typesetter’s workbench and print scenarios are original. [Primer typography](https://primer.style/product/getting-started/foundations/typography/) · [GOV.UK typeface](https://design-system.service.gov.uk/styles/typeface/)

Read `signals.mjs` for the vocabulary and markup, `kit.css` for the reusable styles and `app.mjs` for the link between controls, preview and source.
