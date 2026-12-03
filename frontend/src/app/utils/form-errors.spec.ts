import { FormControl, Validators } from '@angular/forms';
import { firstErrorKey } from './form-errors';

describe('firstErrorKey', () => {
  it('firstErrorKey_InvalidControl_ReturnsPrefixedErrorCode', () => {
    const control = new FormControl('', Validators.required);

    const key = firstErrorKey(control, 'settings.profile.errors.fullName');

    expect(key).toBe('settings.profile.errors.fullName.required');
  });

  it('firstErrorKey_ValidControl_ReturnsNull', () => {
    const control = new FormControl('Alex', Validators.required);

    const key = firstErrorKey(control, 'settings.profile.errors.fullName');

    expect(key).toBeNull();
  });
});
