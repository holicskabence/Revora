import { DOCUMENT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ThemeStoreService } from './theme-store.service';

const STORAGE_KEY = 'revora.theme';

type SchemeListener = (event: { matches: boolean }) => void;

class FakeDarkSchemeQuery {
  private listener: SchemeListener | null = null;

  constructor(public matches: boolean) {}

  addEventListener(_type: 'change', listener: SchemeListener): void {
    this.listener = listener;
  }

  removeEventListener(): void {
    this.listener = null;
  }

  change(matches: boolean): void {
    this.matches = matches;
    this.listener?.({ matches });
  }
}

function useSystemScheme(dark: boolean): FakeDarkSchemeQuery {
  const query = new FakeDarkSchemeQuery(dark);
  Object.defineProperty(document.defaultView as Window, 'matchMedia', { configurable: true, value: () => query });
  return query;
}

describe('ThemeStoreService', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.inject(DOCUMENT).documentElement.style.colorScheme = '';
  });

  afterEach(() => {
    Reflect.deleteProperty(document.defaultView as Window, 'matchMedia');
  });

  it('preference_NothingStored_IsSystem', () => {
    const store = TestBed.inject(ThemeStoreService);

    const preference = store.preference();

    expect(preference).toBe('system');
  });

  it('preference_ValidValueStored_UsesStoredValue', () => {
    localStorage.setItem(STORAGE_KEY, 'dark');

    const store = TestBed.inject(ThemeStoreService);

    expect(store.preference()).toBe('dark');
  });

  it('preference_UnknownValueStored_FallsBackToSystem', () => {
    localStorage.setItem(STORAGE_KEY, 'sepia');

    const store = TestBed.inject(ThemeStoreService);

    expect(store.preference()).toBe('system');
  });

  it('setPreference_Dark_AppliesColorSchemeAndStoresIt', () => {
    const store = TestBed.inject(ThemeStoreService);

    store.setPreference('dark');
    TestBed.tick();

    expect(TestBed.inject(DOCUMENT).documentElement.style.colorScheme).toBe('dark');
    expect(localStorage.getItem(STORAGE_KEY)).toBe('dark');
  });

  it('setPreference_System_ClearsColorScheme', () => {
    const store = TestBed.inject(ThemeStoreService);
    store.setPreference('light');
    TestBed.tick();

    store.setPreference('system');
    TestBed.tick();

    expect(TestBed.inject(DOCUMENT).documentElement.style.colorScheme).toBe('');
  });

  it('isDark_SystemPreferenceOnDarkSystem_IsTrue', () => {
    useSystemScheme(true);

    const store = TestBed.inject(ThemeStoreService);

    expect(store.isDark()).toBe(true);
  });

  it('isDark_SystemSchemeTurnsDark_FollowsIt', () => {
    const query = useSystemScheme(false);
    const store = TestBed.inject(ThemeStoreService);

    query.change(true);

    expect(store.isDark()).toBe(true);
  });

  it('isDark_LightPreferenceOnDarkSystem_IsFalse', () => {
    useSystemScheme(true);
    localStorage.setItem(STORAGE_KEY, 'light');

    const store = TestBed.inject(ThemeStoreService);

    expect(store.isDark()).toBe(false);
  });

  it('toggleDark_SystemPreferenceOnLightSystem_SwitchesToDark', () => {
    useSystemScheme(false);
    const store = TestBed.inject(ThemeStoreService);

    store.toggleDark();
    TestBed.tick();

    expect(store.preference()).toBe('dark');
    expect(store.isDark()).toBe(true);
  });

  it('toggleDark_SystemPreferenceOnDarkSystem_SwitchesToLight', () => {
    useSystemScheme(true);
    const store = TestBed.inject(ThemeStoreService);

    store.toggleDark();
    TestBed.tick();

    expect(store.preference()).toBe('light');
    expect(store.isDark()).toBe(false);
  });
});
