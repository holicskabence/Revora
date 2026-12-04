import { FormControl, FormGroup, ValidatorFn, Validators } from '@angular/forms';
import { CompanyProfile, UpdateCompanyRequest } from '../../../models/user';

const MAX_TEXT_LENGTH = 120;
const MAX_CODE_LENGTH = 40;

export type CompanyForm = ReturnType<typeof createCompanyForm>;
export type CompanyFormValue = ReturnType<CompanyForm['getRawValue']>;

export function createCompanyForm(company: CompanyProfile) {
  const textControl = (value: string, ...validators: ValidatorFn[]) => new FormControl(value, { nonNullable: true, validators });
  return new FormGroup({
    name: textControl(company.name, Validators.required, Validators.maxLength(MAX_TEXT_LENGTH)),
    email: textControl(company.email, Validators.required, Validators.email),
    street: textControl(company.street, Validators.required, Validators.maxLength(MAX_TEXT_LENGTH)),
    postalCode: textControl(company.postalCode, Validators.required, Validators.maxLength(MAX_CODE_LENGTH)),
    city: textControl(company.city, Validators.required, Validators.maxLength(MAX_TEXT_LENGTH)),
    country: textControl(company.country, Validators.required, Validators.maxLength(MAX_TEXT_LENGTH)),
    taxId: textControl(company.taxId, Validators.maxLength(MAX_CODE_LENGTH)),
    bankAccount: textControl(company.bankAccount, Validators.maxLength(MAX_CODE_LENGTH)),
  });
}

export function toUpdateCompanyRequest(value: CompanyFormValue): UpdateCompanyRequest {
  return {
    name: value.name.trim(),
    email: value.email.trim().toLowerCase(),
    street: value.street.trim(),
    postalCode: value.postalCode.trim(),
    city: value.city.trim(),
    country: value.country.trim(),
    taxId: value.taxId.trim(),
    bankAccount: value.bankAccount.trim(),
  };
}
