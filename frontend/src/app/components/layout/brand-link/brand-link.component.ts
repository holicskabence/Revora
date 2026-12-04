import { Component, input } from '@angular/core';

export const BRAND_DISPLAYS = ['full', 'mark'] as const;
export type BrandDisplay = (typeof BRAND_DISPLAYS)[number];

let nextInstanceId = 0;

@Component({
  selector: 'a[appBrandLink]',
  template: `
    <svg class="mark" viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient [attr.id]="gradientId" x1="0" y1="0" x2="1" y2="1">
          <stop class="from" offset="0" />
          <stop class="to" offset="1" />
        </linearGradient>
        <linearGradient [attr.id]="sheenId" x1="0" y1="0" x2="0" y2="1">
          <stop class="sheen" offset="0" />
          <stop class="sheen-end" offset="0.6" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" [attr.fill]="'url(#' + gradientId + ')'" />
      <rect width="32" height="32" rx="9" [attr.fill]="'url(#' + sheenId + ')'" />
      <path class="glyph" d="M11.5 23.5v-15h5.25a4.5 4.5 0 0 1 0 9H11.5m5.25 0 5 6" />
    </svg>
    <span class="name">Revora</span>
  `,
  styleUrl: './brand-link.component.css',
  host: {
    '[class]': '"display-" + display()',
  },
})
export class BrandLinkComponent {
  readonly display = input<BrandDisplay>('full');

  private readonly instanceId = nextInstanceId++;
  protected readonly gradientId = `brand-gradient-${this.instanceId}`;
  protected readonly sheenId = `brand-sheen-${this.instanceId}`;
}
