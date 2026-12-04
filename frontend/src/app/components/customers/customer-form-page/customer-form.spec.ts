import { createCustomerForm, toCreateCustomerRequest } from './customer-form';

const TAKEN = new Set(['billing@northwind.dev']);

function aFilledForm() {
  const form = createCustomerForm(() => TAKEN);
  form.patchValue({ name: ' Saltmarsh Coffee ', email: 'Hello@Saltmarsh.coffee', city: ' Dublin ', seats: 4 });
  return form;
}

describe('createCustomerForm', () => {
  it('createCustomerForm_NameAndEmail_IsValid', () => {
    const form = aFilledForm();

    expect(form.valid).toBe(true);
  });

  it('createCustomerForm_EmailOfAnotherCustomer_ReportsTaken', () => {
    const form = aFilledForm();

    form.controls.email.setValue('billing@northwind.dev');

    expect(form.controls.email.hasError('taken')).toBe(true);
  });

  it('createCustomerForm_FractionalSeats_IsInvalid', () => {
    const form = aFilledForm();

    form.controls.seats.setValue(2.5);

    expect(form.controls.seats.hasError('pattern')).toBe(true);
  });
});

describe('toCreateCustomerRequest', () => {
  it('toCreateCustomerRequest_FilledForm_TrimsTextAndLowercasesEmail', () => {
    const request = toCreateCustomerRequest(aFilledForm().getRawValue());

    expect(request.name).toBe('Saltmarsh Coffee');
    expect(request.email).toBe('hello@saltmarsh.coffee');
    expect(request.billing.city).toBe('Dublin');
    expect(request.seats).toBe(4);
  });
});
