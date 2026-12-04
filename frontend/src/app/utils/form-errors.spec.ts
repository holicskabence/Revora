import { FormControl, Validators } from '@angular/forms';
import { firstErrorKey, visibleErrorKey } from './form-errors';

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

describe('visibleErrorKey', () => {
  it('visibleErrorKey_UntouchedAndNotSubmitted_ReturnsNull', () => {
    const control = new FormControl('', Validators.required);

    const key = visibleErrorKey(control, 'invoices.editor.errors.description', false);

    expect(key).toBeNull();
  });

  it('visibleErrorKey_Submitted_ReturnsErrorKey', () => {
    const control = new FormControl('', Validators.required);

    const key = visibleErrorKey(control, 'invoices.editor.errors.description', true);

    expect(key).toBe('invoices.editor.errors.description.required');
  });
});
