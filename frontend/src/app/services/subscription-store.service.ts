import { Injectable, computed, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { PlanRevenue } from '../models/dashboard';
import { LoadStatus } from '../models/load-status';
import { SUBSCRIPTION_PLANS, SubscriptionPlan } from '../models/plan';
import { Subscription, SubscriptionState, SubscriptionStateFilter } from '../models/subscription';
import { daysBetween } from '../utils/calendar';
import { countBy } from '../utils/count-by';
import { FilteredList } from '../utils/filtered-list';
import { TODAY } from '../utils/today';
import { SubscriptionApiService } from './subscription-api.service';

const PAGE_SIZE = 8;
const EMPTY_STATE_COUNTS: Readonly<Record<SubscriptionState, number>> = { active: 0, trialing: 0, pastDue: 0, canceled: 0 };
const PAYING_STATES: ReadonlySet<SubscriptionState> = new Set(['active', 'pastDue']);
const RENEWAL_WINDOW_DAYS = 30;

@Injectable({ providedIn: 'root' })
export class SubscriptionStoreService {
  private readonly subscriptionApi = inject(SubscriptionApiService);
  private readonly today = inject(TODAY);
  private readonly subscriptionsSignal = signal<readonly Subscription[]>([]);
  private readonly statusSignal = signal<LoadStatus>('idle');
  private readonly planFilterSignal = signal<SubscriptionPlan | null>(null);
  private readonly planSubscriptions = computed(() => {
    const plan = this.planFilterSignal();
    return plan === null ? this.subscriptionsSignal() : this.subscriptionsSignal().filter(subscription => subscription.plan === plan);
  });
  private readonly list = new FilteredList<Subscription, SubscriptionStateFilter>(this.planSubscriptions, {
    allFilter: 'all',
    pageSize: PAGE_SIZE,
    matchesFilter: (subscription, state) => subscription.state === state,
    searchableText: subscription => [subscription.customerName, subscription.customerEmail],
  });

  readonly status = this.statusSignal.asReadonly();
  readonly query = this.list.query;
  readonly stateFilter = this.list.filter;
  readonly planFilter = this.planFilterSignal.asReadonly();
  readonly hasFilters = computed(() => this.list.hasFilters() || this.planFilterSignal() !== null);
  readonly pageWindow = this.list.pageWindow;
  readonly stateCounts = computed(() => countBy(this.planSubscriptions(), subscription => subscription.state, EMPTY_STATE_COUNTS));
  readonly pastDueMrr = computed(() =>
    this.planSubscriptions()
      .filter(subscription => subscription.state === 'pastDue')
      .reduce((sum, subscription) => sum + subscription.mrr, 0),
  );
  readonly paying = computed(() => this.subscriptionsSignal().filter(subscription => PAYING_STATES.has(subscription.state)));
  readonly mrrByPlan = computed<readonly PlanRevenue[]>(() =>
    SUBSCRIPTION_PLANS.map(plan => ({
      plan,
      mrr: this.paying()
        .filter(subscription => subscription.plan === plan)
        .reduce((sum, subscription) => sum + subscription.mrr, 0),
    })),
  );
  readonly upcomingRenewals = computed(() =>
    this.subscriptionsSignal()
      .filter(subscription => this.renewsWithinWindow(subscription.renewsOn))
      .sort((first, second) => (first.renewsOn ?? '').localeCompare(second.renewsOn ?? '')),
  );

  async load(): Promise<void> {
    this.statusSignal.set('loading');
    try {
      this.subscriptionsSignal.set(await firstValueFrom(this.subscriptionApi.getAll()));
      this.statusSignal.set('loaded');
    } catch {
      this.statusSignal.set('failed');
    }
  }

  setQuery(query: string): void {
    this.list.setQuery(query);
  }

  setStateFilter(stateFilter: SubscriptionStateFilter): void {
    this.list.setFilter(stateFilter);
  }

  setPlanFilter(plan: SubscriptionPlan | null): void {
    this.planFilterSignal.set(plan);
    this.list.setPage(1);
  }

  setPage(page: number): void {
    this.list.setPage(page);
  }

  clearFilters(): void {
    this.list.clear();
    this.planFilterSignal.set(null);
  }

  private renewsWithinWindow(renewsOn: string | null): boolean {
    if (renewsOn === null) {
      return false;
    }
    const daysAway = daysBetween(this.today, renewsOn);
    return daysAway >= 0 && daysAway <= RENEWAL_WINDOW_DAYS;
  }
}
