import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'posts', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./login/login').then(m => m.LoginComponent) },
  { path: 'register', loadComponent: () => import('./register/register').then(m => m.RegisterComponent) },
  { path: 'posts', loadComponent: () => import('./posts/posts').then(m => m.PostsComponent) },
  { path: 'posts/:id', loadComponent: () => import('./post-detail/post-detail').then(m => m.PostDetailComponent) },
  { path: '**', redirectTo: 'posts' }
];
