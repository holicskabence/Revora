import { Component, computed, input } from '@angular/core';
import { CompactCurrencyPipe } from '../../../pipes/compact-currency.pipe';
import { LinearScale, positionPercent } from '../../../utils/chart-scale';

const DENSE_LABEL_COUNT = 7;
const SPARSE_LABEL_COUNT = 14;

@Component({
  selector: 'app-chart-frame',
  imports: [CompactCurrencyPipe],
  template: `
    <div class="y-axis" aria-hidden="true">
      @for (tick of ticks(); track tick.value) {
        <span class="tick-label" [style.top.%]="tick.topPercent">{{ tick.value | compactCurrency }}</span>
      }
    </div>
    <div class="plot">
      @for (tick of ticks(); track tick.value) {
        <span class="gridline" [class.baseline]="tick.value === 0" [style.top.%]="tick.topPercent"></span>
      }
      <ng-content />
    </div>
    <ol class="x-axis" aria-hidden="true">
      @for (label of xLabels(); track $index) {
        <li>{{ label }}</li>
      }
    </ol>
  `,
  styleUrl: './chart-frame.component.css',
  host: {
    '[class.dense]': 'xLabels().length > denseLabelCount',
    '[class.sparse]': 'xLabels().length > sparseLabelCount',
  },
})
export class ChartFrameComponent {
  readonly scale = input.required<LinearScale>();
  readonly xLabels = input.required<readonly string[]>();

  protected readonly denseLabelCount = DENSE_LABEL_COUNT;
  protected readonly sparseLabelCount = SPARSE_LABEL_COUNT;
  protected readonly ticks = computed(() => this.scale().ticks.map(value => ({ value, topPercent: positionPercent(value, this.scale()) })));
}
