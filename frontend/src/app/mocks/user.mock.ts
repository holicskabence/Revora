import { InvoiceDefaults } from '../models/invoice';
import { CompanyProfile, NotificationPreferences, UserPreferences, UserProfile, UserSession, WorkspacePlan } from '../models/user';

export const CURRENT_USER_MOCK: UserProfile = {
  fullName: 'Alex Rivera',
  email: 'alex.rivera@revora.io',
  role: 'Admin',
  jobTitle: 'Head of Finance',
  phone: '+36 30 555 0142',
  location: 'Budapest, Hungary',
  avatarUrl: null,
  twoStepEnabled: true,
};

export const USER_PREFERENCES_MOCK: UserPreferences = {
  startPage: 'dashboard',
  timeZone: 'Europe/Budapest',
  dateFormat: 'monthFirst',
  weekStart: 'monday',
};

export const WORKSPACE_PLAN_MOCK: WorkspacePlan = { plan: 'growth', seatsUsed: 8, seatsIncluded: 10 };

export const COMPANY_PROFILE_MOCK: CompanyProfile = {
  name: 'Revora Labs Ltd.',
  email: 'billing@revora.io',
  street: 'Bécsi út 96/B',
  city: 'Budapest',
  postalCode: '1034',
  country: 'Hungary',
  taxId: 'HU28461937',
  bankAccount: 'HU42 1177 3016 1111 1018 0000 0000',
  logoUrl: null,
};

export const INVOICE_DEFAULTS_MOCK: InvoiceDefaults = {
  numberPrefix: 'INV-2026-',
  paymentTerm: 'net14',
  taxRate: 0,
  paymentOptions: ['card', 'bankTransfer'],
  remindersEnabled: true,
  notes: 'Thank you for your business. Questions about this invoice? Reply to this email.',
  footer: 'Revora Labs Ltd. · Registered in Budapest · Company no. 01-09-384512',
};

export const NOTIFICATION_PREFERENCES_MOCK: NotificationPreferences = {
  invoicePaid: true,
  invoiceOverdue: true,
  paymentFailed: true,
  customerAdded: false,
  weeklySummary: true,
  productUpdates: false,
};

export const USER_SESSIONS_MOCK: readonly UserSession[] = [
  { id: 'ses-1', client: 'Chrome on Windows', location: 'Budapest, Hungary', lastActiveOn: '2026-12-04', current: true },
  { id: 'ses-2', client: 'Safari on iPhone', location: 'Budapest, Hungary', lastActiveOn: '2026-12-03', current: false },
  { id: 'ses-3', client: 'Safari on iPad', location: 'Vienna, Austria', lastActiveOn: '2026-11-27', current: false },
  { id: 'ses-4', client: 'Firefox on macOS', location: 'Berlin, Germany', lastActiveOn: '2026-11-18', current: false },
];
