import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, OnInit, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideUserPlus, LucideX } from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';
import { CUSTOMER_HEALTHS, CustomerHealth } from '../../../models/customer';
import { ChangeRatioPipe } from '../../../pipes/change-ratio.pipe';
import { CustomerStoreService } from '../../../services/customer-store.service';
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
import { TrendComponent } from '../../shared/trend/trend.component';
import { AttentionListComponent } from '../attention-list/attention-list.component';
import { CUSTOMER_HEALTH_TONES, CustomerHealthBadgeComponent } from '../customer-health-badge/customer-health-badge.component';

const SKELETON_ROWS = [1, 2, 3, 4, 5];
const HEALTH_COLORS: Readonly<Record<CustomerHealth, string>> = {
  healthy: 'var(--clr-success)',
  atRisk: 'var(--clr-warning)',
  churned: 'var(--clr-chart-axis)',
};

@Component({
  selector: 'app-customers-page',
  imports: [
    ChangeRatioPipe,
    CurrencyPipe,
    DatePipe,
    RouterLink,
    TranslatePipe,
    LucideUserPlus,
    LucideX,
    AttentionListComponent,
    ButtonComponent,
    CustomerHealthBadgeComponent,
    EmptyStateComponent,
    IconButtonComponent,
    ListFiltersComponent,
    ListRowComponent,
    NoticeComponent,
    PageHeaderComponent,
    PaginationComponent,
    PanelComponent,
    ShareBreakdownComponent,
    SkeletonComponent,
    TableComponent,
    TrendComponent,
  ],
  templateUrl: './customers-page.component.html',
  styleUrls: ['../../shared/page-layout.css', '../../shared/list-page.css', './customers-page.component.css'],
})
export class CustomersPageComponent implements OnInit {
  protected readonly customerStore = inject(CustomerStoreService);
  protected readonly skeletonRows = SKELETON_ROWS;
  protected readonly healthTones = CUSTOMER_HEALTH_TONES;
  protected readonly healthOptions = computed(() =>
    buildFilterOptions(CUSTOMER_HEALTHS, this.customerStore.healthCounts(), 'customers.filters.option'),
  );

  private readonly isLoaded = computed(() => this.customerStore.status() === 'loaded');
  protected readonly healthSegments = computed<readonly BreakdownSegment[] | null>(() => {
    const counts = this.customerStore.healthCounts();
    return this.isLoaded()
      ? CUSTOMER_HEALTHS.map(health => ({
          key: health,
          labelKey: `customers.health.${health}`,
          value: counts[health],
          color: HEALTH_COLORS[health],
        }))
      : null;
  });
  protected readonly atRisk = computed(() => (this.isLoaded() ? this.customerStore.atRisk() : null));

  ngOnInit(): void {
    if (this.customerStore.status() !== 'loaded') {
      void this.customerStore.load();
    }
  }
}
