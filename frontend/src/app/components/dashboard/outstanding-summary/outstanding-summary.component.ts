import { CurrencyPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { LucideCircleAlert } from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';
import { OutstandingInvoices } from '../../../models/dashboard';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';

@Component({
  selector: 'app-outstanding-summary',
  imports: [CurrencyPipe, TranslatePipe, LucideCircleAlert, SkeletonComponent],
  template: `
    @if (outstanding(); as outstanding) {
      <p class="value">{{ outstanding.amount | currency: undefined : 'symbol' : '1.0-0' }}</p>
      <p class="meta">{{ 'dashboard.outstanding.awaiting' | translate: { count: outstanding.invoiceCount } }}</p>
      @if (outstanding.overdueCount > 0) {
        <p class="overdue">
          <svg lucideCircleAlert aria-hidden="true"></svg>
          {{
            'dashboard.outstanding.overdue'
              | translate
                : { count: outstanding.overdueCount, amount: (outstanding.overdueAmount | currency: undefined : 'symbol' : '1.0-0') }
          }}
        </p>
      }
    } @else {
      <app-skeleton class="value-skeleton" />
      <app-skeleton class="meta-skeleton" />
    }
  `,
  styleUrl: './outstanding-summary.component.css',
})
export class OutstandingSummaryComponent {
  readonly outstanding = input.required<OutstandingInvoices | null>();
}
