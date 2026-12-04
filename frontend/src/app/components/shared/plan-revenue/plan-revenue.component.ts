import { Component, computed, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { PlanRevenue } from '../../../models/dashboard';
import { PLAN_COLORS } from '../plan-colors';
import { BreakdownSegment, ShareBreakdownComponent } from '../share-breakdown/share-breakdown.component';

@Component({
  selector: 'app-plan-revenue',
  imports: [TranslatePipe, ShareBreakdownComponent],
  template: `<app-share-breakdown [segments]="segments()" [barLabel]="'dashboard.plans.barLabel' | translate" [caption]="caption()" />`,
  styleUrl: './plan-revenue.component.css',
})
export class PlanRevenueComponent {
  readonly plans = input.required<readonly PlanRevenue[] | null>();
  readonly caption = input<string | null>(null);

  protected readonly segments = computed<readonly BreakdownSegment[] | null>(
    () =>
      this.plans()?.map(plan => ({
        key: plan.plan,
        labelKey: `plans.${plan.plan}`,
        value: plan.mrr,
        color: PLAN_COLORS[plan.plan],
      })) ?? null,
  );
}
