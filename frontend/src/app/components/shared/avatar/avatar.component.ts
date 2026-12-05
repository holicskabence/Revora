import { Component, computed, input } from '@angular/core';
import { getInitials } from '../../../utils/initials';

export const AVATAR_SIZES = ['sm', 'md', 'lg'] as const;
export type AvatarSize = (typeof AVATAR_SIZES)[number];

export const AVATAR_SHAPES = ['circle', 'square'] as const;
export type AvatarShape = (typeof AVATAR_SHAPES)[number];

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
    '[class]': '"size-" + size() + " shape-" + shape()',
  },
})
export class AvatarComponent {
  readonly name = input.required<string>();
  readonly imageUrl = input<string | null>(null);
  readonly size = input<AvatarSize>('md');
  readonly shape = input<AvatarShape>('circle');

  protected readonly initials = computed(() => getInitials(this.name()));
}
