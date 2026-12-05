import { Component, computed, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { CustomerHealth } from '../../../models/customer';
import { BadgeComponent, BadgeTone } from '../../shared/badge/badge.component';

export const CUSTOMER_HEALTH_TONES: Readonly<Record<CustomerHealth, BadgeTone>> = {
  healthy: 'success',
  atRisk: 'warning',
  churned: 'neutral',
};

@Component({
  selector: 'app-customer-health-badge',
  imports: [TranslatePipe, BadgeComponent],
  template: `<app-badge [tone]="tone()">{{ 'customers.health.' + health() | translate }}</app-badge>`,
})
export class CustomerHealthBadgeComponent {
  readonly health = input.required<CustomerHealth>();

  protected readonly tone = computed(() => CUSTOMER_HEALTH_TONES[this.health()]);
}
