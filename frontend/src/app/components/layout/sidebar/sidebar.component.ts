import { Component, ElementRef, OnInit, computed, effect, inject, signal, viewChild } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LucideChevronDown, LucideChevronsLeft, LucideChevronsRight, LucideDynamicIcon, LucideX } from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';
import { NavCount, NavGroup, isNavGroup } from '../../../models/navigation';
import { InvoiceStoreService } from '../../../services/invoice-store.service';
import { LayoutStoreService } from '../../../services/layout-store.service';
import { IconButtonComponent } from '../../shared/icon-button/icon-button.component';
import { BrandLinkComponent } from '../brand-link/brand-link.component';
import { PlanCardComponent } from '../plan-card/plan-card.component';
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
    LucideX,
    BrandLinkComponent,
    IconButtonComponent,
    PlanCardComponent,
  ],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
  host: {
    '[class.collapsed]': 'layoutStore.sidebarCollapsed()',
    '[class.open]': 'layoutStore.mobileNavOpen()',
    '(document:keydown.escape)': 'layoutStore.closeMobileNav()',
  },
})
export class SidebarComponent implements OnInit {
  protected readonly layoutStore = inject(LayoutStoreService);
  private readonly invoiceStore = inject(InvoiceStoreService);

  protected readonly mainItems = MAIN_NAV_ITEMS;
  protected readonly secondaryItems = SECONDARY_NAV_ITEMS;
  protected readonly isNavGroup = isNavGroup;

  private readonly counts = computed<Readonly<Record<NavCount, number>>>(() => ({
    overdueInvoices: this.invoiceStore.statusCounts().overdue,
  }));
  private readonly closedGroups = signal<ReadonlySet<string>>(new Set());
  private readonly closeButton = viewChild.required('closeButton', { read: ElementRef<HTMLButtonElement> });

  constructor() {
    effect(() => {
      if (this.layoutStore.mobileNavOpen()) {
        this.closeButton().nativeElement.focus();
      }
    });
  }

  ngOnInit(): void {
    if (this.invoiceStore.status() === 'idle') {
      void this.invoiceStore.load();
    }
  }

  protected countFor(count: NavCount | undefined): number {
    return count ? this.counts()[count] : 0;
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
