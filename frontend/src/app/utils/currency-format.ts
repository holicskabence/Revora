import { formatCurrency, getCurrencySymbol } from '@angular/common';

const WHOLE_UNITS = '1.0-0';

export function formatWholeCurrency(value: number, locale: string, currencyCode: string): string {
  return formatCurrency(value, locale, getCurrencySymbol(currencyCode, 'narrow', locale), currencyCode, WHOLE_UNITS);
}
