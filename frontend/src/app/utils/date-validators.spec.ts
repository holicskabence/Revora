import { FormControl, FormGroup } from '@angular/forms';
import { dateNotBeforeValidator } from './date-validators';

function aDateGroup(issuedOn: string, dueOn: string): FormGroup {
  return new FormGroup(
    { issuedOn: new FormControl(issuedOn), dueOn: new FormControl(dueOn) },
    { validators: dateNotBeforeValidator('issuedOn', 'dueOn') },
  );
}

describe('dateNotBeforeValidator', () => {
  it('dateNotBeforeValidator_LaterDateBefore_ReturnsDateBeforeError', () => {
    const group = aDateGroup('2026-12-10', '2026-12-01');

    expect(group.errors).toEqual({ dateBefore: true });
  });

  it('dateNotBeforeValidator_SameDay_IsValid', () => {
    const group = aDateGroup('2026-12-10', '2026-12-10');

    expect(group.errors).toBeNull();
  });

  it('dateNotBeforeValidator_MissingDate_LeavesItToRequired', () => {
    const group = aDateGroup('2026-12-10', '');

    expect(group.errors).toBeNull();
  });
});
