import { formatDate } from '@angular/common';
import { Injectable, LOCALE_ID, computed, inject, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { firstValueFrom } from 'rxjs';
import { LoadStatus } from '../models/load-status';
import { ExportRecord, REPORT_IDS, ReportId, ReportSchedule } from '../models/report';
import { daysBetween } from '../utils/calendar';
import { countBy } from '../utils/count-by';
import { CsvTable, toCsv } from '../utils/csv';
import { buildMrrBridge } from '../utils/mrr-bridge';
import { TODAY } from '../utils/today';
import { CustomerApiService } from './customer-api.service';
import { FileDownloadService } from './file-download.service';
import { InvoiceApiService } from './invoice-api.service';
import { ReportApiService } from './report-api.service';
import { RevenueApiService } from './revenue-api.service';
import { SessionStoreService } from './session-store.service';
import { SubscriptionApiService } from './subscription-api.service';

const CSV_MIME_TYPE = 'text/csv;charset=utf-8';
const ISO_DATE_FORMAT = 'yyyy-MM-dd';
const ISO_DATE_LENGTH = 10;
const RECENT_EXPORT_DAYS = 30;
const NO_EXPORTS: Readonly<Record<ReportId, number>> = { invoices: 0, customers: 0, subscriptions: 0, mrrBridge: 0 };
const FILE_NAMES: Readonly<Record<ReportId, string>> = {
  invoices: 'invoices',
  customers: 'customers',
  subscriptions: 'subscriptions',
  mrrBridge: 'mrr-bridge',
};

@Injectable({ providedIn: 'root' })
export class ReportStoreService {
  private readonly invoiceApi = inject(InvoiceApiService);
  private readonly customerApi = inject(CustomerApiService);
  private readonly subscriptionApi = inject(SubscriptionApiService);
  private readonly revenueApi = inject(RevenueApiService);
  private readonly reportApi = inject(ReportApiService);
  private readonly sessionStore = inject(SessionStoreService);
  private readonly fileDownload = inject(FileDownloadService);
  private readonly translate = inject(TranslateService);
  private readonly locale = inject(LOCALE_ID);
  private readonly today = inject(TODAY);
  private readonly exportingSignal = signal<ReportId | null>(null);
  private readonly failedSignal = signal<ReportId | null>(null);
  private readonly statusSignal = signal<LoadStatus>('idle');
  private readonly historySignal = signal<readonly ExportRecord[]>([]);
  private readonly schedulesSignal = signal<readonly ReportSchedule[]>([]);
  private nextExportNumber = 1;

  readonly exporting = this.exportingSignal.asReadonly();
  readonly failed = this.failedSignal.asReadonly();
  readonly status = this.statusSignal.asReadonly();
  readonly history = this.historySignal.asReadonly();
  readonly schedules = this.schedulesSignal.asReadonly();
  readonly activeScheduleCount = computed(() => this.schedules().filter(schedule => schedule.state === 'active').length);
  readonly recentExportCounts = computed(() =>
    countBy(
      this.history().filter(record => this.isRecent(record)),
      record => record.reportId,
      NO_EXPORTS,
    ),
  );
  readonly latestExports = computed(() =>
    REPORT_IDS.reduce<Partial<Record<ReportId, ExportRecord>>>(
      (latest, reportId) => ({ ...latest, [reportId]: this.history().find(record => record.reportId === reportId) }),
      {},
    ),
  );

  async load(): Promise<void> {
    this.statusSignal.set('loading');
    try {
      const [history, schedules] = await Promise.all([
        firstValueFrom(this.reportApi.getHistory()),
        firstValueFrom(this.reportApi.getSchedules()),
      ]);
      this.historySignal.set(history);
      this.schedulesSignal.set(schedules);
      this.statusSignal.set('loaded');
    } catch {
      this.statusSignal.set('failed');
    }
  }

  async export(reportId: ReportId): Promise<void> {
    this.exportingSignal.set(reportId);
    this.failedSignal.set(null);
    try {
      const table = await this.buildTable(reportId);
      const now = new Date();
      const fileName = `revora-${FILE_NAMES[reportId]}-${formatDate(now, ISO_DATE_FORMAT, this.locale)}.csv`;
      this.fileDownload.downloadText(fileName, toCsv(table), CSV_MIME_TYPE);
      this.recordExport({ reportId, exportedAt: now.toISOString(), fileName, rowCount: table.rows.length });
    } catch {
      this.failedSignal.set(reportId);
    } finally {
      this.exportingSignal.set(null);
    }
  }

  private recordExport(details: Omit<ExportRecord, 'id' | 'exportedBy'>): void {
    const record: ExportRecord = {
      ...details,
      id: `exp-new-${this.nextExportNumber++}`,
      exportedBy: this.sessionStore.currentUser().fullName,
    };
    this.historySignal.update(history => [record, ...history]);
  }

  private isRecent(record: ExportRecord): boolean {
    return daysBetween(record.exportedAt.slice(0, ISO_DATE_LENGTH), this.today) <= RECENT_EXPORT_DAYS;
  }

  private buildTable(reportId: ReportId): Promise<CsvTable> {
    switch (reportId) {
      case 'invoices':
        return this.invoicesTable();
      case 'customers':
        return this.customersTable();
      case 'subscriptions':
        return this.subscriptionsTable();
      case 'mrrBridge':
        return this.mrrBridgeTable();
    }
  }

  private async invoicesTable(): Promise<CsvTable> {
    const invoices = await firstValueFrom(this.invoiceApi.getAll());
    return {
      headers: this.texts([
        'invoices.table.number',
        'invoices.table.customer',
        'reports.columns.email',
        'invoices.table.issued',
        'invoices.table.due',
        'invoices.table.amount',
        'invoices.table.status',
      ]),
      rows: invoices.map(invoice => [
        invoice.number,
        invoice.customerName,
        invoice.customerEmail,
        invoice.issuedOn,
        invoice.dueOn,
        invoice.amount,
        this.text(`invoices.status.${invoice.status}`),
      ]),
    };
  }

  private async customersTable(): Promise<CsvTable> {
    const customers = await firstValueFrom(this.customerApi.getAll());
    return {
      headers: this.texts([
        'customers.table.customer',
        'reports.columns.email',
        'customers.table.plan',
        'customers.table.mrr',
        'customers.table.lifetimeValue',
        'customers.table.since',
        'customers.table.health',
      ]),
      rows: customers.map(customer => [
        customer.name,
        customer.email,
        this.text(`plans.${customer.plan}`),
        customer.mrr,
        customer.lifetimeValue,
        customer.customerSince,
        this.text(`customers.health.${customer.health}`),
      ]),
    };
  }

  private async subscriptionsTable(): Promise<CsvTable> {
    const subscriptions = await firstValueFrom(this.subscriptionApi.getAll());
    return {
      headers: this.texts([
        'subscriptions.table.customer',
        'subscriptions.table.plan',
        'reports.columns.interval',
        'subscriptions.table.mrr',
        'subscriptions.table.started',
        'subscriptions.table.renews',
        'subscriptions.table.state',
      ]),
      rows: subscriptions.map(subscription => [
        subscription.customerName,
        this.text(`plans.${subscription.plan}`),
        this.text(`subscriptions.interval.${subscription.interval}`),
        subscription.mrr,
        subscription.startedOn,
        subscription.renewsOn,
        this.text(`subscriptions.state.${subscription.state}`),
      ]),
    };
  }

  private async mrrBridgeTable(): Promise<CsvTable> {
    const history = await firstValueFrom(this.revenueApi.getHistory());
    return {
      headers: this.texts([
        'revenue.bridge.month',
        'revenue.bridge.starting',
        'dashboard.series.new',
        'dashboard.series.expansion',
        'dashboard.series.churned',
        'revenue.bridge.netChange',
        'revenue.bridge.ending',
      ]),
      rows: buildMrrBridge(history.startingMrr, history.months).map(row => [
        row.periodStart,
        row.startingMrr,
        row.newMrr,
        row.expansionMrr,
        row.churnedMrr,
        row.netChange,
        row.endingMrr,
      ]),
    };
  }

  private texts(keys: readonly string[]): readonly string[] {
    return keys.map(key => this.text(key));
  }

  private text(key: string): string {
    return String(this.translate.instant(key));
  }
}
