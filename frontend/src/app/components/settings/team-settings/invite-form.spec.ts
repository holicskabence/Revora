import { createInviteForm, toInviteMemberRequest } from './invite-form';

describe('createInviteForm', () => {
  it('createInviteForm_EmailOfAMember_IsTaken', () => {
    const form = createInviteForm(() => new Set(['maya.chen@revora.io']));

    form.controls.email.setValue(' Maya.Chen@revora.io ');

    expect(form.controls.email.hasError('taken')).toBe(true);
  });

  it('createInviteForm_NewEmail_IsValid', () => {
    const form = createInviteForm(() => new Set(['maya.chen@revora.io']));

    form.controls.email.setValue('kai@revora.io');

    expect(form.valid).toBe(true);
  });
});

describe('toInviteMemberRequest', () => {
  it('toInviteMemberRequest_PaddedEmail_TrimsAndLowercasesIt', () => {
    const request = toInviteMemberRequest({ email: '  Kai@Revora.IO ', role: 'viewer' });

    expect(request).toEqual({ email: 'kai@revora.io', role: 'viewer' });
  });
});
