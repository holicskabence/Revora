export const REPORT_IDS = ['invoices', 'customers', 'subscriptions', 'mrrBridge'] as const;
export type ReportId = (typeof REPORT_IDS)[number];
