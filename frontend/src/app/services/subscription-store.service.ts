import { Injectable, computed, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { LoadStatus } from '../models/load-status';
import { Subscription, SubscriptionState, SubscriptionStateFilter } from '../models/subscription';
import { countBy } from '../utils/count-by';
import { FilteredList } from '../utils/filtered-list';
import { SubscriptionApiService } from './subscription-api.service';

const PAGE_SIZE = 8;
const EMPTY_STATE_COUNTS: Readonly<Record<SubscriptionState, number>> = { active: 0, trialing: 0, pastDue: 0, canceled: 0 };

@Injectable({ providedIn: 'root' })
export class SubscriptionStoreService {
  private readonly subscriptionApi = inject(SubscriptionApiService);
  private readonly subscriptionsSignal = signal<readonly Subscription[]>([]);
  private readonly statusSignal = signal<LoadStatus>('idle');
  private readonly list = new FilteredList<Subscription, SubscriptionStateFilter>(this.subscriptionsSignal, {
    allFilter: 'all',
    pageSize: PAGE_SIZE,
    matchesFilter: (subscription, state) => subscription.state === state,
    searchableText: subscription => [subscription.customerName, subscription.customerEmail],
  });

  readonly status = this.statusSignal.asReadonly();
  readonly query = this.list.query;
  readonly stateFilter = this.list.filter;
  readonly hasFilters = this.list.hasFilters;
  readonly pageWindow = this.list.pageWindow;
  readonly stateCounts = computed(() => countBy(this.subscriptionsSignal(), subscription => subscription.state, EMPTY_STATE_COUNTS));
  readonly pastDueMrr = computed(() =>
    this.subscriptionsSignal()
      .filter(subscription => subscription.state === 'pastDue')
      .reduce((sum, subscription) => sum + subscription.mrr, 0),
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

  setPage(page: number): void {
    this.list.setPage(page);
  }

  clearFilters(): void {
    this.list.clear();
  }
}
