import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';
import { SessionStoreService } from '../../../services/session-store.service';
import { firstErrorKey } from '../../../utils/form-errors';
import { ButtonComponent } from '../../shared/button/button.component';
import { FieldComponent } from '../../shared/field/field.component';
import { InputComponent } from '../../shared/input/input.component';

const MAX_TEXT_LENGTH = 120;
const PHONE_PATTERN = /^\+?[0-9 ()-]{6,20}$/;

type ProfileFormField = 'fullName' | 'email' | 'jobTitle' | 'phone' | 'location';

@Component({
  selector: 'app-profile-form',
  imports: [ReactiveFormsModule, TranslatePipe, ButtonComponent, FieldComponent, InputComponent],
  templateUrl: './profile-form.component.html',
  styleUrls: ['../settings-tab.css', './profile-form.component.css'],
})
export class ProfileFormComponent {
  private readonly sessionStore = inject(SessionStoreService);

  protected readonly role = this.sessionStore.currentUser().role;
  protected readonly saving = signal(false);
  protected readonly saved = signal(false);
  protected readonly submitted = signal(false);
  protected readonly form = new FormGroup({
    fullName: new FormControl(this.sessionStore.currentUser().fullName, {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(MAX_TEXT_LENGTH)],
    }),
    email: new FormControl(this.sessionStore.currentUser().email, {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    jobTitle: new FormControl(this.sessionStore.currentUser().jobTitle, {
      nonNullable: true,
      validators: [Validators.maxLength(MAX_TEXT_LENGTH)],
    }),
    phone: new FormControl(this.sessionStore.currentUser().phone, {
      nonNullable: true,
      validators: [Validators.pattern(PHONE_PATTERN)],
    }),
    location: new FormControl(this.sessionStore.currentUser().location, {
      nonNullable: true,
      validators: [Validators.maxLength(MAX_TEXT_LENGTH)],
    }),
  });

  protected errorKey(field: ProfileFormField): string | null {
    const control = this.form.controls[field];
    return control.touched || this.submitted() ? firstErrorKey(control, `settings.profile.errors.${field}`) : null;
  }

  protected markEdited(): void {
    this.saved.set(false);
  }

  protected async save(): Promise<void> {
    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const values = this.form.getRawValue();
    this.saving.set(true);
    try {
      await this.sessionStore.updateProfile({
        fullName: values.fullName.trim(),
        email: values.email.trim().toLowerCase(),
        jobTitle: values.jobTitle.trim(),
        phone: values.phone.trim(),
        location: values.location.trim(),
      });
      this.form.markAsPristine();
      this.saved.set(true);
    } finally {
      this.saving.set(false);
    }
  }
}
