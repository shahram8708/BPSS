# ⚽ BPSS — Bangalore Premier Soccer School

> **Bengaluru's premier AIFF-recognized football academy website — built for families, coaches, and future champions.**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.3-7952B3?style=flat-square&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![Last Commit](https://img.shields.io/badge/last%20commit-April%202026-brightgreen?style=flat-square)]()
[![License](https://img.shields.io/badge/license-All%20Rights%20Reserved-red?style=flat-square)]()

---

## 📋 Table of Contents

- [About the Project](#about-the-project)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running the Project](#running-the-project)
- [Usage](#usage)
- [Pages & Sections](#pages--sections)
- [Configuration](#configuration)
- [Testing](#testing)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [Roadmap](#roadmap)
- [License](#license)
- [Acknowledgements](#acknowledgements)
- [Contact](#contact)

---

## About the Project

BPSS (Bangalore Premier Soccer School) is a real football academy founded in 2007 in Bengaluru, Karnataka. Certified by the All India Football Federation (AIFF) as a Grassroots Program partner, it runs structured training for players aged 3 to 21 across multiple locations in the city.

This repository is the **complete static website** for BPSS — the digital home for prospective parents, enrolled students, and the broader Bengaluru football community. The site communicates the academy's programs, coaches, achievements, and contact information clearly and beautifully across every device.

The project was built with one guiding principle: a family in Bengaluru searching for football coaching for their child should land on this page and immediately feel confident, informed, and ready to pick up the phone. There's no backend, no CMS, no build pipeline — just clean, fast, well-organized HTML, CSS, and JavaScript that any developer can open and understand in minutes.

---

## Key Features

- **Full responsive layout** built on Bootstrap 5.3, looking sharp on mobile, tablet, and desktop without a single media query hack.
- **Animated statistics counter** that triggers via IntersectionObserver when the stats section scrolls into view — counting up to real numbers like 500+ students and 15+ tournaments.
- **Photo gallery with lightbox** — keyboard-navigable (arrow keys + Escape), swipe-gesture support on touch devices, and proper ARIA roles throughout.
- **Testimonials carousel** with autoplay (5-second interval), touch swipe, dot navigation, and auto-pause on hover.
- **Contact form with live validation and localStorage persistence** — your half-filled form survives a browser refresh, and "Enquire Now" buttons on program cards pre-select the right program in the dropdown.
- **Scroll-reveal animations** on every content section using IntersectionObserver — no heavy animation library required.
- **Sticky navbar** that adds a `scrolled` class after 80px of scroll, tracks and highlights the active section in real time, and auto-collapses the mobile menu on link click.
- **Promotional banner** for the Summer Football Program 2026, dismissable per session via `sessionStorage`.
- **WhatsApp floating button** with a pre-composed message, so a parent can start a conversation in one tap.
- **Dedicated Programs page** with detailed breakdowns of all six age-group programs (U-5 through U-21).
- **Full-screen Gallery page** with a filtered/searchable grid of training and match-day photos.
- **Custom 404 page** that keeps branding intact and guides lost visitors back home.
- **Full SEO setup** — unique `<title>`, `<meta description>`, Open Graph, and Twitter Card tags on every page.
- **Accessibility-first** — skip links, ARIA labels, `aria-live` regions, focus management in the lightbox, and keyboard support throughout.

---

## Tech Stack

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| HTML5 | — | Page structure and semantic markup |
| CSS3 | — | Styling, custom properties (design tokens), animations |
| JavaScript | ES6 (Vanilla) | All interactivity — no frameworks |
| Bootstrap | 5.3.3 | Responsive grid, utility classes, navbar collapse |

### Fonts & Icons
| Resource | Provider | Usage |
|---|---|---|
| Oswald | Google Fonts | Display headings (H1–H3) |
| DM Sans | Google Fonts | Body copy, labels, UI text |
| WhatsApp / Instagram SVG icons | Inline SVG | Social links and floating button |

### External CDNs (loaded at runtime)
| Library | CDN | Notes |
|---|---|---|
| Bootstrap 5.3.3 CSS | jsDelivr | Loaded in `<head>` |
| Bootstrap 5.3.3 JS Bundle | jsDelivr | Loaded before `</body>` |
| Google Fonts | fonts.googleapis.com | Oswald + DM Sans |

### DevOps / Tooling
| Tool | Purpose |
|---|---|
| Git | Version control (`.git` present, remote: GitHub) |
| Any static web server | Local development (Python, VS Code Live Server, etc.) |

> **No build step. No npm. No bundler. No transpiler.** Every file is ready to serve as-is.

---

## Project Structure

```
BPSS/
├── index.html                  # Main single-page site (Home, About, Stats, Programs, Achievements, Gallery, Coaches, Testimonials, Contact)
├── programs.html               # Dedicated Programs page — detailed breakdown of all six age-group programs
├── gallery.html                # Full-screen photo gallery with filter/grid layout
├── 404.html                    # Custom 404 error page
│
└── assets/
    ├── css/
    │   ├── main.css            # Global design tokens (:root CSS vars), resets, typography, buttons, utilities
    │   ├── animations.css      # Scroll-reveal keyframes and .reveal / .revealed transition classes
    │   ├── navbar.css          # Sticky navbar styles, scrolled state, active link indicator, mobile menu
    │   ├── hero.css            # Hero section — full-viewport background image, overlay, title, CTAs, scroll indicator
    │   ├── sections.css        # Styles for About, Stats, Programs, Achievements timeline, Coaches, Testimonials
    │   ├── gallery.css         # Gallery grid, hover overlays, lightbox modal (desktop + mobile)
    │   ├── contact.css         # Contact form, info panel, Google Maps embed, success state, form validation feedback
    │   └── footer.css          # Footer layout, brand, links, social icons, copyright bar
    │
    ├── js/
    │   ├── main.js             # DOMContentLoaded bootstrapper — calls all init functions in order; handles promo banner + URL param prefill
    │   ├── navbar.js           # Scroll state (scrolled class), active section tracking, mobile menu collapse-on-click
    │   ├── smooth-scroll.js    # Smooth scroll for all anchor links, offset by navbar height
    │   ├── counter.js          # IntersectionObserver-triggered animated counter for .stat-number elements
    │   ├── scroll-reveal.js    # IntersectionObserver that adds .revealed to .reveal elements as they enter the viewport
    │   ├── gallery.js          # Gallery lightbox — open/close, prev/next, keyboard nav, touch swipe, focus management
    │   ├── testimonials.js     # Testimonial carousel — autoplay, prev/next buttons, dot nav, touch swipe, pause on hover
    │   └── contact-form.js     # Form validation (name, phone, email), localStorage persistence per field, enquire-btn prefill
    │
    └── img/                    # Image assets (not included in repo — add your own)
        ├── hero/
        │   └── hero-bg.jpg     # Full-viewport hero background image
        ├── about/
        │   └── about-team.jpg  # About section team photo
        ├── coaches/
        │   ├── coach-jayavandan.jpg
        │   ├── coach-sunil.jpg
        │   ├── coach-deepa.jpg
        │   └── coach-arjun.jpg
        ├── gallery/
        │   ├── training-cones.jpg
        │   ├── coach-demo.jpg
        │   ├── u12-team-photo.jpg
        │   ├── bronze-cup.jpg
        │   ├── goalkeeper-save.jpg
        │   ├── warmup.jpg
        │   ├── tactical-board.jpg
        │   ├── goal-celebration.jpg
        │   ├── team-huddle.jpg
        │   ├── summer-camp.jpg
        │   ├── heading-practice.jpg
        │   └── u8-match.jpg
        └── logo/
            ├── logo.png
            └── favicon.ico
```

---

## Getting Started

### Prerequisites

This project has **zero build dependencies**. You only need:

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local web server (for development) — choose whichever you prefer:

| Option | How to get it |
|---|---|
| [VS Code Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) | Install the extension, right-click `index.html` → "Open with Live Server" |
| Python (built-in) | Comes with Python 3. No install needed if Python is already on your system |
| [Node.js `serve`](https://www.npmjs.com/package/serve) | `npm install -g serve` |

> You technically *can* open `index.html` directly from the filesystem (`file://`) and most things will work, but the Google Maps embed and some font loading works better over `http://localhost`.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/shahram8708/BPSS.git
   ```

2. **Enter the project folder:**
   ```bash
   cd BPSS
   ```

3. **Add your images** (the `assets/img/` directory is not included in the repository — add your own photos following the structure described in [Project Structure](#project-structure) above).

That's it. There is no `npm install`, no `pip install`, no `.env` file to configure.

### Running the Project

**Option A — Python (no extra installs):**
```bash
# Python 3
python3 -m http.server 8080
```
Then open [http://localhost:8080](http://localhost:8080) in your browser.

**Option B — VS Code Live Server:**
```
Right-click index.html in the Explorer panel → "Open with Live Server"
```
The browser opens automatically at `http://127.0.0.1:5500`.

**Option C — Node.js `serve`:**
```bash
npx serve .
```
Then open [http://localhost:3000](http://localhost:3000).

---

## Usage

### Navigating the site

| Page | URL | Description |
|---|---|---|
| Home | `index.html` | Main landing page — all core sections |
| Programs | `programs.html` | Detailed page for all six training programs |
| Gallery | `gallery.html` | Full photo gallery grid |
| 404 | `404.html` | Custom error page |

### Enquiring about a program

Every "Enquire Now →" button on the program cards passes a `data-program` attribute (e.g. `data-program="U-10"`) that automatically pre-selects the correct option in the contact form's program dropdown. When navigating from `programs.html` with a `?program=U-16` URL parameter, the same pre-selection happens on page load.

### WhatsApp quick contact

The floating green WhatsApp button in the bottom-right corner opens WhatsApp with a pre-composed message:
```
Hi BPSS, I'd like to know more about your football programs
```
Direct link: `https://wa.me/919886519883?text=Hi%20BPSS%2C%20I%27d%20like%20to%20know%20more%20about%20your%20football%20programs`

### Dismissing the promo banner

The Summer Program 2026 banner at the top of the page can be closed with the `×` button. It stays dismissed for the rest of the browser session (stored in `sessionStorage` under the key `bpss_promo_dismissed`).

---

## Pages & Sections

### `index.html` — Sections in order

| Section | ID / Selector | Description |
|---|---|---|
| Hero | `#home` | Full-viewport background image, tagline, dual CTA buttons |
| About | `#about` | Academy story, highlights, floating "17+ Years" badge |
| Stats | `.stats-section` | Animated counters: Founded 2007, 500+ Students, 210+ Posts, 1400+ Followers, 15+ Tournaments, 3+ Locations |
| Programs | `#programs` | Six age-group program cards (U-5 through U-21) |
| Achievements | `#achievements` | Timeline of major milestones (2007–2025) |
| Gallery | `#gallery` | 12-image preview grid with lightbox; links to `gallery.html` |
| Coaches | `#coaches` | Four coach profile cards with certifications |
| Testimonials | `.testimonials-section` | Autoplay carousel with 5 parent/student quotes |
| Contact | `#contact` | Enquiry form + contact info panel + embedded Google Map |
| Footer | `site-footer` | Links, social, copyright |

### `programs.html` — Programs covered

- **U-5 Little Kickers** — Ages 3–5, motor skills, parent-participation
- **U-8 Mini Stars** — Ages 6–8, ball confidence, short-sided games
- **U-10 Junior Strikers** — Ages 8–10, TCL tournament participation
- **U-12 Rising Ballers** — Ages 10–12, competitive fixtures, positional training
- **U-16 Academy Elite** — Ages 13–16, high-intensity sessions, video analysis
- **U-21 Senior Academy** — Ages 17–21, pre-professional standards, scouting pathway

---

## Configuration

There are no configuration files, environment variables, or `.env` files in this project. Everything is configured directly in the HTML and CSS source files.

### Design tokens (CSS custom properties)

All colours, fonts, spacing, shadows, and transitions are defined as CSS custom properties in `assets/css/main.css` under the `:root` selector. Change them once, and the entire site updates:

```css
:root {
  --bpss-green:       #1a7a2e;   /* Primary brand green */
  --bpss-green-light: #2ecc50;   /* Hover state green */
  --bpss-green-dark:  #0d4a1a;   /* Dark variant */
  --bpss-orange:      #FF6B00;   /* Accent / CTA colour */
  --bpss-orange-light:#FF8C33;   /* Hover state orange */

  --font-display: 'Oswald', sans-serif;   /* Headings */
  --font-body:    'DM Sans', sans-serif;  /* Body copy */

  --navbar-height:        72px;
  --navbar-height-mobile: 64px;
  --section-py:           80px;
  --section-py-mobile:    50px;
}
```

### Contact details

To update the phone number, email, WhatsApp link, address, or Instagram handle, search for the following strings across all `.html` files:

| What to change | Search for |
|---|---|
| Phone number | `+91 98865 19883` / `+919886519883` |
| WhatsApp link | `https://wa.me/919886519883` |
| Instagram handle | `@bpss_football` / `bpss_football/` |
| Address | `Jayanagar & Multiple Locations` |
| Google Maps embed | The `<iframe src="https://www.google.com/maps/embed?...">` in `index.html` |

### Promo banner

The announcement banner text lives in `index.html`, `programs.html`, and `gallery.html`:
```html
<span>🌞 Summer Football Program 2026 — Enrollments are now OPEN!</span>
```
Update this string across all three pages to change the current promotion.

---

## Testing

There is **no automated test suite** in this project. It is a static website with no build pipeline, no unit tests, no integration tests, and no end-to-end test runner configured.

**Manual testing checklist** (recommended before any deployment):

- [ ] Open `index.html` on Chrome, Firefox, Safari, and Edge
- [ ] Test on a real mobile device (or DevTools device emulation) at 375px, 768px, and 1280px widths
- [ ] Click every nav link and confirm smooth scroll + active state updates correctly
- [ ] Open the gallery lightbox, navigate with arrow keys, close with Escape
- [ ] Swipe the gallery lightbox and testimonials carousel on a touch device
- [ ] Submit the contact form with invalid inputs — verify each validation error appears
- [ ] Submit the contact form with valid inputs — verify the success state appears
- [ ] Refresh mid-form and confirm field values are restored from `localStorage`
- [ ] Click "Enquire Now" on a program card and confirm the contact form's dropdown pre-selects the correct program
- [ ] Click the × on the promo banner, refresh the page — confirm it stays hidden
- [ ] Navigate to `404.html` directly and confirm the custom error page renders
- [ ] Check all external links (Instagram, WhatsApp) open in new tabs

---

## Deployment

Because this is a pure static site (HTML + CSS + JS + images), it deploys to virtually any hosting provider with zero configuration. Choose whatever suits you:

### Option 1 — GitHub Pages (free, recommended for quick deploys)

1. Push the repository to GitHub.
2. Go to **Settings → Pages**.
3. Set **Source** to `Deploy from a branch`, select `main`, root `/`.
4. Click **Save**. Your site is live at `https://<username>.github.io/BPSS/` within a minute.

### Option 2 — Netlify (free tier, drag-and-drop)

1. Go to [netlify.com](https://www.netlify.com) and log in.
2. Drag the entire `BPSS/` folder onto the Netlify dashboard.
3. Done. You'll get a `*.netlify.app` URL instantly.

For a proper deploy with a custom domain and auto-deploy on git push:
```bash
# Install the Netlify CLI
npm install -g netlify-cli

# Deploy from the project root
netlify deploy --prod --dir .
```

### Option 3 — Vercel

```bash
npm install -g vercel
vercel --prod
```
Vercel auto-detects static files and deploys with a global CDN.

### Option 4 — Traditional web hosting (cPanel / FTP)

1. Zip the `BPSS/` folder contents (not the folder itself — just what's inside).
2. Upload via cPanel File Manager or FTP to `public_html/`.
3. Unzip in place.

### Important: 404 page routing

If you're deploying to Netlify, add a `_redirects` file in the project root to serve your custom 404:
```
/*    /index.html   200
/404  /404.html     404
```

For Apache hosting, add a `.htaccess` file:
```apache
ErrorDocument 404 /404.html
```

---

## Contributing

Contributions are welcome — whether that's a bug fix, a new section, an accessibility improvement, or just fixing a typo on the programs page.

### Steps

1. **Fork** the repository on GitHub.
2. **Create a branch** for your change:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Make your changes.** Keep CSS inside the relevant modular file (`navbar.css` for navbar changes, `sections.css` for section changes, etc.).
4. **Test manually** across browsers and screen sizes (see the [Testing](#testing) checklist above).
5. **Commit** with a clear message:
   ```bash
   git commit -m "feat: add filter buttons to gallery page"
   ```
6. **Push** your branch:
   ```bash
   git push origin feature/your-feature-name
   ```
7. Open a **Pull Request** on GitHub with a clear description of what changed and why.

### Code style conventions

- **HTML**: Use semantic elements. Every interactive element needs an `aria-label` if its visible text isn't self-explanatory. Images need meaningful `alt` text.
- **CSS**: Add new variables to `:root` in `main.css` rather than hardcoding hex values. Keep component-level styles in the correct modular CSS file.
- **JavaScript**: All functions are named and exposed on `window` so `main.js` can call them. Follow the existing pattern: one file per feature, one `initXxx()` function per file.
- **No external JS dependencies** — keep it dependency-free.

### Reporting bugs

Open a GitHub Issue with the following:
- **Browser and version** (e.g. Chrome 124 on macOS)
- **Device / screen size** (e.g. iPhone 13, 390px)
- **Steps to reproduce**
- **What you expected** vs **what actually happened**
- A screenshot if relevant

### Requesting features

Open a GitHub Issue with `[Feature Request]` in the title and describe what you'd like added and why it would benefit the BPSS community.

---

## Roadmap

Based on the current state of the codebase and natural next steps for a football academy site:

- [x] Responsive multi-page static site
- [x] Animated counters, scroll-reveal, lightbox gallery
- [x] Testimonials carousel with autoplay and swipe
- [x] Contact form with validation and localStorage persistence
- [x] WhatsApp floating CTA
- [x] Custom 404 page
- [x] Full SEO meta tags (OG, Twitter Card)
- [ ] **Backend contact form integration** — the form currently shows a success state but doesn't actually send data anywhere; connect to Formspree, EmailJS, or a custom server endpoint
- [ ] **Image asset directory committed to repo** — currently the `assets/img/` folder is absent and needs real photos
- [ ] **Filter/search on gallery.html** — a category filter (Training / Match Day / Tournament / Team) would improve discoverability
- [ ] **Cookie consent banner** — required for GDPR compliance if the site attracts European visitors
- [ ] **Performance audit** — lazy-load the hero background image on mobile, consider self-hosting fonts
- [ ] **Sitemap.xml and robots.txt** — important for SEO once deployed to a real domain
- [ ] **Dark mode support** — the CSS token system makes this straightforward to add
- [ ] **Blog / News section** — a simple update log for tournament results, summer camp announcements, etc.

---

## License

No `LICENSE` file was found in this repository.

The footer copyright notice reads:

> © 2026 Bangalore Premier Soccer School. All rights reserved.

This project should be treated as **All Rights Reserved** unless the repository owner explicitly adds an open-source license. If you intend to contribute or fork this project, please contact the BPSS team directly for permission.

---

## Acknowledgements

- **[Bootstrap 5.3.3](https://getbootstrap.com/)** — the responsive grid and utility classes that make the layout work across every screen size without re-inventing the wheel.
- **[Google Fonts](https://fonts.google.com/)** — Oswald for the powerful display headings, DM Sans for readable body copy. Both are free and load beautifully.
- **[AIFF Grassroots Program](https://www.the-aiff.com/)** — the national football federation certification that gives BPSS's coaching methodology its credibility.
- **[The Community League (TCL)](https://www.instagram.com/tcl.india/)** — Karnataka's AIFF-supported baby league, where BPSS earned Bronze Cup victories in both U-10 and U-12 in 2023.
- **[shields.io](https://shields.io/)** — for the clean README badges.

---

## Contact

**BPSS Football Academy**
📞 [+91 98865 19883](tel:+919886519883) — Mon–Sat, 9am–7pm IST
📍 Jayanagar & Multiple Locations, Bengaluru, Karnataka, India
📸 Instagram: [@bpss_football](https://www.instagram.com/bpss_football/)
💬 WhatsApp: [Message us directly](https://wa.me/919886519883?text=Hi%20BPSS%2C%20I%27d%20like%20to%20know%20more%20about%20your%20football%20programs)
---

*README generated from full codebase analysis. All sections reflect the actual project structure and code found in the repository.*
