const SEQUENCE_DIGITS = 4;

export function nextInvoiceNumber(prefix: string, existingNumbers: readonly string[]): string {
  const highest = existingNumbers
    .filter(number => number.startsWith(prefix))
    .map(number => Number(number.slice(prefix.length)))
    .filter(sequence => Number.isInteger(sequence))
    .reduce((max, sequence) => Math.max(max, sequence), 0);
  return `${prefix}${String(highest + 1).padStart(SEQUENCE_DIGITS, '0')}`;
}
