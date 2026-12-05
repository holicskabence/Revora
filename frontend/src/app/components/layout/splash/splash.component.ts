import { Component, output } from '@angular/core';
import { BrandMarkComponent } from '../brand-mark/brand-mark.component';

@Component({
  selector: 'app-splash',
  imports: [BrandMarkComponent],
  template: `
    <app-brand-mark class="mark" drawIn />
    <span class="name" (animationend)="played.emit()">Revora</span>
  `,
  styleUrl: './splash.component.css',
})
export class SplashComponent {
  readonly played = output();
}
