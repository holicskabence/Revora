import { DatePipe } from '@angular/common';
import { Component, OnInit, computed, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { THEME_OPTIONS } from '../../../models/theme';
import { RelativeDayPipe } from '../../../pipes/relative-day.pipe';
import { SessionStoreService } from '../../../services/session-store.service';
import { ThemeStoreService } from '../../../services/theme-store.service';
import { WorkspaceStoreService } from '../../../services/workspace-store.service';
import { BadgeComponent } from '../../shared/badge/badge.component';
import { ButtonComponent } from '../../shared/button/button.component';
import { EmptyStateComponent } from '../../shared/empty-state/empty-state.component';
import { ListRowComponent } from '../../shared/list-row/list-row.component';
import { PageHeaderComponent } from '../../shared/page-header/page-header.component';
import { PanelComponent } from '../../shared/panel/panel.component';
import { SegmentedControlComponent } from '../../shared/segmented-control/segmented-control.component';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';
import { TableComponent } from '../../shared/table/table.component';
import { BillingSummaryComponent } from '../billing-summary/billing-summary.component';
import { ProfileFormComponent } from '../profile-form/profile-form.component';

const SKELETON_ROWS = [1, 2, 3, 4, 5];

@Component({
  selector: 'app-settings-page',
  imports: [
    DatePipe,
    RelativeDayPipe,
    TranslatePipe,
    BadgeComponent,
    BillingSummaryComponent,
    ButtonComponent,
    EmptyStateComponent,
    ListRowComponent,
    PageHeaderComponent,
    PanelComponent,
    ProfileFormComponent,
    SegmentedControlComponent,
    SkeletonComponent,
    TableComponent,
  ],
  templateUrl: './settings-page.component.html',
  styleUrls: ['../../shared/page-layout.css', '../../shared/list-page.css', './settings-page.component.css'],
})
export class SettingsPageComponent implements OnInit {
  protected readonly themeStore = inject(ThemeStoreService);
  protected readonly sessionStore = inject(SessionStoreService);
  protected readonly workspaceStore = inject(WorkspaceStoreService);
  protected readonly themeOptions = THEME_OPTIONS;
  protected readonly skeletonRows = SKELETON_ROWS;

  protected readonly billing = computed(() => (this.workspaceStore.status() === 'loaded' ? this.workspaceStore.billing() : null));

  ngOnInit(): void {
    if (this.workspaceStore.status() !== 'loaded') {
      void this.workspaceStore.load();
    }
  }
}
