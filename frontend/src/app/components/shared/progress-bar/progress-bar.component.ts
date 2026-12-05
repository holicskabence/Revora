import { PercentPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';

export const PROGRESS_TONES = ['accent', 'secondary', 'warning', 'danger'] as const;
export type ProgressTone = (typeof PROGRESS_TONES)[number];

export const PROGRESS_SIZES = ['md', 'lg'] as const;
export type ProgressSize = (typeof PROGRESS_SIZES)[number];

const PERCENT = 100;

@Component({
  selector: 'app-progress-bar',
  imports: [PercentPipe],
  template: `
    <span class="fill"></span>
    <span class="readout" aria-hidden="true">{{ percent() / 100 | percent }}</span>
  `,
  styleUrl: './progress-bar.component.css',
  host: {
    role: 'progressbar',
    'aria-valuemin': '0',
    '[attr.aria-valuemax]': 'max()',
    '[attr.aria-valuenow]': 'value()',
    '[attr.aria-label]': 'label()',
    '[class]': '"tone-" + tone() + " size-" + size()',
    '[style.--progress]': 'percent()',
  },
})
export class ProgressBarComponent {
  readonly value = input.required<number>();
  readonly max = input.required<number>();
  readonly label = input.required<string>();
  readonly tone = input<ProgressTone>('accent');
  readonly size = input<ProgressSize>('md');

  protected readonly percent = computed(() => {
    const max = this.max();
    return max > 0 ? Math.min(PERCENT, Math.max(0, (this.value() / max) * PERCENT)) : 0;
  });
}
