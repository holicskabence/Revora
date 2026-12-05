import { DOCUMENT, DestroyRef, Injectable, computed, inject, signal } from '@angular/core';
import { THEME_PREFERENCES, ThemePreference } from '../models/theme';

const STORAGE_KEY = 'revora.theme';
const DARK_SCHEME_QUERY = '(prefers-color-scheme: dark)';

@Injectable({ providedIn: 'root' })
export class ThemeStoreService {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly preferenceSignal = signal<ThemePreference>(this.readStoredPreference());
  private readonly systemDarkSignal = signal(false);

  readonly preference = this.preferenceSignal.asReadonly();
  readonly isDark = computed(() => {
    const preference = this.preferenceSignal();
    return preference === 'dark' || (preference === 'system' && this.systemDarkSignal());
  });

  constructor() {
    this.applyPreference(this.preferenceSignal());
    this.watchSystemScheme();
  }

  setPreference(preference: ThemePreference): void {
    const update = (): void => {
      this.preferenceSignal.set(preference);
      this.applyPreference(preference);
    };
    if (this.document.startViewTransition) {
      this.document.startViewTransition(update);
    } else {
      update();
    }
  }

  toggleDark(): void {
    this.setPreference(this.isDark() ? 'light' : 'dark');
  }

  private applyPreference(preference: ThemePreference): void {
    this.document.documentElement.style.colorScheme = preference === 'system' ? '' : preference;
    localStorage.setItem(STORAGE_KEY, preference);
  }

  private readStoredPreference(): ThemePreference {
    const stored = localStorage.getItem(STORAGE_KEY);
    return THEME_PREFERENCES.find(preference => preference === stored) ?? 'system';
  }

  private watchSystemScheme(): void {
    const query = this.document.defaultView?.matchMedia?.(DARK_SCHEME_QUERY);
    if (!query) {
      return;
    }

    const update = (event: { matches: boolean }): void => this.systemDarkSignal.set(event.matches);
    update(query);
    query.addEventListener('change', update);
    this.destroyRef.onDestroy(() => query.removeEventListener('change', update));
  }
}
