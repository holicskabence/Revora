import { Component, ViewEncapsulation, input } from '@angular/core';

export const SELECT_SIZES = ['sm', 'md'] as const;
export type SelectSize = (typeof SELECT_SIZES)[number];

@Component({
  selector: 'select[appSelect]',
  template: '<ng-content />',
  styleUrl: './select.component.css',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'app-select touch-target',
    '[class]': '"size-" + size()',
  },
})
export class SelectComponent {
  readonly size = input<SelectSize>('md');
}
