import { Injectable } from '@angular/core';
import { Observable, defer, switchMap } from 'rxjs';
import { mockResponse } from '../mocks/mock-response';
import { CreateInvoiceRequest, Invoice } from '../models/invoice';

const INVOICE_NUMBER_PREFIX = 'INV-2026-';
const INVOICE_NUMBER_DIGITS = 4;
const FIRST_NEW_INVOICE_NUMBER = 149;

@Injectable({ providedIn: 'root' })
export class InvoiceApiService {
  private invoices: readonly Invoice[] | null = null;
  private nextInvoiceNumber = FIRST_NEW_INVOICE_NUMBER;

  getAll(): Observable<readonly Invoice[]> {
    return defer(() => this.storedInvoices()).pipe(switchMap(invoices => mockResponse(invoices)));
  }

  create(request: CreateInvoiceRequest): Observable<Invoice> {
    return defer(async () => {
      const sequence = this.nextInvoiceNumber++;
      const invoice: Invoice = {
        ...request,
        id: `inv-${sequence}`,
        number: `${INVOICE_NUMBER_PREFIX}${String(sequence).padStart(INVOICE_NUMBER_DIGITS, '0')}`,
      };
      this.invoices = [invoice, ...(await this.storedInvoices())];
      return invoice;
    }).pipe(switchMap(invoice => mockResponse(invoice)));
  }

  private async storedInvoices(): Promise<readonly Invoice[]> {
    this.invoices ??= (await import('../mocks/invoices.mock')).INVOICES_MOCK;
    return this.invoices;
  }
}
