import { CurrencyPipe, DecimalPipe, PercentPipe } from '@angular/common';
import { Component, computed, input, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { SkeletonComponent } from '../skeleton/skeleton.component';

export const BREAKDOWN_UNITS = ['currency', 'count'] as const;
export type BreakdownUnit = (typeof BREAKDOWN_UNITS)[number];

export interface BreakdownSegment {
  readonly key: string;
  readonly labelKey: string;
  readonly value: number;
  readonly color: string;
}

@Component({
  selector: 'app-share-breakdown',
  imports: [CurrencyPipe, DecimalPipe, PercentPipe, TranslatePipe, SkeletonComponent],
  templateUrl: './share-breakdown.component.html',
  styleUrl: './share-breakdown.component.css',
})
export class ShareBreakdownComponent {
  readonly segments = input.required<readonly BreakdownSegment[] | null>();
  readonly barLabel = input.required<string>();
  readonly unit = input<BreakdownUnit>('currency');
  readonly caption = input<string | null>(null);

  protected readonly total = computed(() => (this.segments() ?? []).reduce((sum, segment) => sum + segment.value, 0));
  protected readonly parts = computed(() => {
    const total = this.total();
    return (this.segments() ?? []).map(segment => ({ ...segment, share: total > 0 ? segment.value / total : 0 }));
  });
  protected readonly activeKey = signal<string | null>(null);
  protected readonly activePart = computed(() => this.parts().find(part => part.key === this.activeKey()) ?? null);
}
