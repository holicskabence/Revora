import { DOCUMENT, Injectable, effect, inject, signal } from '@angular/core';
import { THEME_PREFERENCES, ThemePreference } from '../models/theme';

const STORAGE_KEY = 'revora.theme';

@Injectable({ providedIn: 'root' })
export class ThemeStoreService {
  private readonly document = inject(DOCUMENT);
  private readonly preferenceSignal = signal<ThemePreference>(this.readStoredPreference());

  readonly preference = this.preferenceSignal.asReadonly();

  constructor() {
    effect(() => this.applyPreference(this.preferenceSignal()));
  }

  setPreference(preference: ThemePreference): void {
    this.preferenceSignal.set(preference);
  }

  private applyPreference(preference: ThemePreference): void {
    this.document.documentElement.style.colorScheme = preference === 'system' ? '' : preference;
    localStorage.setItem(STORAGE_KEY, preference);
  }

  private readStoredPreference(): ThemePreference {
    const stored = localStorage.getItem(STORAGE_KEY);
    return THEME_PREFERENCES.find(preference => preference === stored) ?? 'system';
  }
}
