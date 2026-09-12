import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ArticleComponent } from './pages/article/article.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'SOLE.jl — Symbolic Learning in Julia' },
  { path: 'articolo/:id', component: ArticleComponent, title: 'SOLE.jl — Articolo' },
  { path: '**', redirectTo: '' }
];
