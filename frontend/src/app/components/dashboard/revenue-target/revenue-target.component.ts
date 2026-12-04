import { CurrencyPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { RevenueTarget } from '../../../models/dashboard';
import { ProgressBarComponent } from '../../shared/progress-bar/progress-bar.component';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';

@Component({
  selector: 'app-revenue-target',
  imports: [CurrencyPipe, TranslatePipe, ProgressBarComponent, SkeletonComponent],
  template: `
    @if (target(); as target) {
      <app-progress-bar size="lg" [value]="target.achieved" [max]="target.target" [label]="'dashboard.target.progressLabel' | translate" />
      <div class="figures">
        <span class="achieved">{{ target.achieved | currency: undefined : 'symbol' : '1.0-0' }}</span>
        <span class="goal">{{ target.target | currency: undefined : 'symbol' : '1.0-0' }}</span>
      </div>
    } @else {
      <app-skeleton class="bar-skeleton" />
    }
  `,
  styleUrl: './revenue-target.component.css',
})
export class RevenueTargetComponent {
  readonly target = input.required<RevenueTarget | null>();
}
