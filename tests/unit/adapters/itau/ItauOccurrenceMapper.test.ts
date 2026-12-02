import {
  ITAU_OCCURRENCE_CODE_MAP,
  isValidItauOccurrenceCode,
  mapItauOccurrenceCode,
} from '../../../../src/adapters/itau/ItauOccurrenceMapper';

describe('ItauOccurrenceMapper', () => {
  it('should expose known Itaú occurrence mappings', () => {
    expect(ITAU_OCCURRENCE_CODE_MAP['02'].category).toBe('entry');
    expect(ITAU_OCCURRENCE_CODE_MAP['06'].category).toBe('settlement');
    expect(ITAU_OCCURRENCE_CODE_MAP['28'].category).toBe('charge');
  });

  it('should validate supported Itaú occurrence codes', () => {
    expect(isValidItauOccurrenceCode('02')).toBe(true);
    expect(isValidItauOccurrenceCode('06')).toBe(true);
    expect(isValidItauOccurrenceCode('28')).toBe(true);
  });

  it('should reject unsupported Itaú occurrence codes', () => {
    expect(isValidItauOccurrenceCode('99')).toBe(false);
    expect(isValidItauOccurrenceCode('AA')).toBe(false);
  });

  it('should map entry confirmation to a normalized category', () => {
    expect(mapItauOccurrenceCode('02')).toEqual({
      code: '02',
      category: 'entry',
      description: 'Entry confirmed',
    });
  });

  it('should map payment liquidation to settlement category', () => {
    expect(mapItauOccurrenceCode('06')).toEqual({
      code: '06',
      category: 'settlement',
      description: 'Normal settlement',
    });
  });

  it('should map simple write-off (09) as maintenance, never as settlement', () => {
    expect(mapItauOccurrenceCode('09')).toEqual({
      code: '09',
      category: 'maintenance',
      description: 'Simple write-off (title removed from collection, not paid)',
    });
  });

  it('should map overdue maintenance fee (29) as a charge, not a protest or payer event', () => {
    expect(mapItauOccurrenceCode('29').category).toBe('charge');
  });

  it('should only classify payment confirmations as settlement', () => {
    const settlementCodes = Object.values(ITAU_OCCURRENCE_CODE_MAP)
      .filter(({ category }) => category === 'settlement')
      .map(({ code }) => code);

    expect([...settlementCodes].sort()).toEqual(['06', '07', '08', '76']);
  });

  it('should keep the code field aligned with its map key', () => {
    for (const [key, mapping] of Object.entries(ITAU_OCCURRENCE_CODE_MAP)) {
      expect(mapping.code).toBe(key);
    }
  });

  it('should reject codes absent from the official Itaú table', () => {
    expect(isValidItauOccurrenceCode('31')).toBe(false);
    expect(isValidItauOccurrenceCode('33')).toBe(true);
  });

  it('should throw for unsupported occurrence codes', () => {
    expect(() => mapItauOccurrenceCode('99')).toThrow('Unsupported Itau occurrence code: 99');
  });
});
