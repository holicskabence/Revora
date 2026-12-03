import { toCsv } from './csv';

describe('toCsv', () => {
  it('toCsv_PlainValues_JoinsWithCommasAndLineBreaks', () => {
    const csv = toCsv({ headers: ['Invoice', 'Amount'], rows: [['INV-1', 1200]] });

    expect(csv).toBe('Invoice,Amount\r\nINV-1,1200');
  });

  it('toCsv_CommaOrQuoteInValue_QuotesAndEscapesIt', () => {
    const csv = toCsv({ headers: ['Customer'], rows: [['Harbor, "Finch"']] });

    expect(csv).toBe('Customer\r\n"Harbor, ""Finch"""');
  });

  it('toCsv_NullValue_WritesAnEmptyCell', () => {
    const csv = toCsv({ headers: ['Renews', 'State'], rows: [[null, 'canceled']] });

    expect(csv).toBe('Renews,State\r\n,canceled');
  });
});
