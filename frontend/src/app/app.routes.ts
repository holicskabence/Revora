import { inject } from '@angular/core';
import { Routes } from '@angular/router';
import { ShellComponent } from './components/layout/shell/shell.component';
import { devRoutes } from './dev.routes';
import { SessionStoreService } from './services/session-store.service';

export const routes: Routes = [
  ...devRoutes,
  {
    path: '',
    component: ShellComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: () => inject(SessionStoreService).preferences().startPage },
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
        path: 'customers/new',
        title: 'customers.form.title',
        loadComponent: () =>
          import('./components/customers/customer-form-page/customer-form-page.component').then(m => m.CustomerFormPageComponent),
      },
      {
        path: 'invoices',
        title: 'invoices.title',
        loadComponent: () => import('./components/invoices/invoices-page/invoices-page.component').then(m => m.InvoicesPageComponent),
      },
      {
        path: 'invoices/new',
        title: 'invoices.editor.title',
        loadComponent: () =>
          import('./components/invoices/invoice-form-page/invoice-form-page.component').then(m => m.InvoiceFormPageComponent),
      },
      {
        path: 'invoices/:id',
        title: 'invoices.detail.title',
        loadComponent: () =>
          import('./components/invoices/invoice-detail-page/invoice-detail-page.component').then(m => m.InvoiceDetailPageComponent),
      },
      {
        path: 'subscriptions',
        title: 'subscriptions.title',
        loadComponent: () =>
          import('./components/subscriptions/subscriptions-page/subscriptions-page.component').then(m => m.SubscriptionsPageComponent),
      },
      {
        path: 'pricing',
        title: 'pricing.title',
        loadComponent: () => import('./components/pricing/pricing-page/pricing-page.component').then(m => m.PricingPageComponent),
      },
      {
        path: 'revenue',
        title: 'revenue.title',
        loadComponent: () => import('./components/revenue/revenue-page/revenue-page.component').then(m => m.RevenuePageComponent),
      },
      {
        path: 'reports',
        title: 'reports.title',
        loadComponent: () => import('./components/reports/reports-page/reports-page.component').then(m => m.ReportsPageComponent),
      },
      {
        path: 'settings',
        title: 'settings.title',
        loadComponent: () => import('./components/settings/settings-page/settings-page.component').then(m => m.SettingsPageComponent),
        loadChildren: () => import('./components/settings/settings.routes').then(m => m.SETTINGS_ROUTES),
      },
      {
        path: 'support',
        title: 'support.title',
        loadComponent: () => import('./components/support/support-page/support-page.component').then(m => m.SupportPageComponent),
      },
      {
        path: '**',
        title: 'notFound.title',
        loadComponent: () => import('./components/not-found/not-found.component').then(m => m.NotFoundComponent),
      },
    ],
  },
];
