# Games News Portal

A magazine-style gaming news site with multi-level navigation (desktop + mobile), a continuous marquee, sliders/carousels, and a video module. Built with **semantic HTML**, **BEM-based CSS + custom properties**, and small **vanilla JS modules** loaded with `defer`. Focused on **accessibility** and **Core Web Vitals**.

<p align="left">
  <a href="https://games.missaelr.com/"><img alt="Live Demo" src="https://img.shields.io/badge/Live-Demo-1f6feb?style=flat-square"></a>
  <a href="https://github.com/zpymis/videogames"><img alt="GitHub Repo" src="https://img.shields.io/badge/GitHub-Repository-24292e?logo=github&logoColor=white&style=flat-square"></a>
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white&style=flat-square">
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white&style=flat-square">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=000&style=flat-square">
  <a href="./LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-brightgreen?style=flat-square"></a>
</p>

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Accessibility](#accessibility)
- [Performance & Metrics](#performance--metrics)
- [How to Verify the Metrics](#how-to-verify-the-metrics)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Usage Notes](#usage-notes)
- [SEO](#seo)
- [Roadmap](#roadmap)
- [License](#license)
- [Author](#author)

---

## Overview

Magazine-style portal for gaming news. It provides multi-level navigation with submenus, a “Don’t miss it” **marquee**, **sliders/carousels** per section, and a lazy-loaded **video module**. The layout is **mobile-first**, follows **BEM**, and ships scripts via `defer` to keep **CLS ≈ 0** and ensure fast paints and interactions.

---

## Features

- **Multi-level navigation** (desktop + mobile) with accessible submenus and ARIA (`aria-expanded`, `aria-controls`).
- **Accessible search toggle** with visible focus and proper labeling.
- **Continuous marquee** implemented with `requestAnimationFrame` (no blocking timers).
- **Sliders/Carousels** with featured content and rating badges.
- **Native lazy-loading** (`loading="lazy"`) for images and the YouTube iframe where supported.
- **Semantic HTML** landmarks (`header`, `main`, `aside`, `footer`) and a consistent heading hierarchy.
- **CSS custom properties** + **BEM** for scalable styling.

> Note: Lazy-loading is primarily **native**. Network error handling for media is **not globalized**; it can be extended with `onerror`/fallbacks if required.

---

## Accessibility

- Full **keyboard navigation** with `:focus-visible`.
- Toggle states **synchronized with ARIA** (`aria-expanded`).
- **Skip link** to the main content (`.skip-link`).
- Meaningful `alt` text; the iframe includes a `title`.
- Color contrast targets **WCAG 2.1 AA** for primary content.

---

## Performance & Metrics

- Scripts are loaded with **`defer`** to avoid render blocking.
- **`fetchpriority="high"`** on the main LCP image in the hero slider.
- **Native lazy-loading** for images and embeds.
- No heavy JS dependencies — just **vanilla JS**.

> Production tip: serve **AVIF/WebP** images when available and leverage CDN caching with proper immutable headers.

---

## How to Verify the Metrics

1. Chrome DevTools → Lighthouse  
   • Mode: **Mobile**  
   • Categories: Performance, Accessibility, Best Practices, SEO  
   • Options: Simulated throttling, **Incognito**, Application → _Clear storage_
2. Throttling  
   • Network: **Fast 3G** or **4G**  
   • CPU: **4× slowdown**
3. Validate Web Vitals in **Performance** (LCP/CLS/TBT). Use field data for **INP** once traffic is available.

---

## Tech Stack

- **HTML5**
- **CSS3** (BEM + CSS custom properties)
- **JavaScript** (vanilla modules, deferred)
- Static-host ready (Netlify/Vercel/Nginx/etc.)

---

## Project Structure

    assets/
      css/
        reset.css
        styles.css
        responsive.css
      fonts/
        fontawesome-free-6.1.2-web/
        montserrat/
          montserrat.css
      img/
      js/
        main.js        # small utilities
        marquee.js     # continuous marquee with rAF
        menu.js        # accessible mobile menu + ARIA sync
    index.html
    LICENSE
    README.md

---

## Getting Started

Option A — open `index.html` directly in your browser.  
Option B — serve statically to emulate headers:

    # Node
    npx serve .

    # Python
    python -m http.server 5173

No build step — it’s a static site.

---

## Usage Notes

- **Marquee speed:** tweak the speed constant in `assets/js/marquee.js`.
- **Optimized images:** when you have **AVIF/WebP**, migrate to `<picture>` or update `srcset/sizes` while keeping explicit dimensions/aspect-ratio to avoid CLS.
- **Media error handling:** not globalized. You can attach `onerror` to `<img>` for inline SVG placeholders and replace failed iframes with an accessible message if needed.

---

## SEO

- Proper `meta description` and `canonical` URL.
- **Open Graph** and **Twitter Card** tags for rich shares.
- Single visual `h1`; the rest of the headings follow a consistent hierarchy.

---

## Roadmap

- Add `srcset/sizes` or `<picture>` (AVIF/WebP) to key images.
- Globalize graceful media error handling if needed.
- Review contrast for secondary UI states if the palette evolves.

---

## License

MIT — see [LICENSE](./LICENSE) for details.

---

## Author

**Missael Rangel** — Frontend Developer (React/TypeScript)  
🔗 [missaelr.com/en](https://missaelr.com/en) · [LinkedIn](https://www.linkedin.com/in/missaelrangel) · [GitHub](https://github.com/zpymis)
