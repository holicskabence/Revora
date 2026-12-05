import { AbstractControl, ValidationErrors } from '@angular/forms';

export function atLeastOneCheckedValidator(group: AbstractControl): ValidationErrors | null {
  const values: unknown = group.value;
  const anyChecked = typeof values === 'object' && values !== null && Object.values(values).some(value => value === true);
  return anyChecked ? null : { required: true };
}
