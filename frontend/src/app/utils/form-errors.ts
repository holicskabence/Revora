import { AbstractControl } from '@angular/forms';

export function firstErrorKey(control: AbstractControl, keyPrefix: string): string | null {
  const errorCode = Object.keys(control.errors ?? {})[0];
  return errorCode ? `${keyPrefix}.${errorCode}` : null;
}

export function visibleErrorKey(control: AbstractControl, keyPrefix: string, submitted: boolean): string | null {
  return control.touched || submitted ? firstErrorKey(control, keyPrefix) : null;
}
