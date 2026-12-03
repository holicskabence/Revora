const MAX_INITIALS = 2;
const STARTS_WITH_LETTER_OR_DIGIT = /^[\p{L}\p{N}]/u;

export function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .filter(word => STARTS_WITH_LETTER_OR_DIGIT.test(word))
    .slice(0, MAX_INITIALS)
    .map(word => word[0].toLocaleUpperCase())
    .join('');
}
