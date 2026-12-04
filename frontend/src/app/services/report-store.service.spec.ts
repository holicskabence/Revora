import { TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { Observable, of, throwError } from 'rxjs';
import { Invoice } from '../models/invoice';
import { ExportRecord, ReportSchedule } from '../models/report';
import { RevenueHistory } from '../models/revenue';
import { CustomerApiService } from './customer-api.service';
import { FileDownloadService } from './file-download.service';
import { TODAY } from '../utils/today';
import { InvoiceApiService } from './invoice-api.service';
import { ReportApiService } from './report-api.service';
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

function anExport(overrides: Partial<ExportRecord> = {}): ExportRecord {
  return {
    id: 'exp-1',
    reportId: 'invoices',
    exportedAt: '2026-12-01T09:00:00Z',
    exportedBy: 'Maya Chen',
    fileName: 'revora-invoices-2026-12-01.csv',
    rowCount: 30,
    ...overrides,
  };
}

function aSchedule(overrides: Partial<ReportSchedule> = {}): ReportSchedule {
  return {
    id: 'sch-1',
    reportId: 'mrrBridge',
    cadence: 'weekly',
    recipient: 'finance@revora.io',
    nextRunOn: '2026-12-07',
    state: 'active',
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

class FakeReportApi {
  history: () => Observable<readonly ExportRecord[]> = () => of([anExport()]);
  schedules: () => Observable<readonly ReportSchedule[]> = () => of([aSchedule()]);

  getHistory(): Observable<readonly ExportRecord[]> {
    return this.history();
  }

  getSchedules(): Observable<readonly ReportSchedule[]> {
    return this.schedules();
  }
}

describe('ReportStoreService', () => {
  let downloads: FakeFileDownload;
  let invoiceApi: FakeInvoiceApi;
  let reportApi: FakeReportApi;
  let store: ReportStoreService;

  beforeEach(() => {
    downloads = new FakeFileDownload();
    invoiceApi = new FakeInvoiceApi();
    reportApi = new FakeReportApi();
    TestBed.configureTestingModule({
      providers: [
        provideTranslateService(),
        { provide: TODAY, useValue: '2026-12-04' },
        { provide: ReportApiService, useValue: reportApi },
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

  it('export_Succeeds_AddsTheDownloadToTheTopOfTheHistory', async () => {
    await store.load();

    await store.export('invoices');

    expect(store.history()[0]).toEqual(
      expect.objectContaining({
        reportId: 'invoices',
        exportedBy: 'Alex Rivera',
        fileName: downloads.files[0].fileName,
        rowCount: 1,
      }),
    );
    expect(store.history()).toHaveLength(2);
  });

  it('export_ApiFails_LeavesTheHistoryUnchanged', async () => {
    await store.load();
    invoiceApi.invoices = () => throwError(() => new Error('offline'));

    await store.export('invoices');

    expect(store.history()).toEqual([anExport()]);
  });

  it('load_ApiAnswers_ExposesHistoryAndSchedules', async () => {
    await store.load();

    expect(store.status()).toBe('loaded');
    expect(store.history()).toEqual([anExport()]);
    expect(store.schedules()).toEqual([aSchedule()]);
  });

  it('load_ApiFails_MarksTheStatusFailed', async () => {
    reportApi.schedules = () => throwError(() => new Error('offline'));

    await store.load();

    expect(store.status()).toBe('failed');
  });

  it('activeScheduleCount_OneSchedulePaused_CountsOnlyActiveOnes', async () => {
    reportApi.schedules = () => of([aSchedule(), aSchedule({ id: 'sch-2', state: 'paused' })]);

    await store.load();

    expect(store.activeScheduleCount()).toBe(1);
  });

  it('recentExportCounts_HistoryOlderThan30Days_CountsOnlyRecentDownloads', async () => {
    reportApi.history = () =>
      of([
        anExport({ id: 'exp-3', reportId: 'customers', exportedAt: '2026-12-03T10:00:00Z' }),
        anExport({ id: 'exp-2', exportedAt: '2026-11-04T10:00:00Z' }),
        anExport({ id: 'exp-1', exportedAt: '2026-11-03T10:00:00Z' }),
      ]);

    await store.load();

    expect(store.recentExportCounts()).toEqual({ invoices: 1, customers: 1, subscriptions: 0, mrrBridge: 0 });
  });

  it('latestExports_ReportExportedTwice_KeepsTheNewestDownload', async () => {
    const newest = anExport({ id: 'exp-2', exportedAt: '2026-12-03T10:00:00Z' });
    reportApi.history = () => of([newest, anExport()]);

    await store.load();

    expect(store.latestExports()).toEqual({ invoices: newest });
  });
});
