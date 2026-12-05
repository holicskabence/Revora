import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';
import {
  DATE_FORMATS,
  DATE_FORMAT_PATTERNS,
  DateFormat,
  START_PAGES,
  StartPage,
  TIME_ZONES,
  TimeZone,
  WEEK_STARTS,
  WeekStart,
} from '../../../models/user';
import { SessionStoreService } from '../../../services/session-store.service';
import { TODAY } from '../../../utils/today';
import { ButtonComponent } from '../../shared/button/button.component';
import { FieldComponent } from '../../shared/field/field.component';
import { SelectComponent } from '../../shared/select/select.component';

@Component({
  selector: 'app-preferences-form',
  imports: [DatePipe, ReactiveFormsModule, TranslatePipe, ButtonComponent, FieldComponent, SelectComponent],
  templateUrl: './preferences-form.component.html',
  styleUrl: '../settings-tab.css',
})
export class PreferencesFormComponent {
  private readonly sessionStore = inject(SessionStoreService);

  protected readonly today = inject(TODAY);
  protected readonly startPages = START_PAGES;
  protected readonly timeZones = TIME_ZONES;
  protected readonly dateFormats = DATE_FORMATS;
  protected readonly dateFormatPatterns = DATE_FORMAT_PATTERNS;
  protected readonly weekStarts = WEEK_STARTS;
  protected readonly saving = signal(false);
  protected readonly saved = signal(false);
  protected readonly form = new FormGroup({
    startPage: new FormControl<StartPage>(this.sessionStore.preferences().startPage, { nonNullable: true }),
    timeZone: new FormControl<TimeZone>(this.sessionStore.preferences().timeZone, { nonNullable: true }),
    dateFormat: new FormControl<DateFormat>(this.sessionStore.preferences().dateFormat, { nonNullable: true }),
    weekStart: new FormControl<WeekStart>(this.sessionStore.preferences().weekStart, { nonNullable: true }),
  });

  protected timeZoneLabel(zone: TimeZone): string {
    return zone.replace('_', ' ');
  }

  protected markEdited(): void {
    this.saved.set(false);
  }

  protected async save(): Promise<void> {
    this.saving.set(true);
    try {
      await this.sessionStore.updatePreferences(this.form.getRawValue());
      this.form.markAsPristine();
      this.saved.set(true);
    } finally {
      this.saving.set(false);
    }
  }
}
