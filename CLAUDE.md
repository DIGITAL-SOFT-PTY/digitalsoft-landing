# CLAUDE.md — DigitalSoft Landing Page

AI assistant reference for the `digitalsoft-landing` repository. Read this before making any changes.

---

## Project Overview

Corporate landing page for **DigitalSoft**, a web development and IT consulting company based in Panama. Built as a single-page application (no router) with smooth-scroll hash navigation between sections.

- **Language**: Spanish throughout (content, labels, section IDs)
- **Architecture**: Single-page, no routing library
- **Deployed**: Vite SPA, targets Vercel / Netlify

---

## Tech Stack

| Tool | Version | Role |
|---|---|---|
| React | ^18.3.1 | UI framework |
| Vite | ^5.4.8 | Dev server + bundler |
| Tailwind CSS | **v4**.2.2 | Utility-first styling |
| @tailwindcss/vite | ^4.2.2 | Tailwind v4 Vite plugin |
| lucide-react | ^0.446.0 | SVG icons |
| @emailjs/browser | ^4.4.1 | Client-side email (Contact form) |

> **Important**: This project uses **Tailwind CSS v4**, not v3. The config API, plugin system, and some utilities differ from v3. There is no `tailwind.config.js` — configuration lives in `src/index.css` via `@import "tailwindcss"`.

**Language**: Plain JavaScript + JSX. No TypeScript (despite `@types/react` in devDependencies).

**No testing framework** is configured (no Jest, Vitest, or Cypress).

---

## Development Commands

```bash
npm install          # Install dependencies
npm run dev          # Dev server at http://localhost:5173 (HMR enabled)
npm run build        # Production build → dist/
npm run preview      # Serve dist/ locally
```

---

## Project Structure

```
digitalsoft-landing/
├── public/
│   └── icon.svg                    # Favicon (SVG hexagon with neural network)
├── src/
│   ├── main.jsx                    # React 18 entry — mounts App in StrictMode
│   ├── App.jsx                     # Root: composes all sections + useScrollReveal hook
│   ├── index.css                   # Tailwind import, CSS variables, global animations
│   └── components/
│       ├── Logo.jsx                # Reusable brand SVG logo
│       ├── Navbar.jsx              # Fixed nav bar with scroll detection + mobile menu
│       ├── Hero.jsx                # Full-screen hero, CountUp stats, code particles
│       ├── TechTicker.jsx          # Infinite marquee of 24 technologies (pause-on-hover)
│       ├── Services.jsx            # 3×2 grid of service cards
│       ├── About.jsx               # Value prop + 4 stat cards
│       ├── Team.jsx                # 1 human CEO + 5 AI agent cards
│       ├── Portfolio.jsx           # 3×2 grid of project cards with industry badges
│       ├── Process.jsx             # 4-step "Cómo trabajamos" section
│       ├── CtaBanner.jsx           # Conversion banner with glassmorphism effect
│       ├── Contact.jsx             # EmailJS contact form
│       └── Footer.jsx              # Links, socials, copyright
├── index.html                      # HTML entry: lang="es", Google Fonts, root div
├── vite.config.js                  # Vite config (React + Tailwind plugins only)
└── package.json
```

---

## Design System

### Color Palette

All colors are defined as CSS custom properties in `src/index.css` and applied via inline `style` objects in components (not Tailwind color utilities).

```css
--primary:    #0A2540   /* Dark navy — dark section backgrounds, navbar */
--secondary:  #2F80ED   /* Electric blue — CTAs, links, icons */
--accent:     #6C5CE7   /* Purple — gradients, AI agent badges */
--text:       #1C1C1E   /* Dark gray — body text on light sections */
--background: #F2F4F7   /* Light gray — light section backgrounds */
--white:      #FFFFFF   /* Cards, surfaces */
```

**Brand gradient**: `linear-gradient(135deg, #2F80ED 0%, #6C5CE7 100%)`

### Section Color Scheme

Sections alternate dark/light:

| Section | Background | Text |
|---|---|---|
| Navbar, Hero | `#0A2540` | white |
| Tech Ticker, Footer | `#0A2540` | white/muted |
| Services, Team, Process, Contact | `#F2F4F7` | `#0A2540` |
| About, Portfolio, CtaBanner | `#0A2540` | white |

**Always maintain this alternating dark/light pattern** when adding new sections.

### Typography

- **Font**: Inter (Google Fonts), weights 400–800
- **No Tailwind font utilities for the primary font** — it's loaded via `<link>` in `index.html` and applied through the body font-family fallback chain in `index.css`

---

## Styling Conventions

This project uses a **hybrid styling approach**:

1. **Tailwind CSS v4 classes**: layout (`flex`, `grid`, `col-span-*`), spacing (`p-`, `m-`, `gap-`), responsive breakpoints (`md:`, `lg:`), transitions (`transition-*`), typography scale (`text-xl`, `font-bold`)

2. **Inline `style` objects**: precise brand colors, gradients, filters, box-shadows, and any value not in Tailwind's default scale

3. **Inline event handlers for hover**: Tailwind's `hover:` prefix works for simple cases, but complex hover effects (changing `box-shadow`, `border-color`) use `onMouseEnter`/`onMouseLeave` directly on the element:
   ```jsx
   onMouseEnter={e => {
     e.currentTarget.style.boxShadow = '0 20px 40px rgba(47,128,237,0.15)'
     e.currentTarget.style.borderColor = '#2F80ED'
   }}
   onMouseLeave={e => {
     e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)'
     e.currentTarget.style.borderColor = 'transparent'
   }}
   ```
   This is the established pattern — follow it when adding new hover interactions.

4. **No CSS Modules, no SCSS**

---

## Scroll Reveal Animation

