import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { mockResponse } from '../mocks/mock-response';
import { SERVICE_STATUS_MOCK, SUPPORT_TICKETS_MOCK } from '../mocks/support.mock';
import { ServiceStatus, SupportTicket } from '../models/support';

@Injectable({ providedIn: 'root' })
export class SupportApiService {
  getTickets(): Observable<readonly SupportTicket[]> {
    return mockResponse(SUPPORT_TICKETS_MOCK);
  }

  getServiceStatus(): Observable<readonly ServiceStatus[]> {
    return mockResponse(SERVICE_STATUS_MOCK);
  }
}
