import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideBell, LucideMenu, LucideSearch } from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';
import { LayoutStoreService } from '../../../services/layout-store.service';
import { SessionStoreService } from '../../../services/session-store.service';
import { AvatarComponent } from '../../shared/avatar/avatar.component';
import { IconButtonComponent } from '../../shared/icon-button/icon-button.component';
import { InputComponent } from '../../shared/input/input.component';

@Component({
  selector: 'app-topbar',
  imports: [RouterLink, TranslatePipe, LucideBell, LucideMenu, LucideSearch, AvatarComponent, IconButtonComponent, InputComponent],
  templateUrl: './topbar.component.html',
  styleUrl: './topbar.component.css',
})
export class TopbarComponent {
  protected readonly layoutStore = inject(LayoutStoreService);
  protected readonly sessionStore = inject(SessionStoreService);
}
