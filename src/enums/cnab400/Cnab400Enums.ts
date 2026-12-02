/**
 * CNAB400 Enum Definitions
 *
 * Contains enums specific to CNAB400 file format based on FEBRABAN
 * standards and Itaú bank specifications.
 *
 * @module enums/cnab400
 */

/**
 * Record Type Codes
 *
 * Identifies the type of record in a CNAB400 file.
 *
 * @see CNAB400-ITAU.md section 3.1
 */
export enum RecordType {
  /** File header record */
  HEADER = '0',

  /** Detail/transaction record */
  DETAIL = '1',

  /** Guarantor (sacador avalista) detail record */
  GUARANTOR = '5',

  /** Front message record (required for Itaú) */
  MESSAGE_FRONT = '7',

  /** Back message record (optional) */
  MESSAGE_BACK = '8',

  /** File trailer record */
  TRAILER = '9',
}

/**
 * Operation Type Codes
 *
 * Identifies whether the file is a remittance (from company to bank)
 * or return (from bank to company).
 */
export enum OperationType {
  /** Remittance file - Company sends to bank */
  REMITTANCE = '1',

  /** Return file - Bank sends to company */
  RETURN = '2',
}

/**
 * Registration Type Codes
 *
 * Identifies the type of tax registration number (CPF or CNPJ).
 */
export enum RegistrationType {
  /** Individual taxpayer (CPF - 11 digits) */
  CPF = '01',

  /** Company taxpayer (CNPJ - 14 digits) */
  CNPJ = '02',

  /** Other registration type */
  OTHER = '03',
}

/**
 * Instruction Codes (Itaú CNAB400)
 *
 * Commands that can be sent to the bank regarding boleto processing.
 *
 * @see CNAB400-ITAU.md - Tabela de Instruções
 */
export enum InstructionCode {
  /** No instruction */
  NONE = '00',

  /** Protest automatically after N days */
  AUTO_PROTEST = '01',

  /** Do not protest */
  NO_PROTEST = '02',

  /** Lower to profit after N days */
  LOWER_TO_PROFIT = '03',

  /** Waive protest */
  WAIVE_PROTEST = '04',

  /** Protest on due date */
  PROTEST_ON_DUE_DATE = '05',

  /** Automatic cancellation after N days overdue */
  AUTO_CANCEL = '06',

  /** Negative for non-payment */
  NEGATIVE = '07',

  /** Do not collect bank fee */
  NO_BANK_FEE = '08',

  /** Cancellation for specific title */
  CANCEL_SPECIFIC_TITLE = '09',

  /** Do not charge interest */
  NO_INTEREST = '10',

  /** Cancel conditional discount */
  CANCEL_CONDITIONAL_DISCOUNT = '11',

  /** Exempt fine */
  EXEMPT_FINE = '12',

  /** Limit discount to settlement date */
  LIMIT_DISCOUNT_SETTLEMENT_DATE = '13',

  /** Exempt IOF */
  EXEMPT_IOF = '14',

  /** Cancel protest and automatic negative */
  CANCEL_PROTEST_NEGATIVE = '15',
}

/**
 * Occurrence Codes (Itaú CNAB400 Return)
 *
 * Codes returned by the bank indicating the status or action taken
 * on a boleto.
 *
 * @see CNAB400-ITAU.md - Tabela de Ocorrências
 */
