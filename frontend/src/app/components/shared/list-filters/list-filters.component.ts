import { Component, computed, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';
import { FilterOption } from '../../../models/filter-option';
import { BadgeTone } from '../badge/badge.component';
import { FieldComponent } from '../field/field.component';
import { InputComponent } from '../input/input.component';
import { SelectComponent } from '../select/select.component';
import { StatusDotComponent } from '../status-dot/status-dot.component';

@Component({
  selector: 'app-list-filters',
  imports: [FormsModule, TranslatePipe, FieldComponent, InputComponent, SelectComponent, StatusDotComponent],
  template: `
    <app-field [controlId]="idPrefix() + '-search'" [label]="searchLabel()">
      <input appInput type="search" [id]="idPrefix() + '-search'" [placeholder]="searchExample()" [(ngModel)]="query" />
    </app-field>
    <app-field [controlId]="idPrefix() + '-filter'" [label]="filterLabel()">
      <select appSelect [id]="idPrefix() + '-filter'" [(ngModel)]="filter">
        <button>
          @if (selectedOption(); as selected) {
            @if (tones()[selected.value]; as tone) {
              <app-status-dot [tone]="tone" />
            }
            {{ selected.labelKey | translate: { count: selected.count } }}
          }
        </button>
        @for (option of options(); track option.value) {
          <option [ngValue]="option.value">
            @if (tones()[option.value]; as tone) {
              <app-status-dot [tone]="tone" />
            }
            {{ option.labelKey | translate: { count: option.count } }}
          </option>
        }
      </select>
    </app-field>
  `,
  styleUrl: './list-filters.component.css',
})
export class ListFiltersComponent<T extends string> {
  readonly idPrefix = input.required<string>();
  readonly searchLabel = input.required<string>();
  readonly searchExample = input.required<string>();
  readonly filterLabel = input.required<string>();
  readonly options = input.required<readonly FilterOption<T>[]>();
  readonly tones = input<Partial<Readonly<Record<T, BadgeTone>>>>({});
  readonly query = model.required<string>();
  readonly filter = model.required<T>();

  protected readonly selectedOption = computed(() => this.options().find(option => option.value === this.filter()));
}
