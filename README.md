# Riverside Archers Website

Official website for **Riverside Archers** (Est. 1952)—Southern California’s oldest hunting-focused, members-only outdoor walking archery club located in the Riverside/Corona foothills.

Built for speed, zero bloat, and easy maintenance by club volunteers and contributors.

---

## Tech Stack & Architecture Rules

* **Framework:** [Astro](https://astro.build/) (Static Site Generation)
* **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) via `@tailwindcss/vite`
  * **CSS-First Config:** All brand colors and theme tokens live in `src/styles/global.css` under `@theme`. **Do not** create a legacy `tailwind.config.mjs` or `.js` file.
* **Interactivity:** [Alpine.js](https://alpinejs.dev/) (`@astrojs/alpinejs`)
  * Used strictly for lightweight client-side UI state (mobile navigation drawer, FAQ accordions, and calendar category filters).
  * Always include `x-cloak` on elements toggled by `x-show` to prevent Flash of Unstyled Content (FOUC).
  * Do not introduce React, Vue, or heavy JS component libraries.

---

## Local Development Setup

### Prerequisites
* [Node.js](https://nodejs.org/) v18.17.1+ (or v20+ LTS recommended)
* `npm` (bundled with Node.js)

### Commands

```bash
# 1. Install dependencies
npm install

# 2. Start local dev server (http://localhost:4321)
npm run dev

# 3. Build production static site into ./dist/
npm run build

# 4. Preview the exact production build locally
npm run preview
```

---

## Project Structure

```text
/
├── public/
│   └── images/                 # Static images served from root (/images/...)
│       └── range/              # Range gallery photos (strictly lowercase filenames)
├── src/
│   ├── components/
│   │   ├── Faq.astro           # Alpine.js FAQ accordion (used on /club)
│   │   ├── Features.astro      # Homepage Bento grid
│   │   ├── Footer.astro        # Final CTA banner + multi-column footer
│   │   ├── Hero.astro          # Homepage hero section
│   │   ├── Locations.astro     # Google Maps pin, hours, and range coordinates
│   │   ├── Navbar.astro        # Sticky header + Alpine mobile menu
│   │   ├── SocialProof.astro   # Est. 1952 / 3-metric trust strip
│   │   └── UpcomingEvents.astro # Band-tour-style event cards + Alpine filter
│   ├── data/
│   │   └── events.ts           # Single source of truth for shoots, meetings & work parties
│   ├── layouts/
│   │   └── BaseLayout.astro    # Global HTML shell, metadata, Navbar, and Footer
│   ├── pages/
│   │   ├── index.astro         # Prospect-focused landing page (/)
│   │   ├── range.astro         # The Range: course details, 4-photo gallery, map (/range)
│   │   ├── club.astro          # The Club: history, dues, officers, FAQ (/club)
│   │   └── calendar.astro      # Member Hub: full filterable event schedule (/calendar)
│   └── styles/
│       └── global.css          # Tailwind v4 @import, @theme colors, and [x-cloak]
├── astro.config.mjs            # Astro + Tailwind v4 + Alpine.js integration config
└── package.json
```

---

## Common Content Updates

### 1. Adding or Updating Shoots & Club Events
All events on both the homepage (`/`) and the member calendar (`/calendar`) pull from a single file: **`src/data/events.ts`**.

Add a new object to the `upcomingEvents` array:

```ts
{
  id: 'may-3d-shoot',
  month: 'MAY',
  day: '17',
  dayOfWeek: 'SUN',
  time: '7:30 AM Registration · 8:30 AM Start',
  title: 'May 3D Hunter Shoot',
  category: '3D Shoot', // Options: '3D Shoot' | 'Club Meeting' | 'Work Party' | 'Tournament'
  description: '28 unmarked 3D targets across the foothill walking course.',
  signupUrl: 'https://...',
  ctaLabel: 'Register Now',
  membersOnly: false,
}
```

### 2. Updating Membership Rates or Club Officers
Edit the `membershipTiers` or `officers` arrays at the top of **`src/pages/club.astro`**.

### 3. Adding or Swapping Range Photos
* **Naming Rule (Critical):** Production Linux servers are **case-sensitive** (unlike macOS). Always use strictly lowercase filenames with hyphens (e.g., `canyon-shot.jpg`, never `Canyon_Shot.JPG`).
* **Static Images:** Drop files into `public/images/range/` and reference them in `src/pages/range.astro` as `/images/range/filename.jpg` (do not include `/public/` in the path).
* **Optimized Images:** If using Astro's `<Image />` component, place raw images in `src/assets/` and import them in the `.astro` frontmatter.

---

## Brand & Color Tokens

Defined in `src/styles/global.css` via Tailwind v4 `@theme`:

| Token | Hex | Usage |
| :--- | :--- | :--- |
| `bg-forest` / `text-forest` | `#1B4332` | Primary headers, navbar, footer, featured cards |
| `bg-forest-dark` | `#133024` | Dark accents, mobile menu, hover states |
| `bg-ochre-bright` | `#EAB308` | Primary CTA buttons (always pair with `text-charcoal` for WCAG AA/AAA contrast) |
| `bg-ochre` / `text-ochre-dark` | `#D97706` / `#B45309` | CTA hover states, eyebrow labels on light backgrounds |
| `bg-offwhite` | `#F8FAFC` | Primary page background |
| `bg-stone` | `#F3F4F6` | Alternating section backgrounds |
| `text-charcoal` | `#111827` | Primary body copy on light backgrounds |

---

## Contributing Guidelines

1. **Branching:** Create a feature branch from `main` (e.g., `feat/spring-shoot-banner` or `fix/officer-emails`).
2. **Keep It Static:** Avoid adding client-side JavaScript unless strictly needed for UI state.
3. **Accessibility:** Maintain WCAG AA color contrast, descriptive `alt` text on all photos, semantic HTML5 landmarks, and `aria-expanded` attributes on interactive Alpine controls.
4. **Pre-PR Check:** Run `npm run build && npm run preview` locally to confirm zero TypeScript, Astro, or broken-image errors before opening a Pull Request.