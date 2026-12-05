import { DatePipe } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { DashboardStoreService } from '../../../services/dashboard-store.service';
import { ButtonComponent } from '../../shared/button/button.component';
import { NoticeComponent } from '../../shared/notice/notice.component';
import { PanelComponent } from '../../shared/panel/panel.component';
import { CollectionGaugeComponent } from '../collection-gauge/collection-gauge.component';
import { GoalListComponent } from '../goal-list/goal-list.component';
import { MrrOverviewComponent } from '../mrr-overview/mrr-overview.component';
import { OverdueTipComponent } from '../overdue-tip/overdue-tip.component';
import { PaymentListComponent } from '../payment-list/payment-list.component';
import { PayoutAccountComponent } from '../payout-account/payout-account.component';
import { PlanRevenueComponent } from '../../shared/plan-revenue/plan-revenue.component';
import { RevenueTargetComponent } from '../revenue-target/revenue-target.component';

@Component({
  selector: 'app-dashboard-page',
  imports: [
    DatePipe,
    RouterLink,
    TranslatePipe,
    ButtonComponent,
    NoticeComponent,
    PanelComponent,
    CollectionGaugeComponent,
    GoalListComponent,
    MrrOverviewComponent,
    OverdueTipComponent,
    PaymentListComponent,
    PayoutAccountComponent,
    PlanRevenueComponent,
    RevenueTargetComponent,
  ],
  templateUrl: './dashboard-page.component.html',
  styleUrl: './dashboard-page.component.css',
})
export class DashboardPageComponent implements OnInit {
  protected readonly dashboardStore = inject(DashboardStoreService);

  ngOnInit(): void {
    void this.dashboardStore.load();
  }
}
