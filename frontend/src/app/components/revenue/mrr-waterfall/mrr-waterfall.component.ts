import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { MrrBridgeRow } from '../../../models/revenue';
import { CompactCurrencyPipe } from '../../../pipes/compact-currency.pipe';
import { buildLinearScale, positionPercent } from '../../../utils/chart-scale';
import { WaterfallStep, WaterfallStepKind, buildMrrWaterfall } from '../../../utils/mrr-waterfall';
import { MRR_SERIES } from '../../dashboard/mrr-series';
import { ChartFrameComponent } from '../../shared/chart-frame/chart-frame.component';

const TOTAL_COLOR = 'var(--clr-chart-total)';
const SIGNS: Readonly<Record<WaterfallStepKind, string>> = { total: '', gain: '+', loss: '−' };

interface WaterfallBar extends WaterfallStep {
  readonly labelKey: string;
  readonly color: string;
  readonly topPercent: number;
  readonly heightPercent: number;
  readonly connectorPercent: number | null;
}

@Component({
  selector: 'app-mrr-waterfall',
  imports: [CurrencyPipe, TranslatePipe, CompactCurrencyPipe, ChartFrameComponent],
  templateUrl: './mrr-waterfall.component.html',
  styleUrl: './mrr-waterfall.component.css',
})
export class MrrWaterfallComponent {
  readonly rows = input.required<readonly MrrBridgeRow[]>();

  private readonly translate = inject(TranslateService);

  protected readonly signs = SIGNS;
  protected readonly steps = computed(() => buildMrrWaterfall(this.rows()));
  protected readonly scale = computed(() => buildLinearScale(0, Math.max(0, ...this.steps().map(step => Math.max(step.from, step.to)))));
  protected readonly bars = computed(() => {
    const scale = this.scale();
    const steps = this.steps();
    return steps.map((step, index): WaterfallBar => {
      const topPercent = positionPercent(Math.max(step.from, step.to), scale);
      return {
        ...step,
        labelKey: `revenue.waterfall.steps.${step.key}`,
        color: MRR_SERIES.find(series => series.key === step.key)?.color ?? TOTAL_COLOR,
        topPercent,
        heightPercent: positionPercent(Math.min(step.from, step.to), scale) - topPercent,
        connectorPercent: index < steps.length - 1 ? positionPercent(step.to, scale) : null,
      };
    });
  });
  protected readonly xLabels = computed(() => this.bars().map(bar => this.translate.instant(bar.labelKey) as string));
}
