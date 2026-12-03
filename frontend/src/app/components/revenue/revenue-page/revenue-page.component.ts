import { CurrencyPipe, DatePipe, PercentPipe } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { RevenueStoreService } from '../../../services/revenue-store.service';
import { ButtonComponent } from '../../shared/button/button.component';
import { EmptyStateComponent } from '../../shared/empty-state/empty-state.component';
import { PageHeaderComponent } from '../../shared/page-header/page-header.component';
import { PanelComponent } from '../../shared/panel/panel.component';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';
import { TableComponent } from '../../shared/table/table.component';
import { MrrTrendChartComponent } from '../mrr-trend-chart/mrr-trend-chart.component';

@Component({
  selector: 'app-revenue-page',
  imports: [
    CurrencyPipe,
    DatePipe,
    PercentPipe,
    TranslatePipe,
    ButtonComponent,
    EmptyStateComponent,
    MrrTrendChartComponent,
    PageHeaderComponent,
    PanelComponent,
    SkeletonComponent,
    TableComponent,
  ],
  templateUrl: './revenue-page.component.html',
  styleUrl: './revenue-page.component.css',
})
export class RevenuePageComponent implements OnInit {
  protected readonly revenueStore = inject(RevenueStoreService);

  ngOnInit(): void {
    if (this.revenueStore.status() !== 'loaded') {
      void this.revenueStore.load();
    }
  }
}
