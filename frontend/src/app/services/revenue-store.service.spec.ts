import { TestBed } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import { RevenueHistory } from '../models/revenue';
import { RevenueApiService } from './revenue-api.service';
import { RevenueStoreService } from './revenue-store.service';

function aHistory(): RevenueHistory {
  return {
    startingMrr: 10000,
    netRevenueRetention: 1.05,
    activeAccounts: 50,
    months: [
      { periodStart: '2026-10-01', newMrr: 1000, expansionMrr: 500, churnedMrr: 500 },
      { periodStart: '2026-11-01', newMrr: 800, expansionMrr: 400, churnedMrr: 550 },
      { periodStart: '2026-12-01', newMrr: 100, expansionMrr: 50, churnedMrr: 0 },
    ],
  };
}

class FakeRevenueApi {
  getHistory(): Observable<RevenueHistory> {
    return of(aHistory());
  }
}

describe('RevenueStoreService', () => {
  let store: RevenueStoreService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [{ provide: RevenueApiService, useClass: FakeRevenueApi }] });
    store = TestBed.inject(RevenueStoreService);
  });

  it('summary_Loaded_DerivesCurrentMrrAndArrFromTheBridge', async () => {
    await store.load();

    expect(store.summary()?.currentMrr).toBe(11800);
    expect(store.summary()?.arr).toBe(141600);
    expect(store.summary()?.netNewMrr).toBe(1800);
  });

  it('summary_Loaded_UsesTheLastFullMonthForChurnRate', async () => {
    await store.load();

    expect(store.summary()?.grossChurnRate).toBe(0.05);
  });

  it('summary_NotLoaded_IsNull', () => {
    expect(store.summary()).toBeNull();
  });
});
