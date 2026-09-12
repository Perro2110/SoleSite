# SOLE.jl — Sito in Angular

Versione Angular (standalone components, Angular 18) del sito ispirato al template
"Future Imperfect" (HTML5 UP), personalizzato per il framework Julia **SOLE.jl**.

## Struttura del progetto

```
src/app/
├── components/
│   ├── header/       → header + menu a scomparsa (nav, ricerca, menu laterale)
│   └── sidebar/      → logo, mini-post, lista articoli, box "Il Progetto", footer
├── pages/
│   ├── home/         → pagina principale con i 3 articoli in evidenza
│   └── article/      → pagina di dettaglio articolo (equivalente a single.html)
├── models/post.model.ts       → interfacce Post / MiniPost / ListPost
├── services/posts.service.ts  → dati dei contenuti (titoli SOLE.jl + testo lorem ipsum)
├── app.routes.ts              → routing ('' → Home, 'articolo/:id' → Article)
└── app.component.*            → layout generale (#wrapper con Header, RouterOutlet, Sidebar)
```

Gli asset originali del template (CSS, font Font Awesome, immagini) sono in `public/`,
servita da Angular come root statica (`assets/css/...`, `images/...`).

## Avvio in locale

```bash
npm install
npm start        # ng serve, http://localhost:4200
```

## Build di produzione

```bash
npm run build     # output in dist/sole-jl-angular/browser
```