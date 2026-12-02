# Stephen — Developer Portfolio

A modern, editorial-style personal portfolio built with **vanilla HTML5, CSS3 and JavaScript**. No frameworks, no build step — open `index.html` and it runs.

---

## Project structure

```
stephen-portfolio/
├── index.html          # Page content and semantic structure
├── images/
│   └── profile.jpg     # Your personal photograph (add this file yourself)
├── assets/
│   ├── css/
│   │   └── styles.css  # Design tokens, layout, components, responsive rules
│   └── js/
│       └── main.js     # Navigation, scroll reveals, clipboard, small interactions
└── README.md
```

### Add your photograph

Save your photograph as **`images/profile.jpg`** in the project root:

```
stephen-portfolio/images/profile.jpg
```

The hero profile card loads it automatically. A square-ish or portrait crop works best
(the card displays a wide 1.9:1 frame and crops with `object-fit: cover`, so keep your
face centred). If the file is missing, the card falls back to the original “S” monogram
and ring artwork, so the layout never breaks.

### What each file does

| File | Purpose |
| --- | --- |
| `index.html` | All seven sections: hero, about, skills, projects, journey, contact and footer. Includes comments marking the details you need to edit. |
| `assets/css/styles.css` | The full design system: colour tokens, typography, spacing, components, animations and breakpoints. Organised into numbered sections. |
| `assets/js/main.js` | Progressive enhancements only: mobile menu, active nav link, scroll progress, reveal animations, copy-to-clipboard and the placeholder-link notice. The site still works without it. |
| `README.md` | This guide. |

---

## Design direction

- **Palette** — warm paper (`#F5F2EA`), near-black ink (`#141511`) and a single terracotta accent (`#BC4F2B`), with deep pine and clay used inside the project artwork. The result is calm and editorial rather than the usual blue/purple developer template.
- **Typography** — *Instrument Serif* for display type, *Inter* for body copy and *JetBrains Mono* for labels and metadata. The serif/sans/mono mix creates hierarchy without needing heavy borders or boxes.
- **Layout** — a 1240px editorial grid, numbered section labels, an oversized hero name and asymmetric two-column sections. Generous whitespace and hairline rules do most of the visual work.
- **Project artwork** — the three project posters are drawn entirely in CSS (paper sheets, arches, authentication rings). No stock images, no fake screenshots, and they stay sharp at every size.
- **Motion** — a restrained set: scroll reveals, a technology marquee, a pointer-following hero glow and a subtle grain overlay. Everything respects `prefers-reduced-motion`.
- **Mobile** — a full-screen dark menu with staggered links, large touch targets, stacked cards and a dedicated single-column timeline.

---

## Run it locally

No installation required.

```bash
# Option 1 — open directly
open index.html

# Option 2 — serve locally (recommended)
python3 -m http.server 8000
# then visit http://localhost:8000
```

---

## Customise these placeholders

Search `index.html` for the values below and replace them. The important ones are also marked with `<!-- EDIT: ... -->` comments.

1. **Photograph** — add `images/profile.jpg` (see “Add your photograph” above).
2. **Location** — `[Your city]` in the hero profile card.
3. **Email** — `okopistephen1@gmail.com` is used in the mobile menu, contact section, copy button and footer. Update it everywhere if it changes.
4. **GitHub** — every GitHub link points to `https://github.com/okopistephen1-spec` (desktop nav, mobile menu, hero, project cards, contact and footer). No individual repository URLs are assumed.
5. **LinkedIn** — the LinkedIn URL is still `https://www.linkedin.com/in/your-profile`; replace it with your profile (or remove the link if you don't use LinkedIn).
6. **Project links** — the three `href="#"` links marked `data-placeholder`. Replace with live project or repository URLs and remove `data-placeholder` so the toast no longer appears. The small GitHub link on each card already points to your profile.
7. **Journey years** — two `20XX` placeholders in the timeline. Replace with your real dates and adjust the descriptions to match your actual milestones.
8. **Profile card** — the `Open to work` status if your availability changes. The portfolio caption year updates automatically.
9. **Meta tags** — update the `<title>`, description and Open Graph tags if the wording changes.

> The copy intentionally avoids inventing employers, qualifications, awards or years of experience. Only the three projects you supplied are presented as work.

---

## Accessibility & quality notes

- Semantic landmarks, a skip link, visible `:focus-visible` styles and labelled controls.
- Mobile menu updates `aria-expanded` / `aria-hidden`, supports `Escape`, locks background scrolling and marks the rest of the page `inert` while open.
- Decorative artwork is `aria-hidden`; project details live in real text.
- `prefers-reduced-motion` disables reveals, the marquee and the pointer glow.
- Responsive from small phones (320px) through tablets to wide desktops.
- Fonts load from Google Fonts with system serif/sans/mono fallbacks. For a fully offline build, self-host the three font families and update the `<link>` in `index.html`.

---

## Browser support

Modern evergreen browsers (Chrome, Edge, Firefox, Safari). The site degrades gracefully: without JavaScript, all content is visible and the navigation still works through standard anchor links.
