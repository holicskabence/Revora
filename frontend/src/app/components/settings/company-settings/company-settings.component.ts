import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ReactiveFormsModule } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';
import { map, startWith } from 'rxjs';
import { SessionStoreService } from '../../../services/session-store.service';
import { visibleErrorKey } from '../../../utils/form-errors';
import { injectInvalidFieldFocus } from '../../../utils/invalid-field-focus';
import { CompanyMarkComponent } from '../../invoices/company-mark/company-mark.component';
import { ButtonComponent } from '../../shared/button/button.component';
import { FieldComponent } from '../../shared/field/field.component';
import { ImageUploadComponent } from '../../shared/image-upload/image-upload.component';
import { InputComponent } from '../../shared/input/input.component';
import { PanelComponent } from '../../shared/panel/panel.component';
import { CompanyFormValue, createCompanyForm, toUpdateCompanyRequest } from './company-form';

type CompanyField = keyof CompanyFormValue;

interface TextField {
  readonly name: CompanyField;
  readonly type: 'text' | 'email';
  readonly autocomplete: string;
  readonly wide?: boolean;
  readonly hasHint?: boolean;
}

const COMPANY_FIELDS: readonly TextField[] = [
  { name: 'name', type: 'text', autocomplete: 'organization', wide: true },
  { name: 'email', type: 'email', autocomplete: 'email', hasHint: true },
  { name: 'taxId', type: 'text', autocomplete: 'off' },
  { name: 'street', type: 'text', autocomplete: 'street-address', wide: true },
  { name: 'postalCode', type: 'text', autocomplete: 'postal-code' },
  { name: 'city', type: 'text', autocomplete: 'address-level2' },
  { name: 'country', type: 'text', autocomplete: 'country-name' },
  { name: 'bankAccount', type: 'text', autocomplete: 'off', hasHint: true },
];

@Component({
  selector: 'app-company-settings',
  imports: [
    ReactiveFormsModule,
    TranslatePipe,
    ButtonComponent,
    CompanyMarkComponent,
    FieldComponent,
    ImageUploadComponent,
    InputComponent,
    PanelComponent,
  ],
  templateUrl: './company-settings.component.html',
  styleUrls: ['../../shared/page-layout.css', '../settings-tab.css', './company-settings.component.css'],
})
export class CompanySettingsComponent {
  private readonly focusFirstInvalidField = injectInvalidFieldFocus();

  protected readonly sessionStore = inject(SessionStoreService);
  protected readonly fields = COMPANY_FIELDS;
  protected readonly form = createCompanyForm(this.sessionStore.company());
  protected readonly saving = signal(false);
  protected readonly saved = signal(false);
  protected readonly submitted = signal(false);
  protected readonly preview = toSignal(
    this.form.valueChanges.pipe(
      startWith(null),
      map(() => toUpdateCompanyRequest(this.form.getRawValue())),
    ),
    { requireSync: true },
  );

  protected errorKey(field: CompanyField): string | null {
    return visibleErrorKey(this.form.controls[field], `settings.company.errors.${field}`, this.submitted());
  }

  protected markEdited(): void {
    this.saved.set(false);
  }

  protected async save(): Promise<void> {
    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.focusFirstInvalidField();
      return;
    }
    this.saving.set(true);
    try {
      await this.sessionStore.updateCompany(toUpdateCompanyRequest(this.form.getRawValue()));
      this.form.markAsPristine();
      this.saved.set(true);
    } finally {
      this.saving.set(false);
    }
  }
}
