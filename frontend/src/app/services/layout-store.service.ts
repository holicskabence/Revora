import { Injectable, signal } from '@angular/core';

const SIDEBAR_STORAGE_KEY = 'revora.sidebarCollapsed';

@Injectable({ providedIn: 'root' })
export class LayoutStoreService {
  private readonly sidebarCollapsedSignal = signal(localStorage.getItem(SIDEBAR_STORAGE_KEY) === 'true');
  private readonly mobileNavOpenSignal = signal(false);

  readonly sidebarCollapsed = this.sidebarCollapsedSignal.asReadonly();
  readonly mobileNavOpen = this.mobileNavOpenSignal.asReadonly();

  toggleSidebar(): void {
    const collapsed = !this.sidebarCollapsedSignal();
    this.sidebarCollapsedSignal.set(collapsed);
    localStorage.setItem(SIDEBAR_STORAGE_KEY, String(collapsed));
  }

  openMobileNav(): void {
    this.mobileNavOpenSignal.set(true);
  }

  closeMobileNav(): void {
    this.mobileNavOpenSignal.set(false);
  }
}
