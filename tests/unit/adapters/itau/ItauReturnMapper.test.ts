import {
  ITAU_LIQUIDATION_CODE_MAP,
  isValidItauLiquidationCode,
  mapItauLiquidationCode,
  mapItauRejectionMessage,
} from '../../../../src/adapters/itau/ItauReturnMapper';
import { ITAU_REJECTION_CODE_DESCRIPTION_MAP } from '../../../../src/constants/bancos';

describe('ItauReturnMapper', () => {
  it('should expose the 26 liquidation codes of Itaú CNAB400 layout note 28', () => {
    expect(Object.keys(ITAU_LIQUIDATION_CODE_MAP).sort()).toEqual(
      [
        'AA',
        'AC',
        'AO',
        'B0',
        'B1',
        'B2',
        'B3',
        'B4',
        'B5',
        'B6',
        'B7',
        'BC',
        'BF',
        'BL',
        'CC',
        'CI',
        'CK',
        'CP',
        'DG',
        'EA',
        'LC',
        'Q0',
        'RA',
        'ST',
      ].sort(),
    );
    expect(ITAU_LIQUIDATION_CODE_MAP.BL).toEqual({
      code: 'BL',
      category: 'itau',
      funds: 'available',
      description: 'Itaú Bankline',
    });
    expect(ITAU_LIQUIDATION_CODE_MAP.B1).toEqual({
      code: 'B1',
      category: 'other-bank',
      funds: 'to-clear',
      description: 'Other banks - barcode',
    });
    expect(ITAU_LIQUIDATION_CODE_MAP.CI.category).toBe('correspondent');
    expect(ITAU_LIQUIDATION_CODE_MAP.ST.category).toBe('notary');
  });

  it('should accept well-formed two-character Itaú liquidation codes', () => {
    expect(isValidItauLiquidationCode('AA')).toBe(true);
    expect(isValidItauLiquidationCode(' bl ')).toBe(true);
    expect(isValidItauLiquidationCode('B9')).toBe(true);
  });

  it('should reject malformed Itaú liquidation codes', () => {
    expect(isValidItauLiquidationCode('   ')).toBe(false);
    expect(isValidItauLiquidationCode('2')).toBe(false);
    expect(isValidItauLiquidationCode('B12')).toBe(false);
    expect(isValidItauLiquidationCode('B!')).toBe(false);
  });

  it('should map a documented liquidation code after trimming and uppercasing', () => {
    expect(mapItauLiquidationCode(' bl ')).toEqual({
      code: 'BL',
      category: 'itau',
      funds: 'available',
      description: 'Itaú Bankline',
    });
  });

  it('should map a well-formed code missing from note 28 as other with unknown funds', () => {
    expect(mapItauLiquidationCode('B9')).toEqual({
      code: 'B9',
      category: 'other',
      funds: 'unknown',
      description: 'Itaú liquidation code B9 is not in the CNAB400 layout table (note 28)',
    });
  });

  it('should throw for malformed liquidation code', () => {
    expect(() => mapItauLiquidationCode('   ')).toThrow('Unsupported Itau liquidation code:');
    expect(() => mapItauLiquidationCode('B12')).toThrow('Unsupported Itau liquidation code: B12');
  });

  it('should return undefined for empty rejection message', () => {
    expect(mapItauRejectionMessage(undefined)).toBeUndefined();
  });

  it('should return undefined for blank rejection message', () => {
    expect(mapItauRejectionMessage('   ')).toBeUndefined();
  });

  it('should map numeric rejection message to code category', () => {
    expect(mapItauRejectionMessage('00000001')).toEqual({
      raw: '00000001',
      category: 'code',
      code: '00000001',
      source: 'catalog',
      description: ITAU_REJECTION_CODE_DESCRIPTION_MAP['00000001'],
    });
  });

  it('should map all known numeric rejection messages to catalog source', () => {
    for (const [code, description] of Object.entries(ITAU_REJECTION_CODE_DESCRIPTION_MAP)) {
      expect(mapItauRejectionMessage(code)).toEqual({
        raw: code,
        category: 'code',
        code,
        source: 'catalog',
        description,
      });
    }
  });

  it('should fallback to generic description for unknown numeric rejection code', () => {
    expect(mapItauRejectionMessage('12345678')).toEqual({
      raw: '12345678',
      category: 'code',
      code: '12345678',
      source: 'fallback',
      description: 'Itaú rejection code from return message area: 12345678',
    });
  });

  it('should normalize short numeric rejection message and resolve known catalog code', () => {
    expect(mapItauRejectionMessage('1')).toEqual({
      raw: '1',
      category: 'code',
      code: '00000001',
      source: 'catalog',
      description: ITAU_REJECTION_CODE_DESCRIPTION_MAP['00000001'],
    });
  });

  it('should trim numeric rejection message before normalization', () => {
    expect(mapItauRejectionMessage('   1   ')).toEqual({
      raw: '1',
      category: 'code',
      code: '00000001',
      source: 'catalog',
      description: ITAU_REJECTION_CODE_DESCRIPTION_MAP['00000001'],
    });
  });

  it('should normalize short numeric rejection message and keep fallback when unknown', () => {
    expect(mapItauRejectionMessage('123')).toEqual({
      raw: '123',
      category: 'code',
      code: '00000123',
      source: 'fallback',
      description: 'Itaú rejection code from return message area: 00000123',
    });
  });

  it('should treat all-zero numeric rejection message as undefined', () => {
    expect(mapItauRejectionMessage('00000000')).toBeUndefined();
  });

  it('should map text rejection message to text category', () => {
    expect(mapItauRejectionMessage('TITLEERR')).toEqual({
      raw: 'TITLEERR',
      category: 'text',
      source: 'free-text',
      description: 'Itaú free-text rejection message from return message area',
    });
  });

  it('should trim free-text rejection message', () => {
    expect(mapItauRejectionMessage('  TITLEERR  ')).toEqual({
      raw: 'TITLEERR',
      category: 'text',
      source: 'free-text',
      description: 'Itaú free-text rejection message from return message area',
    });
  });
});
