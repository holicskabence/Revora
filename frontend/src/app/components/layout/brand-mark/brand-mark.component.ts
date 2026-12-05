import { Component, booleanAttribute, input } from '@angular/core';

let nextInstanceId = 0;

@Component({
  selector: 'app-brand-mark',
  template: `
    <svg viewBox="0 0 32 32" aria-hidden="true">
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
      <path class="glyph bowl" pathLength="1" d="M11.5 23.5v-15h5.25a4.5 4.5 0 0 1 0 9H11.5" />
      <path class="glyph leg" pathLength="1" d="M16.75 17.5l5 6" />
    </svg>
  `,
  styleUrl: './brand-mark.component.css',
  host: {
    '[class.draw-in]': 'drawIn()',
  },
})
export class BrandMarkComponent {
  readonly drawIn = input(false, { transform: booleanAttribute });

  private readonly instanceId = nextInstanceId++;
  protected readonly gradientId = `brand-gradient-${this.instanceId}`;
  protected readonly sheenId = `brand-sheen-${this.instanceId}`;
}
