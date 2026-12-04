import { TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import { InviteMemberRequest, TeamMember, WorkspaceBilling } from '../models/workspace';
import { SessionStoreService } from './session-store.service';
import { WorkspaceApiService } from './workspace-api.service';
import { WorkspaceStoreService } from './workspace-store.service';

function aMember(overrides: Partial<TeamMember> = {}): TeamMember {
  return {
    id: 'mem-1',
    fullName: 'Maya Chen',
    email: 'maya.chen@revora.io',
    role: 'owner',
    twoStepEnabled: true,
    lastActiveOn: '2026-12-04',
    ...overrides,
  };
}

function aBilling(): WorkspaceBilling {
  return {
    monthlyPrice: 149,
    nextInvoiceOn: '2027-01-01',
    nextInvoiceAmount: 149,
    paymentMethod: { kind: 'card', last4: '4242' },
    billingEmail: 'billing@revora.io',
  };
}

class FakeWorkspaceApi {
  members: () => Observable<readonly TeamMember[]> = () => of([aMember()]);
  billing: () => Observable<WorkspaceBilling> = () => of(aBilling());

  getMembers(): Observable<readonly TeamMember[]> {
    return this.members();
  }

  getBilling(): Observable<WorkspaceBilling> {
    return this.billing();
  }

  invite(request: InviteMemberRequest): Observable<TeamMember> {
    return of(aMember({ id: 'mem-new', fullName: request.email, email: request.email, role: request.role, lastActiveOn: null }));
  }
}

describe('WorkspaceStoreService', () => {
  let workspaceApi: FakeWorkspaceApi;
  let store: WorkspaceStoreService;

  beforeEach(() => {
    workspaceApi = new FakeWorkspaceApi();
    TestBed.configureTestingModule({ providers: [{ provide: WorkspaceApiService, useValue: workspaceApi }] });
    store = TestBed.inject(WorkspaceStoreService);
  });

  it('load_ApiAnswers_ExposesMembersAndBilling', async () => {
    await store.load();

    expect(store.status()).toBe('loaded');
    expect(store.members()).toEqual([aMember()]);
    expect(store.billing()).toEqual(aBilling());
  });

  it('load_ApiFails_MarksTheStatusFailed', async () => {
    workspaceApi.billing = () => throwError(() => new Error('offline'));

    await store.load();

    expect(store.status()).toBe('failed');
  });

  it('withoutTwoStepCount_TwoMembersWithoutIt_CountsThem', async () => {
    workspaceApi.members = () =>
      of([aMember(), aMember({ id: 'mem-2', twoStepEnabled: false }), aMember({ id: 'mem-3', twoStepEnabled: false, lastActiveOn: null })]);

    await store.load();

    expect(store.withoutTwoStepCount()).toBe(2);
  });

  it('invite_NewEmail_AddsAnInvitedMember', async () => {
    await store.load();

    await store.invite({ email: 'kai@revora.io', role: 'viewer' });

    expect(store.members().at(-1)).toEqual(expect.objectContaining({ email: 'kai@revora.io', role: 'viewer', lastActiveOn: null }));
    expect(store.takenEmails().has('kai@revora.io')).toBe(true);
  });

  it('invite_NewEmail_OccupiesASeat', async () => {
    const sessionStore = TestBed.inject(SessionStoreService);
    const seatsUsed = sessionStore.workspacePlan().seatsUsed;

    await store.invite({ email: 'kai@revora.io', role: 'member' });

    expect(sessionStore.workspacePlan().seatsUsed).toBe(seatsUsed + 1);
  });
});
