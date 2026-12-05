import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, OnInit, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideCircleAlert } from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';
import { isSubscriptionPlan } from '../../../models/plan';
import { SUBSCRIPTION_STATES } from '../../../models/subscription';
import { RelativeDayPipe } from '../../../pipes/relative-day.pipe';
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
import { PLAN_COLORS } from '../../shared/plan-colors';
import { PlanRevenueComponent } from '../../shared/plan-revenue/plan-revenue.component';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';
import { TableComponent } from '../../shared/table/table.component';
import { RenewalListComponent } from '../renewal-list/renewal-list.component';
import { SUBSCRIPTION_STATE_TONES, SubscriptionStateBadgeComponent } from '../subscription-state-badge/subscription-state-badge.component';

const SKELETON_ROWS = [1, 2, 3, 4, 5];
const RENEWAL_LIST_LIMIT = 6;

@Component({
  selector: 'app-subscriptions-page',
  imports: [
    CurrencyPipe,
    DatePipe,
    RelativeDayPipe,
    RouterLink,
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
    PlanRevenueComponent,
    RenewalListComponent,
    SkeletonComponent,
    SubscriptionStateBadgeComponent,
    TableComponent,
  ],
  templateUrl: './subscriptions-page.component.html',
  styleUrls: ['../../shared/page-layout.css', '../../shared/list-page.css', './subscriptions-page.component.css'],
})
export class SubscriptionsPageComponent implements OnInit {
  readonly plan = input<string>();

  protected readonly subscriptionStore = inject(SubscriptionStoreService);
  protected readonly skeletonRows = SKELETON_ROWS;
  protected readonly planColors = PLAN_COLORS;
  protected readonly stateTones = SUBSCRIPTION_STATE_TONES;
  protected readonly stateOptions = computed(() =>
    buildFilterOptions(SUBSCRIPTION_STATES, this.subscriptionStore.stateCounts(), 'subscriptions.filters.option'),
  );

  private readonly isLoaded = computed(() => this.subscriptionStore.status() === 'loaded');
  protected readonly mrrByPlan = computed(() => (this.isLoaded() ? this.subscriptionStore.mrrByPlan() : null));
  protected readonly renewals = computed(() =>
    this.isLoaded() ? this.subscriptionStore.upcomingRenewals().slice(0, RENEWAL_LIST_LIMIT) : null,
  );

  constructor() {
    effect(() => {
      const plan = this.plan();
      this.subscriptionStore.setPlanFilter(isSubscriptionPlan(plan) ? plan : null);
    });
  }

  ngOnInit(): void {
    if (this.subscriptionStore.status() !== 'loaded') {
      void this.subscriptionStore.load();
    }
  }
}
