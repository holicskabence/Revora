import { Component, input } from '@angular/core';

export const CHECKBOX_APPEARANCES = ['checkbox', 'switch'] as const;
export type CheckboxAppearance = (typeof CHECKBOX_APPEARANCES)[number];

@Component({
  selector: 'input[type=checkbox][appCheckbox]',
  template: '',
  styleUrl: './checkbox.component.css',
  host: {
    class: 'touch-target',
    '[class.switch]': 'appearance() === "switch"',
    '[attr.role]': 'appearance() === "switch" ? "switch" : null',
  },
})
export class CheckboxComponent {
  readonly appearance = input<CheckboxAppearance>('checkbox');
}
