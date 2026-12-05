import {
  LucideChartColumn,
  LucideFileText,
  LucideLayoutDashboard,
  LucideLifeBuoy,
  LucideReceipt,
  LucideRepeat,
  LucideSettings,
  LucideTag,
  LucideTrendingUp,
  LucideUsers,
} from '@lucide/angular';
import { NavItem, NavLink } from '../../../models/navigation';

export const MAIN_NAV_ITEMS: readonly NavItem[] = [
  { labelKey: 'nav.dashboard', route: '/dashboard', icon: LucideLayoutDashboard },
  { labelKey: 'nav.customers', route: '/customers', icon: LucideUsers },
  {
    labelKey: 'nav.billing',
    icon: LucideReceipt,
    children: [
      { labelKey: 'nav.invoices', route: '/invoices', icon: LucideFileText, count: 'overdueInvoices' },
      { labelKey: 'nav.subscriptions', route: '/subscriptions', icon: LucideRepeat },
      { labelKey: 'nav.pricing', route: '/pricing', icon: LucideTag },
    ],
  },
  { labelKey: 'nav.revenue', route: '/revenue', icon: LucideTrendingUp },
  { labelKey: 'nav.reports', route: '/reports', icon: LucideChartColumn },
];

export const SECONDARY_NAV_ITEMS: readonly NavLink[] = [
  { labelKey: 'nav.settings', route: '/settings', icon: LucideSettings },
  { labelKey: 'nav.support', route: '/support', icon: LucideLifeBuoy },
];
