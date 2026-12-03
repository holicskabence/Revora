import { CurrencyPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { MrrMovement } from '../../../models/dashboard';
import { LoadStatus } from '../../../models/load-status';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';
import { TrendComponent } from '../../shared/trend/trend.component';
import { MrrMovementChartComponent } from '../mrr-movement-chart/mrr-movement-chart.component';
import { MRR_SERIES } from '../mrr-series';

@Component({
  selector: 'app-mrr-overview',
  imports: [CurrencyPipe, TranslatePipe, MrrMovementChartComponent, SkeletonComponent, TrendComponent],
  templateUrl: './mrr-overview.component.html',
  styleUrl: './mrr-overview.component.css',
})
export class MrrOverviewComponent {
  readonly currentMrr = input.required<number | null>();
  readonly changeRatio = input.required<number | null>();
  readonly movement = input.required<MrrMovement | null>();
  readonly movementStatus = input.required<LoadStatus>();

  protected readonly series = MRR_SERIES;
}
