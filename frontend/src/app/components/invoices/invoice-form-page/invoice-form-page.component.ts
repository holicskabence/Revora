import { formatDate } from '@angular/common';
import { Component, LOCALE_ID, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { NewInvoiceStatus } from '../../../models/invoice';
import { InvoiceStoreService } from '../../../services/invoice-store.service';
import { dateNotBeforeValidator } from '../../../utils/date-validators';
import { firstErrorKey } from '../../../utils/form-errors';
import { ButtonComponent } from '../../shared/button/button.component';
import { FieldComponent } from '../../shared/field/field.component';
import { InputComponent } from '../../shared/input/input.component';
import { PageHeaderComponent } from '../../shared/page-header/page-header.component';
import { PanelComponent } from '../../shared/panel/panel.component';

const ISO_DATE_FORMAT = 'yyyy-MM-dd';
const PAYMENT_TERM_DAYS = 14;
const MAX_NAME_LENGTH = 120;
const MIN_AMOUNT = 0.01;

type InvoiceFormField = 'customerName' | 'customerEmail' | 'amount' | 'issuedOn' | 'dueOn';

@Component({
  selector: 'app-invoice-form-page',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    TranslatePipe,
    ButtonComponent,
    FieldComponent,
    InputComponent,
    PageHeaderComponent,
    PanelComponent,
  ],
  templateUrl: './invoice-form-page.component.html',
  styleUrl: './invoice-form-page.component.css',
})
export class InvoiceFormPageComponent {
  private readonly invoiceStore = inject(InvoiceStoreService);
  private readonly router = inject(Router);
  private readonly locale = inject(LOCALE_ID);

  protected readonly saving = signal(false);
  protected readonly submitted = signal(false);
  protected readonly form = new FormGroup(
    {
      customerName: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.maxLength(MAX_NAME_LENGTH)] }),
      customerEmail: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
      amount: new FormControl<number | null>(null, { validators: [Validators.required, Validators.min(MIN_AMOUNT)] }),
      issuedOn: new FormControl(this.isoDate(0), { nonNullable: true, validators: [Validators.required] }),
      dueOn: new FormControl(this.isoDate(PAYMENT_TERM_DAYS), { nonNullable: true, validators: [Validators.required] }),
    },
    { validators: dateNotBeforeValidator('issuedOn', 'dueOn') },
  );

  protected errorKey(field: InvoiceFormField): string | null {
    const control = this.form.controls[field];
    if (!control.touched && !this.submitted()) {
      return null;
    }
    const controlError = firstErrorKey(control, `invoices.form.errors.${field}`);
    if (controlError) {
      return controlError;
    }
    return field === 'dueOn' && this.form.hasError('dateBefore') ? 'invoices.form.errors.dueOn.dateBefore' : null;
  }

  protected async save(status: NewInvoiceStatus): Promise<void> {
    this.submitted.set(true);
    const { amount, ...values } = this.form.getRawValue();
    if (this.form.invalid || amount === null) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    try {
      await this.invoiceStore.create({
        ...values,
        customerName: values.customerName.trim(),
        customerEmail: values.customerEmail.trim().toLowerCase(),
        amount,
        status,
      });
      await this.router.navigateByUrl('/invoices');
    } finally {
      this.saving.set(false);
    }
  }

  private isoDate(daysFromToday: number): string {
    const date = new Date();
    date.setDate(date.getDate() + daysFromToday);
    return formatDate(date, ISO_DATE_FORMAT, this.locale);
  }
}