export enum OccurrenceCode {
  /** Entry confirmed */
  ENTRY_CONFIRMED = '02',
  /** Entry rejected */
  ENTRY_REJECTED = '03',
  /** Data change accepted (new entry or change/exclusion accepted) */
  DATA_CHANGE_ACCEPTED = '04',
  /** Data change - write-off */
  DATA_CHANGE_WRITE_OFF = '05',
  /** Normal settlement */
  PAYMENT = '06',
  /** Partial settlement (smart collection B2B) */
  PARTIAL_PAYMENT = '07',
  /** Settlement at registry office */
  PAYMENT_REGISTRY_OFFICE = '08',
  /** Simple write-off (title removed from collection, not paid) */
  SIMPLE_WRITE_OFF = '09',
  /** Write-off because the title was settled */
  WRITE_OFF_SETTLED = '10',
  /** Outstanding title (monthly return only) */
  OUTSTANDING_TITLE = '11',
  /** Abatement granted */
  ABATEMENT_GRANTED = '12',
  /** Abatement canceled */
  ABATEMENT_CANCELED = '13',
  /** Due date changed */
  DUE_DATE_CHANGED = '14',
  /** Write-off rejected */
  WRITE_OFF_REJECTED = '15',
  /** Instruction rejected */
  INSTRUCTION_REJECTED = '16',
  /** Data change/exclusion rejected */
  DATA_CHANGE_REJECTED = '17',
  /** Contractual collection - instruction/change rejected or pending */
  CONTRACTUAL_COLLECTION_REJECTED = '18',
  /** Protest instruction receipt confirmed */
  PROTEST_INSTRUCTION_RECEIVED = '19',
  /** Protest cancellation instruction receipt confirmed (fee) */
  PROTEST_CANCELLATION_RECEIVED = '20',
  /** Do-not-protest instruction receipt confirmed */
  NO_PROTEST_INSTRUCTION_RECEIVED = '21',
  /** Title sent to registry office (fee) */
  SENT_TO_REGISTRY_OFFICE = '23',
  /** Protest instruction rejected, canceled or pending */
  PROTEST_INSTRUCTION_REJECTED = '24',
  /** Payer allegations */
  PAYER_ALLEGATION = '25',
  /** Collection notice fee */
  NOTICE_FEE = '26',
  /** Position statement fee */
  POSITION_STATEMENT_FEE = '27',
  /** Settlement report fee */
  SETTLEMENT_REPORT_FEE = '28',
  /** Overdue titles maintenance fee */
  OVERDUE_MAINTENANCE_FEE = '29',
  /** Monthly fees debit (entries and write-offs) */
  MONTHLY_FEES_DEBIT = '30',
  /** Write-off because the title was protested */
  WRITE_OFF_PROTESTED = '32',
  /** Protest costs */
  PROTEST_COSTS = '33',
  /** Protest cancellation costs */
  CANCELLATION_COSTS = '34',
  /** Registry office distributor costs */
  REGISTRY_DISTRIBUTOR_COSTS = '35',
  /** Public notice costs */
  NOTICE_PUBLICATION_COSTS = '36',
  /** Boleto issuance / duplicate sending fee */
  BOLETO_ISSUANCE_FEE = '37',
  /** Instruction fee */
  INSTRUCTION_FEE = '38',
  /** Occurrence fee */
  OCCURRENCE_FEE = '39',
  /** Monthly boleto issuance / duplicate sending fee */
  MONTHLY_BOLETO_ISSUANCE_FEE = '40',
  /** Monthly fees debit - position statement */
  MONTHLY_POSITION_STATEMENT_FEES = '41',
  /** Monthly fees debit - other instructions */
  MONTHLY_INSTRUCTION_FEES = '42',
  /** Monthly fees debit - overdue titles maintenance */
  MONTHLY_OVERDUE_MAINTENANCE_FEES = '43',
  /** Monthly fees debit - other occurrences */
  MONTHLY_OCCURRENCE_FEES = '44',
  /** Monthly fees debit - protest */
  MONTHLY_PROTEST_FEES = '45',
  /** Monthly fees debit - protest cancellation */
  MONTHLY_PROTEST_CANCELLATION_FEES = '46',
  /** Write-off with transfer to discount */
  WRITE_OFF_DISCOUNT_TRANSFER = '47',
  /** Judicial cancellation costs */
  JUDICIAL_CANCELLATION_COSTS = '48',
  /** Monthly fee - entries via correspondent banks */
  MONTHLY_CORRESPONDENT_ENTRY_FEE = '51',
  /** Monthly fee - write-offs */
  MONTHLY_WRITE_OFF_FEE = '52',
  /** Monthly fee - write-offs via correspondent banks */
  MONTHLY_CORRESPONDENT_WRITE_OFF_FEE = '53',
  /** Monthly fee - settlements */
  MONTHLY_SETTLEMENT_FEE = '54',
  /** Monthly fee - settlements via correspondent banks */
  MONTHLY_CORRESPONDENT_SETTLEMENT_FEE = '55',
  /** Irregularity costs */
  IRREGULARITY_COSTS = '56',
  /** Instruction canceled */
  INSTRUCTION_CANCELED = '57',
  /** Write-off by account credit through SISPAG */
  WRITE_OFF_SISPAG_CREDIT = '59',
  /** Carnet entry rejected */
  CARNET_ENTRY_REJECTED = '60',
  /** Title movement notice fee */
  MOVEMENT_NOTICE_FEE = '61',
  /** Monthly fee - title movement notice */
  MONTHLY_MOVEMENT_NOTICE_FEE = '62',
  /** Title judicially suspended */
  JUDICIALLY_SUSPENDED = '63',
  /** Entry confirmed with credit split */
  ENTRY_CONFIRMED_WITH_SPLIT = '64',
  /** Payment by cheque - awaiting clearing */
  CHEQUE_PAYMENT_PENDING = '65',
  /** Cheque returned */
  CHEQUE_RETURNED = '69',
  /** Entry registered, awaiting evaluation */
  ENTRY_PENDING_REVIEW = '71',
  /** Write-off by account credit through SISPAG without matching title */
  WRITE_OFF_SISPAG_CREDIT_UNMATCHED = '72',
  /** Simple collection entry confirmed - not accepted as contractual collection */
  SIMPLE_ENTRY_CONFIRMED = '73',
  /** Express negativation instruction rejected */
  NEGATIVATION_REJECTED = '74',
  /** Express negativation entry instruction receipt confirmed */
  NEGATIVATION_ENTRY_RECEIVED = '75',
  /** Cheque cleared */
  CHEQUE_CLEARED = '76',
  /** Express negativation exclusion instruction receipt confirmed */
  NEGATIVATION_EXCLUSION_RECEIVED = '77',
  /** Express negativation cancellation instruction receipt confirmed */
  NEGATIVATION_CANCELLATION_RECEIVED = '78',
  /** Express negativation informational */
  NEGATIVATION_INFORMATIONAL = '79',
  /** Express negativation entry confirmed - fee */
  NEGATIVATION_ENTRY_FEE = '80',
  /** Express negativation cancellation confirmed - fee */
  NEGATIVATION_CANCELLATION_FEE = '82',
  /** Express negativation exclusion due to settlement - fee */
  NEGATIVATION_SETTLEMENT_EXCLUSION_FEE = '83',
  /** Electronic active collection boleto fee (up to 3 sendings) */
  ACTIVE_COLLECTION_BOLETO_FEE = '85',
  /** Electronic active collection email fee */
  ACTIVE_COLLECTION_EMAIL_FEE = '86',
  /** Electronic active collection SMS fee */
  ACTIVE_COLLECTION_SMS_FEE = '87',
  /** Monthly electronic active collection boleto fee (up to 3 sendings) */
  MONTHLY_ACTIVE_COLLECTION_BOLETO_FEE = '88',
  /** Monthly electronic active collection email fee */
  MONTHLY_ACTIVE_COLLECTION_EMAIL_FEE = '89',
}

