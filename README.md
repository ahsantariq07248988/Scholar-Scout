# Scholar Scout

Landing page and interactive setup inquiry desk for **Scholar Scout**, an automated outreach workflow built for students applying for **CSC Scholarship** acceptance letters across China.

Built with React 19, TypeScript, Vite 6, Tailwind CSS v4, Framer Motion, and Lenis.

## Features

- **Full-Bleed Film Hero:** Silent looping 1080p background film (`public/hero-bg.mp4`) with play/pause control, natural gradient legibility, and expansion roadmap strip.
- **Draft Inspector (`01 / 05`):** Interactive source-to-draft blueprint with bidirectional highlighting between professor metadata (`Salutation Check`, `OpenAlex 2024-2026 Papers`, `Cosine Alignment`, and `2-Page CV Queue`) and a privacy-redacted email anatomy preview. Raw email body and follow-up text are never exposed.
- **Scroll-Choreographed 6-Stage Pipeline (`02 / 05`):** Pinned two-phase (`3 -> 3`) desktop scroll showcase stepping from discovery and research fit (`Stages 01-03`) to literature reading, individualized drafting, and Beijing morning delivery (`Stages 04-06`), with a natural vertical layout on mobile and tablet.
- **Side-by-Side Comparison (`03 / 05`):** Clean point-for-point comparison between generic copy-paste templates and tailored Scholar Scout outreach, with instant mode filters.
- **Customization Studio (`04 / 05`):** Toggleable module cards synced bi-directionally with the WhatsApp setup inquiry form.
- **FAQ (`05 / 05`):** Key answers covering nationwide China eligibility, optional filtering, hidden PNG email rescue, and reply protection.
- **Concierge Contact Desk:** Unified WhatsApp and direct call panel (`03261066809`) with live inquiry summary, degree and scope pickers, major quick-fill chips, copy actions, and pre-filled WhatsApp handoff.

## Scholarship Coverage

| Code | Country | Program | Status |
| --- | --- | --- | --- |
| `CN` | China | CSC Scholarship | Active nationwide (optional province, city, and tier filters) |
| `KR` | South Korea | GKS Scholarship | In Progress (Early Access) |
| `IT` | Italy | DSU & Italian Gov. | Coming Soon (Early Access) |
| `IE` | Ireland | GOI-IES | Coming Soon (Early Access) |
| `TR` | Turkey | Turkiye Burslari | Coming Soon (Early Access) |
| `DE` | Germany | DAAD | Coming Soon (Early Access) |
| `JP` | Japan | MEXT | Coming Soon (Early Access) |
| `HU` | Hungary | Stipendium Hungaricum | Coming Soon (Early Access) |
| `UK` | United Kingdom | Commonwealth & Chevening | Coming Soon (Early Access) |

## Tech Stack

- **Framework:** React 19 + TypeScript 5.7
- **Build Tool:** Vite 6 (manual chunks for `vendor-react` and `vendor-motion`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animation:** Framer Motion 12 + Lenis smooth scrolling
- **Icons:** Lucide React

## Getting Started

```bash
npm install
npm run dev
```

Build and preview production output:

```bash
npx tsc --noEmit
npm run build
npm run preview
```

## Project Structure

```text
.
├── public/
│   ├── favicon.svg              # Minimal SS monogram favicon
│   ├── hero-bg.mp4              # Silent looping 1080p hero film (2.7 MB)
│   └── hero-poster.jpg          # Hero video poster & OpenGraph preview image
├── src/
│   ├── components/
│   │   ├── ContactSection.tsx        # Unified WhatsApp concierge & configurator
│   │   ├── DraftInspectorPage.tsx    # Interactive redacted draft blueprint (01 / 05)
│   │   ├── HeroSection.tsx           # Full-bleed hero & expansion bar
│   │   ├── Navbar.tsx                # Scroll-adaptive nav & mobile slide-down menu
│   │   ├── PipelineScrollShowcase.tsx# Pinned 3 -> 3 scroll pipeline (02 / 05)
│   │   └── ScrollPageDeck.tsx        # Stacked page deck, comparison, customize & FAQ
│   ├── data/
│   │   └── projectData.ts            # Verified data, stages, regions, options & FAQs
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Deployment

- **Vercel / Netlify:** Connect the repository, keep build command `npm run build`, and publish directory `dist`.
- **GitHub Pages:** Set `base: '/<repo-name>/'` in `vite.config.ts` if deploying to a project subpath.

## Contact

- **Maintained by:** Hussnain Tariq
- **WhatsApp / Direct Call:** `03261066809` (`+92 326 1066809`)

## License

MIT License. See [LICENSE](./LICENSE).
