import { LOCALE_ID, Pipe, PipeTransform, inject } from '@angular/core';
import { daysBetween } from '../utils/calendar';
import { TODAY } from '../utils/today';

@Pipe({ name: 'relativeDay' })
export class RelativeDayPipe implements PipeTransform {
  private readonly today = inject(TODAY);
  private readonly formatter = new Intl.RelativeTimeFormat(inject(LOCALE_ID), { numeric: 'auto' });

  transform(isoDate: string): string {
    return this.formatter.format(daysBetween(this.today, isoDate), 'day');
  }
}
