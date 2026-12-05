import { CompanyProfile } from '../../../models/user';
import { createCompanyForm, toUpdateCompanyRequest } from './company-form';

function aCompany(overrides: Partial<CompanyProfile> = {}): CompanyProfile {
  return {
    name: 'Revora Labs Ltd.',
    email: 'billing@revora.io',
    street: 'Bécsi út 96/B',
    city: 'Budapest',
    postalCode: '1034',
    country: 'Hungary',
    taxId: 'HU28461937',
    bankAccount: 'HU42 1177 3016 1111 1018 0000 0000',
    logoUrl: null,
    ...overrides,
  };
}

describe('createCompanyForm', () => {
  it('createCompanyForm_CompleteProfile_IsValid', () => {
    const form = createCompanyForm(aCompany());

    expect(form.valid).toBe(true);
  });

  it('createCompanyForm_NoCity_IsInvalid', () => {
    const form = createCompanyForm(aCompany({ city: '' }));

    expect(form.controls.city.hasError('required')).toBe(true);
  });

  it('createCompanyForm_NoTaxId_IsValid', () => {
    const form = createCompanyForm(aCompany({ taxId: '' }));

    expect(form.valid).toBe(true);
  });
});

describe('toUpdateCompanyRequest', () => {
  it('toUpdateCompanyRequest_PaddedValues_TrimsThemAndLowercasesTheEmail', () => {
    const form = createCompanyForm(aCompany({ name: '  Revora Labs  ', email: ' Billing@Revora.IO ' }));

    const request = toUpdateCompanyRequest(form.getRawValue());

    expect(request.name).toBe('Revora Labs');
    expect(request.email).toBe('billing@revora.io');
  });
});
