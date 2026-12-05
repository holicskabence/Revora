import { createPaymentOptionsForm, selectedPaymentOptions } from './payment-options-form';

describe('createPaymentOptionsForm', () => {
  it('createPaymentOptionsForm_CardSelected_ChecksOnlyCard', () => {
    const form = createPaymentOptionsForm(['card']);

    expect(form.getRawValue()).toEqual({ card: true, bankTransfer: false, directDebit: false });
  });

  it('createPaymentOptionsForm_NothingSelected_IsInvalid', () => {
    const form = createPaymentOptionsForm([]);

    expect(form.hasError('required')).toBe(true);
  });
});

describe('selectedPaymentOptions', () => {
  it('selectedPaymentOptions_TwoChecked_ReturnsThemInCatalogOrder', () => {
    const options = selectedPaymentOptions({ card: false, bankTransfer: true, directDebit: true });

    expect(options).toEqual(['bankTransfer', 'directDebit']);
  });
});
