import { Injectable, signal } from '@angular/core';

const SIDEBAR_STORAGE_KEY = 'revora.sidebarCollapsed';
const PLAN_CARD_STORAGE_KEY = 'revora.planCardDismissed';

@Injectable({ providedIn: 'root' })
export class LayoutStoreService {
  private readonly sidebarCollapsedSignal = signal(localStorage.getItem(SIDEBAR_STORAGE_KEY) === 'true');
  private readonly mobileNavOpenSignal = signal(false);
  private readonly planCardDismissedSignal = signal(localStorage.getItem(PLAN_CARD_STORAGE_KEY) === 'true');

  readonly sidebarCollapsed = this.sidebarCollapsedSignal.asReadonly();
  readonly mobileNavOpen = this.mobileNavOpenSignal.asReadonly();
  readonly planCardDismissed = this.planCardDismissedSignal.asReadonly();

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

  dismissPlanCard(): void {
    this.planCardDismissedSignal.set(true);
    localStorage.setItem(PLAN_CARD_STORAGE_KEY, 'true');
  }
}
