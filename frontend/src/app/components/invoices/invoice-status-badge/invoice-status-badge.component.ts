import { Component, computed, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { InvoiceStatus } from '../../../models/invoice';
import { BadgeComponent, BadgeTone } from '../../shared/badge/badge.component';

export const INVOICE_STATUS_TONES: Readonly<Record<InvoiceStatus, BadgeTone>> = {
  draft: 'neutral',
  pending: 'warning',
  paid: 'success',
  overdue: 'danger',
};

@Component({
  selector: 'app-invoice-status-badge',
  imports: [TranslatePipe, BadgeComponent],
  template: `<app-badge [tone]="tone()">{{ 'invoices.status.' + status() | translate }}</app-badge>`,
})
export class InvoiceStatusBadgeComponent {
  readonly status = input.required<InvoiceStatus>();

  protected readonly tone = computed(() => INVOICE_STATUS_TONES[this.status()]);
}
