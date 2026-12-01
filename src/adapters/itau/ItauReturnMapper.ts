import type {
  ItauLiquidationCode,
  ItauLiquidationMapping,
  ItauRejectionMessageMapping,
} from '../../types/adapters';
import { ITAU_REJECTION_CODE_DESCRIPTION_MAP } from '../../constants/bancos';

/**
 * Liquidation channels of note 28 of the Itaú "Cobrança CNAB 400" layout (January 2017): channel
 * group and whether the credit is available or still to clear on the posting date.
 */
export const ITAU_LIQUIDATION_CODE_MAP: Record<ItauLiquidationCode, ItauLiquidationMapping> = {
  AA: { code: 'AA', category: 'itau', funds: 'available', description: 'Itaú ATM' },
  AC: {
    code: 'AC',
    category: 'notary',
    funds: 'to-clear',
    description: 'Automated notary office payment',
  },
  AO: {
    code: 'AO',
    category: 'itau',
    funds: 'available',
    description: 'Online settlement adjustment',
  },
  BC: {
    code: 'BC',
    category: 'correspondent',
    funds: 'available',
    description: 'Correspondent banks',
  },
  BF: { code: 'BF', category: 'itau', funds: 'available', description: 'Itaú Bankfone' },
  BL: { code: 'BL', category: 'itau', funds: 'available', description: 'Itaú Bankline' },
  B0: {
    code: 'B0',
    category: 'other-bank',
    funds: 'to-clear',
    description: 'Other banks - offline receipt',
  },
  B1: {
    code: 'B1',
    category: 'other-bank',
    funds: 'to-clear',
    description: 'Other banks - barcode',
  },
  B2: {
    code: 'B2',
    category: 'other-bank',
    funds: 'to-clear',
    description: 'Other banks - typeable line',
  },
  B3: {
    code: 'B3',
    category: 'other-bank',
    funds: 'to-clear',
    description: 'Other banks - self-service',
  },
  B4: {
    code: 'B4',
    category: 'other-bank',
    funds: 'to-clear',
    description: 'Other banks - lottery outlet',
  },
  B5: {
    code: 'B5',
    category: 'other-bank',
    funds: 'to-clear',
    description: 'Other banks - correspondent',
  },
  B6: {
    code: 'B6',
    category: 'other-bank',
    funds: 'to-clear',
    description: 'Other banks - telephone',
  },
  B7: {
    code: 'B7',
    category: 'other-bank',
    funds: 'to-clear',
    description: 'Other banks - electronic file exchange',
  },
  CC: {
    code: 'CC',
    category: 'itau',
    funds: 'to-clear',
    description: 'Itaú branch - check from another bank (or Itaú check)',
  },
  CI: {
    code: 'CI',
    category: 'correspondent',
    funds: 'available',
    description: 'Itaú correspondent',
  },
  CK: {
    code: 'CK',
    category: 'itau',
    funds: 'available',
    description: 'SISPAG - Itaú payables system',
  },
  CP: {
    code: 'CP',
    category: 'itau',
    funds: 'available',
    description: 'Itaú branch - account debit, Itaú check or cash',
  },
  DG: {
    code: 'DG',
    category: 'itau',
    funds: 'available',
    description: 'Itaú branch - captured offline',
  },
  LC: {
    code: 'LC',
    category: 'notary',
    funds: 'to-clear',
    description: 'Notary protest office payment with check',
  },
  EA: { code: 'EA', category: 'itau', funds: 'available', description: 'Cashier terminal' },
  Q0: {
    code: 'Q0',
    category: 'itau',
    funds: 'available',
    description:
      'Scheduled payment via Bankline or another electronic channel, settled on the scheduled date',
  },
  RA: {
    code: 'RA',
    category: 'itau',
    funds: 'available',
    description: 'Typing - automatic refeed',
  },
  ST: {
    code: 'ST',
    category: 'notary',
    funds: 'available',
    description: 'Payment via SELTEC (notary settlement system)',
  },
};

/** Liquidation codes are two uppercase letters or digits (positions 393-394). */
const LIQUIDATION_CODE_PATTERN = /^[A-Z0-9]{2}$/;

/**
 * Normalizes numeric Itaú rejection codes to the canonical 8-digit representation.
 */
function normalizeItauRejectionCode(rejectionMessage: string): string {
  if (rejectionMessage.length >= 8) {
    return rejectionMessage;
  }

  return rejectionMessage.padStart(8, '0');
}

/**
 * Normalizes Itaú liquidation code input: trimmed and uppercase.
 */
function normalizeItauLiquidationCodeInput(liquidationCode: string): string {
  return liquidationCode.trim().toUpperCase();
}

/**
 * Checks whether a value is a well-formed Itaú liquidation code (two letters or digits). Codes
 * missing from note 28 are still well formed: the bank adds channels over time (e.g. `B9`).
 *
 * @param liquidationCode - Liquidation code from positions 393-394.
 * @returns True when the code has two letters or digits after trimming.
 */
export function isValidItauLiquidationCode(liquidationCode: string): boolean {
  return LIQUIDATION_CODE_PATTERN.test(normalizeItauLiquidationCodeInput(liquidationCode));
}

/**
 * Maps an Itaú liquidation code to its channel group and funds availability. A well-formed code
 * missing from note 28 maps to category `other` with `unknown` funds.
 *
 * @param liquidationCode - Liquidation code from positions 393-394.
 * @returns Normalized liquidation mapping.
 * @throws {Error} When the code is not two letters or digits.
 * @example
 * ```typescript
 * mapItauLiquidationCode('B1'); // { code: 'B1', category: 'other-bank', funds: 'to-clear', ... }
 * ```
 */
export function mapItauLiquidationCode(liquidationCode: string): ItauLiquidationMapping {
  const normalizedCode = normalizeItauLiquidationCodeInput(liquidationCode);

  if (!LIQUIDATION_CODE_PATTERN.test(normalizedCode)) {
    throw new Error(`Unsupported Itau liquidation code: ${liquidationCode}`);
  }

  return (
    ITAU_LIQUIDATION_CODE_MAP[normalizedCode as ItauLiquidationCode] ?? {
      code: normalizedCode,
      category: 'other',
      funds: 'unknown',
      description: `Itaú liquidation code ${normalizedCode} is not in the CNAB400 layout table (note 28)`,
    }
  );
}

/**
 * Normalizes Itaú return rejection message area.
 *
 * @param rejectionMessage - Raw rejection message area.
 * @returns Normalized rejection message mapping when content is present.
 */
export function mapItauRejectionMessage(
  rejectionMessage: string | undefined,
): ItauRejectionMessageMapping | undefined {
  if (!rejectionMessage) {
    return undefined;
  }

  const normalizedMessage = rejectionMessage.trim();

  if (normalizedMessage.length === 0) {
    return undefined;
  }

  if (/^\d+$/.test(normalizedMessage)) {
    const normalizedCode = normalizeItauRejectionCode(normalizedMessage);

    if (/^0+$/.test(normalizedCode)) {
      return undefined;
    }

    const knownDescription = ITAU_REJECTION_CODE_DESCRIPTION_MAP[normalizedCode];

    return {
      raw: normalizedMessage,
      category: 'code',
      code: normalizedCode,
      source: knownDescription ? 'catalog' : 'fallback',
      description:
        knownDescription ?? `Itaú rejection code from return message area: ${normalizedCode}`,
    };
  }

  return {
    raw: normalizedMessage,
    category: 'text',
    source: 'free-text',
    description: 'Itaú free-text rejection message from return message area',
  };
}