Elements that should animate in on scroll must have the class `reveal`. Optionally use `reveal-delay-1` through `reveal-delay-5` for staggered entrance.

```jsx
<div className="reveal reveal-delay-2">...</div>
```

The `useScrollReveal` hook in `App.jsx` uses `IntersectionObserver` (threshold: 0.12) and adds the `visible` class when an element enters the viewport. The CSS transition lives in `index.css`.

---

## Page Sections & Navigation

Sections are composed sequentially in `App.jsx`. Navigation uses hash links that match `id` attributes on section wrappers:

| Hash | Section Component | `id` on element |
|---|---|---|
| `#servicios` | Services.jsx | `id="servicios"` |
| `#nosotros` | About.jsx | `id="nosotros"` |
| `#equipo` | Team.jsx | `id="equipo"` |
| `#portafolio` | Portfolio.jsx | `id="portafolio"` |
| `#proceso` | Process.jsx | `id="proceso"` |
| `#contacto` | Contact.jsx | `id="contacto"` |

Note: `#proceso` is not linked in the Navbar intentionally — it is a visual enhancement section, not a top-level destination.

**When adding a new section**: add it to `App.jsx`, give it an `id`, and add a link in `Navbar.jsx`.

---

## Content Structure (Data Arrays)

Most section content is defined as arrays near the top of each component file. To update content, edit these arrays — do not touch JSX structure unless the layout must change.

| Data to change | File | Variable name |
|---|---|---|
| Services | `src/components/Services.jsx` | `services` array |
| Portfolio projects | `src/components/Portfolio.jsx` | `projects` array |
| Team members | `src/components/Team.jsx` | `members` array |
| Process steps | `src/components/Process.jsx` | `steps` array |
| Tech stack marquee | `src/components/TechTicker.jsx` | `row1` / `row2` arrays |
| Hero stats (CountUp) | `src/components/Hero.jsx` | stats array inside JSX |
| Contact info | `src/components/Contact.jsx` | `contactInfo` array |
| Footer nav links | `src/components/Footer.jsx` | inline JSX |

---

## Key Components

### `Logo.jsx`
Inline SVG with `useId` for unique `linearGradient` IDs (prevents conflicts when multiple instances render). Accepts a `size` prop (number, default `36`).

### `Hero.jsx` — CountUp
Contains a local `CountUp` component that animates numbers using `IntersectionObserver` + `requestAnimationFrame` with cubic ease-out. It fires once when the stat enters the viewport. Do not extract this to a separate file unless it's reused elsewhere.

### `Contact.jsx` — EmailJS
The form uses three constants that must be configured before the contact form works:
```js
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY'
```
These are currently hardcoded. For production, move them to `.env.local` and reference via `import.meta.env.VITE_*`. Form state cycles through: `null → 'sending' → 'success' | 'error'`.

### `Navbar.jsx`
- Fixed positioning, `z-50`
- Scroll listener adds backdrop blur + opacity at `scrollY > 20`
- Mobile menu toggle via local `isOpen` state
- Hamburger hidden at `md:` breakpoint and above

---

## Animations (defined in `src/index.css`)

| Name | Usage |
|---|---|
| `marquee-fwd` | TechTicker row 1 — scrolls left |
| `marquee-rev` | TechTicker row 2 — scrolls right |
| `float-up` | Hero code particles — float upward and fade |

All animations use GPU-composited properties (`transform`, `opacity`) — do not introduce animations that trigger layout or paint.

---

## Git Workflow

- **Development branch**: `dev`
- **Main branch**: `main`
- Push all changes to the development branch: `git push -u origin dev`
- Do not push directly to `main`

---

## What Does NOT Exist (don't assume it does)

- No TypeScript / no `.ts` or `.tsx` files
- No `tailwind.config.js` (Tailwind v4 — config is CSS-only)
- No routing library (no React Router, no Next.js)
- No test suite (no Jest, Vitest, Cypress, etc.)
- No state management library (no Redux, Zustand, etc.)
- No `.env` file (EmailJS keys are hardcoded in Contact.jsx)
- No error boundaries
- No i18n library (content is Spanish only, hardcoded)
- No image assets (only inline SVGs)
- No `eslint.config.*` or `.prettierrc`

---

## Common Pitfalls

1. **Tailwind v4 syntax**: The project uses Tailwind v4. Some v3 utilities or config patterns will not work. No `tailwind.config.js` exists. Do not create one.

2. **Color values are inline styles, not Tailwind classes**: `text-[#2F80ED]` or `bg-[#0A2540]` arbitrary values work in v4, but the existing codebase uses `style={{ color: '#2F80ED' }}`. Follow the existing pattern for consistency.

3. **Hover via event handlers**: The project intentionally uses `onMouseEnter`/`onMouseLeave` for hover effects that manipulate multiple CSS properties. Do not refactor to CSS-only unless specifically asked.

4. **Spanish section IDs**: Anchor links and `id` attributes are in Spanish (`#servicios`, `#nosotros`, etc.). Keep them consistent.

5. **No `React.memo` or `useMemo`**: This is a static marketing page — performance optimization via memoization is not needed and should not be added speculatively.

6. **`useId` in Logo.jsx**: The `useId` hook prevents duplicate SVG gradient IDs when Logo is rendered multiple times (Navbar + Footer). Do not replace it with a static string.

---

## Deploy Targets

| Platform | Method |
|---|---|
| Vercel | Connect repo or `vercel --prod` (auto-detects Vite) |
| Netlify | `npm run build` → upload `dist/`, add `public/_redirects` with `/* /index.html 200` |
| GitHub Pages | Set `base` in `vite.config.js`, use `gh-pages` package |

Build output: `dist/` (generated by `npm run build`, gitignored).
