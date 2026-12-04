import { Component, computed, input } from '@angular/core';
import { getInitials } from '../../../utils/initials';

@Component({
  selector: 'app-company-mark',
  template: `
    @if (logoUrl(); as url) {
      <img [src]="url" alt="" />
    } @else {
      {{ initials() }}
    }
  `,
  styleUrl: './company-mark.component.css',
  host: {
    'aria-hidden': 'true',
    '[class.has-logo]': 'logoUrl() !== null',
  },
})
export class CompanyMarkComponent {
  readonly name = input.required<string>();
  readonly logoUrl = input<string | null>(null);

  protected readonly initials = computed(() => getInitials(this.name()));
}
