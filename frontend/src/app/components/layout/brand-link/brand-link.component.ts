import { Component, input } from '@angular/core';
import { LucideTrendingUp } from '@lucide/angular';

export const BRAND_DISPLAYS = ['full', 'mark'] as const;
export type BrandDisplay = (typeof BRAND_DISPLAYS)[number];

@Component({
  selector: 'a[appBrandLink]',
  imports: [LucideTrendingUp],
  template: `
    <span class="mark" aria-hidden="true"><svg lucideTrendingUp [size]="18"></svg></span>
    <span class="name">Revora</span>
  `,
  styleUrl: './brand-link.component.css',
  host: {
    '[class]': '"display-" + display()',
  },
})
export class BrandLinkComponent {
  readonly display = input<BrandDisplay>('full');
}
