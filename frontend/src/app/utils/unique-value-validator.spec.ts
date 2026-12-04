import { FormControl } from '@angular/forms';
import { uniqueValueValidator } from './unique-value-validator';

const TAKEN = new Set(['billing@northwind.dev']);

describe('uniqueValueValidator', () => {
  it('uniqueValueValidator_TakenValueInOtherCase_ReturnsTakenError', () => {
    const control = new FormControl(
      ' Billing@Northwind.dev ',
      uniqueValueValidator(() => TAKEN),
    );

    expect(control.errors).toEqual({ taken: true });
  });

  it('uniqueValueValidator_NewValue_IsValid', () => {
    const control = new FormControl(
      'hello@saltmarsh.coffee',
      uniqueValueValidator(() => TAKEN),
    );

    expect(control.errors).toBeNull();
  });
});
