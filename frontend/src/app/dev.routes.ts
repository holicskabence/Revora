import { Routes } from '@angular/router';

export const devRoutes: Routes = [
  {
    path: 'dev/ui',
    loadComponent: () => import('./components/dev/ui-showcase/ui-showcase.component').then(m => m.UiShowcaseComponent),
  },
];
