# Jeevarathinam — Portfolio

A pirate-adventure storybook portfolio for **Jeevarathinam** — Software Engineering Student, Aspiring Software Developer and Founder of Ravtrix.

Built with **React 18 + Vite**, hand-written CSS and a small set of original illustrations and real project screenshots. No UI framework, no animation library, no tracking.

---

## Quick start

Requires Node.js 20.19+ (tested on Node 24).

```bash
npm install
npm run dev       # local dev server
npm run build     # production build → dist/
npm run preview   # preview the production build
```

---

## What's inside

| Section | Highlights |
| --- | --- |
| **Hero** | Sailing ship over animated layered waves, rotating compass rose, subtle scroll parallax, identity line and all four calls to action |
| **About — The Captain** | Illustrated pirate-captain avatar on parchment, honest bio and quick facts |
| **Toolkit** | Five skill groups with beginner levels stated exactly as they are — no percentages or inflated claims |
| **Ravtrix + NANDUI.in** | Dark navy agency panel with a CSS-drawn studio concept mockup, five target client types, ten service offerings, and a separate Partner Program card for NANDUI.in |
| **Projects — Treasure Collection** | Four project builds plus the NANDUI.in Partner Program entry, in wooden frames with actual screenshots, status badges, verified tech (or an explicit note where no stack is claimed) and a click-to-preview modal lightbox |
| **Education** | VIT Vellore, Integrated M.Tech Software Engineering, second year — placed on an illustrated treasure chart |
| **Next Horizon** | Five roadmap checkpoints; future goals are clearly labelled as ambitions, not achievements |
| **Contact — Message in a Bottle** | Lighthouse illustration, real email/GitHub/LinkedIn links and a validated form that prepares an email draft |
| **Footer** | Site map, social links and back-to-top |

### Interaction & accessibility

- Semantic landmarks, skip link, labelled sections and headings in order.
- Accessible mobile navigation overlay: focus moves into the menu, `Tab`/`Shift+Tab` are trapped, `Escape` closes, focus returns to the toggle, scroll is locked while open.
- Screenshot lightbox uses native `<dialog>` (`showModal`) with Escape, backdrop click and close button; focus returns to the screenshot that opened it.
- Contact form: client-side validation with inline errors, `aria-invalid`, `aria-describedby`, live draft status (`role="status"`), 2,000-character counter, focus moved to the first invalid field.
- Respects `prefers-reduced-motion`: reveals show instantly and all animations/transitions are effectively disabled.
- Visible `:focus-visible` outlines, descriptive alt text for meaningful images, decorative art hidden from assistive tech.
- Responsive from 320 px upward; verified with no horizontal overflow at 320, 390, 768, 1000, 1280 and 1440 px.

---

## Project structure

```
├─ index.html                  Meta, Open Graph, JSON-LD, font preconnect
├─ public/
│  ├─ favicon.svg, og-cover.jpg, robots.txt
│  └─ assets/images/           Optimized WebP illustrations and real screenshots
├─ src/
│  ├─ App.jsx                  Page composition
│  ├─ main.jsx                 Entry + CSS imports
│  ├─ data/content.js          All editable content (profile, skills, services, projects, roadmap)
│  ├─ components/
│  │  ├─ Nav.jsx               Sticky nav, scroll progress, active section, mobile overlay
│  │  ├─ Hero.jsx              Voyage scene, parallax, calls to action
│  │  ├─ Waves.jsx             Animated layered SVG ocean
│  │  ├─ About.jsx, Skills.jsx, Ventures.jsx
│  │  ├─ Projects.jsx, Lightbox.jsx
│  │  ├─ Education.jsx, Roadmap.jsx, Contact.jsx
│  │  ├─ Footer.jsx, BackToTop.jsx
│  │  ├─ Icons.jsx             Inline SVG icons and illustrations (lighthouse, bottle, compass)
│  │  ├─ Reveal.jsx            IntersectionObserver reveal wrapper
│  │  └─ SectionHeading.jsx
│  └─ styles/
│     ├─ base.css              Design tokens, reset, typography, buttons, badges, motion prefs
│     ├─ layout.css            Nav, mobile menu, hero, footer, lightbox, back-to-top
│     ├─ sections.css          About, Skills, Ventures/NANDUI
│     ├─ showcase.css          Projects, Education, Roadmap, Contact
│     └─ responsive.css        Breakpoints for ≤1180, ≤980, ≤760, ≤520 px and touch/reduced cases
├─ netlify.toml                Ready-made Netlify build settings
└─ vite.config.js
```

### Editing content

Almost all copy lives in `src/data/content.js`:

- `profile` — name, email, GitHub, LinkedIn, NANDUI and live site URLs.
- `skillGroups` — titles, items and optional level badges.
- `services` — the ten Ravtrix offerings.
- `projects` — index, title, description, features, verified tech, status, links and screenshot paths.

