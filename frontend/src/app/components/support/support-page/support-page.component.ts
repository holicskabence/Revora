import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideChevronDown, LucideMail } from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';
import { ButtonComponent } from '../../shared/button/button.component';
import { PageHeaderComponent } from '../../shared/page-header/page-header.component';
import { PanelComponent } from '../../shared/panel/panel.component';

const FAQ_KEYS = ['mrr', 'overdue', 'churn', 'exports', 'theme'] as const;
const SUPPORT_EMAIL = 'support@revora.io';

@Component({
  selector: 'app-support-page',
  imports: [RouterLink, TranslatePipe, LucideChevronDown, LucideMail, ButtonComponent, PageHeaderComponent, PanelComponent],
  templateUrl: './support-page.component.html',
  styleUrl: './support-page.component.css',
})
export class SupportPageComponent {
  protected readonly faqKeys = FAQ_KEYS;
  protected readonly supportEmail = SUPPORT_EMAIL;
}
