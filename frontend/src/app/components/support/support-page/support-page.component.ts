import { DatePipe } from '@angular/common';
import { Component, OnInit, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideChevronDown, LucideMail } from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';
import { RelativeDayPipe } from '../../../pipes/relative-day.pipe';
import { SupportStoreService } from '../../../services/support-store.service';
import { ButtonComponent } from '../../shared/button/button.component';
import { EmptyStateComponent } from '../../shared/empty-state/empty-state.component';
import { ListRowComponent } from '../../shared/list-row/list-row.component';
import { PageHeaderComponent } from '../../shared/page-header/page-header.component';
import { PanelComponent } from '../../shared/panel/panel.component';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';
import { TableComponent } from '../../shared/table/table.component';
import { ServiceStatusListComponent } from '../service-status-list/service-status-list.component';
import { TicketStatusBadgeComponent } from '../ticket-status-badge/ticket-status-badge.component';

const FAQ_KEYS = ['mrr', 'overdue', 'churn', 'failedPayment', 'renewals', 'seats', 'exports', 'theme'] as const;
const FAQ_LINKS: Readonly<Partial<Record<(typeof FAQ_KEYS)[number], string>>> = {
  seats: '/pricing',
  exports: '/reports',
};
const CONTACT_FACTS = ['reply', 'hours', 'priority'] as const;
const SUPPORT_EMAIL = 'support@revora.io';
const SKELETON_ROWS = [1, 2, 3, 4, 5];

@Component({
  selector: 'app-support-page',
  imports: [
    DatePipe,
    RelativeDayPipe,
    RouterLink,
    TranslatePipe,
    LucideChevronDown,
    LucideMail,
    ButtonComponent,
    EmptyStateComponent,
    ListRowComponent,
    PageHeaderComponent,
    PanelComponent,
    ServiceStatusListComponent,
    SkeletonComponent,
    TableComponent,
    TicketStatusBadgeComponent,
  ],
  templateUrl: './support-page.component.html',
  styleUrls: ['../../shared/page-layout.css', '../../shared/list-page.css', './support-page.component.css'],
})
export class SupportPageComponent implements OnInit {
  protected readonly supportStore = inject(SupportStoreService);
  protected readonly faqKeys = FAQ_KEYS;
  protected readonly faqLinks = FAQ_LINKS;
  protected readonly contactFacts = CONTACT_FACTS;
  protected readonly supportEmail = SUPPORT_EMAIL;
  protected readonly skeletonRows = SKELETON_ROWS;

  protected readonly services = computed(() => (this.supportStore.status() === 'loaded' ? this.supportStore.services() : null));

  ngOnInit(): void {
    if (this.supportStore.status() !== 'loaded') {
      void this.supportStore.load();
    }
  }
}
