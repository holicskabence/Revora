import { addDays, daysBetween, toIsoDate } from './calendar';

describe('daysBetween', () => {
  it('daysBetween_LaterDate_ReturnsPositiveDays', () => {
    const days = daysBetween('2026-11-28', '2026-12-04');

    expect(days).toBe(6);
  });

  it('daysBetween_EarlierDate_ReturnsNegativeDays', () => {
    const days = daysBetween('2026-12-04', '2026-11-04');

    expect(days).toBe(-30);
  });

  it('daysBetween_SameDate_ReturnsZero', () => {
    const days = daysBetween('2026-12-04', '2026-12-04');

    expect(days).toBe(0);
  });
});

describe('toIsoDate', () => {
  it('toIsoDate_LocalDate_KeepsCalendarDay', () => {
    const isoDate = toIsoDate(new Date(2026, 11, 4, 23, 30));

    expect(isoDate).toBe('2026-12-04');
  });
});

describe('addDays', () => {
  it('addDays_AcrossMonthEnd_ReturnsDateInNextMonth', () => {
    const isoDate = addDays('2026-12-20', 14);

    expect(isoDate).toBe('2027-01-03');
  });

  it('addDays_Zero_ReturnsSameDate', () => {
    const isoDate = addDays('2026-12-04', 0);

    expect(isoDate).toBe('2026-12-04');
  });
});
