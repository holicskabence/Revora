import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DASHBOARD_OVERVIEW_MOCK, MRR_MOVEMENT_MOCK } from '../mocks/dashboard.mock';
import { mockResponse } from '../mocks/mock-response';
import { DashboardOverview, DashboardRange, MrrMovement } from '../models/dashboard';

@Injectable({ providedIn: 'root' })
export class DashboardApiService {
  getOverview(): Observable<DashboardOverview> {
    return mockResponse(DASHBOARD_OVERVIEW_MOCK);
  }

  getMrrMovement(range: DashboardRange): Observable<MrrMovement> {
    return mockResponse(MRR_MOVEMENT_MOCK[range]);
  }
}
