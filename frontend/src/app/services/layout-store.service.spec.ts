import { TestBed } from '@angular/core/testing';
import { LayoutStoreService } from './layout-store.service';

const SIDEBAR_STORAGE_KEY = 'revora.sidebarCollapsed';

describe('LayoutStoreService', () => {
  beforeEach(() => localStorage.clear());

  it('sidebarCollapsed_NothingStored_IsFalse', () => {
    const store = TestBed.inject(LayoutStoreService);

    const collapsed = store.sidebarCollapsed();

    expect(collapsed).toBe(false);
  });

  it('sidebarCollapsed_CollapsedStored_IsTrue', () => {
    localStorage.setItem(SIDEBAR_STORAGE_KEY, 'true');

    const store = TestBed.inject(LayoutStoreService);

    expect(store.sidebarCollapsed()).toBe(true);
  });

  it('toggleSidebar_Expanded_CollapsesAndStoresIt', () => {
    const store = TestBed.inject(LayoutStoreService);

    store.toggleSidebar();

    expect(store.sidebarCollapsed()).toBe(true);
    expect(localStorage.getItem(SIDEBAR_STORAGE_KEY)).toBe('true');
  });

  it('togglePlanCard_Shown_HidesItAndStoresIt', () => {
    const store = TestBed.inject(LayoutStoreService);

    store.togglePlanCard();

    expect(store.planCardHidden()).toBe(true);
    expect(localStorage.getItem('revora.planCardHidden')).toBe('true');
  });

  it('togglePlanCard_Hidden_ShowsItAgainAndStoresIt', () => {
    const store = TestBed.inject(LayoutStoreService);
    store.togglePlanCard();

    store.togglePlanCard();

    expect(store.planCardHidden()).toBe(false);
    expect(localStorage.getItem('revora.planCardHidden')).toBe('false');
  });

  it('toggleReducedMotion_Off_TurnsItOnForTheDocumentAndStoresIt', () => {
    const store = TestBed.inject(LayoutStoreService);

    store.toggleReducedMotion();

    expect(store.reducedMotion()).toBe(true);
    expect(document.documentElement.hasAttribute('data-reduced-motion')).toBe(true);
    expect(localStorage.getItem('revora.reducedMotion')).toBe('true');
  });

  it('closeMobileNav_Open_ClosesIt', () => {
    const store = TestBed.inject(LayoutStoreService);
    store.openMobileNav();

    store.closeMobileNav();

    expect(store.mobileNavOpen()).toBe(false);
  });
});
