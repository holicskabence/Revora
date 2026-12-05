import { Pipe, PipeTransform } from '@angular/core';
import { changeRatio } from '../utils/mrr-movement';

@Pipe({ name: 'changeRatio' })
export class ChangeRatioPipe implements PipeTransform {
  transform(current: number, previous: number): number | null {
    return changeRatio(current, previous);
  }
}
