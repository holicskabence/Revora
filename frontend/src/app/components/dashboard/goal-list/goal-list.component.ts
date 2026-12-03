import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { RevenueGoal } from '../../../models/dashboard';
import { CompactCurrencyPipe } from '../../../pipes/compact-currency.pipe';
import { ProgressBarComponent } from '../../shared/progress-bar/progress-bar.component';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';

const SKELETON_ROWS = [1, 2, 3];

@Component({
  selector: 'app-goal-list',
  imports: [DatePipe, DecimalPipe, TranslatePipe, CompactCurrencyPipe, ProgressBarComponent, SkeletonComponent],
  templateUrl: './goal-list.component.html',
  styleUrl: './goal-list.component.css',
})
export class GoalListComponent {
  readonly goals = input.required<readonly RevenueGoal[] | null>();

  protected readonly skeletonRows = SKELETON_ROWS;
}
