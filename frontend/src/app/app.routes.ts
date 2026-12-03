import { Routes } from '@angular/router';
import { ShellComponent } from './components/layout/shell/shell.component';
import { devRoutes } from './dev.routes';

export const routes: Routes = [
  ...devRoutes,
  {
    path: '',
    component: ShellComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        title: 'dashboard.title',
        loadComponent: () => import('./components/dashboard/dashboard-page/dashboard-page.component').then(m => m.DashboardPageComponent),
      },
      {
        path: '**',
        title: 'notFound.title',
        loadComponent: () => import('./components/not-found/not-found.component').then(m => m.NotFoundComponent),
      },
    ],
  },
];
