import { CurrencyPipe } from '@angular/common';
import { Component, computed, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LucideChartColumn, LucideChartLine } from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';
import { DASHBOARD_RANGES, DashboardRange, MrrMovement, MrrMovementTotals } from '../../../models/dashboard';
import { LoadStatus } from '../../../models/load-status';
import { buildMrrBridgeEndingAt } from '../../../utils/mrr-bridge';
import { MrrTrendChartComponent } from '../../revenue/mrr-trend-chart/mrr-trend-chart.component';
import { ChartLegendComponent } from '../../shared/chart-legend/chart-legend.component';
import { SelectComponent } from '../../shared/select/select.component';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';
import { MovementTotalsComponent } from '../movement-totals/movement-totals.component';
import { MrrMovementChartComponent } from '../mrr-movement-chart/mrr-movement-chart.component';
import { MRR_SERIES } from '../mrr-series';
import { AXIS_DATE_FORMATS, PERIOD_DATE_FORMATS } from '../range-formats';

export const CHART_VIEWS = ['bars', 'line'] as const;
export type ChartView = (typeof CHART_VIEWS)[number];

@Component({
  selector: 'app-mrr-overview',
  imports: [
    CurrencyPipe,
    FormsModule,
    TranslatePipe,
    LucideChartColumn,
    LucideChartLine,
    ChartLegendComponent,
    MovementTotalsComponent,
    MrrMovementChartComponent,
    MrrTrendChartComponent,
    SelectComponent,
    SkeletonComponent,
  ],
  templateUrl: './mrr-overview.component.html',
  styleUrl: './mrr-overview.component.css',
})
export class MrrOverviewComponent {
  readonly currentMrr = input.required<number | null>();
  readonly movement = input.required<MrrMovement | null>();
  readonly movementStatus = input.required<LoadStatus>();
  readonly totals = input.required<MrrMovementTotals | null>();
  readonly range = input.required<DashboardRange>();
  readonly rangeChange = output<DashboardRange>();

  protected readonly series = MRR_SERIES;
  protected readonly ranges = DASHBOARD_RANGES;
  protected readonly view = signal<ChartView>('bars');
  protected readonly axisFormats = AXIS_DATE_FORMATS;
  protected readonly periodFormats = PERIOD_DATE_FORMATS;
  protected readonly lineRows = computed(() => {
    const movement = this.movement();
    const currentMrr = this.currentMrr();
    return movement && currentMrr !== null ? buildMrrBridgeEndingAt(currentMrr, movement.points) : [];
  });

  protected changeRange(value: string): void {
    const range = DASHBOARD_RANGES.find(candidate => candidate === value);
    if (range) {
      this.rangeChange.emit(range);
    }
  }
}
