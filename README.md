# Elmehdi Elkabia — Portfolio

Personal site of a software engineer and full-stack developer at 1337 Coding School, looking for a PFE internship.

Built with React 19, Vite and Tailwind CSS. Deployed on Vercel with `@vercel/analytics`.

## Sections

| Section | What it shows |
|---|---|
| Hero | Name, role, PFE availability, and a raymarched glass chip (raw WebGL2, drag to orbit; static SVG on small screens, without WebGL2 or with reduced motion) |
| Work | Five case studies with architecture diagrams (opened as a blueprint sheet, deep-linkable as `#work/<slug>`), three website concepts with live previews, and the C projects as a terminal listing |
| Stack | Skills as a circuit board; selecting a skill lights the projects whose tech list names it |
| About | Education and experience on a flow-field timeline |
| Contact | Email, GitHub, LinkedIn, CV |

A terminal overlay opens with `` ` `` or `~`, or the terminal icon in the header. The theme (dark by default) is stored in a cookie.

## Editing content

All content lives in `src/data/`:

- `profile.js`: name, links, PFE availability (`pfe.start`, `pfe.duration`; `null` values are hidden)
- `projects.js`: every project. `tier` decides where it appears; featured projects carry an `architecture` figure, `team` and `role` for group work
- `skills.js`: skill categories (board traces are computed from project technologies)
- `journey.js`: education and experience

**CV:** add a PDF at `public/cv.pdf`. The "Download CV" buttons appear once it exists.

## Development

```bash
npm install
npm run dev      # http://localhost:5173
npm run lint
npm run build
```

## Structure

```
src/
├── data/                 # all content
├── theme/                # theme provider (cookie: theme-preference)
├── hooks/                # in-view, reduced motion, media queries, CV detection
├── styles/lenses.css     # blueprint, CRT and circuit-board styles
└── components/
    ├── layout/           # Navbar, Section, Footer
    ├── motion/           # Reveal (clip-reveal on scroll)
    ├── hero/             # Hero, KineticName, GlassChip (WebGL2), ChipPoster (fallback)
    ├── work/             # FeaturedProject, BlueprintFigure/Drawer, ConceptSites, SystemsArchive
    ├── stack/            # CircuitBoard
    ├── journey/          # FlowField
    ├── contact/
    └── terminal/
```
