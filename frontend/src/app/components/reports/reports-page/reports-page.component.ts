import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, OnInit, computed, inject } from '@angular/core';
import { LucideDownload } from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';
import { REPORT_IDS, ReportId } from '../../../models/report';
import { ReportStoreService } from '../../../services/report-store.service';
import { ButtonComponent } from '../../shared/button/button.component';
import { EmptyStateComponent } from '../../shared/empty-state/empty-state.component';
import { ListRowComponent } from '../../shared/list-row/list-row.component';
import { PageHeaderComponent } from '../../shared/page-header/page-header.component';
import { PanelComponent } from '../../shared/panel/panel.component';
import { BreakdownSegment, ShareBreakdownComponent } from '../../shared/share-breakdown/share-breakdown.component';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';
import { TableComponent } from '../../shared/table/table.component';
import { ScheduleListComponent } from '../schedule-list/schedule-list.component';

const SKELETON_ROWS = [1, 2, 3, 4, 5];
const HISTORY_LIMIT = 8;
const REPORT_COLORS: Readonly<Record<ReportId, string>> = {
  invoices: 'var(--clr-chart-1)',
  customers: 'var(--clr-chart-2)',
  subscriptions: 'var(--clr-chart-3)',
  mrrBridge: 'var(--clr-chart-4)',
};

@Component({
  selector: 'app-reports-page',
  imports: [
    DatePipe,
    DecimalPipe,
    TranslatePipe,
    LucideDownload,
    ButtonComponent,
    EmptyStateComponent,
    ListRowComponent,
    PageHeaderComponent,
    PanelComponent,
    ScheduleListComponent,
    ShareBreakdownComponent,
    SkeletonComponent,
    TableComponent,
  ],
  templateUrl: './reports-page.component.html',
  styleUrls: ['../../shared/page-layout.css', '../../shared/list-page.css', './reports-page.component.css'],
})
export class ReportsPageComponent implements OnInit {
  protected readonly reportStore = inject(ReportStoreService);
  protected readonly reportIds = REPORT_IDS;
  protected readonly skeletonRows = SKELETON_ROWS;

  private readonly isLoaded = computed(() => this.reportStore.status() === 'loaded');
  protected readonly recentHistory = computed(() => this.reportStore.history().slice(0, HISTORY_LIMIT));
  protected readonly schedules = computed(() => (this.isLoaded() ? this.reportStore.schedules() : null));
  protected readonly activitySegments = computed<readonly BreakdownSegment[] | null>(() => {
    const counts = this.reportStore.recentExportCounts();
    return this.isLoaded()
      ? REPORT_IDS.map(reportId => ({
          key: reportId,
          labelKey: `reports.items.${reportId}.name`,
          value: counts[reportId],
          color: REPORT_COLORS[reportId],
        }))
      : null;
  });

  ngOnInit(): void {
    if (this.reportStore.status() !== 'loaded') {
      void this.reportStore.load();
    }
  }
}
