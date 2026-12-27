# Jeffrey Cao (曹建飞) — Personal Homepage & 6GR Notes

Real-name professional homepage, 6G standardization writing garden, and interactive physical-layer labs for **Jianfei (Jeffrey) Cao** (`https://mch1559.github.io/`).

## Highlights

- **Design**: Inspired by `paco.me` — centered editorial column (`660px`), restrained monochromatic Light/Dark palette, italic `Newsreader` serif accents, `Inter` + `Noto Sans SC` + `JetBrains Mono`, subtle hover dimming, and a `⌘K` command palette.
- **Tech Stack**: Astro 5 + React Islands + Tailwind CSS v4 + MDX + KaTeX + Shiki + Pagefind.
- **Bilingual**: Chinese default (`/`) + English (`/en/`), with graceful fallback badges for Chinese-only technical essays.
- **Three-in-One**:
  - **Home & CV** (`/`, `/cv`): 3GPP RAN1 career timeline (OPPO, Sony, Samsung, NEC), education, 200+ patents, 13 publications, print-friendly CV, and downloadable desensitized PDF (`/Jeffrey_Cao_CV.pdf`).
  - **6G Writing & Notes** (`/writing`, `/notes`): LaTeX math via KaTeX, dual-theme Shiki syntax highlighting, tag filters, TOC, RSS, Pagefind full-text search, and Giscus comments.
  - **Interactive Labs** (`/labs/superimposed-pilot`): Full interactive Superimposed Pilot oscilloscope bench, cross-linked with the Superimposed DMRS essay.

## Commands

```bash
npm install      # Install dependencies
npm run dev      # Start local dev server
npm run check    # Type-check Astro & TypeScript
npm run build    # Type-check + static build + Pagefind search index
npm run preview  # Preview production build locally
npm run pdf      # Regenerate desensitized public/Jeffrey_Cao_CV.pdf
```

## Updating Content

- **New 6G article**: Add a `.md` or `.mdx` file under `src/content/writing/zh/` (or `en/`).
- **New short note**: Add a `.md` file under `src/content/notes/zh/`.
- **Update CV / Profile / LinkedIn / Giscus IDs**: Edit `src/data/profile.ts`, `src/data/experience.ts`, `src/data/education.ts`, or `src/data/publications.ts`.
- **Regenerate PDF CV**: Run `npm run pdf` after updating CV text in `scripts/generate-cv-pdf.mjs`.
