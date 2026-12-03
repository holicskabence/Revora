import { TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { Observable, of, throwError } from 'rxjs';
import { Invoice } from '../models/invoice';
import { RevenueHistory } from '../models/revenue';
import { CustomerApiService } from './customer-api.service';
import { FileDownloadService } from './file-download.service';
import { InvoiceApiService } from './invoice-api.service';
import { ReportStoreService } from './report-store.service';
import { RevenueApiService } from './revenue-api.service';
import { SubscriptionApiService } from './subscription-api.service';

function anInvoice(overrides: Partial<Invoice> = {}): Invoice {
  return {
    id: 'inv-1',
    number: 'INV-2026-0001',
    customerName: 'Harbor & Finch',
    customerEmail: 'hello@harborfinch.com',
    amount: 1800,
    issuedOn: '2026-11-25',
    dueOn: '2026-12-12',
    status: 'pending',
    ...overrides,
  };
}

function aHistory(): RevenueHistory {
  return {
    startingMrr: 1000,
    netRevenueRetention: 1,
    activeAccounts: 1,
    months: [{ periodStart: '2026-01-01', newMrr: 100, expansionMrr: 0, churnedMrr: 50 }],
  };
}

interface DownloadedFile {
  readonly fileName: string;
  readonly content: string;
}

class FakeFileDownload {
  readonly files: DownloadedFile[] = [];

  downloadText(fileName: string, content: string): void {
    this.files.push({ fileName, content });
  }
}

class FakeInvoiceApi {
  invoices: () => Observable<readonly Invoice[]> = () => of([anInvoice()]);

  getAll(): Observable<readonly Invoice[]> {
    return this.invoices();
  }
}

describe('ReportStoreService', () => {
  let downloads: FakeFileDownload;
  let invoiceApi: FakeInvoiceApi;
  let store: ReportStoreService;

  beforeEach(() => {
    downloads = new FakeFileDownload();
    invoiceApi = new FakeInvoiceApi();
    TestBed.configureTestingModule({
      providers: [
        provideTranslateService(),
        { provide: FileDownloadService, useValue: downloads },
        { provide: InvoiceApiService, useValue: invoiceApi },
        { provide: CustomerApiService, useValue: { getAll: () => of([]) } },
        { provide: SubscriptionApiService, useValue: { getAll: () => of([]) } },
        { provide: RevenueApiService, useValue: { getHistory: () => of(aHistory()) } },
      ],
    });
    store = TestBed.inject(ReportStoreService);
  });

  it('export_Invoices_DownloadsACsvWithEveryInvoice', async () => {
    await store.export('invoices');

    expect(downloads.files[0].fileName).toMatch(/^revora-invoices-\d{4}-\d{2}-\d{2}\.csv$/);
    expect(downloads.files[0].content).toContain('INV-2026-0001,Harbor & Finch,hello@harborfinch.com,2026-11-25,2026-12-12,1800');
  });

  it('export_MrrBridge_WritesStartNetChangeAndEnd', async () => {
    await store.export('mrrBridge');

    expect(downloads.files[0].content).toContain('2026-01-01,1000,100,0,50,50,1050');
  });

  it('export_ApiFails_MarksTheReportFailedAndDownloadsNothing', async () => {
    invoiceApi.invoices = () => throwError(() => new Error('offline'));

    await store.export('invoices');

    expect(store.failed()).toBe('invoices');
    expect(store.exporting()).toBeNull();
    expect(downloads.files).toEqual([]);
  });
});
