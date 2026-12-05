import { Component, input } from '@angular/core';
import { BadgeTone } from '../badge/badge.component';

@Component({
  selector: 'app-status-dot',
  template: '',
  styleUrl: './status-dot.component.css',
  host: {
    'aria-hidden': 'true',
    '[class]': '"tone-" + tone()',
  },
})
export class StatusDotComponent {
  readonly tone = input<BadgeTone>('neutral');
}
