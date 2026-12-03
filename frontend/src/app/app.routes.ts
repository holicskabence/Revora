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
        path: 'customers',
        title: 'customers.title',
        loadComponent: () => import('./components/customers/customers-page/customers-page.component').then(m => m.CustomersPageComponent),
      },
      {
        path: 'invoices',
        title: 'invoices.title',
        loadComponent: () => import('./components/invoices/invoices-page/invoices-page.component').then(m => m.InvoicesPageComponent),
      },
      {
        path: 'invoices/new',
        title: 'invoices.form.title',
        loadComponent: () =>
          import('./components/invoices/invoice-form-page/invoice-form-page.component').then(m => m.InvoiceFormPageComponent),
      },
      {
        path: '**',
        title: 'notFound.title',
        loadComponent: () => import('./components/not-found/not-found.component').then(m => m.NotFoundComponent),
      },
    ],
  },
];
