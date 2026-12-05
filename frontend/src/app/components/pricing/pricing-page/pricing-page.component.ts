import { CurrencyPipe, DecimalPipe, PercentPipe } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideChevronRight, LucideCheck } from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';
import { SUBSCRIPTION_PLANS } from '../../../models/plan';
import { BILLING_INTERVALS, BillingInterval } from '../../../models/subscription';
import { PricingStoreService } from '../../../services/pricing-store.service';
import { BadgeComponent } from '../../shared/badge/badge.component';
import { ButtonComponent } from '../../shared/button/button.component';
import { EmptyStateComponent } from '../../shared/empty-state/empty-state.component';
import { PageHeaderComponent } from '../../shared/page-header/page-header.component';
import { PanelComponent } from '../../shared/panel/panel.component';
import { PLAN_COLORS } from '../../shared/plan-colors';
import { ProgressBarComponent } from '../../shared/progress-bar/progress-bar.component';
import { SegmentOption, SegmentedControlComponent } from '../../shared/segmented-control/segmented-control.component';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';
import { TableComponent } from '../../shared/table/table.component';
import { PlanChangeListComponent } from '../plan-change-list/plan-change-list.component';

const SKELETON_CARDS = [1, 2, 3, 4];

@Component({
  selector: 'app-pricing-page',
  imports: [
    CurrencyPipe,
    DecimalPipe,
    PercentPipe,
    RouterLink,
    TranslatePipe,
    LucideChevronRight,
    LucideCheck,
    BadgeComponent,
    ButtonComponent,
    EmptyStateComponent,
    PageHeaderComponent,
    PanelComponent,
    PlanChangeListComponent,
    ProgressBarComponent,
    SegmentedControlComponent,
    SkeletonComponent,
    TableComponent,
  ],
  templateUrl: './pricing-page.component.html',
  styleUrls: ['../../shared/page-layout.css', './pricing-page.component.css'],
})
export class PricingPageComponent implements OnInit {
  protected readonly pricingStore = inject(PricingStoreService);
  protected readonly skeletonCards = SKELETON_CARDS;
  protected readonly planIds = SUBSCRIPTION_PLANS;
  protected readonly planColors = PLAN_COLORS;
  protected readonly intervalOptions: readonly SegmentOption<BillingInterval>[] = BILLING_INTERVALS.map(interval => ({
    value: interval,
    labelKey: `pricing.interval.${interval}`,
  }));

  ngOnInit(): void {
    if (this.pricingStore.status() !== 'loaded') {
      void this.pricingStore.load();
    }
  }
}
