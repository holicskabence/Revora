import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { mockResponse } from '../mocks/mock-response';
import { TEAM_MEMBERS_MOCK, WORKSPACE_BILLING_MOCK } from '../mocks/workspace.mock';
import { TeamMember, WorkspaceBilling } from '../models/workspace';

@Injectable({ providedIn: 'root' })
export class WorkspaceApiService {
  getMembers(): Observable<readonly TeamMember[]> {
    return mockResponse(TEAM_MEMBERS_MOCK);
  }

  getBilling(): Observable<WorkspaceBilling> {
    return mockResponse(WORKSPACE_BILLING_MOCK);
  }
}
