import { FormControl, FormGroup } from '@angular/forms';
import { atLeastOneCheckedValidator } from './selection-validators';

function aChoiceGroup(card: boolean, bankTransfer: boolean): FormGroup {
  return new FormGroup(
    { card: new FormControl(card, { nonNullable: true }), bankTransfer: new FormControl(bankTransfer, { nonNullable: true }) },
    { validators: atLeastOneCheckedValidator },
  );
}

describe('atLeastOneCheckedValidator', () => {
  it('atLeastOneCheckedValidator_NothingChecked_ReturnsRequiredError', () => {
    const group = aChoiceGroup(false, false);

    expect(group.errors).toEqual({ required: true });
  });

  it('atLeastOneCheckedValidator_OneChecked_IsValid', () => {
    const group = aChoiceGroup(false, true);

    expect(group.errors).toBeNull();
  });
});
