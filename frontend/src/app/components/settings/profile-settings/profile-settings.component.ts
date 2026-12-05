import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { THEME_OPTIONS } from '../../../models/theme';
import { LayoutStoreService } from '../../../services/layout-store.service';
import { SessionStoreService } from '../../../services/session-store.service';
import { ThemeStoreService } from '../../../services/theme-store.service';
import { AvatarComponent } from '../../shared/avatar/avatar.component';
import { BadgeComponent } from '../../shared/badge/badge.component';
import { ButtonComponent } from '../../shared/button/button.component';
import { CheckboxComponent } from '../../shared/checkbox/checkbox.component';
import { ImageUploadComponent } from '../../shared/image-upload/image-upload.component';
import { PanelComponent } from '../../shared/panel/panel.component';
import { SegmentedControlComponent } from '../../shared/segmented-control/segmented-control.component';
import { PreferencesFormComponent } from '../preferences-form/preferences-form.component';
import { ProfileFormComponent } from '../profile-form/profile-form.component';

@Component({
  selector: 'app-profile-settings',
  imports: [
    RouterLink,
    TranslatePipe,
    AvatarComponent,
    BadgeComponent,
    ButtonComponent,
    CheckboxComponent,
    ImageUploadComponent,
    PanelComponent,
    PreferencesFormComponent,
    ProfileFormComponent,
    SegmentedControlComponent,
  ],
  templateUrl: './profile-settings.component.html',
  styleUrls: ['../../shared/page-layout.css', '../../shared/choice-list.css', '../settings-tab.css', './profile-settings.component.css'],
})
export class ProfileSettingsComponent {
  protected readonly sessionStore = inject(SessionStoreService);
  protected readonly themeStore = inject(ThemeStoreService);
  protected readonly layoutStore = inject(LayoutStoreService);
  protected readonly themeOptions = THEME_OPTIONS;
  protected readonly otherSessionCount = computed(() => this.sessionStore.sessions().filter(session => !session.current).length);
}
