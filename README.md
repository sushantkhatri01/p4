# P4 Mahakal Solution & IT Services

An Astro website for P4 Mahakal Solution & IT Services. The homepage is assembled from registered, reusable sections, with content and localized copy kept separate from presentation.

## Get started

Requirements: Node.js `>=22.12.0` and npm.

```sh
npm install
npm run dev
```

The English homepage is `/`; the Nepali homepage is `/ne/`.

## Project map

```text
src/
  pages/        Astro routes, including the English and Nepali homepages
  layouts/      Shared document shell, metadata, navigation, and footer
  components/
    ui/         Reusable interface elements, grouped by atoms and molecules
    registry/   Page sections grouped by purpose: hero, services, FAQ, and more
    PageBuilder.astro
  config/       Section registry, component map, and data contracts
  data/
    global/     Company, SEO, navigation, and site-wide settings
    pages/      Page composition and section order
    sections/   Default content for individual sections
    i18n/       Localized page and section copy
  content/      Longer-form content, such as legal documents
  styles/       Design tokens, themes, and component styles
  utils/        Shared helpers and focused tests
  studio/       Content editing and preview infrastructure
  scripts/      Build, asset, content, and quality-check scripts
public/         Static assets served directly
scripts/        Build-preview and packaging helpers
design/         Design system guidance
```

## How the homepage is assembled

1. `src/data/pages/index.json` lists the homepage sections in display order.
2. `src/components/PageBuilder.astro` resolves each section through `src/config/section-registry/` and `src/config/component-map.ts`.
3. Section components live in `src/components/registry/`; reusable interface pieces live in `src/components/ui/`.
4. Default section data lives in `src/data/sections/`. Localized homepage copy lives in `src/data/i18n/nova.json` under `en` and `ne`.

To add or replace a homepage section, update the page configuration and its registered section data; avoid embedding page-specific copy in shared components.

## Common edits

- Company name, phone, Facebook, and other contact details: `src/data/global/company.json`
- Page title and default SEO: `src/data/global/seo.json` and `src/data/pages/index.json`
- Homepage order: `src/data/pages/index.json`
- English and Nepali copy: `src/data/i18n/nova.json`
- Locale routes and production page allowlist: `site.config.mjs`
- Shared visual tokens and theme: `src/styles/`

## Checks

```sh
npm run check:types
npm run check:data
npm run check:imports
npm run check:registrations
npm test -- --run
```

Use the focused checks above while editing. `npm run ai:check` combines the core type, data, import, registration, motion, and test checks.
