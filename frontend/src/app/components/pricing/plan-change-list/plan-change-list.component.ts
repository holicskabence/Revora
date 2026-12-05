import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { PlanChange } from '../../../models/pricing';
import { EmptyStateComponent } from '../../shared/empty-state/empty-state.component';
import { ListRowComponent } from '../../shared/list-row/list-row.component';

@Component({
  selector: 'app-plan-change-list',
  imports: [CurrencyPipe, DatePipe, TranslatePipe, EmptyStateComponent, ListRowComponent],
  template: `
    @if (changes().length === 0) {
      <app-empty-state [heading]="'pricing.changes.emptyHeading' | translate" [message]="'pricing.changes.emptyMessage' | translate" />
    } @else {
      <ul class="rows">
        @for (change of changes(); track change.id) {
          @let isUpgrade = change.mrrChange >= 0;
          <li>
            <app-list-row
              [name]="change.customerName"
              [meta]="
                'pricing.changes.meta'
                  | translate
                    : {
                        from: ('plans.' + change.fromPlan | translate),
                        to: ('plans.' + change.toPlan | translate),
                        date: (change.changedOn | date: 'MMM d'),
                      }
              "
            >
              <span class="amount" [class.upgrade]="isUpgrade" [class.downgrade]="!isUpgrade">
                {{ isUpgrade ? '+' : '−'
                }}{{ (isUpgrade ? change.mrrChange : -change.mrrChange) | currency: undefined : 'symbol' : '1.0-0' }}
              </span>
              <span class="secondary">{{ (isUpgrade ? 'pricing.changes.upgrade' : 'pricing.changes.downgrade') | translate }}</span>
            </app-list-row>
          </li>
        }
      </ul>
    }
  `,
  styleUrls: ['../../shared/side-list.css', './plan-change-list.component.css'],
})
export class PlanChangeListComponent {
  readonly changes = input.required<readonly PlanChange[]>();
}
