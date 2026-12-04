import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { mockResponse } from '../mocks/mock-response';
import { EXPORT_HISTORY_MOCK, REPORT_SCHEDULES_MOCK } from '../mocks/reports.mock';
import { ExportRecord, ReportSchedule } from '../models/report';

@Injectable({ providedIn: 'root' })
export class ReportApiService {
  getHistory(): Observable<readonly ExportRecord[]> {
    return mockResponse(EXPORT_HISTORY_MOCK);
  }

  getSchedules(): Observable<readonly ReportSchedule[]> {
    return mockResponse(REPORT_SCHEDULES_MOCK);
  }
}
