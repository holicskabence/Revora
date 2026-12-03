import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CUSTOMERS_MOCK } from '../mocks/customers.mock';
import { mockResponse } from '../mocks/mock-response';
import { Customer } from '../models/customer';

@Injectable({ providedIn: 'root' })
export class CustomerApiService {
  getAll(): Observable<readonly Customer[]> {
    return mockResponse(CUSTOMERS_MOCK);
  }
}
