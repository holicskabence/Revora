import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideX, LucideZap } from '@lucide/angular';
import { TranslatePipe, translate } from '@ngx-translate/core';
import { LayoutStoreService } from '../../../services/layout-store.service';
import { SessionStoreService } from '../../../services/session-store.service';
import { ButtonComponent } from '../../shared/button/button.component';
import { IconButtonComponent } from '../../shared/icon-button/icon-button.component';
import { ProgressBarComponent } from '../../shared/progress-bar/progress-bar.component';

@Component({
  selector: 'app-plan-card',
  imports: [RouterLink, TranslatePipe, LucideX, LucideZap, ButtonComponent, IconButtonComponent, ProgressBarComponent],
  template: `
    @let plan = sessionStore.workspacePlan();
    <div class="plan-top">
      <span class="plan-icon" aria-hidden="true"><svg lucideZap [size]="18"></svg></span>
      <button
        appIconButton
        type="button"
        class="plan-dismiss"
        [label]="'nav.planCard.dismiss' | translate"
        (click)="layoutStore.dismissPlanCard()"
      >
        <svg lucideX aria-hidden="true"></svg>
      </button>
    </div>
    <p class="plan-title">{{ 'nav.planCard.title' | translate: { plan: ('plans.' + plan.plan | translate) } }}</p>
    <p class="plan-text">{{ 'nav.planCard.seats' | translate: { used: plan.seatsUsed, included: plan.seatsIncluded } }}</p>
    <app-progress-bar [value]="plan.seatsUsed" [max]="plan.seatsIncluded" [label]="'nav.planCard.seatsLabel' | translate" />
    <a appButton variant="contrast" class="plan-action" routerLink="/settings/billing" (click)="layoutStore.closeMobileNav()">
      {{ 'nav.planCard.action' | translate }}
    </a>
  `,
  styleUrl: './plan-card.component.css',
  host: {
    role: 'region',
    '[attr.aria-label]': 'regionLabel()',
  },
})
export class PlanCardComponent {
  protected readonly layoutStore = inject(LayoutStoreService);
  protected readonly sessionStore = inject(SessionStoreService);
  protected readonly regionLabel = translate('nav.planCard.label');
}
