# ITLIFE team page — React 19 + TypeScript

## Run locally

```bash
npm install
npm run dev
```

For a production check:

```bash
npm run lint
npm run build
```

## Project structure

```text
src/
  components/     reusable presentational components
  data/           typed team, navigation and social-link data
  types/          domain types
  styles/
    base/         reset, tokens and accessibility primitives
    layout/       page geometry and section placement
    modules/      reusable UI components
    states/       interaction states
    themes/       semantic token overrides
```

The style import order in `src/styles/index.css` is the SMACSS cascade contract. Use `l-` for layout classes, `m-` for reusable modules, and `u-` for narrowly scoped utilities.

