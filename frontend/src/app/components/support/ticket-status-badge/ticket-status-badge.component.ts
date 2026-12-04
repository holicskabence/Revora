import { Component, computed, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { TicketStatus } from '../../../models/support';
import { BadgeComponent, BadgeTone } from '../../shared/badge/badge.component';

const STATUS_TONES: Readonly<Record<TicketStatus, BadgeTone>> = {
  open: 'accent',
  waitingOnYou: 'warning',
  resolved: 'neutral',
};

@Component({
  selector: 'app-ticket-status-badge',
  imports: [TranslatePipe, BadgeComponent],
  template: `<app-badge [tone]="tone()">{{ 'support.tickets.status.' + status() | translate }}</app-badge>`,
})
export class TicketStatusBadgeComponent {
  readonly status = input.required<TicketStatus>();

  protected readonly tone = computed(() => STATUS_TONES[this.status()]);
}
