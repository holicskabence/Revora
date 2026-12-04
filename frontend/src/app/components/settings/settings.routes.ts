import { Routes } from '@angular/router';

export const SETTINGS_ROUTES: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'profile' },
  {
    path: 'profile',
    title: 'settings.pageTitles.profile',
    loadComponent: () => import('./profile-settings/profile-settings.component').then(m => m.ProfileSettingsComponent),
  },
  {
    path: 'company',
    title: 'settings.pageTitles.company',
    loadComponent: () => import('./company-settings/company-settings.component').then(m => m.CompanySettingsComponent),
  },
  {
    path: 'billing',
    title: 'settings.pageTitles.billing',
    loadComponent: () => import('./billing-settings/billing-settings.component').then(m => m.BillingSettingsComponent),
  },
  {
    path: 'team',
    title: 'settings.pageTitles.team',
    loadComponent: () => import('./team-settings/team-settings.component').then(m => m.TeamSettingsComponent),
  },
  {
    path: 'notifications',
    title: 'settings.pageTitles.notifications',
    loadComponent: () => import('./notification-settings/notification-settings.component').then(m => m.NotificationSettingsComponent),
  },
  {
    path: 'security',
    title: 'settings.pageTitles.security',
    loadComponent: () => import('./security-settings/security-settings.component').then(m => m.SecuritySettingsComponent),
  },
];
