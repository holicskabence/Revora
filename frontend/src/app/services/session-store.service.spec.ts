import { TestBed } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import { CompanyProfile, UpdateCompanyRequest, UpdateProfileRequest, UserProfile } from '../models/user';
import { SessionStoreService } from './session-store.service';
import { UserApiService } from './user-api.service';

class FakeUserApi {
  updateProfile(current: UserProfile, request: UpdateProfileRequest): Observable<UserProfile> {
    return of({ ...current, ...request });
  }

  updateCompany(current: CompanyProfile, request: UpdateCompanyRequest): Observable<CompanyProfile> {
    return of({ ...current, ...request });
  }
}

describe('SessionStoreService', () => {
  let store: SessionStoreService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [{ provide: UserApiService, useClass: FakeUserApi }] });
    store = TestBed.inject(SessionStoreService);
  });

  it('updateProfile_NewNameAndLocation_UpdatesTheCurrentUserAndKeepsTheRole', async () => {
    const role = store.currentUser().role;

    await store.updateProfile({ fullName: 'Dana Kovacs', email: 'dana@revora.io', location: 'Vienna, Austria' });

    expect(store.currentUser()).toEqual(
      expect.objectContaining({ fullName: 'Dana Kovacs', email: 'dana@revora.io', location: 'Vienna, Austria', role }),
    );
  });

  it('updateCompany_NewAddress_KeepsTheLogo', async () => {
    store.setCompanyLogo('data:image/png;base64,AAAA');
    const { logoUrl, ...company } = store.company();

    await store.updateCompany({ ...company, city: 'Debrecen' });

    expect(store.company().city).toBe('Debrecen');
    expect(store.company().logoUrl).toBe(logoUrl);
  });

  it('setNotification_TurnedOff_UpdatesOnlyThatEvent', () => {
    const before = store.notifications();

    store.setNotification('invoicePaid', false);

    expect(store.notifications()).toEqual({ ...before, invoicePaid: false });
  });

  it('occupySeat_FreeSeats_LowersSeatsLeftByOne', () => {
    const seatsLeft = store.seatsLeft();

    store.occupySeat();

    expect(store.seatsLeft()).toBe(seatsLeft - 1);
  });

  it('signOutOtherSessions_SeveralSessions_KeepsOnlyTheCurrentOne', () => {
    store.signOutOtherSessions();

    expect(store.sessions().map(session => session.current)).toEqual([true]);
  });
});
