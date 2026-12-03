import { formatDate } from '@angular/common';
import { Component, DEFAULT_CURRENCY_CODE, LOCALE_ID, computed, inject, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { DashboardRange, MrrMovement, MrrMovementPoint } from '../../../models/dashboard';
import { LinearScale, buildLinearScale, positionPercent } from '../../../utils/chart-scale';
import { formatWholeCurrency } from '../../../utils/currency-format';
import { ChartFrameComponent } from '../../shared/chart-frame/chart-frame.component';
import { ChartTooltipComponent, ChartTooltipRow } from '../../shared/chart-tooltip/chart-tooltip.component';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';
import { MRR_SERIES, MrrSeries } from '../mrr-series';

const AXIS_DATE_FORMATS: Readonly<Record<DashboardRange, string>> = { '7d': 'EEE', '12w': 'MMM d', '12m': 'MMM' };
const PERIOD_DATE_FORMATS: Readonly<Record<DashboardRange, string>> = { '7d': 'EEEE, MMM d', '12w': 'MMM d', '12m': 'MMMM y' };
const [NEW_SERIES, EXPANSION_SERIES, CHURNED_SERIES] = MRR_SERIES;

type SegmentCap = 'top' | 'bottom' | 'none';

interface ChartSegment {
  readonly key: string;
  readonly color: string;
  readonly topPercent: number;
  readonly heightPercent: number;
  readonly cap: SegmentCap;
}

interface ChartColumn {
  readonly key: string;
  readonly periodLabel: string;
  readonly topPercent: number;
  readonly segments: readonly ChartSegment[];
  readonly values: Readonly<Record<string, string>>;
  readonly tooltipRows: readonly ChartTooltipRow[];
}

@Component({
  selector: 'app-mrr-movement-chart',
  imports: [TranslatePipe, ChartFrameComponent, ChartTooltipComponent, SkeletonComponent],
  templateUrl: './mrr-movement-chart.component.html',
  styleUrl: './mrr-movement-chart.component.css',
})
export class MrrMovementChartComponent {
  readonly movement = input.required<MrrMovement | null>();

  private readonly locale = inject(LOCALE_ID);
  private readonly currencyCode = inject(DEFAULT_CURRENCY_CODE);

  protected readonly series = MRR_SERIES;
  protected readonly scale = computed(() => {
    const points = this.movement()?.points ?? [];
    const highest = Math.max(0, ...points.map(point => point.newMrr + point.expansionMrr));
    const lowest = Math.min(0, ...points.map(point => -point.churnedMrr));
    return buildLinearScale(lowest, highest);
  });
  protected readonly axisLabels = computed(() => {
    const movement = this.movement();
    return movement ? movement.points.map(point => formatDate(point.periodStart, AXIS_DATE_FORMATS[movement.range], this.locale)) : [];
  });
  protected readonly columns = computed(() => {
    const movement = this.movement();
    return movement ? movement.points.map(point => this.toColumn(point, movement.range, this.scale())) : [];
  });

  private toColumn(point: MrrMovementPoint, range: DashboardRange, scale: LinearScale): ChartColumn {
    const positiveTop = point.newMrr + point.expansionMrr;
    const segments = [
      this.segment(NEW_SERIES, point.newMrr, 0, scale, point.expansionMrr === 0 ? 'top' : 'none'),
      this.segment(EXPANSION_SERIES, positiveTop, point.newMrr, scale, 'top'),
      this.segment(CHURNED_SERIES, 0, -point.churnedMrr, scale, 'bottom'),
    ].filter(segment => segment.heightPercent > 0);

    const tooltipRows = MRR_SERIES.map(series => ({
      key: series.key,
      color: series.color,
      value: formatWholeCurrency(point[series.key], this.locale, this.currencyCode),
      labelKey: series.labelKey,
    }));

    return {
      key: point.periodStart,
      periodLabel: formatDate(point.periodStart, PERIOD_DATE_FORMATS[range], this.locale),
      topPercent: positionPercent(positiveTop, scale),
      segments,
      values: Object.fromEntries(tooltipRows.map(row => [row.key, row.value])),
      tooltipRows,
    };
  }

  private segment(series: MrrSeries, upper: number, lower: number, scale: LinearScale, cap: SegmentCap): ChartSegment {
    const topPercent = positionPercent(upper, scale);
    return { key: series.key, color: series.color, topPercent, heightPercent: positionPercent(lower, scale) - topPercent, cap };
  }
}
