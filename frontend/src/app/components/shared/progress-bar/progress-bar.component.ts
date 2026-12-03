import { Component, computed, input } from '@angular/core';

export const PROGRESS_TONES = ['accent', 'warning', 'danger'] as const;
export type ProgressTone = (typeof PROGRESS_TONES)[number];

const PERCENT = 100;

@Component({
  selector: 'app-progress-bar',
  template: '<span class="fill" [style.inline-size.%]="percent()"></span>',
  styleUrl: './progress-bar.component.css',
  host: {
    role: 'progressbar',
    'aria-valuemin': '0',
    '[attr.aria-valuemax]': 'max()',
    '[attr.aria-valuenow]': 'value()',
    '[attr.aria-label]': 'label()',
    '[class]': '"tone-" + tone()',
  },
})
export class ProgressBarComponent {
  readonly value = input.required<number>();
  readonly max = input.required<number>();
  readonly label = input.required<string>();
  readonly tone = input<ProgressTone>('accent');

  protected readonly percent = computed(() => {
    const max = this.max();
    return max > 0 ? Math.min(PERCENT, Math.max(0, (this.value() / max) * PERCENT)) : 0;
  });
}
