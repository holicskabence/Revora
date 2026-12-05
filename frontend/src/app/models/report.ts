export const REPORT_IDS = ['invoices', 'customers', 'subscriptions', 'mrrBridge'] as const;
export type ReportId = (typeof REPORT_IDS)[number];

export const REPORT_CADENCES = ['daily', 'weekly', 'monthly'] as const;
export type ReportCadence = (typeof REPORT_CADENCES)[number];

export const SCHEDULE_STATES = ['active', 'paused'] as const;
export type ScheduleState = (typeof SCHEDULE_STATES)[number];

export interface ExportRecord {
  readonly id: string;
  readonly reportId: ReportId;
  readonly exportedAt: string;
  readonly exportedBy: string;
  readonly fileName: string;
  readonly rowCount: number;
}

export interface ReportSchedule {
  readonly id: string;
  readonly reportId: ReportId;
  readonly cadence: ReportCadence;
  readonly recipient: string;
  readonly nextRunOn: string;
  readonly state: ScheduleState;
}
