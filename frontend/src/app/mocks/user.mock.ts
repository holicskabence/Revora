import { InvoiceDefaults } from '../models/invoice';
import { CompanyProfile, UserProfile, WorkspacePlan } from '../models/user';

export const CURRENT_USER_MOCK: UserProfile = {
  fullName: 'Alex Rivera',
  email: 'alex.rivera@revora.io',
  role: 'Admin',
  location: 'Budapest, Hungary',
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
