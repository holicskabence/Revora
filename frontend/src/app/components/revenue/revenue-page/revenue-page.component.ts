import { CurrencyPipe, DatePipe, PercentPipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { DashboardStoreService } from '../../../services/dashboard-store.service';
import { RevenueStoreService } from '../../../services/revenue-store.service';
import { MRR_SERIES } from '../../dashboard/mrr-series';
import { MrrMovementChartComponent } from '../../dashboard/mrr-movement-chart/mrr-movement-chart.component';
import { ButtonComponent } from '../../shared/button/button.component';
import { ChartLegendComponent } from '../../shared/chart-legend/chart-legend.component';
import { EmptyStateComponent } from '../../shared/empty-state/empty-state.component';
import { PageHeaderComponent } from '../../shared/page-header/page-header.component';
import { PanelComponent } from '../../shared/panel/panel.component';
import { PlanRevenueComponent } from '../../shared/plan-revenue/plan-revenue.component';
import { SegmentOption, SegmentedControlComponent } from '../../shared/segmented-control/segmented-control.component';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';
import { TableComponent } from '../../shared/table/table.component';
import { MrrTrendChartComponent } from '../mrr-trend-chart/mrr-trend-chart.component';
import { MrrWaterfallComponent } from '../mrr-waterfall/mrr-waterfall.component';

const REVENUE_VIEWS = ['trend', 'movements'] as const;
type RevenueView = (typeof REVENUE_VIEWS)[number];

@Component({
  selector: 'app-revenue-page',
  imports: [
    CurrencyPipe,
    DatePipe,
    PercentPipe,
    TranslatePipe,
    ButtonComponent,
    ChartLegendComponent,
    EmptyStateComponent,
    MrrMovementChartComponent,
    MrrTrendChartComponent,
    MrrWaterfallComponent,
    PageHeaderComponent,
    PanelComponent,
    PlanRevenueComponent,
    SegmentedControlComponent,
    SkeletonComponent,
    TableComponent,
  ],
  templateUrl: './revenue-page.component.html',
  styleUrl: './revenue-page.component.css',
})
export class RevenuePageComponent implements OnInit {
  protected readonly revenueStore = inject(RevenueStoreService);
  protected readonly dashboardStore = inject(DashboardStoreService);
  protected readonly series = MRR_SERIES;
  protected readonly viewOptions: readonly SegmentOption<RevenueView>[] = REVENUE_VIEWS.map(view => ({
    value: view,
    labelKey: `revenue.view.${view}`,
  }));
  protected readonly view = signal<RevenueView>('trend');

  ngOnInit(): void {
    if (this.revenueStore.status() !== 'loaded') {
      void this.revenueStore.load();
    }
    if (this.dashboardStore.overviewStatus() !== 'loaded') {
      void this.dashboardStore.load();
    }
  }
}
