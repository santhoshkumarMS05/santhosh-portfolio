# Santhosh Kumar M S — Portfolio

React 19 + Tailwind CSS v4 single-page portfolio with a light/dark theme (dark by default, remembered in `localStorage`), a sticky frosted-glass navbar, project galleries, achievement photo lightboxes and a `mailto:` contact form.

## 1. Run it locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the production build locally
```

## 2. Folder setup

Everything the site loads at runtime lives in `public/`. Your photos and resume are already in place in this zip.

```
santhosh-portfolio/
├── index.html                  ← page shell, fonts, no-flash theme script
├── package.json
├── vite.config.js              ← set `base` here for GitHub Pages
├── public/
│   ├── Santhosh_Resume.pdf     ← "Download Resume" buttons link here
│   ├── favicon.svg
│   └── images/
│       ├── hero_1.jpg
│       ├── architecture_diagram_agrolens.jpg
│       ├── gradcam_treatment_advisory_agrolens.png
│       ├── app_crop_selector_agrolens.png
│       ├── visionexa_1.webp
│       ├── visionexa_2.webp
│       ├── visionexa_3.webp
│       ├── architecture_diagram_ai_assistant.webp
│       ├── architecture_diagram_crop_disease.webp
│       ├── conversight_1.jpg
│       ├── honeywell_1.jpeg
│       └── honeywell_2.jpeg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css               ← Tailwind import + colour tokens for both themes
    ├── data/portfolio.js       ← ALL text, links, skills, projects, images
    ├── lib/                    ← asset paths, clipboard, button styles
    ├── hooks/                  ← useTheme, useActiveSection (scroll-spy)
    ├── components/             ← SafeImage, Lightbox, Navbar, ThemeToggle, Toast, …
    └── sections/               ← Hero, About, Skills, Projects, Achievements, Education, Contact
```

### Image slots

| Where it shows                     | File name in `public/images/`               |
| ---------------------------------- | ------------------------------------------- |
| Hero portrait                      | `hero_1`                                    |
| AgroLens (card preview + gallery)  | `architecture_diagram_agrolens`, `gradcam_treatment_advisory_agrolens`, `app_crop_selector_agrolens` |
| Visionexa AI                       | `visionexa_1`, `visionexa_2`, `visionexa_3` |
| AI-Powered Meeting Assistant       | `architecture_diagram_ai_assistant`         |
| AgriScan Pro                       | `architecture_diagram_crop_disease`         |
| ConverSight BI Hackathon           | `conversight_1`                             |
| Honeywell 24-Hour Hackathon        | `honeywell_1`, `honeywell_2`                |

Each slot accepts **.png, .jpg, .jpeg or .webp** — `<SafeImage />` tries them in turn. If none exists, a styled placeholder (icon, label, geometric pattern) appears instead of a broken image. In `npm run dev` the placeholder also shows the expected file path.

To replace a photo, drop a new file with the same base name into `public/images/` (any of the four formats) and delete the old one. The `ext` value in `src/data/portfolio.js` is only a hint for which format to request first, so update it too to avoid one extra request.

### What was changed in your photos

- `hero_1` was cropped to a 4:5 portrait frame around you and resized from 3000×4000 (6 MB) to 960×1200.
- `conversight_1` was cropped to remove the GPS-camera stamp (address and coordinates) in the bottom corner.
- The large PNG screenshots/diagrams were converted to WebP (about 10× smaller, same look).

### Hero detection box

The cyan corner brackets with the "AI/ML engineer 0.99" tag around you in the hero photo are positioned by `profile.heroImage.subjectBox` in `src/data/portfolio.js` (percentages of the photo). If you change the photo, adjust those numbers, or set `subjectBox: null` to hide it. It only appears once the photo has loaded.

## 3. Editing content

All copy lives in `src/data/portfolio.js`: profile, nav links, skills, projects (title, tagline, stack, highlights, GitHub link, images and captions), achievements, leadership, education. Components read from it, so you rarely need to touch JSX.

Colours for both themes are CSS variables at the top of `src/index.css` (`--accent`, `--cool`, `--bg`, …).

## 4. Deploy

- **Vercel / Netlify:** import the repo, build command `npm run build`, output directory `dist`.
- **GitHub Pages:** set `base: '/<repo-name>/'` in `vite.config.js`, run `npm run build`, publish `dist/`. Image and resume URLs follow `base` automatically.

## Notes

- Theme: `index.html` applies the saved theme before first paint, so there is no light flash on dark-mode reloads. Toggling uses a short cross-fade where the browser supports View Transitions.
- Accessibility: skip link, visible focus rings, keyboard-operable galleries (←/→, Esc, focus trapped while open), `prefers-reduced-motion` respected.
- The contact form validates input, then opens the visitor's email app with a pre-filled `mailto:` draft. No backend is needed.
- Icons come from `lucide-react`. GitHub and LinkedIn use generic icons (folder-git and briefcase) with text labels, since brand icons are being removed from lucide.
