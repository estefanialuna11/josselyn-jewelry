import { Routes } from '@angular/router';
import { Landing } from './pages/landing/landing';

export const routes: Routes = [
  {
    path: 'home',
    component: Landing
  },
  {
    path: 'dashboard',
    component: Landing
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  }
];