import { Injectable, signal } from '@angular/core';
import { CURRENT_USER_MOCK } from '../mocks/user.mock';
import { UserProfile } from '../models/user';

@Injectable({ providedIn: 'root' })
export class SessionStoreService {
  private readonly currentUserSignal = signal<UserProfile>(CURRENT_USER_MOCK);

  readonly currentUser = this.currentUserSignal.asReadonly();
}
