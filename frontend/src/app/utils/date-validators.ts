import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function dateNotBeforeValidator(earlierControlName: string, laterControlName: string): ValidatorFn {
  return (group: AbstractControl): ValidationErrors | null => {
    const earlier: unknown = group.get(earlierControlName)?.value;
    const later: unknown = group.get(laterControlName)?.value;
    if (typeof earlier !== 'string' || typeof later !== 'string' || earlier === '' || later === '') {
      return null;
    }
    return later < earlier ? { dateBefore: true } : null;
  };
}
