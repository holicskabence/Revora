import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, OnInit, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucidePlus, LucideX } from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';
import { INVOICE_STATUSES } from '../../../models/invoice';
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
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';
import { TableComponent } from '../../shared/table/table.component';
import { InvoiceStatusBadgeComponent } from '../invoice-status-badge/invoice-status-badge.component';

const SKELETON_ROWS = [1, 2, 3, 4, 5];

@Component({
  selector: 'app-invoices-page',
  imports: [
    CurrencyPipe,
    DatePipe,
    RouterLink,
    TranslatePipe,
    LucidePlus,
    LucideX,
    ButtonComponent,
    EmptyStateComponent,
    IconButtonComponent,
    InvoiceStatusBadgeComponent,
    ListFiltersComponent,
    ListRowComponent,
    NoticeComponent,
    PageHeaderComponent,
    PaginationComponent,
    PanelComponent,
    SkeletonComponent,
    TableComponent,
  ],
  templateUrl: './invoices-page.component.html',
  styleUrls: ['../../shared/list-page.css', './invoices-page.component.css'],
})
export class InvoicesPageComponent implements OnInit {
  protected readonly invoiceStore = inject(InvoiceStoreService);
  protected readonly skeletonRows = SKELETON_ROWS;
  protected readonly statusOptions = computed(() =>
    buildFilterOptions(INVOICE_STATUSES, this.invoiceStore.statusCounts(), 'invoices.filters.option'),
  );

  ngOnInit(): void {
    if (this.invoiceStore.status() !== 'loaded') {
      void this.invoiceStore.load();
    }
  }
}
