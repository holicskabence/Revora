import { CurrencyPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { DashboardRange, MrrMovementTotals } from '../../../models/dashboard';
import { changeRatio } from '../../../utils/mrr-movement';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';
import { TrendComponent } from '../../shared/trend/trend.component';
import { MRR_SERIES } from '../mrr-series';

@Component({
  selector: 'app-movement-totals',
  imports: [CurrencyPipe, TranslatePipe, SkeletonComponent, TrendComponent],
  templateUrl: './movement-totals.component.html',
  styleUrl: './movement-totals.component.css',
})
export class MovementTotalsComponent {
  readonly totals = input.required<MrrMovementTotals | null>();
  readonly previousTotals = input.required<MrrMovementTotals | null>();
  readonly range = input.required<DashboardRange>();

  protected readonly series = MRR_SERIES;
  protected readonly stats = computed(() => {
    const totals = this.totals();
    const previous = this.previousTotals();
    if (!totals || !previous) {
      return null;
    }
    return MRR_SERIES.map(series => ({
      key: series.key,
      labelKey: series.labelKey,
      color: series.color,
      value: totals[series.key],
      changeRatio: changeRatio(totals[series.key], previous[series.key]),
      polarity: series.polarity,
    }));
  });
}
