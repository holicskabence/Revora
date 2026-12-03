import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { INVOICES_MOCK } from '../mocks/invoices.mock';
import { mockResponse } from '../mocks/mock-response';
import { CreateInvoiceRequest, Invoice } from '../models/invoice';

const INVOICE_NUMBER_PREFIX = 'INV-2026-';
const INVOICE_NUMBER_DIGITS = 4;
const FIRST_NEW_INVOICE_NUMBER = 149;

@Injectable({ providedIn: 'root' })
export class InvoiceApiService {
  private invoices: readonly Invoice[] = INVOICES_MOCK;
  private nextInvoiceNumber = FIRST_NEW_INVOICE_NUMBER;

  getAll(): Observable<readonly Invoice[]> {
    return mockResponse(this.invoices);
  }

  create(request: CreateInvoiceRequest): Observable<Invoice> {
    const sequence = this.nextInvoiceNumber++;
    const invoice: Invoice = {
      ...request,
      id: `inv-${sequence}`,
      number: `${INVOICE_NUMBER_PREFIX}${String(sequence).padStart(INVOICE_NUMBER_DIGITS, '0')}`,
    };
    this.invoices = [invoice, ...this.invoices];
    return mockResponse(invoice);
  }
}
