import { Injectable, computed, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { DashboardOverview, DashboardRange, MrrMovement } from '../models/dashboard';
import { LoadStatus } from '../models/load-status';
import { sumMovement } from '../utils/mrr-movement';
import { DashboardApiService } from './dashboard-api.service';

@Injectable({ providedIn: 'root' })
export class DashboardStoreService {
  private readonly dashboardApi = inject(DashboardApiService);
  private readonly rangeSignal = signal<DashboardRange>('7d');
  private readonly overviewSignal = signal<DashboardOverview | null>(null);
  private readonly overviewStatusSignal = signal<LoadStatus>('idle');
  private readonly movementSignal = signal<MrrMovement | null>(null);
  private readonly movementStatusSignal = signal<LoadStatus>('idle');

  readonly range = this.rangeSignal.asReadonly();
  readonly overview = this.overviewSignal.asReadonly();
  readonly overviewStatus = this.overviewStatusSignal.asReadonly();
  readonly movement = this.movementSignal.asReadonly();
  readonly movementStatus = this.movementStatusSignal.asReadonly();
  readonly movementTotals = computed(() => {
    const movement = this.movementSignal();
    return movement ? sumMovement(movement.points) : null;
  });

  async load(): Promise<void> {
    await Promise.all([this.loadOverview(), this.loadMovement()]);
  }

  async setRange(range: DashboardRange): Promise<void> {
    if (range === this.rangeSignal()) {
      return;
    }
    this.rangeSignal.set(range);
    await this.loadMovement();
  }

  private async loadOverview(): Promise<void> {
    this.overviewStatusSignal.set('loading');
    try {
      this.overviewSignal.set(await firstValueFrom(this.dashboardApi.getOverview()));
      this.overviewStatusSignal.set('loaded');
    } catch {
      this.overviewStatusSignal.set('failed');
    }
  }

  private async loadMovement(): Promise<void> {
    const range = this.rangeSignal();
    this.movementStatusSignal.set('loading');
    try {
      const movement = await firstValueFrom(this.dashboardApi.getMrrMovement(range));
      if (range !== this.rangeSignal()) {
        return;
      }
      this.movementSignal.set(movement);
      this.movementStatusSignal.set('loaded');
    } catch {
      if (range === this.rangeSignal()) {
        this.movementStatusSignal.set('failed');
      }
    }
  }
}
