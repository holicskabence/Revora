import { Component, computed, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { SubscriptionState } from '../../../models/subscription';
import { BadgeComponent, BadgeTone } from '../../shared/badge/badge.component';

export const SUBSCRIPTION_STATE_TONES: Readonly<Record<SubscriptionState, BadgeTone>> = {
  active: 'success',
  trialing: 'accent',
  pastDue: 'warning',
  canceled: 'neutral',
};

@Component({
  selector: 'app-subscription-state-badge',
  imports: [TranslatePipe, BadgeComponent],
  template: `<app-badge [tone]="tone()">{{ 'subscriptions.state.' + state() | translate }}</app-badge>`,
})
export class SubscriptionStateBadgeComponent {
  readonly state = input.required<SubscriptionState>();

  protected readonly tone = computed(() => SUBSCRIPTION_STATE_TONES[this.state()]);
}
