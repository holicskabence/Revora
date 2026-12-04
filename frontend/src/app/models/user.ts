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

export interface UpdateProfileRequest {
  readonly fullName: string;
  readonly email: string;
  readonly location: string;
}
