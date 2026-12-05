import { SubscriptionPlan } from './plan';

export interface UserProfile {
  readonly fullName: string;
  readonly email: string;
  readonly role: string;
  readonly jobTitle: string;
  readonly phone: string;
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
  readonly jobTitle: string;
  readonly phone: string;
  readonly location: string;
}

export const START_PAGES = ['dashboard', 'invoices', 'customers', 'revenue'] as const;
export type StartPage = (typeof START_PAGES)[number];

export const TIME_ZONES = [
  'Europe/Budapest',
  'Europe/London',
  'America/New_York',
  'America/Los_Angeles',
  'Asia/Singapore',
  'Australia/Sydney',
] as const;
export type TimeZone = (typeof TIME_ZONES)[number];

export const DATE_FORMATS = ['monthFirst', 'dayFirst', 'iso'] as const;
export type DateFormat = (typeof DATE_FORMATS)[number];

export const DATE_FORMAT_PATTERNS: Readonly<Record<DateFormat, string>> = { monthFirst: 'MMM d, y', dayFirst: 'dd/MM/y', iso: 'y-MM-dd' };

export const WEEK_STARTS = ['monday', 'sunday'] as const;
export type WeekStart = (typeof WEEK_STARTS)[number];

export interface UserPreferences {
  readonly startPage: StartPage;
  readonly timeZone: TimeZone;
  readonly dateFormat: DateFormat;
  readonly weekStart: WeekStart;
}
