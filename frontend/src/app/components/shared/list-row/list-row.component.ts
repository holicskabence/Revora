import { Component, input } from '@angular/core';
import { AvatarComponent, AvatarShape } from '../avatar/avatar.component';

@Component({
  selector: 'app-list-row',
  imports: [AvatarComponent],
  template: `
    <app-avatar size="sm" [shape]="avatarShape()" [name]="name()" />
    <div class="text">
      <span class="name">{{ name() }}</span>
      @if (meta()) {
        <span class="meta">{{ meta() }}</span>
      }
    </div>
    <div class="trailing">
      <ng-content />
    </div>
  `,
  styleUrl: './list-row.component.css',
})
export class ListRowComponent {
  readonly name = input.required<string>();
  readonly meta = input<string | null>(null);
  readonly avatarShape = input<AvatarShape>('circle');
}
