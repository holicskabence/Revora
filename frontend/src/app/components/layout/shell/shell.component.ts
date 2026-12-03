import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { LayoutStoreService } from '../../../services/layout-store.service';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { TopbarComponent } from '../topbar/topbar.component';

@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, TranslatePipe, SidebarComponent, TopbarComponent],
  templateUrl: './shell.component.html',
  styleUrl: './shell.component.css',
  host: {
    '[class.sidebar-collapsed]': 'layoutStore.sidebarCollapsed()',
  },
})
export class ShellComponent {
  protected readonly layoutStore = inject(LayoutStoreService);
}
