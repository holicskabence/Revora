import { TestBed } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import { UpdateProfileRequest, UserProfile } from '../models/user';
import { SessionStoreService } from './session-store.service';
import { UserApiService } from './user-api.service';

class FakeUserApi {
  updateProfile(current: UserProfile, request: UpdateProfileRequest): Observable<UserProfile> {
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

    expect(store.currentUser()).toEqual({ fullName: 'Dana Kovacs', email: 'dana@revora.io', location: 'Vienna, Austria', role });
  });
});
