import { formatDate } from '@angular/common';
import { Injectable, LOCALE_ID, inject, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { firstValueFrom } from 'rxjs';
import { ReportId } from '../models/report';
import { CsvTable, toCsv } from '../utils/csv';
import { buildMrrBridge } from '../utils/mrr-bridge';
import { CustomerApiService } from './customer-api.service';
import { FileDownloadService } from './file-download.service';
import { InvoiceApiService } from './invoice-api.service';
import { RevenueApiService } from './revenue-api.service';
import { SubscriptionApiService } from './subscription-api.service';

const CSV_MIME_TYPE = 'text/csv;charset=utf-8';
const ISO_DATE_FORMAT = 'yyyy-MM-dd';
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
  private readonly fileDownload = inject(FileDownloadService);
  private readonly translate = inject(TranslateService);
  private readonly locale = inject(LOCALE_ID);
  private readonly exportingSignal = signal<ReportId | null>(null);
  private readonly failedSignal = signal<ReportId | null>(null);

  readonly exporting = this.exportingSignal.asReadonly();
  readonly failed = this.failedSignal.asReadonly();

  async export(reportId: ReportId): Promise<void> {
    this.exportingSignal.set(reportId);
    this.failedSignal.set(null);
    try {
      const table = await this.buildTable(reportId);
      const date = formatDate(new Date(), ISO_DATE_FORMAT, this.locale);
      this.fileDownload.downloadText(`revora-${FILE_NAMES[reportId]}-${date}.csv`, toCsv(table), CSV_MIME_TYPE);
    } catch {
      this.failedSignal.set(reportId);
    } finally {
      this.exportingSignal.set(null);
    }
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
