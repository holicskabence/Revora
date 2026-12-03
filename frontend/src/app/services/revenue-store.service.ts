import { Injectable, computed, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { LoadStatus } from '../models/load-status';
import { RevenueHistory } from '../models/revenue';
import { buildMrrBridge } from '../utils/mrr-bridge';
import { MONTHS_PER_YEAR } from '../utils/calendar';
import { RevenueApiService } from './revenue-api.service';

const LAST_FULL_MONTH_OFFSET = 2;

@Injectable({ providedIn: 'root' })
export class RevenueStoreService {
  private readonly revenueApi = inject(RevenueApiService);
  private readonly historySignal = signal<RevenueHistory | null>(null);
  private readonly statusSignal = signal<LoadStatus>('idle');

  readonly status = this.statusSignal.asReadonly();
  readonly bridge = computed(() => {
    const history = this.historySignal();
    return history ? buildMrrBridge(history.startingMrr, history.months) : [];
  });
  readonly summary = computed(() => {
    const history = this.historySignal();
    const bridge = this.bridge();
    const current = bridge.at(-1);
    const lastFullMonth = bridge.at(-LAST_FULL_MONTH_OFFSET);
    if (!history || !current || !lastFullMonth) {
      return null;
    }
    return {
      currentMrr: current.endingMrr,
      arr: current.endingMrr * MONTHS_PER_YEAR,
      netNewMrr: current.endingMrr - history.startingMrr,
      grossChurnRate: lastFullMonth.churnedMrr / lastFullMonth.startingMrr,
      netRevenueRetention: history.netRevenueRetention,
      averageRevenuePerAccount: current.endingMrr / history.activeAccounts,
    };
  });

  async load(): Promise<void> {
    this.statusSignal.set('loading');
    try {
      this.historySignal.set(await firstValueFrom(this.revenueApi.getHistory()));
      this.statusSignal.set('loaded');
    } catch {
      this.statusSignal.set('failed');
    }
  }
}
