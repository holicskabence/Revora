import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ReactiveFormsModule } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';
import { map, startWith } from 'rxjs';
import { FIXED_PAYMENT_TERMS } from '../../../models/invoice';
import { SessionStoreService } from '../../../services/session-store.service';
import { WorkspaceStoreService } from '../../../services/workspace-store.service';
import { visibleErrorKey } from '../../../utils/form-errors';
import { injectInvalidFieldFocus } from '../../../utils/invalid-field-focus';
import { nextInvoiceNumber } from '../../../utils/invoice-number';
import { PaymentOptionsFieldsetComponent } from '../../invoices/payment-options-fieldset/payment-options-fieldset.component';
import { ButtonComponent } from '../../shared/button/button.component';
import { CheckboxComponent } from '../../shared/checkbox/checkbox.component';
import { FieldComponent } from '../../shared/field/field.component';
import { InputComponent } from '../../shared/input/input.component';
import { PanelComponent } from '../../shared/panel/panel.component';
import { SelectComponent } from '../../shared/select/select.component';
import { BillingSummaryComponent } from '../billing-summary/billing-summary.component';
import { InvoiceDefaultsFormValue, createInvoiceDefaultsForm, toInvoiceDefaults } from './invoice-defaults-form';

type InvoiceDefaultsField = Exclude<keyof InvoiceDefaultsFormValue, 'paymentOptions' | 'remindersEnabled' | 'paymentTerm'>;

@Component({
  selector: 'app-billing-settings',
  imports: [
    ReactiveFormsModule,
    TranslatePipe,
    BillingSummaryComponent,
    ButtonComponent,
    CheckboxComponent,
    FieldComponent,
    InputComponent,
    PanelComponent,
    PaymentOptionsFieldsetComponent,
    SelectComponent,
  ],
  templateUrl: './billing-settings.component.html',
  styleUrls: ['../../shared/page-layout.css', '../../shared/choice-list.css', '../settings-tab.css', './billing-settings.component.css'],
})
export class BillingSettingsComponent implements OnInit {
  private readonly focusFirstInvalidField = injectInvalidFieldFocus();
  private readonly workspaceStore = inject(WorkspaceStoreService);

  protected readonly sessionStore = inject(SessionStoreService);
  protected readonly paymentTerms = FIXED_PAYMENT_TERMS;
  protected readonly form = createInvoiceDefaultsForm(this.sessionStore.invoiceDefaults());
  protected readonly saving = signal(false);
  protected readonly saved = signal(false);
  protected readonly submitted = signal(false);
  protected readonly billing = computed(() => (this.workspaceStore.status() === 'loaded' ? this.workspaceStore.billing() : null));
  protected readonly numberExample = toSignal(
    this.form.controls.numberPrefix.valueChanges.pipe(
      startWith(this.form.controls.numberPrefix.value),
      map(prefix => nextInvoiceNumber(prefix.trim(), [])),
    ),
    { requireSync: true },
  );

  ngOnInit(): void {
    if (this.workspaceStore.status() === 'idle') {
      void this.workspaceStore.load();
    }
  }

  protected errorKey(field: InvoiceDefaultsField): string | null {
    return visibleErrorKey(this.form.controls[field], `settings.invoiceDefaults.errors.${field}`, this.submitted());
  }

  protected paymentOptionsError(): string | null {
    return visibleErrorKey(this.form.controls.paymentOptions, 'invoices.editor.errors.paymentOptions', this.submitted());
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
      await this.sessionStore.updateInvoiceDefaults(toInvoiceDefaults(this.form.getRawValue()));
      this.form.markAsPristine();
      this.saved.set(true);
    } finally {
      this.saving.set(false);
    }
  }
}
