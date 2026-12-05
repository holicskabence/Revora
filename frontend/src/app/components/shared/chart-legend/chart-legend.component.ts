import { Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

export interface ChartLegendItem {
  readonly key: string;
  readonly labelKey: string;
  readonly color: string;
}

@Component({
  selector: 'ul[appChartLegend]',
  imports: [TranslatePipe],
  template: `
    @for (item of items(); track item.key) {
      <li class="item">
        <span class="swatch" [style.background]="item.color"></span>
        {{ item.labelKey | translate }}
      </li>
    }
  `,
  styleUrl: './chart-legend.component.css',
})
export class ChartLegendComponent {
  readonly items = input.required<readonly ChartLegendItem[]>();
}
