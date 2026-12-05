import { AbstractControl, FormControl, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { ChangePasswordRequest } from '../../../models/user';

export const MIN_PASSWORD_LENGTH = 12;
const MAX_PASSWORD_LENGTH = 128;

export type PasswordForm = ReturnType<typeof createPasswordForm>;
export type PasswordFormValue = ReturnType<PasswordForm['getRawValue']>;

export function createPasswordForm() {
  return new FormGroup(
    {
      currentPassword: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
      newPassword: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(MIN_PASSWORD_LENGTH), Validators.maxLength(MAX_PASSWORD_LENGTH)],
      }),
      confirmPassword: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    },
    { validators: [passwordsMatchValidator, newPasswordDiffersValidator] },
  );
}

export function passwordsMatchValidator(group: AbstractControl): ValidationErrors | null {
  const confirmPassword = passwordValue(group, 'confirmPassword');
  return confirmPassword !== '' && confirmPassword !== passwordValue(group, 'newPassword') ? { mismatch: true } : null;
}

export function newPasswordDiffersValidator(group: AbstractControl): ValidationErrors | null {
  const newPassword = passwordValue(group, 'newPassword');
  return newPassword !== '' && newPassword === passwordValue(group, 'currentPassword') ? { unchanged: true } : null;
}

export function toChangePasswordRequest(value: PasswordFormValue): ChangePasswordRequest {
  return { currentPassword: value.currentPassword, newPassword: value.newPassword };
}

function passwordValue(group: AbstractControl, name: keyof PasswordFormValue): string {
  const value: unknown = group.get(name)?.value;
  return typeof value === 'string' ? value : '';
}
