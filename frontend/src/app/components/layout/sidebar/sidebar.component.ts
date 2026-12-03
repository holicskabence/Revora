import { Component, ElementRef, effect, inject, signal, viewChild } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LucideChevronDown, LucideChevronsLeft, LucideChevronsRight, LucideDynamicIcon, LucideTrendingUp, LucideX } from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';
import { NavGroup, isNavGroup } from '../../../models/navigation';
import { LayoutStoreService } from '../../../services/layout-store.service';
import { IconButtonComponent } from '../../shared/icon-button/icon-button.component';
import { MAIN_NAV_ITEMS, SECONDARY_NAV_ITEMS } from './nav-items';

@Component({
  selector: 'app-sidebar',
  imports: [
    RouterLink,
    RouterLinkActive,
    TranslatePipe,
    LucideDynamicIcon,
    LucideChevronDown,
    LucideChevronsLeft,
    LucideChevronsRight,
    LucideTrendingUp,
    LucideX,
    IconButtonComponent,
  ],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
  host: {
    '[class.collapsed]': 'layoutStore.sidebarCollapsed()',
    '[class.open]': 'layoutStore.mobileNavOpen()',
    '(document:keydown.escape)': 'layoutStore.closeMobileNav()',
  },
})
export class SidebarComponent {
  protected readonly layoutStore = inject(LayoutStoreService);
  protected readonly mainItems = MAIN_NAV_ITEMS;
  protected readonly secondaryItems = SECONDARY_NAV_ITEMS;
  protected readonly isNavGroup = isNavGroup;

  private readonly closedGroups = signal<ReadonlySet<string>>(new Set());
  private readonly closeButton = viewChild.required('closeButton', { read: ElementRef<HTMLButtonElement> });

  constructor() {
    effect(() => {
      if (this.layoutStore.mobileNavOpen()) {
        this.closeButton().nativeElement.focus();
      }
    });
  }

  protected isGroupOpen(group: NavGroup): boolean {
    return this.layoutStore.sidebarCollapsed() || !this.closedGroups().has(group.labelKey);
  }

  protected toggleGroup(group: NavGroup): void {
    this.closedGroups.update(closed => {
      const next = new Set(closed);
      if (!next.delete(group.labelKey)) {
        next.add(group.labelKey);
      }
      return next;
    });
  }
}
