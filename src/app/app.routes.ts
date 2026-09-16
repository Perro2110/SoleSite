import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { GettingStartedComponent } from './pages/getting-started/getting-started.component';
import { LessonSolelogicsComponent } from './pages/lesson-solelogics/lesson-solelogics.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Sole.jl — Symbolic Learning in Julia' },
  { path: 'getting-started', component: GettingStartedComponent, title: 'Sole.jl — Getting Started' },
  { path: 'lesson-solelogics', component: LessonSolelogicsComponent, title: 'Sole.jl — SoleLogics Lesson' },
  { path: '**', redirectTo: '' }
];
