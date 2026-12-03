export const LOAD_STATUSES = ['idle', 'loading', 'loaded', 'failed'] as const;
export type LoadStatus = (typeof LOAD_STATUSES)[number];
