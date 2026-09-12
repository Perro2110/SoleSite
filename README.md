# SOLE.jl — Sito in Angular

Versione Angular (standalone components, Angular 18) del sito ispirato al template
"Future Imperfect" (HTML5 UP), personalizzato per il framework Julia **SOLE.jl**.

Come richiesto, sono stati modificati solo i **titoli e i contenuti strutturali**
(titolo pagina, nav, titoli articoli, titoli sidebar); i paragrafi restano in
Lorem Ipsum come segnaposto.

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

## Sistema solare 3D

L'immagine in evidenza del primo articolo (`pic01.jpg`) è stata sostituita da
un'animazione **3D interattiva** (Three.js) che mostra un piccolo sistema
solare: un Sole giallo al centro e quattro pianeti che gli orbitano attorno
con i colori ufficiali del linguaggio Julia:

- 🔴 Rosso `#CB3C33`
- 🟢 Verde `#389826`
- 🟣 Viola `#9558B2`
- 🔵 Blu `#4063D8`

Il componente si trova in `src/app/components/solar-system/` ed è renderizzato
al posto dell'`<img>` quando il post ha il flag `media3d: true` (vedi
`posts.service.ts`). Usa `three` (aggiunto come dipendenza) con un canvas
WebGL a piena larghezza, luci dinamiche, un leggero campo stellato di sfondo
e rotazioni animate dei pianeti a velocità diverse.

## Note

- Il toggle del menu laterale (`#menu`) e della ricerca è gestito in Angular puro
  (proprietà del componente `HeaderComponent`), senza dipendere da jQuery/main.js
  del template originale.
- Le rotte degli articoli usano slug testuali (es. `/articolo/sole-jl-apprendimento-simbolico`)
  al posto della singola pagina statica `single.html`.
- Per aggiungere o modificare articoli, editare `src/app/services/posts.service.ts`.
