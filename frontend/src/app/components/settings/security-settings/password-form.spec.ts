import { createPasswordForm, toChangePasswordRequest } from './password-form';

describe('createPasswordForm', () => {
  it('createPasswordForm_MatchingNewPassword_IsValid', () => {
    const form = createPasswordForm();

    form.setValue({ currentPassword: 'old-secret-123', newPassword: 'a-longer-secret', confirmPassword: 'a-longer-secret' });

    expect(form.valid).toBe(true);
  });

  it('createPasswordForm_ConfirmationDiffers_HasMismatch', () => {
    const form = createPasswordForm();

    form.setValue({ currentPassword: 'old-secret-123', newPassword: 'a-longer-secret', confirmPassword: 'a-longer-secreT' });

    expect(form.hasError('mismatch')).toBe(true);
  });

  it('createPasswordForm_NewPasswordEqualsCurrent_IsUnchanged', () => {
    const form = createPasswordForm();

    form.setValue({ currentPassword: 'a-longer-secret', newPassword: 'a-longer-secret', confirmPassword: 'a-longer-secret' });

    expect(form.hasError('unchanged')).toBe(true);
  });

  it('createPasswordForm_ShortNewPassword_HasMinLength', () => {
    const form = createPasswordForm();

    form.controls.newPassword.setValue('short');

    expect(form.controls.newPassword.hasError('minlength')).toBe(true);
  });
});

describe('toChangePasswordRequest', () => {
  it('toChangePasswordRequest_PasswordsWithSpaces_KeepsThemAsTyped', () => {
    const request = toChangePasswordRequest({ currentPassword: ' old ', newPassword: ' new secret ', confirmPassword: ' new secret ' });

    expect(request).toEqual({ currentPassword: ' old ', newPassword: ' new secret ' });
  });
});
