import { FormControl, FormGroup, Validators } from '@angular/forms';
import { InviteMemberRequest, InviteRole } from '../../../models/workspace';
import { uniqueValueValidator } from '../../../utils/unique-value-validator';

export const DEFAULT_INVITE_ROLE: InviteRole = 'member';

export type InviteForm = ReturnType<typeof createInviteForm>;
export type InviteFormValue = ReturnType<InviteForm['getRawValue']>;

export function createInviteForm(takenEmails: () => ReadonlySet<string>) {
  return new FormGroup({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email, uniqueValueValidator(takenEmails)],
    }),
    role: new FormControl<InviteRole>(DEFAULT_INVITE_ROLE, { nonNullable: true }),
  });
}

export function toInviteMemberRequest(value: InviteFormValue): InviteMemberRequest {
  return { email: value.email.trim().toLowerCase(), role: value.role };
}
