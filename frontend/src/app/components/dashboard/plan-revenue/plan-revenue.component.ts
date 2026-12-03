import { CurrencyPipe, PercentPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { PlanRevenue } from '../../../models/dashboard';
import { PlanName } from '../../../models/plan';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';

const PLAN_COLORS: Readonly<Record<PlanName, string>> = {
  starter: 'var(--clr-chart-1)',
  growth: 'var(--clr-chart-2)',
  scale: 'var(--clr-chart-3)',
  enterprise: 'var(--clr-chart-4)',
  addOns: 'var(--clr-chart-5)',
};

@Component({
  selector: 'app-plan-revenue',
  imports: [CurrencyPipe, PercentPipe, TranslatePipe, SkeletonComponent],
  templateUrl: './plan-revenue.component.html',
  styleUrl: './plan-revenue.component.css',
})
export class PlanRevenueComponent {
  readonly plans = input.required<readonly PlanRevenue[] | null>();

  protected readonly total = computed(() => (this.plans() ?? []).reduce((sum, plan) => sum + plan.mrr, 0));
  protected readonly parts = computed(() => {
    const total = this.total();
    return (this.plans() ?? []).map(plan => ({
      plan: plan.plan,
      mrr: plan.mrr,
      share: total > 0 ? plan.mrr / total : 0,
      color: PLAN_COLORS[plan.plan],
    }));
  });
}
