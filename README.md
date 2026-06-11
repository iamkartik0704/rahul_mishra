# Dr. Rahul Mishra — Academic Profile (DeployIITP)

A premium, institutional faculty portfolio for the Department of Computer Science &
Engineering, **IIT Patna**. Built with **Vite + React 19 + Tailwind CSS v4**, deployed as a
fully static, frontend-only site.

## Design intent

| Rubric | How it's addressed |
| --- | --- |
| **UI / Visual** | Journal-masthead editorial layout in a **monochrome** palette (near-black, white, grays). Centered serif nameplate, hairline rules, small-caps section labels, a single refined reading column. |
| **UX** | Sticky small-caps section nav with scrollspy; the name reveals in the bar once the masthead scrolls away. Data-dense sections kept scannable with consistent typographic primitives. |
| **Responsiveness** | Single centered column that scales from mobile to wide desktop; nav collapses to a horizontal scroll on small screens. |
| **Accessibility** | Semantic landmarks (`aside`/`main`/`nav`/`section`), single `h1`, labelled sections, `aria-current` nav state, skip link, visible focus rings, AA-contrast text, `prefers-reduced-motion` support, inline SVG icons with proper `aria` handling. |
| **Performance** | No UI/icon/font libraries — inline SVGs + system/serif font stack (zero web-font requests). Profile photo optimised 310 KB → ~37 KB WebP (EXIF/GPS stripped) and preloaded. ~70 KB gzip JS. |
| **Code quality** | Data-driven, layout-mapped section renderer; small single-purpose components. |

## The "positions change over time" constraint

Nothing about the person is hardcoded in markup. Everything lives in
[`src/data/profileData.json`](src/data/profileData.json):

- `identity` — name, **designation**, department, institute, contact links.
- `biography` — array of paragraphs.
- `sections[]` — an **ordered, typed** list. Each entry declares a `layout`
  (`pills` · `timeline` · `cards` · `list` · `tags`) that maps to a renderer in
  [`src/components/Section.jsx`](src/components/Section.jsx).

To update a title, add an award, reorder sections, or hide a section: **edit the JSON**.
The navigation menu, scrollspy, and content all re-derive automatically — no component
changes required.

## Project structure

```
src/
  data/profileData.json      # single source of truth
  lib/text.js                # citation text helpers
  components/
    Masthead.jsx             # serif nameplate, portrait, byline, contact
    SectionNav.jsx           # sticky small-caps scrollspy nav
    Section.jsx              # layout -> block renderer mapping
    CitationLinks.jsx        # underlined resource text links (DOI / IEEE / PDF ...)
    blocks/                  # Pills, Timeline, CardList, PlainList, TagGrid
  App.jsx                    # masthead + nav + reading column + colophon
```

## Data provenance

Real profile data was sourced from the official IIT Patna faculty API
(`/api/v1/faculty/93`), whose rich-text content blocks are stored as TipTap/ProseMirror
documents. The `data-source/` folder keeps the raw payload and the reproducible generator
([`data-source/generate-data.cjs`](data-source/generate-data.cjs)) that flattens it into
`src/data/profileData.json`. It is build-time tooling only and is **not** shipped in the bundle.

## Commands

```bash
npm install      # install dependencies
npm run dev      # local dev server (http://localhost:5173)
npm run build    # static production build -> dist/
npm run preview  # preview the production build
```

Deploy the `dist/` folder to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages).
