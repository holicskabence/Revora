import { CurrencyPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { Customer } from '../../../models/customer';
import { EmptyStateComponent } from '../../shared/empty-state/empty-state.component';
import { ListRowComponent } from '../../shared/list-row/list-row.component';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';

const SKELETON_ROWS = [1, 2, 3, 4, 5];

@Component({
  selector: 'app-attention-list',
  imports: [CurrencyPipe, TranslatePipe, EmptyStateComponent, ListRowComponent, SkeletonComponent],
  template: `
    @let customerList = customers();
    @if (customerList === null) {
      <ul class="rows" aria-hidden="true">
        @for (row of skeletonRows; track row) {
          <li><app-skeleton class="row-skeleton" /></li>
        }
      </ul>
    } @else if (customerList.length === 0) {
      <app-empty-state
        [heading]="'customers.attention.emptyHeading' | translate"
        [message]="'customers.attention.emptyMessage' | translate"
      />
    } @else {
      <ul class="rows">
        @for (customer of customerList; track customer.id) {
          <li>
            <app-list-row
              [name]="customer.name"
              [meta]="customer.riskReason ? ('customers.riskReason.' + customer.riskReason | translate) : null"
            >
              <span class="amount">{{
                'customers.perMonth' | translate: { amount: (customer.mrr | currency: undefined : 'symbol' : '1.0-0') }
              }}</span>
              <span class="secondary">{{ 'plans.' + customer.plan | translate }}</span>
            </app-list-row>
          </li>
        }
      </ul>
    }
  `,
  styleUrl: '../../shared/side-list.css',
})
export class AttentionListComponent {
  readonly customers = input.required<readonly Customer[] | null>();

  protected readonly skeletonRows = SKELETON_ROWS;
}
