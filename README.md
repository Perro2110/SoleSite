# Sole.jl — Website

Angular 18 landing page for the **Sole.jl** symbolic machine learning framework.
Built upon the "Future Imperfect" (HTML5 UP) template, refitted into a software package site.

## Project Structure

```text
src/app/
├── components/
│   ├── header/         → Main navigation (Home, Getting Started, GitHub, Docs)
│   ├── sidebar/        → Project mission, ecosystem quick links, footer
│   ├── code-block/     → Monospace code formatting panel for examples
│   └── solar-system/   → Three.js 3D animation of the Julia/Sole ecosystem
├── pages/
│   ├── home/           → Hero visual, mission statement, and package taxonomy
│   └── getting-started/→ Installation guide and complete ML pipeline examples
├── models/site.model.ts       → Data models (EcosystemPackage, CodeExample)
├── services/site.service.ts   → Content service providing texts, packages, and code
├── app.routes.ts              → Routing ('' → Home, 'getting-started' → Getting Started)
└── app.component.*            → Main layout (#wrapper with Header, RouterOutlet, Sidebar)
```

The original template assets (CSS, Font Awesome, images) are located in `public/`.

## Local Development

```bash
npm install
npm start        # ng serve, http://localhost:4200
```

## Production Build

```bash
npm run build     # output in dist/
```