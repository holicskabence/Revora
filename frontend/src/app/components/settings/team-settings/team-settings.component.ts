import { DatePipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { INVITE_ROLES } from '../../../models/workspace';
import { RelativeDayPipe } from '../../../pipes/relative-day.pipe';
import { SessionStoreService } from '../../../services/session-store.service';
import { WorkspaceStoreService } from '../../../services/workspace-store.service';
import { visibleErrorKey } from '../../../utils/form-errors';
import { injectInvalidFieldFocus } from '../../../utils/invalid-field-focus';
import { BadgeComponent } from '../../shared/badge/badge.component';
import { ButtonComponent } from '../../shared/button/button.component';
import { EmptyStateComponent } from '../../shared/empty-state/empty-state.component';
import { FieldComponent } from '../../shared/field/field.component';
import { InputComponent } from '../../shared/input/input.component';
import { ListRowComponent } from '../../shared/list-row/list-row.component';
import { PanelComponent } from '../../shared/panel/panel.component';
import { ProgressBarComponent } from '../../shared/progress-bar/progress-bar.component';
import { SelectComponent } from '../../shared/select/select.component';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';
import { TableComponent } from '../../shared/table/table.component';
import { DEFAULT_INVITE_ROLE, createInviteForm, toInviteMemberRequest } from './invite-form';

const SKELETON_ROWS = [1, 2, 3, 4, 5];

@Component({
  selector: 'app-team-settings',
  imports: [
    DatePipe,
    ReactiveFormsModule,
    RelativeDayPipe,
    RouterLink,
    TranslatePipe,
    BadgeComponent,
    ButtonComponent,
    EmptyStateComponent,
    FieldComponent,
    InputComponent,
    ListRowComponent,
    PanelComponent,
    ProgressBarComponent,
    SelectComponent,
    SkeletonComponent,
    TableComponent,
  ],
  templateUrl: './team-settings.component.html',
  styleUrls: ['../../shared/page-layout.css', '../../shared/list-page.css', '../settings-tab.css', './team-settings.component.css'],
})
export class TeamSettingsComponent implements OnInit {
  private readonly focusFirstInvalidField = injectInvalidFieldFocus();

  protected readonly sessionStore = inject(SessionStoreService);
  protected readonly workspaceStore = inject(WorkspaceStoreService);
  protected readonly skeletonRows = SKELETON_ROWS;
  protected readonly roles = INVITE_ROLES;
  protected readonly form = createInviteForm(this.workspaceStore.takenEmails);
  protected readonly inviting = signal(false);
  protected readonly submitted = signal(false);
  protected readonly invitedEmail = signal<string | null>(null);
  protected readonly selectedRole = toSignal(this.form.controls.role.valueChanges, { initialValue: DEFAULT_INVITE_ROLE });

  ngOnInit(): void {
    if (this.workspaceStore.status() !== 'loaded') {
      void this.workspaceStore.load();
    }
  }

  protected emailError(): string | null {
    return visibleErrorKey(this.form.controls.email, 'settings.team.invite.errors.email', this.submitted());
  }

  protected async invite(): Promise<void> {
    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.focusFirstInvalidField();
      return;
    }
    const request = toInviteMemberRequest(this.form.getRawValue());
    this.inviting.set(true);
    try {
      await this.workspaceStore.invite(request);
      this.invitedEmail.set(request.email);
      this.submitted.set(false);
      this.form.reset({ email: '', role: DEFAULT_INVITE_ROLE });
    } finally {
      this.inviting.set(false);
    }
  }

  protected clearInvited(): void {
    this.invitedEmail.set(null);
  }
}
