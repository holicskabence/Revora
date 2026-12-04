import { SubscriptionPlan } from './plan';

export interface UserProfile {
  readonly fullName: string;
  readonly email: string;
  readonly role: string;
  readonly location: string;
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
}

export interface UpdateProfileRequest {
  readonly fullName: string;
  readonly email: string;
  readonly location: string;
}
