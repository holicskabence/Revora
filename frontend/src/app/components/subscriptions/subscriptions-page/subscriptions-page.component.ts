import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, OnInit, computed, inject } from '@angular/core';
import { LucideCircleAlert } from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';
import { SUBSCRIPTION_STATES } from '../../../models/subscription';
import { SubscriptionStoreService } from '../../../services/subscription-store.service';
import { buildFilterOptions } from '../../../utils/filter-options';
import { ButtonComponent } from '../../shared/button/button.component';
import { EmptyStateComponent } from '../../shared/empty-state/empty-state.component';
import { ListFiltersComponent } from '../../shared/list-filters/list-filters.component';
import { ListRowComponent } from '../../shared/list-row/list-row.component';
import { NoticeComponent } from '../../shared/notice/notice.component';
import { PageHeaderComponent } from '../../shared/page-header/page-header.component';
import { PaginationComponent } from '../../shared/pagination/pagination.component';
import { PanelComponent } from '../../shared/panel/panel.component';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';
import { TableComponent } from '../../shared/table/table.component';
import { SubscriptionStateBadgeComponent } from '../subscription-state-badge/subscription-state-badge.component';

const SKELETON_ROWS = [1, 2, 3, 4, 5];

@Component({
  selector: 'app-subscriptions-page',
  imports: [
    CurrencyPipe,
    DatePipe,
    TranslatePipe,
    LucideCircleAlert,
    ButtonComponent,
    EmptyStateComponent,
    ListFiltersComponent,
    ListRowComponent,
    NoticeComponent,
    PageHeaderComponent,
    PaginationComponent,
    PanelComponent,
    SkeletonComponent,
    SubscriptionStateBadgeComponent,
    TableComponent,
  ],
  templateUrl: './subscriptions-page.component.html',
  styleUrls: ['../../shared/list-page.css', './subscriptions-page.component.css'],
})
export class SubscriptionsPageComponent implements OnInit {
  protected readonly subscriptionStore = inject(SubscriptionStoreService);
  protected readonly skeletonRows = SKELETON_ROWS;
  protected readonly stateOptions = computed(() =>
    buildFilterOptions(SUBSCRIPTION_STATES, this.subscriptionStore.stateCounts(), 'subscriptions.filters.option'),
  );

  ngOnInit(): void {
    if (this.subscriptionStore.status() !== 'loaded') {
      void this.subscriptionStore.load();
    }
  }
}
