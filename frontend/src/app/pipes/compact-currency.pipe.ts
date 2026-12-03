import { DEFAULT_CURRENCY_CODE, LOCALE_ID, Pipe, PipeTransform, inject } from '@angular/core';

@Pipe({ name: 'compactCurrency' })
export class CompactCurrencyPipe implements PipeTransform {
  private readonly formatter = new Intl.NumberFormat(inject(LOCALE_ID), {
    style: 'currency',
    currency: inject(DEFAULT_CURRENCY_CODE),
    notation: 'compact',
    maximumFractionDigits: 2,
  });

  transform(value: number): string {
    return this.formatter.format(value);
  }
}
