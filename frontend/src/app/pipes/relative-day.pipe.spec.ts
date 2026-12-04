import { LOCALE_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { TODAY } from '../utils/today';
import { RelativeDayPipe } from './relative-day.pipe';

describe('RelativeDayPipe', () => {
  let pipe: RelativeDayPipe;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [RelativeDayPipe, { provide: LOCALE_ID, useValue: 'en-US' }, { provide: TODAY, useValue: '2026-12-04' }],
    });
    pipe = TestBed.inject(RelativeDayPipe);
  });

  it('transform_FutureDate_SaysInDays', () => {
    const text = pipe.transform('2026-12-15');

    expect(text).toBe('in 11 days');
  });

  it('transform_PastDate_SaysDaysAgo', () => {
    const text = pipe.transform('2026-11-25');

    expect(text).toBe('9 days ago');
  });

  it('transform_Today_SaysToday', () => {
    const text = pipe.transform('2026-12-04');

    expect(text).toBe('today');
  });
});
