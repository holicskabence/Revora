import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { ButtonComponent } from '../shared/button/button.component';
import { EmptyStateComponent } from '../shared/empty-state/empty-state.component';
import { PanelComponent } from '../shared/panel/panel.component';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink, TranslatePipe, ButtonComponent, EmptyStateComponent, PanelComponent],
  template: `
    <app-panel>
      <app-empty-state [heading]="'notFound.heading' | translate" [message]="'notFound.message' | translate">
        <a appButton variant="primary" routerLink="/dashboard">{{ 'notFound.action' | translate }}</a>
      </app-empty-state>
    </app-panel>
  `,
})
export class NotFoundComponent {}
