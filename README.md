# SoleSite

A website for [Sole.jl](https://github.com/aclai-lab/Sole.jl), the Julia framework for symbolic machine learning, built with Angular 18. The design comes from the "Future Imperfect" template by [HTML5 UP](https://html5up.net/).

A work in progress: the layout is there, the articles still have placeholder text.

## Run

```bash
npm install
npm start        # http://localhost:4200
```

For the production build, `npm run build` writes to `dist/sole-jl-angular/browser`.

## Structure

```
src/app/
├── components/
│   ├── header/                  header and slide-out menu
│   └── sidebar/                 logo, short posts, article list, footer
├── pages/
│   ├── home/                    front page with three featured articles
│   └── article/                 a single article
├── models/post.model.ts         types for the posts
├── services/posts.service.ts    the content
├── app.routes.ts                routes: '' and 'articolo/:id'
└── app.component.*              overall layout
```

The template's own files (styles, icon fonts, images) are in `public/`.
