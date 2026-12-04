import { InjectionToken } from '@angular/core';
import { toIsoDate } from './calendar';

export const TODAY = new InjectionToken<string>('TODAY', {
  providedIn: 'root',
  factory: () => toIsoDate(new Date()),
});
