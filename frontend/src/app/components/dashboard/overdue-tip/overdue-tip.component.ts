import { CurrencyPipe } from '@angular/common';
import { Component, LOCALE_ID, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideChevronRight } from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';
import { OutstandingInvoices } from '../../../models/dashboard';
import { InvoiceStoreService } from '../../../services/invoice-store.service';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';

const MOSAIC_TILES = [
  'empty',
  'empty',
  'empty',
  'strong',
  'empty',
  'empty',
  'warm',
  'strong',
  'empty',
  'soft',
  'soft',
  'strong',
  'pale',
  'warm',
  'soft',
  'strong',
] as const;

@Component({
  selector: 'app-overdue-tip',
  imports: [CurrencyPipe, RouterLink, TranslatePipe, LucideChevronRight, SkeletonComponent],
  templateUrl: './overdue-tip.component.html',
  styleUrl: './overdue-tip.component.css',
})
export class OverdueTipComponent {
  readonly outstanding = input.required<OutstandingInvoices | null>();

  private readonly invoiceStore = inject(InvoiceStoreService);
  private readonly listFormat = new Intl.ListFormat(inject(LOCALE_ID), { style: 'long', type: 'conjunction' });

  protected readonly tiles = MOSAIC_TILES;
  protected readonly customers = computed(() => this.listFormat.format(this.outstanding()?.overdueCustomers ?? []));

  protected showOverdueInvoices(): void {
    this.invoiceStore.setStatusFilter('overdue');
  }
}
