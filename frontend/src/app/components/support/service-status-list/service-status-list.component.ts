import { PercentPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { ServiceState, ServiceStatus } from '../../../models/support';
import { BadgeComponent, BadgeTone } from '../../shared/badge/badge.component';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';
import { StatusDotComponent } from '../../shared/status-dot/status-dot.component';

const SKELETON_ROWS = [1, 2, 3, 4, 5];
const STATE_TONES: Readonly<Record<ServiceState, BadgeTone>> = {
  operational: 'success',
  degraded: 'warning',
  outage: 'danger',
};

@Component({
  selector: 'app-service-status-list',
  imports: [PercentPipe, TranslatePipe, BadgeComponent, SkeletonComponent, StatusDotComponent],
  templateUrl: './service-status-list.component.html',
  styleUrls: ['../../shared/side-list.css', './service-status-list.component.css'],
})
export class ServiceStatusListComponent {
  readonly services = input.required<readonly ServiceStatus[] | null>();

  protected readonly skeletonRows = SKELETON_ROWS;
  protected readonly stateTones = STATE_TONES;
}
