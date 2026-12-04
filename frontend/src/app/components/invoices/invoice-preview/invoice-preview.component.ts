import { CurrencyPipe, DatePipe, DecimalPipe, PercentPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { InvoiceContent, InvoiceStatus } from '../../../models/invoice';
import { CompanyProfile } from '../../../models/user';
import { getInitials } from '../../../utils/initials';
import { calculateInvoiceTotals, lineAmount } from '../../../utils/invoice-totals';
import { InvoiceStatusBadgeComponent } from '../invoice-status-badge/invoice-status-badge.component';
import { InvoiceTotalsComponent } from '../invoice-totals/invoice-totals.component';

@Component({
  selector: 'app-invoice-preview',
  imports: [CurrencyPipe, DatePipe, DecimalPipe, PercentPipe, TranslatePipe, InvoiceStatusBadgeComponent, InvoiceTotalsComponent],
  templateUrl: './invoice-preview.component.html',
  styleUrl: './invoice-preview.component.css',
})
export class InvoicePreviewComponent {
  readonly invoice = input.required<InvoiceContent>();
  readonly company = input.required<CompanyProfile>();
  readonly status = input<InvoiceStatus>();

  protected readonly companyInitials = computed(() => getInitials(this.company().name));
  protected readonly totals = computed(() => calculateInvoiceTotals(this.invoice().lines, this.invoice().discount));
  protected readonly lines = computed(() => this.invoice().lines.map(line => ({ ...line, amount: lineAmount(line) })));
}
