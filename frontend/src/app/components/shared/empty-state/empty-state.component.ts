import { Component, input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  template: `
    <p class="heading">{{ heading() }}</p>
    <p class="message">{{ message() }}</p>
    <ng-content />
  `,
  styleUrl: './empty-state.component.css',
})
export class EmptyStateComponent {
  readonly heading = input.required<string>();
  readonly message = input.required<string>();
}
