# ITLIFE Team Page — SMACSS Architecture Practice

A frontend test assignment focused on learning and applying **SMACSS (Scalable and Modular Architecture for CSS)** in a modern **React 19 + TypeScript** project.

The project implements the **ITLIFE** team landing page with strict separation of CSS layers, semantic HTML5 markup, WCAG 2.2 accessibility support, and performance-oriented asset handling.

## Key Highlights

- **SMACSS Methodology:** Predictable CSS cascade split into `base`, `layout`, `modules`, `states`, and `themes` layers.
- **Design Tokens:** Centralized typography scale (`clamp()`), spacing, colors, and transition tokens via CSS custom properties.
- **Interactive UI:** Responsive team grid with accessible hover/focus-within social overlays, SVG social icons, and custom pointer states.
- **Accessibility (WCAG 2.2):** Semantic landmarks, skip-to-content link, keyboard-accessible overlays, `:focus-visible` indicators, and `prefers-reduced-motion` support.
- **Performance & Lighthouse:** Explicit media dimensions for CLS prevention, `decoding="async"`, logical CSS properties, and clean DOM structure.

## Tech Stack

- **React 19**
- **TypeScript**
- **CSS3 (SMACSS, Custom Properties, Grid, Flexbox, Logical Properties)**
- **Vite**

## Getting Started

### Run locally

```bash
npm install
npm run dev
```

## Project structure

```text
public/
  icons/          SVG social icons (default and active states)
  images/         Team member portraits
src/
  components/     Reusable presentational React components
  data/           Typed team, navigation, and social-link data
  types/          Domain TypeScript interfaces and types
  styles/
    base/         CSS reset, design tokens, and accessibility primitives
    layout/       Page geometry, containers, and section placement
    modules/      Reusable UI components (brand, nav, button, team grid, social links)
    states/       Interactive states (hover, focus-visible, active, reduced motion)
    themes/       Semantic token overrides
    index.css     SMACSS cascade entry point
```

## SMACSS Conventions

The import order in `src/styles/index.css` defines the cascade contract (`base` → `layout` → `modules` → `states` → `themes`).

| Prefix | Layer | Purpose | Example |
| :--- | :--- | :--- | :--- |
| `l-` | Layout | Major page regions and grid containers | `.l-container`, `.l-site-header` |
| `m-` | Module | Reusable, self-contained UI components | `.m-brand`, `.m-team-card`, `.m-nav` |
| `u-` | Utility | Narrowly scoped single-purpose helpers | `.u-visually-hidden`, `.u-skip-link` |

