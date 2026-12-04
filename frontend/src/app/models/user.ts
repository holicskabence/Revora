import { SubscriptionPlan } from './plan';

export interface UserProfile {
  readonly fullName: string;
  readonly email: string;
  readonly role: string;
  readonly location: string;
  readonly avatarUrl: string | null;
  readonly twoStepEnabled: boolean;
}

export interface WorkspacePlan {
  readonly plan: SubscriptionPlan;
  readonly seatsUsed: number;
  readonly seatsIncluded: number;
}

export interface CompanyProfile {
  readonly name: string;
  readonly email: string;
  readonly street: string;
  readonly city: string;
  readonly postalCode: string;
  readonly country: string;
  readonly taxId: string;
  readonly bankAccount: string;
  readonly logoUrl: string | null;
}

export type UpdateCompanyRequest = Omit<CompanyProfile, 'logoUrl'>;

export const NOTIFICATION_EVENTS = [
  'invoicePaid',
  'invoiceOverdue',
  'paymentFailed',
  'customerAdded',
  'weeklySummary',
  'productUpdates',
] as const;
export type NotificationEvent = (typeof NOTIFICATION_EVENTS)[number];
export type NotificationPreferences = Readonly<Record<NotificationEvent, boolean>>;

export interface UserSession {
  readonly id: string;
  readonly client: string;
  readonly location: string;
  readonly lastActiveOn: string;
  readonly current: boolean;
}

export interface ChangePasswordRequest {
  readonly currentPassword: string;
  readonly newPassword: string;
}

export interface UpdateProfileRequest {
  readonly fullName: string;
  readonly email: string;
  readonly location: string;
}
