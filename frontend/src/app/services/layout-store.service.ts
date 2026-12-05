import { DOCUMENT, Injectable, inject, signal } from '@angular/core';

const SIDEBAR_STORAGE_KEY = 'revora.sidebarCollapsed';
const PLAN_CARD_STORAGE_KEY = 'revora.planCardHidden';
const REDUCED_MOTION_STORAGE_KEY = 'revora.reducedMotion';

@Injectable({ providedIn: 'root' })
export class LayoutStoreService {
  private readonly document = inject(DOCUMENT);
  private readonly sidebarCollapsedSignal = signal(localStorage.getItem(SIDEBAR_STORAGE_KEY) === 'true');
  private readonly mobileNavOpenSignal = signal(false);
  private readonly planCardHiddenSignal = signal(localStorage.getItem(PLAN_CARD_STORAGE_KEY) === 'true');
  private readonly reducedMotionSignal = signal(localStorage.getItem(REDUCED_MOTION_STORAGE_KEY) === 'true');

  readonly sidebarCollapsed = this.sidebarCollapsedSignal.asReadonly();
  readonly mobileNavOpen = this.mobileNavOpenSignal.asReadonly();
  readonly planCardHidden = this.planCardHiddenSignal.asReadonly();
  readonly reducedMotion = this.reducedMotionSignal.asReadonly();

  constructor() {
    this.applyReducedMotion(this.reducedMotionSignal());
  }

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

  togglePlanCard(): void {
    const hidden = !this.planCardHiddenSignal();
    this.planCardHiddenSignal.set(hidden);
    localStorage.setItem(PLAN_CARD_STORAGE_KEY, String(hidden));
  }

  toggleReducedMotion(): void {
    const reduced = !this.reducedMotionSignal();
    this.reducedMotionSignal.set(reduced);
    localStorage.setItem(REDUCED_MOTION_STORAGE_KEY, String(reduced));
    this.applyReducedMotion(reduced);
  }

  private applyReducedMotion(reduced: boolean): void {
    this.document.documentElement.toggleAttribute('data-reduced-motion', reduced);
  }
}
