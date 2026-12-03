import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { mockResponse } from '../mocks/mock-response';
import { REVENUE_HISTORY_MOCK } from '../mocks/revenue.mock';
import { RevenueHistory } from '../models/revenue';

@Injectable({ providedIn: 'root' })
export class RevenueApiService {
  getHistory(): Observable<RevenueHistory> {
    return mockResponse(REVENUE_HISTORY_MOCK);
  }
}
