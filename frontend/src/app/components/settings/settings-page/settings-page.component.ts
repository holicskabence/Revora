import { Component, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { THEME_OPTIONS } from '../../../models/theme';
import { ThemeStoreService } from '../../../services/theme-store.service';
import { PageHeaderComponent } from '../../shared/page-header/page-header.component';
import { PanelComponent } from '../../shared/panel/panel.component';
import { SegmentedControlComponent } from '../../shared/segmented-control/segmented-control.component';
import { ProfileFormComponent } from '../profile-form/profile-form.component';

@Component({
  selector: 'app-settings-page',
  imports: [TranslatePipe, PageHeaderComponent, PanelComponent, ProfileFormComponent, SegmentedControlComponent],
  template: `
    <app-page-header [heading]="'settings.title' | translate" [description]="'settings.description' | translate" />
    <div class="sections">
      <app-panel [heading]="'settings.profile.heading' | translate" [subheading]="'settings.profile.subheading' | translate">
        <app-profile-form />
      </app-panel>
      <app-panel [heading]="'settings.appearance.heading' | translate" [subheading]="'settings.appearance.subheading' | translate">
        <app-segmented-control
          [label]="'theme.label' | translate"
          [options]="themeOptions"
          [value]="themeStore.preference()"
          (valueChange)="themeStore.setPreference($event)"
        />
      </app-panel>
    </div>
  `,
  styleUrl: './settings-page.component.css',
})
export class SettingsPageComponent {
  protected readonly themeStore = inject(ThemeStoreService);
  protected readonly themeOptions = THEME_OPTIONS;
}
