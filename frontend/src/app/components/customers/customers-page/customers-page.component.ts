import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, OnInit, computed, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { CUSTOMER_HEALTHS } from '../../../models/customer';
import { CustomerStoreService } from '../../../services/customer-store.service';
import { buildFilterOptions } from '../../../utils/filter-options';
import { ButtonComponent } from '../../shared/button/button.component';
import { EmptyStateComponent } from '../../shared/empty-state/empty-state.component';
import { ListFiltersComponent } from '../../shared/list-filters/list-filters.component';
import { ListRowComponent } from '../../shared/list-row/list-row.component';
import { PageHeaderComponent } from '../../shared/page-header/page-header.component';
import { PaginationComponent } from '../../shared/pagination/pagination.component';
import { PanelComponent } from '../../shared/panel/panel.component';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';
import { TableComponent } from '../../shared/table/table.component';
import { CustomerHealthBadgeComponent } from '../customer-health-badge/customer-health-badge.component';

const SKELETON_ROWS = [1, 2, 3, 4, 5];

@Component({
  selector: 'app-customers-page',
  imports: [
    CurrencyPipe,
    DatePipe,
    TranslatePipe,
    ButtonComponent,
    CustomerHealthBadgeComponent,
    EmptyStateComponent,
    ListFiltersComponent,
    ListRowComponent,
    PageHeaderComponent,
    PaginationComponent,
    PanelComponent,
    SkeletonComponent,
    TableComponent,
  ],
  templateUrl: './customers-page.component.html',
  styleUrls: ['../../shared/list-page.css', './customers-page.component.css'],
})
export class CustomersPageComponent implements OnInit {
  protected readonly customerStore = inject(CustomerStoreService);
  protected readonly skeletonRows = SKELETON_ROWS;
  protected readonly healthOptions = computed(() =>
    buildFilterOptions(CUSTOMER_HEALTHS, this.customerStore.healthCounts(), 'customers.filters.option'),
  );

  ngOnInit(): void {
    if (this.customerStore.status() !== 'loaded') {
      void this.customerStore.load();
    }
  }
}