---

## Honest-content notes

These are deliberate, not oversights:

- **ResolveX** is in development and has no public repository. Its card shows only user-supplied concepts, no invented stack, and links to the GitHub profile with the note “Repository not publicly listed yet”.
- Only the three verified public repositories are linked: `Professional-Tailoring-Website`, `disk-arm-optimizer` and `First-Farmer-Agricultural-Seed-System`.
- **Ravtrix** is presented as an early-stage studio. No client counts, revenue, testimonials, results or prices are claimed. AI receptionists and workflow automation are mentioned only as planned capabilities; AI chatbots are marked “Emerging”.
- **NANDUI.in** is described strictly as a Partner Program association with the supplied description — not employment, a job title or a revenue relationship. Its Projects card shows the real NANDUI.in homepage screenshot, links only to the live site, claims no technology stack and carries no repository link, stating plainly that it is an external platform.
- **Contact form:** this is a static site with no backend. Submitting a valid form does **not** send anything; it creates a ready-to-send email draft (`mailto:`) and a copyable message, and says so plainly. To collect messages automatically, connect a form service (Formspree, Netlify Forms, Basin, etc.) or the included `mailto:` link.

---

## Deployment

### Vercel

1. Import the repository at [vercel.com/new](https://vercel.com/new).
2. Framework preset: **Vite** · Build command: `npm run build` · Output directory: `dist`.
3. Deploy — no environment variables are needed.

### Netlify

1. Import the repository. `netlify.toml` already sets `npm run build` → `dist`.
2. Deploy.

### Before going live (custom domain)

1. In `index.html`, replace the relative `og:image` / `twitter:image` paths (`/og-cover.jpg`) with absolute URLs on your final domain, e.g. `https://your-domain.com/og-cover.jpg`, and add `<meta property="og:url" …>` with the live URL. Social scrapers require absolute image URLs.
2. `public/og-cover.jpg` is a 1200 × 630 share card already wired into the meta tags — regenerate it if you change the headline.
3. If you later publish a ResolveX repository, update `projects[0]` in `src/data/content.js`: add `links.repo` and verified `tech`, remove `repoNote`, and adjust the closing note in `Projects.jsx`.
4. Optionally keep `public/robots.txt` and add a `sitemap.xml` once the final domain is known.

---

## Assets

All images are optimized WebP files in `public/assets/images/` with descriptive filenames and are served with explicit `width`/`height` to avoid layout shift.

- **Illustration & reference assets** — ship, captain avatar and gold treasure chest were cropped from reference illustration sheets and converted to WebP; the map, chest clipart sticker and sea are from the supplied reference kit. The compass rose, lighthouse, message bottle and wave layers are hand-coded SVG.
- **Real screenshots** — ResolveX, Sri Bharathi Tailors, Disk Arm Optimizer, First-Farmer and the NANDUI.in showcase were converted from the uploaded screenshots. They were not mocked up.
- **Fonts** — Cormorant Garamond, Goudy Bookletter 1911 and Karla via Google Fonts, with safe system fallbacks.
- Nothing is loaded from third-party trackers or scripts.

---

## Checks performed on the final build

The following were run on the final code; re-run them after any changes:

- **Scaffold & build:** `npm run build` succeeds with Vite 8; `npm audit` reports 0 vulnerabilities.
- **Automated browser checks (41/41 passed, run against the production `vite preview` build in headless Chrome via Playwright):**
  - reveals activated and every image loaded after wheel-scrolling the full page;
  - all in-page anchors resolve; all external links use `target="_blank"` + `rel="noopener noreferrer"`; every required real URL is present and only the three verified repo URLs are linked;
  - lightbox opens as a modal, Escape closes it, backdrop click closes it, focus returns to the trigger;
  - form rejects empty/invalid input with inline errors and focus on the first invalid field; valid input produces a `mailto:` draft with the explicit “Nothing was sent automatically” notice; copy-to-clipboard works; editing clears the stale draft;
  - mobile menu opens, locks scroll, traps focus, closes on link click/Escape, restores focus;
  - mobile lightbox fits the viewport; form controls are ≥ 44 px tall;
  - back-to-top returns to the top;
  - no console errors, warnings or failed requests on desktop or mobile;
  - reduced-motion mode shows content immediately and disables animations.
- **Responsive layout checks** at 320×640, 390×844, 768×1024, 1000×700, 1280×800 and 1440×900: no horizontal overflow or layout errors, and every section was visually reviewed in screenshots.

> External destinations (GitHub, LinkedIn, sribharathitailors.com, nandui.in) were verified from the supplied URLs/READMEs during content research; the test run above checks the links as wired in the page, not live availability of third-party sites.
