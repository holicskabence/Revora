export const TICKET_STATUSES = ['open', 'waitingOnYou', 'resolved'] as const;
export type TicketStatus = (typeof TICKET_STATUSES)[number];

export const TICKET_CATEGORIES = ['billing', 'data', 'account', 'integrations'] as const;
export type TicketCategory = (typeof TICKET_CATEGORIES)[number];

export interface SupportTicket {
  readonly id: string;
  readonly number: string;
  readonly subject: string;
  readonly category: TicketCategory;
  readonly status: TicketStatus;
  readonly updatedOn: string;
  readonly assignee: string | null;
}

export const SERVICE_STATES = ['operational', 'degraded', 'outage'] as const;
export type ServiceState = (typeof SERVICE_STATES)[number];

export const SERVICE_IDS = ['webApp', 'paymentSync', 'invoiceEmails', 'exports', 'api'] as const;
export type ServiceId = (typeof SERVICE_IDS)[number];

export interface ServiceStatus {
  readonly id: ServiceId;
  readonly state: ServiceState;
  readonly uptime: number;
}
