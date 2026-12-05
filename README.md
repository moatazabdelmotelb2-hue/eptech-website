# EPTECH Website

Responsive static HTML, CSS, and JavaScript implementation of the **EPTECH** website built directly from Figma.

**Live Preview:** https://moatazabdelmotelb2-hue.github.io/eptech-website/

## Pages

- **`index.html` — Home Page** (`home.css`, `home.js`):
  - Floating glassmorphic navigation with sticky scroll transition, language toggle (`EN / AR`), and mobile drawer
  - Animated hero with floating radial ambient glows, subtle drifting grid, animated gradient headline, and interactive CTAs
  - Animated count-up metrics bar (`150+`, `12`, `98%`, `24/7`)
  - Interactive **Our Digital Ecosystem** section with category filters, cursor-tracking spotlight cards, and quote auto-selection
  - **Featured Projects** cards linking to the DaleelFM Showcase
  - Interactive **Words from our Partners** testimonials carousel
  - **Ready to build your future?** CTA form & **Ready to get a new Perspective?** contact section with `General Inquiry` / `Schedule a Meeting` mode switcher
- **`showcase.html` — Building DaleelFM Showcase Page** (`styles.css`, `script.js`):
  - Full DaleelFM case study with project metadata, UI showcase & clinical architecture diagram banners, approach breakdowns, and `More Projects` grid

## Structure

```text
.
├── index.html
├── showcase.html
├── styles.css
├── home.css
├── script.js
├── home.js
└── assets/
    ├── (shared & showcase assets)
    └── home/
        └── (home page images & SVG icons)
```
