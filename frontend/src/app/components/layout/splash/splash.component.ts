import { Component, output } from '@angular/core';
import { APP_NAME } from '../../../models/app-name';
import { BrandMarkComponent } from '../brand-mark/brand-mark.component';

@Component({
  selector: 'app-splash',
  imports: [BrandMarkComponent],
  template: `
    <app-brand-mark class="mark" drawIn />
    <span class="name">
      <span class="visually-hidden">{{ appName }}</span>
      @for (letter of letters; track $index; let last = $last) {
        <span class="letter" aria-hidden="true" [style.--letter-index]="$index" (animationend)="last && played.emit()">{{ letter }}</span>
      }
    </span>
  `,
  styleUrl: './splash.component.css',
})
export class SplashComponent {
  readonly played = output();

  protected readonly appName = APP_NAME;
  protected readonly letters = [...APP_NAME];
}
