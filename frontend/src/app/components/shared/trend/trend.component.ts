import { PercentPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { LucideArrowDownRight, LucideArrowUpRight } from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';

export const TREND_POLARITIES = ['upIsGood', 'downIsGood'] as const;
export type TrendPolarity = (typeof TREND_POLARITIES)[number];

@Component({
  selector: 'app-trend',
  imports: [PercentPipe, TranslatePipe, LucideArrowDownRight, LucideArrowUpRight],
  template: `
    @let ratio = changeRatio();
    @if (ratio !== null) {
      <span class="change">
        @if (ratio >= 0) {
          <svg lucideArrowUpRight aria-hidden="true"></svg>
          <span class="visually-hidden">{{ 'trend.up' | translate }}</span>
        } @else {
          <svg lucideArrowDownRight aria-hidden="true"></svg>
          <span class="visually-hidden">{{ 'trend.down' | translate }}</span>
        }
        {{ absoluteRatio() | percent: '1.0-1' }}
      </span>
      @if (comparison()) {
        <span class="comparison">{{ comparison() }}</span>
      }
    }
  `,
  styleUrl: './trend.component.css',
  host: {
    '[class]': '"tone-" + tone()',
  },
})
export class TrendComponent {
  readonly changeRatio = input.required<number | null>();
  readonly comparison = input('');
  readonly polarity = input<TrendPolarity>('upIsGood');

  protected readonly absoluteRatio = computed(() => Math.abs(this.changeRatio() ?? 0));
  protected readonly tone = computed(() => {
    const ratio = this.changeRatio();
    if (!ratio) {
      return 'neutral';
    }
    const isUp = ratio > 0;
    return isUp === (this.polarity() === 'upIsGood') ? 'good' : 'bad';
  });
}
