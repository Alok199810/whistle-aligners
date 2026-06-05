# Whistle Aligners — Frontend Assessment



---

## Setup Instructions

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

> Built with **React + Vite**. Node.js 16+ required.

---

## Sections Built (3 Figma Frames)

| # | Section | Description |
|---|---------|-------------|
| 1 | **Hero** | Announcement bar, navbar, headline, lead capture form, clinic banner, animated scrolling strip |
| 2 | **Results You'll Love** | Before/After cards with concern labels and treatment durations — data-driven |
| 3 | **Why Whistle?** | Four feature cards with icons, hover interactions |

---

## API Used

**DummyJSON** — `https://dummyjson.com/products?limit=4&select=id,title,category`

The Figma's "Results You'll Love" section shows dental before/after cases — this content (patient concern, duration, images) doesn't exist in any public REST API. I used DummyJSON to satisfy the fetch requirement (useEffect + useState + loading/error states), then overlaid dental concern metadata from a local mapping array. This approach is documented in `src/components/Results.jsx` with inline comments.

---

## Interactions Implemented

- **Hero form** — radio buttons, controlled inputs, form submission with success state
- **Book a Free Scan button** — hover: lift + purple glow shadow
- **Result cards** — hover: card lift + image zoom + border highlight
- **Why Whistle cards** — hover: card lift + icon background change + title color shift
- **Scrolling strip** — CSS `marquee`-style infinite scroll animation

---

## Approach

I focused on matching the Whistle brand's purple + white palette, using `DM Serif Display` for headings and `DM Sans` for body text — clean, medical-grade feel. All CSS is hand-written using CSS custom properties (no UI libraries). The fetch lifecycle in `Results.jsx` covers the full loading → success → error cycle with a shimmer skeleton loader and a retry button on error. Responsive breakpoints cover mobile (≤500px), tablet (≤900px), and desktop.

---

## Project Structure

```
src/
├── components/
│   ├── Hero.jsx          # Section 1 — Hero + form
│   ├── Results.jsx       # Section 2 — Before/After cards (API-driven)
│   └── WhyWhistle.jsx    # Section 3 — Feature cards
├── styles/
│   ├── global.css        # Design tokens + reset
│   ├── Hero.css
│   ├── Results.css
│   └── WhyWhistle.css
├── App.jsx
└── main.jsx
```

---

*Frontend Assessment — Unbundl — v1.0*
