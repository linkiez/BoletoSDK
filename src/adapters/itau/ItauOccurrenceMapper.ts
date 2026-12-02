import type { ItauOccurrenceCode, ItauOccurrenceMapping } from '../../types/adapters';

/**
 * Normalized mapping for Itaú CNAB400 return occurrence codes.
 */
export const ITAU_OCCURRENCE_CODE_MAP: Record<ItauOccurrenceCode, ItauOccurrenceMapping> = {
  '02': { code: '02', category: 'entry', description: 'Entry confirmed' },
  '03': { code: '03', category: 'rejection', description: 'Entry rejected' },
  '04': {
    code: '04',
    category: 'maintenance',
    description: 'Data change accepted (new entry or change/exclusion accepted)',
  },
  '05': { code: '05', category: 'maintenance', description: 'Data change - write-off' },
  '06': { code: '06', category: 'settlement', description: 'Normal settlement' },
  '07': {
    code: '07',
    category: 'settlement',
    description: 'Partial settlement (smart collection B2B)',
  },
  '08': { code: '08', category: 'settlement', description: 'Settlement at registry office' },
  '09': {
    code: '09',
    category: 'maintenance',
    description: 'Simple write-off (title removed from collection, not paid)',
  },
  '10': {
    code: '10',
    category: 'maintenance',
    description: 'Write-off because the title was settled',
  },
  '11': {
    code: '11',
    category: 'maintenance',
    description: 'Outstanding title (monthly return only)',
  },
  '12': { code: '12', category: 'instruction', description: 'Abatement granted' },
  '13': { code: '13', category: 'instruction', description: 'Abatement canceled' },
  '14': { code: '14', category: 'instruction', description: 'Due date changed' },
  '15': { code: '15', category: 'rejection', description: 'Write-off rejected' },
  '16': { code: '16', category: 'rejection', description: 'Instruction rejected' },
  '17': { code: '17', category: 'rejection', description: 'Data change/exclusion rejected' },
  '18': {
    code: '18',
    category: 'rejection',
    description: 'Contractual collection - instruction/change rejected or pending',
  },
  '19': {
    code: '19',
    category: 'instruction',
    description: 'Protest instruction receipt confirmed',
  },
  '20': {
    code: '20',
    category: 'instruction',
    description: 'Protest cancellation instruction receipt confirmed (fee)',
  },
  '21': {
    code: '21',
    category: 'instruction',
    description: 'Do-not-protest instruction receipt confirmed',
  },
  '23': { code: '23', category: 'maintenance', description: 'Title sent to registry office (fee)' },
  '24': {
    code: '24',
    category: 'rejection',
    description: 'Protest instruction rejected, canceled or pending',
  },
  '25': { code: '25', category: 'payer', description: 'Payer allegations' },
  '26': { code: '26', category: 'charge', description: 'Collection notice fee' },
  '27': { code: '27', category: 'charge', description: 'Position statement fee' },
  '28': { code: '28', category: 'charge', description: 'Settlement report fee' },
  '29': { code: '29', category: 'charge', description: 'Overdue titles maintenance fee' },
  '30': {
    code: '30',
    category: 'charge',
    description: 'Monthly fees debit (entries and write-offs)',
  },
  '32': {
    code: '32',
    category: 'maintenance',
    description: 'Write-off because the title was protested',
  },
  '33': { code: '33', category: 'charge', description: 'Protest costs' },
  '34': { code: '34', category: 'charge', description: 'Protest cancellation costs' },
  '35': { code: '35', category: 'charge', description: 'Registry office distributor costs' },
  '36': { code: '36', category: 'charge', description: 'Public notice costs' },
  '37': { code: '37', category: 'charge', description: 'Boleto issuance / duplicate sending fee' },
  '38': { code: '38', category: 'charge', description: 'Instruction fee' },
  '39': { code: '39', category: 'charge', description: 'Occurrence fee' },
  '40': {
    code: '40',
    category: 'charge',
    description: 'Monthly boleto issuance / duplicate sending fee',
  },
  '41': { code: '41', category: 'charge', description: 'Monthly fees debit - position statement' },
  '42': { code: '42', category: 'charge', description: 'Monthly fees debit - other instructions' },
  '43': {
    code: '43',
    category: 'charge',
    description: 'Monthly fees debit - overdue titles maintenance',
  },
  '44': { code: '44', category: 'charge', description: 'Monthly fees debit - other occurrences' },
  '45': { code: '45', category: 'charge', description: 'Monthly fees debit - protest' },
  '46': {
    code: '46',
    category: 'charge',
    description: 'Monthly fees debit - protest cancellation',
  },
  '47': { code: '47', category: 'maintenance', description: 'Write-off with transfer to discount' },
  '48': { code: '48', category: 'charge', description: 'Judicial cancellation costs' },
  '51': {
    code: '51',
    category: 'charge',
    description: 'Monthly fee - entries via correspondent banks',
  },
  '52': { code: '52', category: 'charge', description: 'Monthly fee - write-offs' },
  '53': {
    code: '53',
    category: 'charge',
    description: 'Monthly fee - write-offs via correspondent banks',
  },
  '54': { code: '54', category: 'charge', description: 'Monthly fee - settlements' },
  '55': {
    code: '55',
    category: 'charge',
    description: 'Monthly fee - settlements via correspondent banks',
  },
  '56': { code: '56', category: 'charge', description: 'Irregularity costs' },
  '57': { code: '57', category: 'instruction', description: 'Instruction canceled' },
  '59': {
    code: '59',
    category: 'maintenance',
    description: 'Write-off by account credit through SISPAG',
  },
  '60': { code: '60', category: 'rejection', description: 'Carnet entry rejected' },
  '61': { code: '61', category: 'charge', description: 'Title movement notice fee' },
  '62': { code: '62', category: 'charge', description: 'Monthly fee - title movement notice' },
  '63': { code: '63', category: 'maintenance', description: 'Title judicially suspended' },
  '64': { code: '64', category: 'entry', description: 'Entry confirmed with credit split' },
  '65': {
    code: '65',
    category: 'maintenance',
    description: 'Payment by cheque - awaiting clearing',
  },
  '69': { code: '69', category: 'rejection', description: 'Cheque returned' },
  '71': { code: '71', category: 'entry', description: 'Entry registered, awaiting evaluation' },
  '72': {
    code: '72',
    category: 'maintenance',
    description: 'Write-off by account credit through SISPAG without matching title',
  },
  '73': {
    code: '73',
    category: 'entry',
    description: 'Simple collection entry confirmed - not accepted as contractual collection',
  },
  '74': {
    code: '74',
    category: 'rejection',
    description: 'Express negativation instruction rejected',
  },
  '75': {
    code: '75',
    category: 'instruction',
    description: 'Express negativation entry instruction receipt confirmed',
  },
  '76': { code: '76', category: 'settlement', description: 'Cheque cleared' },
  '77': {
    code: '77',
    category: 'instruction',
    description: 'Express negativation exclusion instruction receipt confirmed',
  },
  '78': {
    code: '78',
    category: 'instruction',
    description: 'Express negativation cancellation instruction receipt confirmed',
  },
  '79': { code: '79', category: 'instruction', description: 'Express negativation informational' },
  '80': {
    code: '80',
    category: 'charge',
    description: 'Express negativation entry confirmed - fee',
  },
  '82': {
    code: '82',
    category: 'charge',
    description: 'Express negativation cancellation confirmed - fee',
  },
  '83': {
    code: '83',
    category: 'charge',
    description: 'Express negativation exclusion due to settlement - fee',
  },
  '85': {
    code: '85',
    category: 'charge',
    description: 'Electronic active collection boleto fee (up to 3 sendings)',
  },
  '86': { code: '86', category: 'charge', description: 'Electronic active collection email fee' },
  '87': { code: '87', category: 'charge', description: 'Electronic active collection SMS fee' },
  '88': {
    code: '88',
    category: 'charge',
    description: 'Monthly electronic active collection boleto fee (up to 3 sendings)',
  },
  '89': {
    code: '89',
    category: 'charge',
    description: 'Monthly electronic active collection email fee',
  },
};

/**
 * Checks whether a code is a supported Itaú occurrence code.
 *
 * @param occurrenceCode - Two-digit occurrence code.
 * @returns True when the code is supported by the Itaú mapper.
 */
export function isValidItauOccurrenceCode(
  occurrenceCode: string,
): occurrenceCode is ItauOccurrenceCode {
  return /^\d{2}$/.test(occurrenceCode) && occurrenceCode in ITAU_OCCURRENCE_CODE_MAP;
}

/**
 * Maps an Itaú occurrence code to a normalized semantic category.
 *
 * @param occurrenceCode - Two-digit Itaú occurrence code.
 * @returns Normalized occurrence mapping.
 * @throws {Error} When the occurrence code is not supported.
 */
export function mapItauOccurrenceCode(occurrenceCode: string): ItauOccurrenceMapping {
  if (!isValidItauOccurrenceCode(occurrenceCode)) {
    throw new Error(`Unsupported Itau occurrence code: ${occurrenceCode}`);
  }

  return ITAU_OCCURRENCE_CODE_MAP[occurrenceCode];
}
