import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { DASHBOARD_RANGES, DashboardRange } from '../../../models/dashboard';
import { DashboardStoreService } from '../../../services/dashboard-store.service';
import { ButtonComponent } from '../../shared/button/button.component';
import { EmptyStateComponent } from '../../shared/empty-state/empty-state.component';
import { PageHeaderComponent } from '../../shared/page-header/page-header.component';
import { PanelComponent } from '../../shared/panel/panel.component';
import { SegmentOption, SegmentedControlComponent } from '../../shared/segmented-control/segmented-control.component';
import { CollectionGaugeComponent } from '../collection-gauge/collection-gauge.component';
import { GoalListComponent } from '../goal-list/goal-list.component';
import { MovementTotalsComponent } from '../movement-totals/movement-totals.component';
import { MrrOverviewComponent } from '../mrr-overview/mrr-overview.component';
import { OutstandingSummaryComponent } from '../outstanding-summary/outstanding-summary.component';
import { PaymentListComponent } from '../payment-list/payment-list.component';
import { PlanRevenueComponent } from '../plan-revenue/plan-revenue.component';
import { RenewalListComponent } from '../renewal-list/renewal-list.component';
import { RevenueTargetComponent } from '../revenue-target/revenue-target.component';

@Component({
  selector: 'app-dashboard-page',
  imports: [
    RouterLink,
    TranslatePipe,
    ButtonComponent,
    EmptyStateComponent,
    PageHeaderComponent,
    PanelComponent,
    SegmentedControlComponent,
    CollectionGaugeComponent,
    GoalListComponent,
    MovementTotalsComponent,
    MrrOverviewComponent,
    OutstandingSummaryComponent,
    PaymentListComponent,
    PlanRevenueComponent,
    RenewalListComponent,
    RevenueTargetComponent,
  ],
  templateUrl: './dashboard-page.component.html',
  styleUrl: './dashboard-page.component.css',
})
export class DashboardPageComponent implements OnInit {
  protected readonly dashboardStore = inject(DashboardStoreService);
  protected readonly rangeOptions: readonly SegmentOption<DashboardRange>[] = DASHBOARD_RANGES.map(range => ({
    value: range,
    labelKey: `dashboard.range.${range}`,
  }));

  ngOnInit(): void {
    void this.dashboardStore.load();
  }
}
