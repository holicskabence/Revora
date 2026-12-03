import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { LucidePlus, LucideX } from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';
import { INVOICE_STATUS_FILTERS, InvoiceStatusFilter } from '../../../models/invoice';
import { InvoiceStoreService } from '../../../services/invoice-store.service';
import { ButtonComponent } from '../../shared/button/button.component';
import { EmptyStateComponent } from '../../shared/empty-state/empty-state.component';
import { FieldComponent } from '../../shared/field/field.component';
import { IconButtonComponent } from '../../shared/icon-button/icon-button.component';
import { InputComponent } from '../../shared/input/input.component';
import { ListRowComponent } from '../../shared/list-row/list-row.component';
import { PageHeaderComponent } from '../../shared/page-header/page-header.component';
import { PaginationComponent } from '../../shared/pagination/pagination.component';
import { PanelComponent } from '../../shared/panel/panel.component';
import { SelectComponent } from '../../shared/select/select.component';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';
import { TableComponent } from '../../shared/table/table.component';
import { InvoiceStatusBadgeComponent } from '../invoice-status-badge/invoice-status-badge.component';

const SKELETON_ROWS = [1, 2, 3, 4, 5];

@Component({
  selector: 'app-invoices-page',
  imports: [
    CurrencyPipe,
    DatePipe,
    FormsModule,
    RouterLink,
    TranslatePipe,
    LucidePlus,
    LucideX,
    ButtonComponent,
    EmptyStateComponent,
    FieldComponent,
    IconButtonComponent,
    InputComponent,
    InvoiceStatusBadgeComponent,
    ListRowComponent,
    PageHeaderComponent,
    PaginationComponent,
    PanelComponent,
    SelectComponent,
    SkeletonComponent,
    TableComponent,
  ],
  templateUrl: './invoices-page.component.html',
  styleUrl: './invoices-page.component.css',
})
export class InvoicesPageComponent implements OnInit {
  protected readonly invoiceStore = inject(InvoiceStoreService);
  protected readonly statusFilters = INVOICE_STATUS_FILTERS;
  protected readonly skeletonRows = SKELETON_ROWS;

  ngOnInit(): void {
    if (this.invoiceStore.status() !== 'loaded') {
      void this.invoiceStore.load();
    }
  }

  protected changeStatusFilter(value: string): void {
    const statusFilter = INVOICE_STATUS_FILTERS.find(filter => filter === value);
    if (statusFilter) {
      this.invoiceStore.setStatusFilter(statusFilter);
    }
  }

  protected countFor(statusFilter: InvoiceStatusFilter): number {
    const counts = this.invoiceStore.statusCounts();
    return statusFilter === 'all' ? Object.values(counts).reduce((sum, count) => sum + count, 0) : counts[statusFilter];
  }
}
