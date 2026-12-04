export const MONTHS_PER_YEAR = 12;

const MS_PER_DAY = 86_400_000;
const ISO_DATE_LENGTH = 10;

export function daysBetween(fromIsoDate: string, toIsoDate: string): number {
  return Math.round((Date.parse(toIsoDate) - Date.parse(fromIsoDate)) / MS_PER_DAY);
}

export function toIsoDate(date: Date): string {
  const utcMidnight = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  return new Date(utcMidnight).toISOString().slice(0, ISO_DATE_LENGTH);
}
