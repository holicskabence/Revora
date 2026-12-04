import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CreateCustomerRequest } from '../../../models/customer';
import { SubscriptionPlan } from '../../../models/plan';
import { BillingInterval } from '../../../models/subscription';
import { uniqueValueValidator } from '../../../utils/unique-value-validator';

const MAX_NAME_LENGTH = 120;
const MAX_PHONE_LENGTH = 40;
const MAX_CITY_LENGTH = 80;
const MAX_POSTAL_CODE_LENGTH = 20;
const MAX_TAX_ID_LENGTH = 40;
const MAX_NOTES_LENGTH = 1000;
const MIN_SEATS = 1;
const WHOLE_NUMBER = /^\d+$/;

export type CustomerForm = ReturnType<typeof createCustomerForm>;
export type CustomerFormValue = ReturnType<CustomerForm['getRawValue']>;

export function createCustomerForm(takenEmails: () => ReadonlySet<string>) {
  return new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.maxLength(MAX_NAME_LENGTH)] }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email, uniqueValueValidator(takenEmails)],
    }),
    taxId: optionalText(MAX_TAX_ID_LENGTH),
    contactName: optionalText(MAX_NAME_LENGTH),
    phone: optionalText(MAX_PHONE_LENGTH),
    street: optionalText(MAX_NAME_LENGTH),
    postalCode: optionalText(MAX_POSTAL_CODE_LENGTH),
    city: optionalText(MAX_CITY_LENGTH),
    country: optionalText(MAX_CITY_LENGTH),
    plan: new FormControl<SubscriptionPlan>('growth', { nonNullable: true }),
    interval: new FormControl<BillingInterval>('monthly', { nonNullable: true }),
    seats: new FormControl<number | null>(MIN_SEATS, [Validators.required, Validators.min(MIN_SEATS), Validators.pattern(WHOLE_NUMBER)]),
    notes: optionalText(MAX_NOTES_LENGTH),
  });
}

export function toCreateCustomerRequest(value: CustomerFormValue): CreateCustomerRequest {
  return {
    name: value.name.trim(),
    email: value.email.trim().toLowerCase(),
    billing: {
      contactName: value.contactName.trim(),
      phone: value.phone.trim(),
      street: value.street.trim(),
      city: value.city.trim(),
      postalCode: value.postalCode.trim(),
      country: value.country.trim(),
      taxId: value.taxId.trim(),
    },
    plan: value.plan,
    interval: value.interval,
    seats: value.seats ?? MIN_SEATS,
    notes: value.notes.trim(),
  };
}

function optionalText(maxLength: number): FormControl<string> {
  return new FormControl('', { nonNullable: true, validators: [Validators.maxLength(maxLength)] });
}
