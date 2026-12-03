import { getInitials } from './initials';

describe('getInitials', () => {
  it('getInitials_TwoWords_ReturnsFirstLetters', () => {
    const name = 'Notion Labs';

    const initials = getInitials(name);

    expect(initials).toBe('NL');
  });

  it('getInitials_MoreThanTwoWords_ReturnsFirstTwoLetters', () => {
    const name = 'Apex Digital Group';

    const initials = getInitials(name);

    expect(initials).toBe('AD');
  });

  it('getInitials_LowercaseAndExtraSpaces_ReturnsUppercaseLetters', () => {
    const name = '  luna   media ';

    const initials = getInitials(name);

    expect(initials).toBe('LM');
  });

  it('getInitials_SymbolBetweenWords_SkipsTheSymbol', () => {
    const name = 'Harbor & Finch';

    const initials = getInitials(name);

    expect(initials).toBe('HF');
  });

  it('getInitials_EmptyName_ReturnsEmptyString', () => {
    const name = '   ';

    const initials = getInitials(name);

    expect(initials).toBe('');
  });
});
