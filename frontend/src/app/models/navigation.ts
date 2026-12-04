import { LucideIcon } from '@lucide/angular';

export const NAV_COUNTS = ['overdueInvoices'] as const;
export type NavCount = (typeof NAV_COUNTS)[number];

export interface NavLink {
  readonly labelKey: string;
  readonly route: string;
  readonly icon: LucideIcon;
  readonly count?: NavCount;
}

export interface NavGroup {
  readonly labelKey: string;
  readonly icon: LucideIcon;
  readonly children: readonly NavLink[];
}

export type NavItem = NavLink | NavGroup;

export function isNavGroup(item: NavItem): item is NavGroup {
  return 'children' in item;
}
