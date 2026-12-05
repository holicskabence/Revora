import { Component, input } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';
import { INVOICE_PAYMENT_OPTIONS } from '../../../models/invoice';
import { PaymentOptionsForm } from '../../../utils/payment-options-form';
import { CheckboxComponent } from '../../shared/checkbox/checkbox.component';

@Component({
  selector: 'app-payment-options-fieldset',
  imports: [ReactiveFormsModule, TranslatePipe, CheckboxComponent],
  template: `
    <fieldset class="choices" [formGroup]="group()" [attr.aria-describedby]="error() ? errorId() : null">
      <legend class="choices-legend">{{ 'invoices.editor.payment.methods' | translate }}</legend>
      @for (option of options; track option) {
        <label class="choice">
          <input appCheckbox type="checkbox" [formControlName]="option" [attr.aria-invalid]="error() ? true : null" />
          <span class="choice-text">
            <span class="choice-label">{{ 'invoices.paymentOption.' + option | translate }}</span>
            <span class="choice-hint">{{ 'invoices.editor.payment.hint.' + option | translate }}</span>
          </span>
        </label>
      }
      @if (error(); as errorKey) {
        <p class="error" role="alert" [id]="errorId()">{{ errorKey | translate }}</p>
      }
    </fieldset>
  `,
  styleUrls: ['../../shared/choice-list.css', './payment-options-fieldset.component.css'],
})
export class PaymentOptionsFieldsetComponent {
  readonly group = input.required<PaymentOptionsForm>();
  readonly errorId = input.required<string>();
  readonly error = input<string | null>(null);

  protected readonly options = INVOICE_PAYMENT_OPTIONS;
}
