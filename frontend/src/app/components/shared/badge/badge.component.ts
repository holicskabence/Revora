import { Component, input } from '@angular/core';

export const BADGE_TONES = ['neutral', 'accent', 'success', 'warning', 'danger'] as const;
export type BadgeTone = (typeof BADGE_TONES)[number];

@Component({
  selector: 'app-badge',
  template: '<ng-content />',
  styleUrl: './badge.component.css',
  host: {
    '[class]': '"tone-" + tone()',
  },
})
export class BadgeComponent {
  readonly tone = input<BadgeTone>('neutral');
}
