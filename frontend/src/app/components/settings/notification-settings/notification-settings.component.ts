import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideMail } from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';
import { NotificationEvent } from '../../../models/user';
import { SessionStoreService } from '../../../services/session-store.service';
import { ButtonComponent } from '../../shared/button/button.component';
import { CheckboxComponent } from '../../shared/checkbox/checkbox.component';
import { PanelComponent } from '../../shared/panel/panel.component';

interface NotificationGroup {
  readonly key: 'activity' | 'updates';
  readonly events: readonly NotificationEvent[];
}

const NOTIFICATION_GROUPS: readonly NotificationGroup[] = [
  { key: 'activity', events: ['invoicePaid', 'invoiceOverdue', 'paymentFailed', 'customerAdded'] },
  { key: 'updates', events: ['weeklySummary', 'productUpdates'] },
];

@Component({
  selector: 'app-notification-settings',
  imports: [RouterLink, TranslatePipe, LucideMail, ButtonComponent, CheckboxComponent, PanelComponent],
  templateUrl: './notification-settings.component.html',
  styleUrls: [
    '../../shared/page-layout.css',
    '../../shared/choice-list.css',
    '../settings-tab.css',
    './notification-settings.component.css',
  ],
})
export class NotificationSettingsComponent {
  protected readonly sessionStore = inject(SessionStoreService);
  protected readonly groups = NOTIFICATION_GROUPS;
  protected readonly changed = signal(false);

  protected toggle(event: NotificationEvent, enabled: boolean): void {
    this.sessionStore.setNotification(event, enabled);
    this.changed.set(true);
  }
}
