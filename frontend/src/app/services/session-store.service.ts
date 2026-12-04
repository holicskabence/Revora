import { Injectable, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { COMPANY_PROFILE_MOCK, CURRENT_USER_MOCK, INVOICE_DEFAULTS_MOCK, WORKSPACE_PLAN_MOCK } from '../mocks/user.mock';
import { UpdateProfileRequest, UserProfile } from '../models/user';
import { UserApiService } from './user-api.service';

@Injectable({ providedIn: 'root' })
export class SessionStoreService {
  private readonly userApi = inject(UserApiService);
  private readonly currentUserSignal = signal<UserProfile>(CURRENT_USER_MOCK);

  readonly currentUser = this.currentUserSignal.asReadonly();
  readonly workspacePlan = signal(WORKSPACE_PLAN_MOCK).asReadonly();
  readonly company = signal(COMPANY_PROFILE_MOCK).asReadonly();
  readonly invoiceDefaults = signal(INVOICE_DEFAULTS_MOCK).asReadonly();

  async updateProfile(request: UpdateProfileRequest): Promise<UserProfile> {
    const profile = await firstValueFrom(this.userApi.updateProfile(this.currentUserSignal(), request));
    this.currentUserSignal.set(profile);
    return profile;
  }
}
