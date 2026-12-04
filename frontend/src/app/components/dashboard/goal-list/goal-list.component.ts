import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { LucideBuilding2, LucideIcon, LucideDynamicIcon, LucideTarget, LucideTrendingUp, LucideUserPlus } from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';
import { RevenueGoal } from '../../../models/dashboard';
import { CompactCurrencyPipe } from '../../../pipes/compact-currency.pipe';
import { ProgressBarComponent, ProgressTone } from '../../shared/progress-bar/progress-bar.component';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';

const SKELETON_ROWS = [1, 2, 3];
const GOAL_ICONS: Readonly<Record<string, LucideIcon>> = {
  arr: LucideTrendingUp,
  'new-customers': LucideUserPlus,
  enterprise: LucideBuilding2,
};
const GOAL_TONES: readonly ProgressTone[] = ['accent', 'secondary'];

interface GoalGroup {
  readonly labelKey: string;
  readonly goals: readonly (RevenueGoal & { readonly icon: LucideIcon; readonly tone: ProgressTone })[];
}

@Component({
  selector: 'app-goal-list',
  imports: [DatePipe, DecimalPipe, TranslatePipe, CompactCurrencyPipe, LucideDynamicIcon, ProgressBarComponent, SkeletonComponent],
  templateUrl: './goal-list.component.html',
  styleUrl: './goal-list.component.css',
})
export class GoalListComponent {
  readonly goals = input.required<readonly RevenueGoal[] | null>();

  protected readonly skeletonRows = SKELETON_ROWS;
  private readonly currentYearEnd = `${new Date().getFullYear()}-12-31`;
  protected readonly groups = computed<readonly GoalGroup[]>(() => {
    const goals = (this.goals() ?? []).map((goal, index) => ({
      ...goal,
      icon: GOAL_ICONS[goal.id] ?? LucideTarget,
      tone: GOAL_TONES[index % GOAL_TONES.length],
    }));
    return [
      { labelKey: 'dashboard.goals.thisYear', goals: goals.filter(goal => goal.dueDate <= this.currentYearEnd) },
      { labelKey: 'dashboard.goals.longTerm', goals: goals.filter(goal => goal.dueDate > this.currentYearEnd) },
    ].filter(group => group.goals.length > 0);
  });
}
