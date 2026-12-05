import { DEFAULT_CURRENCY_CODE, LOCALE_ID, Pipe, PipeTransform, inject } from '@angular/core';

const DEFAULT_FRACTION_DIGITS = 2;

@Pipe({ name: 'compactCurrency' })
export class CompactCurrencyPipe implements PipeTransform {
  private readonly locale = inject(LOCALE_ID);
  private readonly currency = inject(DEFAULT_CURRENCY_CODE);
  private readonly formatters = new Map<number, Intl.NumberFormat>();

  transform(value: number, maximumFractionDigits = DEFAULT_FRACTION_DIGITS): string {
    return this.formatter(maximumFractionDigits).format(value);
  }

  private formatter(maximumFractionDigits: number): Intl.NumberFormat {
    let formatter = this.formatters.get(maximumFractionDigits);
    if (!formatter) {
      formatter = new Intl.NumberFormat(this.locale, {
        style: 'currency',
        currency: this.currency,
        notation: 'compact',
        minimumFractionDigits: 0,
        maximumFractionDigits,
      });
      this.formatters.set(maximumFractionDigits, formatter);
    }
    return formatter;
  }
}
