/**
 * CNAB400 Return Detail Record Type Definition
 *
 * @module types/cnab400/ReturnDetailRecord
 */

import type { DetailRecord } from './DetailRecord';

/**
 * CNAB400 Return File Additional Fields
 *
 * When processing return files from the bank, additional fields
 * are present in the detail records with occurrence information.
 */
export interface ReturnDetailRecord extends DetailRecord {
  /** Occurrence code - Bank's processing result (Position 109-110) */
  occurrenceCode: string;

  /** Occurrence date - DDMMYY when event occurred (Position 111-116) */
  occurrenceDate?: Date;

  /** Bank's document number - Bank's internal reference (Position 117-126) */
  bankDocumentNumber?: string;

  /**
   * Credit date of the liquidation, DDMMYY. Bank specific (Itaú: positions 296-301, read into the
   * adapter `fields.creditDate`); not filled by the generic parser.
   */
  creditDate?: Date;

  /**
   * Amount posted to the current account. Bank specific (Itaú "valor principal": positions 254-266);
   * not filled by the generic parser.
   */
  paymentAmount?: number;

  /**
   * Collection fee charged by the bank. Bank specific (Itaú "tarifa de cobrança": positions 176-188;
   * 267-279 is late interest/fine in Itaú); not filled by the generic parser.
   */
  expensesAmount?: number;

  /** Rejection reasons - Up to 8 rejection codes (Position 319-326) */
  rejectionReasons?: string[];
}
