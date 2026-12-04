import { CurrencyPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { Subscription } from '../../../models/subscription';
import { RelativeDayPipe } from '../../../pipes/relative-day.pipe';
import { EmptyStateComponent } from '../../shared/empty-state/empty-state.component';
import { ListRowComponent } from '../../shared/list-row/list-row.component';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';

const SKELETON_ROWS = [1, 2, 3, 4, 5, 6];

@Component({
  selector: 'app-renewal-list',
  imports: [CurrencyPipe, TranslatePipe, RelativeDayPipe, EmptyStateComponent, ListRowComponent, SkeletonComponent],
  template: `
    @let subscriptionList = subscriptions();
    @if (subscriptionList === null) {
      <ul class="rows" aria-hidden="true">
        @for (row of skeletonRows; track row) {
          <li><app-skeleton class="row-skeleton" /></li>
        }
      </ul>
    } @else if (subscriptionList.length === 0) {
      <app-empty-state
        [heading]="'subscriptions.renewals.emptyHeading' | translate"
        [message]="'subscriptions.renewals.emptyMessage' | translate"
      />
    } @else {
      <ul class="rows">
        @for (subscription of subscriptionList; track subscription.id) {
          <li>
            <app-list-row
              [name]="subscription.customerName"
              [meta]="
                (subscription.state === 'trialing' ? 'subscriptions.renewals.trialMeta' : 'subscriptions.renewals.meta')
                  | translate
                    : {
                        plan: ('plans.' + subscription.plan | translate),
                        interval: ('subscriptions.interval.' + subscription.interval | translate),
                      }
              "
            >
              <span class="amount">{{ subscription.mrr | currency: undefined : 'symbol' : '1.0-0' }}</span>
              @if (subscription.renewsOn; as renewsOn) {
                <span class="secondary">{{ renewsOn | relativeDay }}</span>
              }
            </app-list-row>
          </li>
        }
      </ul>
    }
  `,
  styleUrl: '../../shared/side-list.css',
})
export class RenewalListComponent {
  readonly subscriptions = input.required<readonly Subscription[] | null>();

  protected readonly skeletonRows = SKELETON_ROWS;
}
