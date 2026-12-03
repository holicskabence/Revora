export const THEME_PREFERENCES = ['system', 'light', 'dark'] as const;
export type ThemePreference = (typeof THEME_PREFERENCES)[number];

export const THEME_OPTIONS = THEME_PREFERENCES.map(preference => ({ value: preference, labelKey: `theme.${preference}` }));
