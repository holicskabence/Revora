import { Injectable } from '@angular/core';
import { Observable, defer, switchMap } from 'rxjs';
import { mockResponse } from '../mocks/mock-response';
import { CreateInvoiceRequest, Invoice, InvoiceDocument } from '../models/invoice';
import { calculateInvoiceTotals } from '../utils/invoice-totals';

@Injectable({ providedIn: 'root' })
export class InvoiceApiService {
  private invoices: readonly InvoiceDocument[] | null = null;

  getAll(): Observable<readonly Invoice[]> {
    return defer(() => this.storedInvoices()).pipe(switchMap(invoices => mockResponse(invoices)));
  }

  getById(id: string): Observable<InvoiceDocument | null> {
    return defer(async () => (await this.storedInvoices()).find(invoice => invoice.id === id) ?? null).pipe(
      switchMap(invoice => mockResponse(invoice)),
    );
  }

  create(request: CreateInvoiceRequest): Observable<InvoiceDocument> {
    return defer(async () => {
      const invoices = await this.storedInvoices();
      const invoice: InvoiceDocument = {
        ...request,
        id: crypto.randomUUID(),
        amount: calculateInvoiceTotals(request.lines, request.discount).total,
        paidOn: null,
        lastReminderOn: null,
      };
      this.invoices = [invoice, ...invoices];
      return invoice;
    }).pipe(switchMap(invoice => mockResponse(invoice)));
  }

  send(id: string): Observable<InvoiceDocument> {
    return this.update(id, { status: 'pending' });
  }

  markPaid(id: string, paidOn: string): Observable<InvoiceDocument> {
    return this.update(id, { status: 'paid', paidOn });
  }

  sendReminder(id: string, sentOn: string): Observable<InvoiceDocument> {
    return this.update(id, { lastReminderOn: sentOn });
  }

  private update(id: string, changes: Partial<InvoiceDocument>): Observable<InvoiceDocument> {
    return defer(async () => {
      const invoices = await this.storedInvoices();
      const current = invoices.find(invoice => invoice.id === id);
      if (!current) {
        throw new Error(`Invoice ${id} not found`);
      }
      const updated: InvoiceDocument = { ...current, ...changes };
      this.invoices = invoices.map(invoice => (invoice.id === id ? updated : invoice));
      return updated;
    }).pipe(switchMap(invoice => mockResponse(invoice)));
  }

  private async storedInvoices(): Promise<readonly InvoiceDocument[]> {
    this.invoices ??= (await import('../mocks/invoices.mock')).INVOICE_DOCUMENTS_MOCK;
    return this.invoices;
  }
}