/**
 * Document Species Codes (Itaú)
 *
 * Types of documents that can be issued as boletos.
 *
 * @see CNAB400-ITAU.md - Espécie de Título
 */
export enum SpeciesCodeCnab400 {
  /** Mercantile duplicate */
  DUPLICATA_MERCANTIL = '01',

  /** Note/insurance */
  NOTA_SEGURO = '02',

  /** Receipt */
  RECIBO = '03',

  /** Contract */
  CONTRATO = '04',

  /** Service duplicate */
  DUPLICATA_SERVICO = '05',

  /** Rural credit */
  CREDITO_RURAL = '06',

  /** Rental */
  ALUGUEL = '07',

  /** Warrant */
  WARRANT = '08',

  /** Promissory note */
  NOTA_PROMISSORIA = '09',

  /** Direct debit */
  DEBITO_DIRETO = '10',

  /** Other */
  OUTROS = '99',
}

/**
 * Portfolio Codes (Itaú)
 *
 * Identifies the type of collection portfolio.
 *
 * @see CNAB400-ITAU.md - Carteiras
 */
export enum PortfolioCode {
  /** Simple collection */
  SIMPLES = '109',

  /** Registered collection */
  REGISTRADA = '112',

  /** Collection without registration - print by bank */
  SEM_REGISTRO_IMPRESSAO_BANCO = '103',

  /** Collection without registration - alternative print */
  SEM_REGISTRO_ALTERNATIVA = '104',

  /** Electronic collection */
  ELETRONICA = '180',

  /** Direct collection */
  DIRETA = '121',
}

/**
 * Acceptance Type Codes
 *
 * Indicates if the boleto was accepted by the payer.
 */
export enum AcceptanceTypeCnab400 {
  /** Accepted */
  ACCEPTED = 'A',

  /** Not accepted */
  NOT_ACCEPTED = 'N',
}

/**
 * Rejection Reason Codes (Itaú Return)
 *
 * Codes explaining why an entry or instruction was rejected.
 *
 * @see CNAB400-ITAU.md - Motivos de Rejeição
 */
export enum RejectionReasonCode {
  /** No rejection */
  NONE = '00',

  /** Invalid bank code */
  INVALID_BANK_CODE = '01',

  /** Invalid agency code */
  INVALID_AGENCY = '02',

  /** Invalid account number */
  INVALID_ACCOUNT = '03',

  /** Invalid account digit */
  INVALID_ACCOUNT_DIGIT = '04',

  /** Invalid portfolio code */
  INVALID_PORTFOLIO = '05',

  /** Invalid document species */
  INVALID_SPECIES = '06',

  /** Invalid instruction code */
  INVALID_INSTRUCTION = '07',

  /** Invalid our number */
  INVALID_OUR_NUMBER = '08',

  /** Duplicate our number */
  DUPLICATE_OUR_NUMBER = '09',

  /** Invalid payer CPF/CNPJ */
  INVALID_PAYER_TAX_ID = '10',

  /** Invalid due date */
  INVALID_DUE_DATE = '11',

  /** Invalid amount */
  INVALID_AMOUNT = '12',

  /** Invalid discount */
  INVALID_DISCOUNT = '13',

  /** Invalid fine */
  INVALID_FINE = '14',

  /** Invalid interest */
  INVALID_INTEREST = '15',

  /** Title already registered */
  ALREADY_REGISTERED = '16',

  /** Title not found */
  TITLE_NOT_FOUND = '17',

  /** Title already paid */
  ALREADY_PAID = '18',

  /** Title already protested */
  ALREADY_PROTESTED = '19',

  /** Title already canceled */
  ALREADY_CANCELED = '20',

  /** Insufficient balance */
  INSUFFICIENT_BALANCE = '21',

  /** Invalid message */
  INVALID_MESSAGE = '22',

  /** Processing deadline expired */
  DEADLINE_EXPIRED = '23',

  /** System error */
  SYSTEM_ERROR = '99',
}
