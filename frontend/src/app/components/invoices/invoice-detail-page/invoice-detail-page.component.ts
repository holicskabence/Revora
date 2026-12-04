import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowLeft, LucideBellRing, LucideCircleCheck, LucidePrinter, LucideSend, LucideX } from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';
import { RelativeDayPipe } from '../../../pipes/relative-day.pipe';
import { InvoiceStoreService } from '../../../services/invoice-store.service';
import { SessionStoreService } from '../../../services/session-store.service';
import { invoiceActivity } from '../../../utils/invoice-activity';
import { ButtonComponent } from '../../shared/button/button.component';
import { EmptyStateComponent } from '../../shared/empty-state/empty-state.component';
import { IconButtonComponent } from '../../shared/icon-button/icon-button.component';
import { NoticeComponent, NoticeTone } from '../../shared/notice/notice.component';
import { PageHeaderComponent } from '../../shared/page-header/page-header.component';
import { PanelComponent } from '../../shared/panel/panel.component';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';
import { InvoicePreviewComponent } from '../invoice-preview/invoice-preview.component';
import { InvoiceStatusBadgeComponent } from '../invoice-status-badge/invoice-status-badge.component';

type DetailNotice = 'draftSaved' | 'sent' | 'reminded' | 'paid' | 'failed';
type InvoiceAction = 'send' | 'sendReminder' | 'markPaid';

const ACTION_NOTICES: Readonly<Record<InvoiceAction, DetailNotice>> = { send: 'sent', sendReminder: 'reminded', markPaid: 'paid' };

@Component({
  selector: 'app-invoice-detail-page',
  imports: [
    CurrencyPipe,
    DatePipe,
    RelativeDayPipe,
    RouterLink,
    TranslatePipe,
    LucideArrowLeft,
    LucideBellRing,
    LucideCircleCheck,
    LucidePrinter,
    LucideSend,
    LucideX,
    ButtonComponent,
    EmptyStateComponent,
    IconButtonComponent,
    InvoicePreviewComponent,
    InvoiceStatusBadgeComponent,
    NoticeComponent,
    PageHeaderComponent,
    PanelComponent,
    SkeletonComponent,
  ],
  templateUrl: './invoice-detail-page.component.html',
  styleUrl: './invoice-detail-page.component.css',
})
export class InvoiceDetailPageComponent implements OnInit {
  protected readonly invoiceStore = inject(InvoiceStoreService);
  protected readonly company = inject(SessionStoreService).company;

  readonly id = input.required<string>();

  protected readonly notice = signal<DetailNotice | null>(null);
  protected readonly busy = signal(false);
  protected readonly invoice = computed(() => {
    const detail = this.invoiceStore.detail();
    return detail?.id === this.id() ? detail : null;
  });
  protected readonly activity = computed(() => {
    const invoice = this.invoice();
    return invoice ? invoiceActivity(invoice) : [];
  });
  protected readonly isOpen = computed(() => {
    const status = this.invoice()?.status;
    return status === 'pending' || status === 'overdue';
  });
  protected readonly noticeTone = computed<NoticeTone>(() => (this.notice() === 'failed' ? 'danger' : 'success'));

  ngOnInit(): void {
    const created = this.invoiceStore.lastCreated();
    if (created?.id === this.id()) {
      this.notice.set(created.status === 'draft' ? 'draftSaved' : 'sent');
      this.invoiceStore.dismissLastCreated();
    }
    void this.invoiceStore.loadDetail(this.id());
  }

  protected async run(action: InvoiceAction): Promise<void> {
    this.busy.set(true);
    try {
      await this.invoiceStore[action](this.id());
      this.notice.set(ACTION_NOTICES[action]);
    } catch {
      this.notice.set('failed');
    } finally {
      this.busy.set(false);
    }
  }

  protected print(): void {
    window.print();
  }
}
