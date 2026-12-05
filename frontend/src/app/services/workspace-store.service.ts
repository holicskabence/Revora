import { Injectable, computed, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { LoadStatus } from '../models/load-status';
import { InviteMemberRequest, TeamMember, WorkspaceBilling } from '../models/workspace';
import { SessionStoreService } from './session-store.service';
import { WorkspaceApiService } from './workspace-api.service';

@Injectable({ providedIn: 'root' })
export class WorkspaceStoreService {
  private readonly workspaceApi = inject(WorkspaceApiService);
  private readonly sessionStore = inject(SessionStoreService);
  private readonly membersSignal = signal<readonly TeamMember[]>([]);
  private readonly billingSignal = signal<WorkspaceBilling | null>(null);
  private readonly statusSignal = signal<LoadStatus>('idle');

  readonly status = this.statusSignal.asReadonly();
  readonly members = this.membersSignal.asReadonly();
  readonly billing = this.billingSignal.asReadonly();
  readonly withoutTwoStepCount = computed(() => this.members().filter(member => !member.twoStepEnabled).length);
  readonly takenEmails = computed(() => new Set(this.members().map(member => member.email.toLowerCase())));

  async load(): Promise<void> {
    this.statusSignal.set('loading');
    try {
      const [members, billing] = await Promise.all([
        firstValueFrom(this.workspaceApi.getMembers()),
        firstValueFrom(this.workspaceApi.getBilling()),
      ]);
      this.membersSignal.set(members);
      this.billingSignal.set(billing);
      this.statusSignal.set('loaded');
    } catch {
      this.statusSignal.set('failed');
    }
  }

  async invite(request: InviteMemberRequest): Promise<TeamMember> {
    const member = await firstValueFrom(this.workspaceApi.invite(request));
    this.membersSignal.update(members => [...members, member]);
    this.sessionStore.occupySeat();
    return member;
  }
}
