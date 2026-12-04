import { TestBed } from '@angular/core/testing';
import { Observable, Subject, of, throwError } from 'rxjs';
import { DashboardOverview, DashboardRange, MrrMovement, MrrMovementPoint } from '../models/dashboard';
import { DashboardApiService } from './dashboard-api.service';
import { DashboardStoreService } from './dashboard-store.service';

function aMovement(range: DashboardRange, points: readonly MrrMovementPoint[] = []): MrrMovement {
  return { range, points, previousTotals: { newMrr: 0, expansionMrr: 0, churnedMrr: 0 } };
}

function anOverview(): DashboardOverview {
  return {
    currentMrr: 1000,
    mrrChangeRatio: 0.1,
    revenueTarget: { achieved: 1, target: 2, periodStart: '2026-10-01', periodEnd: '2026-12-31' },
    outstanding: { amount: 0, invoiceCount: 0, overdueAmount: 0, overdueCount: 0, overdueCustomers: [] },
    payoutAccount: { holder: 'Revora Inc.', last4: '0000', currency: 'USD', nextPayoutOn: '2026-12-05', reserveLast4: '1111' },
    planRevenue: [],
    collection: { collected: 0, billed: 0, changeRatio: 0 },
    goals: [],
    renewals: [],
    payments: [],
  };
}

class FakeDashboardApi {
  overview: () => Observable<DashboardOverview> = () => of(anOverview());
  movement: (range: DashboardRange) => Observable<MrrMovement> = range => of(aMovement(range));

  getOverview(): Observable<DashboardOverview> {
    return this.overview();
  }

  getMrrMovement(range: DashboardRange): Observable<MrrMovement> {
    return this.movement(range);
  }
}

describe('DashboardStoreService', () => {
  let api: FakeDashboardApi;
  let store: DashboardStoreService;

  beforeEach(() => {
    api = new FakeDashboardApi();
    TestBed.configureTestingModule({ providers: [{ provide: DashboardApiService, useValue: api }] });
    store = TestBed.inject(DashboardStoreService);
  });

  it('load_ApiSucceeds_StoresOverviewAndMovement', async () => {
    await store.load();

    expect(store.overviewStatus()).toBe('loaded');
    expect(store.overview()?.currentMrr).toBe(1000);
    expect(store.movementStatus()).toBe('loaded');
    expect(store.movement()?.range).toBe('7d');
  });

  it('load_OverviewFails_MarksOnlyOverviewFailed', async () => {
    api.overview = () => throwError(() => new Error('offline'));

    await store.load();

    expect(store.overviewStatus()).toBe('failed');
    expect(store.movementStatus()).toBe('loaded');
  });

  it('setRange_NewRange_LoadsMovementForThatRange', async () => {
    await store.load();

    await store.setRange('12m');

    expect(store.range()).toBe('12m');
    expect(store.movement()?.range).toBe('12m');
  });

  it('setRange_OlderResponseArrivesLast_KeepsTheLatestRange', async () => {
    const slowWeekly = new Subject<MrrMovement>();
    api.movement = range => (range === '12w' ? slowWeekly : of(aMovement(range)));

    const weekly = store.setRange('12w');
    await store.setRange('12m');
    slowWeekly.next(aMovement('12w'));
    slowWeekly.complete();
    await weekly;

    expect(store.movement()?.range).toBe('12m');
    expect(store.movementStatus()).toBe('loaded');
  });

  it('movementTotals_Loaded_SumsThePoints', async () => {
    api.movement = range =>
      of(
        aMovement(range, [
          { periodStart: '2026-12-01', newMrr: 100, expansionMrr: 40, churnedMrr: 10 },
          { periodStart: '2026-12-02', newMrr: 200, expansionMrr: 60, churnedMrr: 30 },
        ]),
      );

    await store.load();

    expect(store.movementTotals()).toEqual({ newMrr: 300, expansionMrr: 100, churnedMrr: 40 });
  });
});
