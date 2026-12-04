import { PaymentMethod } from './subscription';

export const MEMBER_ROLES = ['owner', 'admin', 'member', 'viewer'] as const;
export type MemberRole = (typeof MEMBER_ROLES)[number];

export interface TeamMember {
  readonly id: string;
  readonly fullName: string;
  readonly email: string;
  readonly role: MemberRole;
  readonly twoStepEnabled: boolean;
  readonly lastActiveOn: string | null;
}

export interface WorkspaceBilling {
  readonly monthlyPrice: number;
  readonly nextInvoiceOn: string;
  readonly nextInvoiceAmount: number;
  readonly paymentMethod: PaymentMethod;
  readonly billingEmail: string;
}
