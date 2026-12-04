import { Pipe, PipeTransform } from '@angular/core';
import { daysBetween } from '../utils/calendar';

@Pipe({ name: 'dayCount' })
export class DayCountPipe implements PipeTransform {
  transform(fromIsoDate: string, toIsoDate: string): number {
    return daysBetween(fromIsoDate, toIsoDate);
  }
}
