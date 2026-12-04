import { ValidatorFn } from '@angular/forms';

export function uniqueValueValidator(takenValues: () => ReadonlySet<string>): ValidatorFn {
  return control => {
    const value: unknown = control.value;
    return typeof value === 'string' && takenValues().has(value.trim().toLowerCase()) ? { taken: true } : null;
  };
}
