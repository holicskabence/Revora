import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';
import { RelativeDayPipe } from '../../../pipes/relative-day.pipe';
import { SessionStoreService } from '../../../services/session-store.service';
import { firstErrorKey } from '../../../utils/form-errors';
import { injectInvalidFieldFocus } from '../../../utils/invalid-field-focus';
import { BadgeComponent } from '../../shared/badge/badge.component';
import { ButtonComponent } from '../../shared/button/button.component';
import { CheckboxComponent } from '../../shared/checkbox/checkbox.component';
import { FieldComponent } from '../../shared/field/field.component';
import { InputComponent } from '../../shared/input/input.component';
import { PanelComponent } from '../../shared/panel/panel.component';
import { MIN_PASSWORD_LENGTH, PasswordFormValue, createPasswordForm, toChangePasswordRequest } from './password-form';

type PasswordField = keyof PasswordFormValue;

const ERRORS_KEY = 'settings.security.password.errors';

@Component({
  selector: 'app-security-settings',
  imports: [
    ReactiveFormsModule,
    RelativeDayPipe,
    TranslatePipe,
    BadgeComponent,
    ButtonComponent,
    CheckboxComponent,
    FieldComponent,
    InputComponent,
    PanelComponent,
  ],
  templateUrl: './security-settings.component.html',
  styleUrls: ['../../shared/page-layout.css', '../../shared/choice-list.css', '../settings-tab.css', './security-settings.component.css'],
})
export class SecuritySettingsComponent {
  private readonly focusFirstInvalidField = injectInvalidFieldFocus();

  protected readonly sessionStore = inject(SessionStoreService);
  protected readonly minPasswordLength = MIN_PASSWORD_LENGTH;
  protected readonly form = createPasswordForm();
  protected readonly saving = signal(false);
  protected readonly saved = signal(false);
  protected readonly submitted = signal(false);

  protected errorKey(field: PasswordField): string | null {
    const control = this.form.controls[field];
    if (!control.touched && !this.submitted()) {
      return null;
    }
    return firstErrorKey(control, `${ERRORS_KEY}.${field}`) ?? this.formErrorKey(field);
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
      await this.sessionStore.changePassword(toChangePasswordRequest(this.form.getRawValue()));
      this.form.reset();
      this.submitted.set(false);
      this.saved.set(true);
    } finally {
      this.saving.set(false);
    }
  }

  private formErrorKey(field: PasswordField): string | null {
    if (field === 'confirmPassword' && this.form.hasError('mismatch')) {
      return `${ERRORS_KEY}.mismatch`;
    }
    if (field === 'newPassword' && this.form.hasError('unchanged')) {
      return `${ERRORS_KEY}.unchanged`;
    }
    return null;
  }
}
