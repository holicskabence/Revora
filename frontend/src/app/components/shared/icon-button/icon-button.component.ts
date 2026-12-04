import { Component, input } from '@angular/core';

export const ICON_BUTTON_VARIANTS = ['secondary', 'surface', 'ghost'] as const;
export type IconButtonVariant = (typeof ICON_BUTTON_VARIANTS)[number];

@Component({
  selector: 'button[appIconButton], a[appIconButton]',
  template: '<ng-content />',
  styleUrl: './icon-button.component.css',
  host: {
    class: 'touch-target',
    '[class]': '"variant-" + variant()',
    '[attr.aria-label]': 'label()',
    '[attr.title]': 'label()',
  },
})
export class IconButtonComponent {
  readonly label = input.required<string>();
  readonly variant = input<IconButtonVariant>('secondary');
}
