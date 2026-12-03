import { Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

export interface ChartTooltipRow {
  readonly key: string;
  readonly color: string;
  readonly value: string;
  readonly labelKey: string;
}

export const CHART_TOOLTIP_ALIGNMENTS = ['start', 'center', 'end'] as const;
export type ChartTooltipAlignment = (typeof CHART_TOOLTIP_ALIGNMENTS)[number];

@Component({
  selector: 'app-chart-tooltip',
  imports: [TranslatePipe],
  template: `
    <span class="title">{{ title() }}</span>
    @for (row of rows(); track row.key) {
      <span class="row">
        <span class="key" [style.background]="row.color"></span>
        <span class="value">{{ row.value }}</span>
        <span class="label">{{ row.labelKey | translate }}</span>
      </span>
    }
  `,
  styleUrl: './chart-tooltip.component.css',
  host: {
    'aria-hidden': 'true',
    '[class]': '"align-" + alignment()',
    '[style.top.%]': 'topPercent()',
  },
})
export class ChartTooltipComponent {
  readonly title = input.required<string>();
  readonly rows = input.required<readonly ChartTooltipRow[]>();
  readonly topPercent = input.required<number>();
  readonly alignment = input<ChartTooltipAlignment>('center');
}
