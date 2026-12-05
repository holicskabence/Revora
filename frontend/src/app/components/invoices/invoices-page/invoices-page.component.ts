import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, OnInit, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucidePlus, LucideX } from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';
import { AgingBucket, INVOICE_STATUSES } from '../../../models/invoice';
import { DayCountPipe } from '../../../pipes/day-count.pipe';
import { RelativeDayPipe } from '../../../pipes/relative-day.pipe';
import { InvoiceStoreService } from '../../../services/invoice-store.service';
import { buildFilterOptions } from '../../../utils/filter-options';
import { ButtonComponent } from '../../shared/button/button.component';
import { EmptyStateComponent } from '../../shared/empty-state/empty-state.component';
import { IconButtonComponent } from '../../shared/icon-button/icon-button.component';
import { ListFiltersComponent } from '../../shared/list-filters/list-filters.component';
import { ListRowComponent } from '../../shared/list-row/list-row.component';
import { NoticeComponent } from '../../shared/notice/notice.component';
import { PageHeaderComponent } from '../../shared/page-header/page-header.component';
import { PaginationComponent } from '../../shared/pagination/pagination.component';
import { PanelComponent } from '../../shared/panel/panel.component';
import { BreakdownSegment, ShareBreakdownComponent } from '../../shared/share-breakdown/share-breakdown.component';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';
import { TableComponent } from '../../shared/table/table.component';
import { DueSoonListComponent } from '../due-soon-list/due-soon-list.component';
import { INVOICE_STATUS_TONES, InvoiceStatusBadgeComponent } from '../invoice-status-badge/invoice-status-badge.component';

const SKELETON_ROWS = [1, 2, 3, 4, 5];
const AGING_COLORS: Readonly<Record<AgingBucket, string>> = {
  notDue: 'var(--clr-chart-1)',
  late1To30: 'var(--clr-chart-4)',
  late31To60: 'var(--clr-chart-2)',
  lateOver60: 'var(--clr-danger)',
};

@Component({
  selector: 'app-invoices-page',
  imports: [
    CurrencyPipe,
    DatePipe,
    DayCountPipe,
    RelativeDayPipe,
    RouterLink,
    TranslatePipe,
    LucidePlus,
    LucideX,
    ButtonComponent,
    DueSoonListComponent,
    EmptyStateComponent,
    IconButtonComponent,
    InvoiceStatusBadgeComponent,
    ListFiltersComponent,
    ListRowComponent,
    NoticeComponent,
    PageHeaderComponent,
    PaginationComponent,
    PanelComponent,
    ShareBreakdownComponent,
    SkeletonComponent,
    TableComponent,
  ],
  templateUrl: './invoices-page.component.html',
  styleUrls: ['../../shared/page-layout.css', '../../shared/list-page.css', './invoices-page.component.css'],
})
export class InvoicesPageComponent implements OnInit {
  protected readonly invoiceStore = inject(InvoiceStoreService);
  protected readonly skeletonRows = SKELETON_ROWS;
  protected readonly statusTones = INVOICE_STATUS_TONES;
  protected readonly statusOptions = computed(() =>
    buildFilterOptions(INVOICE_STATUSES, this.invoiceStore.statusCounts(), 'invoices.filters.option'),
  );

  private readonly isLoaded = computed(() => this.invoiceStore.status() === 'loaded');
  protected readonly agingSegments = computed<readonly BreakdownSegment[] | null>(() =>
    this.isLoaded()
      ? this.invoiceStore.aging().map(total => ({
          key: total.bucket,
          labelKey: `invoices.aging.bucket.${total.bucket}`,
          value: total.amount,
          color: AGING_COLORS[total.bucket],
        }))
      : null,
  );
  protected readonly openInvoiceCount = computed(() => this.invoiceStore.aging().reduce((sum, total) => sum + total.count, 0));
  protected readonly dueSoon = computed(() => (this.isLoaded() ? this.invoiceStore.dueSoon() : null));

  ngOnInit(): void {
    if (this.invoiceStore.status() !== 'loaded') {
      void this.invoiceStore.load();
    }
  }
}
