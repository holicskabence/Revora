import { LOCALE_ID, Pipe, PipeTransform, inject } from '@angular/core';
import { MONTHS_PER_YEAR, daysBetween } from '../utils/calendar';
import { TODAY } from '../utils/today';

const DAYS_PER_MONTH = 30.44;
const DAYS_PER_YEAR = 365.25;

@Pipe({ name: 'relativeDay' })
export class RelativeDayPipe implements PipeTransform {
  private readonly today = inject(TODAY);
  private readonly formatter = new Intl.RelativeTimeFormat(inject(LOCALE_ID), { numeric: 'auto' });

  transform(isoDate: string): string {
    const days = daysBetween(this.today, isoDate);
    if (Math.abs(days) < DAYS_PER_MONTH) {
      return this.formatter.format(days, 'day');
    }
    const months = Math.round(days / DAYS_PER_MONTH);
    if (Math.abs(months) < MONTHS_PER_YEAR) {
      return this.formatter.format(months, 'month');
    }
    return this.formatter.format(Math.round(days / DAYS_PER_YEAR), 'year');
  }
}
