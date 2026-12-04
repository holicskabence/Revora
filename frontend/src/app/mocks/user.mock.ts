import { UserProfile, WorkspacePlan } from '../models/user';

export const CURRENT_USER_MOCK: UserProfile = {
  fullName: 'Alex Rivera',
  email: 'alex.rivera@revora.io',
  role: 'Admin',
  location: 'Budapest, Hungary',
};

export const WORKSPACE_PLAN_MOCK: WorkspacePlan = { plan: 'growth', seatsUsed: 8, seatsIncluded: 10 };
