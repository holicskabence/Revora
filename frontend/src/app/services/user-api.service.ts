import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { mockResponse } from '../mocks/mock-response';
import { UpdateProfileRequest, UserProfile } from '../models/user';

@Injectable({ providedIn: 'root' })
export class UserApiService {
  updateProfile(current: UserProfile, request: UpdateProfileRequest): Observable<UserProfile> {
    return mockResponse({ ...current, ...request });
  }
}
