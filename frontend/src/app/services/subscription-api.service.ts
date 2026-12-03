import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { mockResponse } from '../mocks/mock-response';
import { SUBSCRIPTIONS_MOCK } from '../mocks/subscriptions.mock';
import { Subscription } from '../models/subscription';

@Injectable({ providedIn: 'root' })
export class SubscriptionApiService {
  getAll(): Observable<readonly Subscription[]> {
    return mockResponse(SUBSCRIPTIONS_MOCK);
  }
}
