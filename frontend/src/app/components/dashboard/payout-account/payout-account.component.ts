import { DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideDownload, LucideDynamicIcon, LucideFilePlus, LucideIcon, LucideTag, LucideTrendingUp, LucideUsers } from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';
import { PayoutAccount, Renewal } from '../../../models/dashboard';
import { AvatarComponent } from '../../shared/avatar/avatar.component';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';
import { TiltDirective } from '../../shared/tilt/tilt.directive';

interface QuickAction {
  readonly labelKey: string;
  readonly route: string;
  readonly icon: LucideIcon;
}

const QUICK_ACTIONS: readonly QuickAction[] = [
  { labelKey: 'dashboard.payout.actions.invoice', route: '/invoices/new', icon: LucideFilePlus },
  { labelKey: 'dashboard.payout.actions.customers', route: '/customers', icon: LucideUsers },
  { labelKey: 'dashboard.payout.actions.export', route: '/reports', icon: LucideDownload },
  { labelKey: 'dashboard.payout.actions.revenue', route: '/revenue', icon: LucideTrendingUp },
  { labelKey: 'dashboard.payout.actions.plans', route: '/pricing', icon: LucideTag },
];

@Component({
  selector: 'app-payout-account',
  imports: [DatePipe, RouterLink, TranslatePipe, LucideDynamicIcon, AvatarComponent, SkeletonComponent, TiltDirective],
  templateUrl: './payout-account.component.html',
  styleUrl: './payout-account.component.css',
})
export class PayoutAccountComponent {
  readonly account = input.required<PayoutAccount | null>();
  readonly renewals = input.required<readonly Renewal[] | null>();

  protected readonly quickActions = QUICK_ACTIONS;

  protected firstName(customerName: string): string {
    return customerName.split(' ')[0];
  }
}
