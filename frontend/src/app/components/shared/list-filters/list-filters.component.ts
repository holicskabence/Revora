import { Component, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';
import { FilterOption } from '../../../models/filter-option';
import { FieldComponent } from '../field/field.component';
import { InputComponent } from '../input/input.component';
import { SelectComponent } from '../select/select.component';

@Component({
  selector: 'app-list-filters',
  imports: [FormsModule, TranslatePipe, FieldComponent, InputComponent, SelectComponent],
  template: `
    <app-field [controlId]="idPrefix() + '-search'" [label]="searchLabel()">
      <input appInput type="search" [id]="idPrefix() + '-search'" [placeholder]="searchExample()" [(ngModel)]="query" />
    </app-field>
    <app-field [controlId]="idPrefix() + '-filter'" [label]="filterLabel()">
      <select appSelect [id]="idPrefix() + '-filter'" [(ngModel)]="filter">
        @for (option of options(); track option.value) {
          <option [ngValue]="option.value">{{ option.labelKey | translate: { count: option.count } }}</option>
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
  readonly query = model.required<string>();
  readonly filter = model.required<T>();
}
