import { Injectable, computed, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import {
  COMPANY_PROFILE_MOCK,
  CURRENT_USER_MOCK,
  INVOICE_DEFAULTS_MOCK,
  NOTIFICATION_PREFERENCES_MOCK,
  USER_PREFERENCES_MOCK,
  USER_SESSIONS_MOCK,
  WORKSPACE_PLAN_MOCK,
} from '../mocks/user.mock';
import { InvoiceDefaults } from '../models/invoice';
import {
  ChangePasswordRequest,
  CompanyProfile,
  NotificationEvent,
  UpdateCompanyRequest,
  UpdateProfileRequest,
  UserPreferences,
  UserProfile,
} from '../models/user';
import { UserApiService } from './user-api.service';

@Injectable({ providedIn: 'root' })
export class SessionStoreService {
  private readonly userApi = inject(UserApiService);
  private readonly currentUserSignal = signal<UserProfile>(CURRENT_USER_MOCK);
  private readonly preferencesSignal = signal<UserPreferences>(USER_PREFERENCES_MOCK);
  private readonly workspacePlanSignal = signal(WORKSPACE_PLAN_MOCK);
  private readonly companySignal = signal<CompanyProfile>(COMPANY_PROFILE_MOCK);
  private readonly invoiceDefaultsSignal = signal<InvoiceDefaults>(INVOICE_DEFAULTS_MOCK);
  private readonly notificationsSignal = signal(NOTIFICATION_PREFERENCES_MOCK);
  private readonly sessionsSignal = signal(USER_SESSIONS_MOCK);

  readonly currentUser = this.currentUserSignal.asReadonly();
  readonly preferences = this.preferencesSignal.asReadonly();
  readonly workspacePlan = this.workspacePlanSignal.asReadonly();
  readonly seatsLeft = computed(() => Math.max(this.workspacePlan().seatsIncluded - this.workspacePlan().seatsUsed, 0));
  readonly company = this.companySignal.asReadonly();
  readonly invoiceDefaults = this.invoiceDefaultsSignal.asReadonly();
  readonly notifications = this.notificationsSignal.asReadonly();
  readonly sessions = this.sessionsSignal.asReadonly();

  async updateProfile(request: UpdateProfileRequest): Promise<UserProfile> {
    const profile = await firstValueFrom(this.userApi.updateProfile(this.currentUserSignal(), request));
    this.currentUserSignal.set(profile);
    return profile;
  }

  async updatePreferences(preferences: UserPreferences): Promise<void> {
    this.preferencesSignal.set(await firstValueFrom(this.userApi.updatePreferences(preferences)));
  }

  setAvatar(avatarUrl: string | null): void {
    this.currentUserSignal.update(user => ({ ...user, avatarUrl }));
  }

  setTwoStep(twoStepEnabled: boolean): void {
    this.currentUserSignal.update(user => ({ ...user, twoStepEnabled }));
  }

  async updateCompany(request: UpdateCompanyRequest): Promise<void> {
    this.companySignal.set(await firstValueFrom(this.userApi.updateCompany(this.companySignal(), request)));
  }

  setCompanyLogo(logoUrl: string | null): void {
    this.companySignal.update(company => ({ ...company, logoUrl }));
  }

  async updateInvoiceDefaults(defaults: InvoiceDefaults): Promise<void> {
    this.invoiceDefaultsSignal.set(await firstValueFrom(this.userApi.updateInvoiceDefaults(defaults)));
  }

  setNotification(event: NotificationEvent, enabled: boolean): void {
    this.notificationsSignal.update(preferences => ({ ...preferences, [event]: enabled }));
  }

  occupySeat(): void {
    this.workspacePlanSignal.update(plan => ({ ...plan, seatsUsed: plan.seatsUsed + 1 }));
  }

  async changePassword(request: ChangePasswordRequest): Promise<void> {
    await firstValueFrom(this.userApi.changePassword(request));
  }

  signOutSession(sessionId: string): void {
    this.sessionsSignal.update(sessions => sessions.filter(session => session.id !== sessionId));
  }

  signOutOtherSessions(): void {
    this.sessionsSignal.update(sessions => sessions.filter(session => session.current));
  }
}
