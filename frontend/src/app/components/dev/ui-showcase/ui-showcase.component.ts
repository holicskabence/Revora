import { Component, inject, signal } from '@angular/core';
import { LucideBell, LucidePlus, LucideSettings } from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';
import { THEME_PREFERENCES, ThemePreference } from '../../../models/theme';
import { ThemeStoreService } from '../../../services/theme-store.service';
import { AvatarComponent } from '../../shared/avatar/avatar.component';
import { BADGE_TONES, BadgeComponent } from '../../shared/badge/badge.component';
import { BUTTON_VARIANTS, ButtonComponent } from '../../shared/button/button.component';
import { EmptyStateComponent } from '../../shared/empty-state/empty-state.component';
import { FieldComponent } from '../../shared/field/field.component';
import { IconButtonComponent } from '../../shared/icon-button/icon-button.component';
import { InputComponent } from '../../shared/input/input.component';
import { ListRowComponent } from '../../shared/list-row/list-row.component';
import { PageHeaderComponent } from '../../shared/page-header/page-header.component';
import { PaginationComponent } from '../../shared/pagination/pagination.component';
import { PanelComponent } from '../../shared/panel/panel.component';
import { PROGRESS_TONES, ProgressBarComponent } from '../../shared/progress-bar/progress-bar.component';
import { SegmentOption, SegmentedControlComponent } from '../../shared/segmented-control/segmented-control.component';
import { SelectComponent } from '../../shared/select/select.component';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';
import { TableComponent } from '../../shared/table/table.component';
import { TrendComponent } from '../../shared/trend/trend.component';

const RANGES = ['7d', '30d', '90d'] as const;
type Range = (typeof RANGES)[number];

@Component({
  selector: 'app-ui-showcase',
  imports: [
    TranslatePipe,
    LucideBell,
    LucidePlus,
    LucideSettings,
    AvatarComponent,
    BadgeComponent,
    ButtonComponent,
    EmptyStateComponent,
    FieldComponent,
    IconButtonComponent,
    InputComponent,
    ListRowComponent,
    PageHeaderComponent,
    PaginationComponent,
    PanelComponent,
    ProgressBarComponent,
    SegmentedControlComponent,
    SelectComponent,
    SkeletonComponent,
    TableComponent,
    TrendComponent,
  ],
  templateUrl: './ui-showcase.component.html',
  styleUrl: './ui-showcase.component.css',
})
export class UiShowcaseComponent {
  protected readonly themeStore = inject(ThemeStoreService);

  protected readonly buttonVariants = BUTTON_VARIANTS;
  protected readonly badgeTones = BADGE_TONES;
  protected readonly progressTones = PROGRESS_TONES;
  protected readonly avatarNames = ['Notion Labs', 'Maximiliana Oyelaran-Whitfield', 'Q'];

  protected readonly themeOptions: readonly SegmentOption<ThemePreference>[] = THEME_PREFERENCES.map(preference => ({
    value: preference,
    labelKey: `theme.${preference}`,
  }));

  protected readonly rangeOptions: readonly SegmentOption<Range>[] = RANGES.map(range => ({
    value: range,
    labelKey: `range.${range}`,
  }));

  protected readonly range = signal<Range>('7d');
  protected readonly page = signal(2);
}
