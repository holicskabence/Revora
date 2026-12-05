import { Component, input } from '@angular/core';
import { APP_NAME } from '../../../models/app-name';
import { BrandMarkComponent } from '../brand-mark/brand-mark.component';

export const BRAND_DISPLAYS = ['full', 'mark'] as const;
export type BrandDisplay = (typeof BRAND_DISPLAYS)[number];

@Component({
  selector: 'a[appBrandLink]',
  imports: [BrandMarkComponent],
  template: `
    <app-brand-mark class="mark" />
    <span class="name">{{ appName }}</span>
  `,
  styleUrl: './brand-link.component.css',
  host: {
    '[class]': '"display-" + display()',
  },
})
export class BrandLinkComponent {
  readonly display = input<BrandDisplay>('full');

  protected readonly appName = APP_NAME;
}
