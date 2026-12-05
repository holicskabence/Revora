import { DEFAULT_CURRENCY_CODE, LOCALE_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { CompactCurrencyPipe } from './compact-currency.pipe';

describe('CompactCurrencyPipe', () => {
  let pipe: CompactCurrencyPipe;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [CompactCurrencyPipe, { provide: LOCALE_ID, useValue: 'en-US' }, { provide: DEFAULT_CURRENCY_CODE, useValue: 'USD' }],
    });
    pipe = TestBed.inject(CompactCurrencyPipe);
  });

  it('transform_Thousands_UsesShortSuffix', () => {
    const formatted = pipe.transform(1500);

    expect(formatted).toBe('$1.5K');
  });

  it('transform_Millions_KeepsTwoDecimals', () => {
    const formatted = pipe.transform(1529400);

    expect(formatted).toBe('$1.53M');
  });

  it('transform_NoFractionDigits_RoundsToWholeUnits', () => {
    const formatted = pipe.transform(58430, 0);

    expect(formatted).toBe('$58K');
  });

  it('transform_Negative_KeepsSign', () => {
    const formatted = pipe.transform(-500);

    expect(formatted).toBe('-$500');
  });
});
