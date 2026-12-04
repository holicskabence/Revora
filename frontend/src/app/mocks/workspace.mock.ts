import { TeamMember, WorkspaceBilling } from '../models/workspace';

export const TEAM_MEMBERS_MOCK: readonly TeamMember[] = [
  {
    id: 'mem-1',
    fullName: 'Maya Chen',
    email: 'maya.chen@revora.io',
    role: 'owner',
    twoStepEnabled: true,
    lastActiveOn: '2026-12-04',
  },
  {
    id: 'mem-2',
    fullName: 'Alex Rivera',
    email: 'alex.rivera@revora.io',
    role: 'admin',
    twoStepEnabled: true,
    lastActiveOn: '2026-12-04',
  },
  {
    id: 'mem-3',
    fullName: 'Jordan Patel',
    email: 'jordan.patel@revora.io',
    role: 'member',
    twoStepEnabled: true,
    lastActiveOn: '2026-12-03',
  },
  {
    id: 'mem-4',
    fullName: 'Sam Okafor',
    email: 'sam.okafor@revora.io',
    role: 'member',
    twoStepEnabled: false,
    lastActiveOn: '2026-12-01',
  },
  {
    id: 'mem-5',
    fullName: 'Hana Sato',
    email: 'hana.sato@revora.io',
    role: 'admin',
    twoStepEnabled: true,
    lastActiveOn: '2026-11-30',
  },
  {
    id: 'mem-6',
    fullName: 'Diego Alvarez',
    email: 'diego.alvarez@revora.io',
    role: 'member',
    twoStepEnabled: false,
    lastActiveOn: '2026-11-24',
  },
  {
    id: 'mem-7',
    fullName: 'Lena Fischer',
    email: 'lena@lakesidetax.com',
    role: 'viewer',
    twoStepEnabled: true,
    lastActiveOn: '2026-11-12',
  },
  {
    id: 'mem-8',
    fullName: 'Noah Williams',
    email: 'noah.williams@revora.io',
    role: 'member',
    twoStepEnabled: false,
    lastActiveOn: null,
  },
];

export const WORKSPACE_BILLING_MOCK: WorkspaceBilling = {
  monthlyPrice: 149,
  nextInvoiceOn: '2027-01-01',
  nextInvoiceAmount: 149,
  paymentMethod: { kind: 'card', last4: '4242' },
  billingEmail: 'billing@revora.io',
};
