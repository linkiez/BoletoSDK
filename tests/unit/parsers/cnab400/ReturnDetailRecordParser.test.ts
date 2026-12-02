import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { LINE_LENGTH } from '../../../../src/constants/cnab400';
import { ParseError } from '../../../../src/errors';
import { parseReturnDetailRecord } from '../../../../src/parsers/cnab400/ReturnDetailRecordParser';

describe('CNAB400 ReturnDetailRecordParser', () => {
  const getDetailLine = (): string =>
    readFileSync(join(__dirname, '../../../fixtures/cnab400/itau-retorno-sample1.ret'), 'utf-8')
      .replaceAll('\r', '')
      .split('\n')
      .filter((line) => line.length > 0)[1];

  it('should parse return detail line', () => {
    const detail = parseReturnDetailRecord(getDetailLine());

    expect(detail.recordType).toBe('1');
    expect(detail.occurrenceCode.length).toBe(2);
    expect(detail.bankCode ?? '').toHaveLength(3);
    expect(detail.payerName.length).toBeGreaterThan(0);
  });

  it('should parse fee-only return records that carry no due date (000000)', () => {
    const line = getDetailLine();
    const feeOnly = `${line.slice(0, 146)}000000${line.slice(152)}`;

    const detail = parseReturnDetailRecord(feeOnly);

    expect(Number.isNaN(detail.dueDate.getTime())).toBe(true);
    expect(detail.occurrenceCode).toBe(line.slice(108, 110));
  });

  it('should still reject a malformed non-zero due date', () => {
    const line = getDetailLine();
    const invalid = `${line.slice(0, 146)}320126${line.slice(152)}`;

    expect(() => parseReturnDetailRecord(invalid)).toThrow('Invalid date');
  });

  it('should throw on invalid line length', () => {
    const invalid = getDetailLine().slice(0, LINE_LENGTH - 1);
    expect(() => parseReturnDetailRecord(invalid)).toThrow(ParseError);
  });

  it('should throw on invalid record type', () => {
    const invalid = `2${getDetailLine().slice(1)}`;
    expect(() => parseReturnDetailRecord(invalid)).toThrow(ParseError);
  });
});
