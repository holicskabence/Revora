import { LucideBell, LucideBuilding2, LucideReceipt, LucideShieldCheck, LucideUserRound, LucideUsers } from '@lucide/angular';
import { NavLink } from '../../models/navigation';

export const SETTINGS_TABS: readonly NavLink[] = [
  { labelKey: 'settings.tabs.profile', route: 'profile', icon: LucideUserRound },
  { labelKey: 'settings.tabs.company', route: 'company', icon: LucideBuilding2 },
  { labelKey: 'settings.tabs.billing', route: 'billing', icon: LucideReceipt },
  { labelKey: 'settings.tabs.team', route: 'team', icon: LucideUsers },
  { labelKey: 'settings.tabs.notifications', route: 'notifications', icon: LucideBell },
  { labelKey: 'settings.tabs.security', route: 'security', icon: LucideShieldCheck },
];
