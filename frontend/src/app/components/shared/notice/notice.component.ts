import { Component, input } from '@angular/core';

export const NOTICE_TONES = ['success', 'warning', 'danger'] as const;
export type NoticeTone = (typeof NOTICE_TONES)[number];

@Component({
  selector: 'app-notice',
  template: `
    <span class="marker" aria-hidden="true"><ng-content select="[noticeIcon]" /></span>
    <div class="message"><ng-content /></div>
    <ng-content select="[noticeAction]" />
  `,
  styleUrl: './notice.component.css',
  host: {
    role: 'status',
    '[class]': '"tone-" + tone()',
  },
})
export class NoticeComponent {
  readonly tone = input<NoticeTone>('success');
}
