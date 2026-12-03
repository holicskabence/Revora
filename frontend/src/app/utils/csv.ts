export type CsvValue = string | number | null;

export interface CsvTable {
  readonly headers: readonly string[];
  readonly rows: readonly (readonly CsvValue[])[];
}

const LINE_BREAK = '\r\n';
const NEEDS_QUOTING = /[",\r\n]/;

export function toCsv(table: CsvTable): string {
  return [table.headers, ...table.rows].map(row => row.map(escapeCell).join(',')).join(LINE_BREAK);
}

function escapeCell(value: CsvValue): string {
  const text = value === null ? '' : String(value);
  return NEEDS_QUOTING.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}
