import { formatDate } from '@angular/common';
import { Component, DEFAULT_CURRENCY_CODE, LOCALE_ID, computed, inject, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { MrrBridgeRow } from '../../../models/revenue';
import { buildLinearScale, positionPercent } from '../../../utils/chart-scale';
import { formatWholeCurrency } from '../../../utils/currency-format';
import { ChartFrameComponent } from '../../shared/chart-frame/chart-frame.component';
import { ChartTooltipComponent, ChartTooltipRow } from '../../shared/chart-tooltip/chart-tooltip.component';

const LINE_COLOR = 'var(--clr-chart-1)';
const NET_CHANGE_COLOR = 'var(--clr-chart-axis)';
const FULL_PERCENT = 100;

interface TrendPoint {
  readonly key: string;
  readonly xPercent: number;
  readonly yPercent: number;
  readonly monthLabel: string;
  readonly ariaValues: { readonly month: string; readonly mrr: string; readonly change: string };
  readonly tooltipRows: readonly ChartTooltipRow[];
}

@Component({
  selector: 'app-mrr-trend-chart',
  imports: [TranslatePipe, ChartFrameComponent, ChartTooltipComponent],
  templateUrl: './mrr-trend-chart.component.html',
  styleUrl: './mrr-trend-chart.component.css',
})
export class MrrTrendChartComponent {
  readonly rows = input.required<readonly MrrBridgeRow[]>();
  readonly axisFormat = input('MMM');
  readonly periodFormat = input('MMMM y');

  private readonly locale = inject(LOCALE_ID);
  private readonly currencyCode = inject(DEFAULT_CURRENCY_CODE);

  protected readonly lineColor = LINE_COLOR;
  protected readonly scale = computed(() => buildLinearScale(0, Math.max(0, ...this.rows().map(row => row.endingMrr))));
  protected readonly axisLabels = computed(() => this.rows().map(row => formatDate(row.periodStart, this.axisFormat(), this.locale)));
  protected readonly points = computed(() => {
    const rows = this.rows();
    return rows.map((row, index) => this.toPoint(row, index, rows.length));
  });
  protected readonly linePath = computed(() =>
    this.points()
      .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.xPercent} ${point.yPercent}`)
      .join(' '),
  );
  protected readonly areaPath = computed(() => {
    const points = this.points();
    const first = points.at(0);
    const last = points.at(-1);
    return first && last ? `${this.linePath()} L ${last.xPercent} ${FULL_PERCENT} L ${first.xPercent} ${FULL_PERCENT} Z` : '';
  });

  private toPoint(row: MrrBridgeRow, index: number, count: number): TrendPoint {
    const mrr = this.format(row.endingMrr);
    const change = `${row.netChange >= 0 ? '+' : ''}${this.format(row.netChange)}`;
    const month = formatDate(row.periodStart, this.periodFormat(), this.locale);
    return {
      key: row.periodStart,
      xPercent: ((index + 0.5) / count) * FULL_PERCENT,
      yPercent: positionPercent(row.endingMrr, this.scale()),
      monthLabel: month,
      ariaValues: { month, mrr, change },
      tooltipRows: [
        { key: 'mrr', color: LINE_COLOR, value: mrr, labelKey: 'revenue.chart.mrr' },
        { key: 'change', color: NET_CHANGE_COLOR, value: change, labelKey: 'revenue.chart.netChange' },
      ],
    };
  }

  private format(value: number): string {
    return formatWholeCurrency(value, this.locale, this.currencyCode);
  }
}
