import { Component, computed, input } from '@angular/core';
import { getInitials } from '../../../utils/initials';

export const AVATAR_SIZES = ['sm', 'md'] as const;
export type AvatarSize = (typeof AVATAR_SIZES)[number];

@Component({
  selector: 'app-avatar',
  template: `
    @if (imageUrl(); as url) {
      <img [src]="url" alt="" />
    } @else {
      {{ initials() }}
    }
  `,
  styleUrl: './avatar.component.css',
  host: {
    'aria-hidden': 'true',
    '[class]': '"size-" + size()',
  },
})
export class AvatarComponent {
  readonly name = input.required<string>();
  readonly imageUrl = input<string>();
  readonly size = input<AvatarSize>('md');

  protected readonly initials = computed(() => getInitials(this.name()));
}
