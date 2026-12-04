import { CurrencyPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { InvoiceDiscount, InvoiceTotals } from '../../../models/invoice';

@Component({
  selector: 'app-invoice-totals',
  imports: [CurrencyPipe, TranslatePipe],
  template: `
    @let sums = totals();
    <dl class="totals">
      <div class="row">
        <dt>{{ 'invoices.totals.subtotal' | translate }}</dt>
        <dd>{{ sums.subtotal | currency }}</dd>
      </div>
      @if (sums.discount !== 0) {
        <div class="row">
          <dt>
            @if (discount().kind === 'percent') {
              {{ 'invoices.totals.discountPercent' | translate: { value: discount().value } }}
            } @else {
              {{ 'invoices.totals.discount' | translate }}
            }
          </dt>
          <dd>{{ -sums.discount | currency }}</dd>
        </div>
      }
      <div class="row">
        <dt>{{ 'invoices.totals.tax' | translate }}</dt>
        <dd>{{ sums.tax | currency }}</dd>
      </div>
      <div class="row total">
        <dt>{{ 'invoices.totals.total' | translate }}</dt>
        <dd>{{ sums.total | currency }}</dd>
      </div>
    </dl>
  `,
  styleUrl: './invoice-totals.component.css',
})
export class InvoiceTotalsComponent {
  readonly totals = input.required<InvoiceTotals>();
  readonly discount = input.required<InvoiceDiscount>();
}
