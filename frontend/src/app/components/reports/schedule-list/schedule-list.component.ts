import { Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { ReportSchedule, ScheduleState } from '../../../models/report';
import { RelativeDayPipe } from '../../../pipes/relative-day.pipe';
import { BadgeComponent, BadgeTone } from '../../shared/badge/badge.component';
import { EmptyStateComponent } from '../../shared/empty-state/empty-state.component';
import { ListRowComponent } from '../../shared/list-row/list-row.component';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';

const SKELETON_ROWS = [1, 2, 3, 4, 5, 6];
const STATE_TONES: Readonly<Record<ScheduleState, BadgeTone>> = {
  active: 'success',
  paused: 'neutral',
};

@Component({
  selector: 'app-schedule-list',
  imports: [TranslatePipe, RelativeDayPipe, BadgeComponent, EmptyStateComponent, ListRowComponent, SkeletonComponent],
  template: `
    @let scheduleList = schedules();
    @if (scheduleList === null) {
      <ul class="rows" aria-hidden="true">
        @for (row of skeletonRows; track row) {
          <li><app-skeleton class="row-skeleton" /></li>
        }
      </ul>
    } @else if (scheduleList.length === 0) {
      <app-empty-state [heading]="'reports.schedules.emptyHeading' | translate" [message]="'reports.schedules.emptyMessage' | translate" />
    } @else {
      <ul class="rows">
        @for (schedule of scheduleList; track schedule.id) {
          <li>
            <app-list-row
              avatarShape="square"
              [name]="'reports.items.' + schedule.reportId + '.name' | translate"
              [meta]="
                'reports.schedules.meta'
                  | translate: { cadence: ('reports.cadence.' + schedule.cadence | translate), recipient: schedule.recipient }
              "
            >
              <app-badge [tone]="stateTones[schedule.state]">{{ 'reports.scheduleState.' + schedule.state | translate }}</app-badge>
              @if (schedule.state === 'active') {
                <span class="secondary">{{ schedule.nextRunOn | relativeDay }}</span>
              }
            </app-list-row>
          </li>
        }
      </ul>
    }
  `,
  styleUrl: '../../shared/side-list.css',
})
export class ScheduleListComponent {
  readonly schedules = input.required<readonly ReportSchedule[] | null>();

  protected readonly skeletonRows = SKELETON_ROWS;
  protected readonly stateTones = STATE_TONES;
}
