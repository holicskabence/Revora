import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { Payment, PaymentStatus } from '../../../models/dashboard';
import { EmptyStateComponent } from '../../shared/empty-state/empty-state.component';
import { ListRowComponent } from '../../shared/list-row/list-row.component';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';

const AMOUNT_SIGNS: Readonly<Record<PaymentStatus, string>> = { succeeded: '+', failed: '', refunded: '−' };
const SKELETON_ROWS = [1, 2, 3, 4, 5, 6];

@Component({
  selector: 'app-payment-list',
  imports: [CurrencyPipe, DatePipe, TranslatePipe, EmptyStateComponent, ListRowComponent, SkeletonComponent],
  template: `
    @let paymentList = payments();
    @if (paymentList === null) {
      <ul class="rows" aria-hidden="true">
        @for (row of skeletonRows; track row) {
          <li><app-skeleton class="row-skeleton" /></li>
        }
      </ul>
    } @else if (paymentList.length === 0) {
      <app-empty-state
        [heading]="'dashboard.payments.emptyHeading' | translate"
        [message]="'dashboard.payments.emptyMessage' | translate"
      />
    } @else {
      <div class="list-head" aria-hidden="true">
        <span>{{ 'dashboard.payments.name' | translate }}</span>
        <span>{{ 'dashboard.payments.amount' | translate }}</span>
      </div>
      <ul class="rows">
        @for (payment of paymentList; track payment.id) {
          <li>
            <app-list-row avatarShape="square" [name]="payment.customerName" [meta]="payment.paidAt | date: 'mediumDate'">
              <span class="amount">{{ amountSigns[payment.status] }}{{ payment.amount | currency: undefined : 'symbol' : '1.0-0' }}</span>
              <span class="status" [class]="'status-' + payment.status">{{
                'dashboard.payments.status.' + payment.status | translate
              }}</span>
            </app-list-row>
          </li>
        }
      </ul>
    }
  `,
  styleUrls: ['../../shared/side-list.css', './payment-list.component.css'],
})
export class PaymentListComponent {
  readonly payments = input.required<readonly Payment[] | null>();

  protected readonly amountSigns = AMOUNT_SIGNS;
  protected readonly skeletonRows = SKELETON_ROWS;
}
