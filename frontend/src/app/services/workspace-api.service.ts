import { Injectable } from '@angular/core';
import { Observable, defer } from 'rxjs';
import { mockResponse } from '../mocks/mock-response';
import { TEAM_MEMBERS_MOCK, WORKSPACE_BILLING_MOCK } from '../mocks/workspace.mock';
import { InviteMemberRequest, TeamMember, WorkspaceBilling } from '../models/workspace';

@Injectable({ providedIn: 'root' })
export class WorkspaceApiService {
  private members: readonly TeamMember[] = TEAM_MEMBERS_MOCK;

  getMembers(): Observable<readonly TeamMember[]> {
    return defer(() => mockResponse(this.members));
  }

  invite(request: InviteMemberRequest): Observable<TeamMember> {
    return defer(() => {
      const member: TeamMember = {
        id: crypto.randomUUID(),
        fullName: request.email,
        email: request.email,
        role: request.role,
        twoStepEnabled: false,
        lastActiveOn: null,
      };
      this.members = [...this.members, member];
      return mockResponse(member);
    });
  }

  getBilling(): Observable<WorkspaceBilling> {
    return mockResponse(WORKSPACE_BILLING_MOCK);
  }
}
