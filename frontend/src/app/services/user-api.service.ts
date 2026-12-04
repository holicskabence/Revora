import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { mockResponse } from '../mocks/mock-response';
import { InvoiceDefaults } from '../models/invoice';
import { ChangePasswordRequest, CompanyProfile, UpdateCompanyRequest, UpdateProfileRequest, UserProfile } from '../models/user';

@Injectable({ providedIn: 'root' })
export class UserApiService {
  updateProfile(current: UserProfile, request: UpdateProfileRequest): Observable<UserProfile> {
    return mockResponse({ ...current, ...request });
  }

  updateCompany(current: CompanyProfile, request: UpdateCompanyRequest): Observable<CompanyProfile> {
    return mockResponse({ ...current, ...request });
  }

  updateInvoiceDefaults(defaults: InvoiceDefaults): Observable<InvoiceDefaults> {
    return mockResponse(defaults);
  }

  changePassword(request: ChangePasswordRequest): Observable<void> {
    return mockResponse(request).pipe(map(() => undefined));
  }
}
