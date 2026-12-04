import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideBell, LucideFilePlus, LucideMenu, LucideSearch, LucideSettings } from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';
import { LayoutStoreService } from '../../../services/layout-store.service';
import { SessionStoreService } from '../../../services/session-store.service';
import { AvatarComponent } from '../../shared/avatar/avatar.component';
import { IconButtonComponent } from '../../shared/icon-button/icon-button.component';

@Component({
  selector: 'app-topbar',
  imports: [
    RouterLink,
    TranslatePipe,
    LucideBell,
    LucideFilePlus,
    LucideMenu,
    LucideSearch,
    LucideSettings,
    AvatarComponent,
    IconButtonComponent,
  ],
  templateUrl: './topbar.component.html',
  styleUrl: './topbar.component.css',
})
export class TopbarComponent {
  protected readonly layoutStore = inject(LayoutStoreService);
  protected readonly sessionStore = inject(SessionStoreService);
}
