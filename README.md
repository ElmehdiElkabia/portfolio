# Elmehdi Elkabia — Portfolio

Personal portfolio of a software engineer and full-stack developer at 1337 Coding School, built around one idea, **"Signal Path"**: a signal travelling up the stack, from syscall to shipped product.

## Design system

One grid, one type family (Inter Tight, Inter, JetBrains Mono) and one signal colour (`#FF6A1A`). Each section borrows the grammar of a different visual style:

| Section | Lens | What it does |
|---|---|---|
| Base | Dark tech keynote | Near-black stage, hairline 48 px grid, snap motion |
| Light theme | Swiss motion graphics | Paper and ink, flush-left type, clip-reveals |
| Hero | Glass product render | Raymarched glass chip (raw WebGL2, no 3D library): drag to orbit, explodes on scroll |
| Work → case studies | Blueprint | Architecture figures drawn in drafting order on cyanotype paper |
| Work → client work | Tabletop flythrough | Printed cards on a sunlit desk |
| Work → systems archive | CRT ASCII terminal | Amber phosphor `ls -l` of the C projects |
| Stack | Circuit board | Skills as components; traces derived from each project's tech list |
| Journey | Flow-field wind lines | Potential-flow streamlines bending around each milestone |

Extras:

- a terminal overlay: press `` ` `` or `~`, or click the terminal icon
- deep-linkable case studies (`#work/eventflow`)
- a cookie-persisted light/dark theme
- reduced-motion support throughout

## Editing content

All content lives in `src/data/`:

- `profile.js`: name, links, **PFE availability** (`pfe.start`, `pfe.duration`; `null` values are hidden)
- `projects.js`: every project. `tier` decides where it appears; featured projects carry an `architecture` figure
- `skills.js`: skill categories (the board's traces are computed from project technologies)
- `journey.js`: education and experience

**CV:** drop a PDF at `public/cv.pdf`. The "Download CV" buttons appear automatically once it exists.

## Development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run lint
```

## Structure

```
src/
├── data/                 # all content
├── theme/                # theme provider (cookie: theme-preference)
├── hooks/                # in-view, reduced motion, CV detection
├── styles/lenses.css     # blueprint, desk, CRT, PCB styles
└── components/
    ├── layout/           # Navbar, Section, Footer
    ├── motion/           # Reveal (clip-reveal), Scramble (number from glyph noise)
    ├── hero/             # Hero, GlassChip (WebGL2 shader), ChipPoster (fallback)
    ├── work/             # FeaturedProject, BlueprintFigure/Drawer, ClientDesk, SystemsArchive
    ├── stack/            # CircuitBoard
    ├── journey/          # FlowField
    ├── contact/
    └── terminal/
```

Deployed on Vercel (with `@vercel/analytics`).
