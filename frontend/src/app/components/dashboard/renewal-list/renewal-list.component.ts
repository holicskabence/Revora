import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { Renewal, RenewalOutlook } from '../../../models/dashboard';
import { BadgeComponent, BadgeTone } from '../../shared/badge/badge.component';
import { EmptyStateComponent } from '../../shared/empty-state/empty-state.component';
import { ListRowComponent } from '../../shared/list-row/list-row.component';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';

const OUTLOOK_TONES: Readonly<Record<RenewalOutlook, BadgeTone>> = { likely: 'success', atRisk: 'warning' };
const SKELETON_ROWS = [1, 2, 3, 4];

@Component({
  selector: 'app-renewal-list',
  imports: [CurrencyPipe, DatePipe, TranslatePipe, BadgeComponent, EmptyStateComponent, ListRowComponent, SkeletonComponent],
  template: `
    @let renewalList = renewals();
    @if (renewalList === null) {
      <ul class="rows" aria-hidden="true">
        @for (row of skeletonRows; track row) {
          <li><app-skeleton class="row-skeleton" /></li>
        }
      </ul>
    } @else if (renewalList.length === 0) {
      <app-empty-state
        [heading]="'dashboard.renewals.emptyHeading' | translate"
        [message]="'dashboard.renewals.emptyMessage' | translate"
      />
    } @else {
      <ul class="rows">
        @for (renewal of renewalList; track renewal.id) {
          <li>
            <app-list-row
              [name]="renewal.customerName"
              [meta]="'dashboard.renewals.renewsOn' | translate: { date: (renewal.renewalDate | date: 'MMM d') }"
            >
              <span class="amount">{{
                'dashboard.renewals.perMonth' | translate: { amount: (renewal.mrr | currency: undefined : 'symbol' : '1.0-0') }
              }}</span>
              <app-badge [tone]="outlookTones[renewal.outlook]">{{
                'dashboard.renewals.outlook.' + renewal.outlook | translate
              }}</app-badge>
            </app-list-row>
          </li>
        }
      </ul>
    }
  `,
  styleUrl: '../dashboard-list.css',
})
export class RenewalListComponent {
  readonly renewals = input.required<readonly Renewal[] | null>();

  protected readonly outlookTones = OUTLOOK_TONES;
  protected readonly skeletonRows = SKELETON_ROWS;
}
