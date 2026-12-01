# ItauReturnMapper

## Overview

Maps Itaú CNAB400 return-only metadata that is not covered by occurrence mapping, focusing on liquidation channel codes and rejection message area normalization.

## Responsibilities

- Map Itaú liquidation codes (positions 393-394) to channel group and funds availability, following note 28 of the Itaú "Cobrança CNAB 400" layout (January 2017): 24 codes such as `AA` (Itaú ATM), `BL` (Itaú Bankline), `B0`-`B7` (other banks), `CI` (Itaú correspondent), `ST` (SELTEC).
- Categories: `itau`, `other-bank`, `correspondent`, `notary`, `other`; funds: `available` or `to-clear` (note 28 "recurso"), `unknown` for codes missing from the table.
- Accept any well-formed code (two letters or digits, trimmed and uppercased): codes added by the bank after the layout edition (e.g. `B9`) map to `other` / `unknown` instead of being rejected.
- Normalize rejection message area into code-based or text-based metadata.
- Prioritize known rejection code catalog descriptions before generic fallback descriptions.
- Expose the source of each rejection description (`catalog`, `fallback`, `free-text`).
- Normalize numeric rejection codes to 8 digits before catalog/fallback resolution.
- Trim surrounding whitespace from rejection message content before normalization.

## Inputs and outputs

- Inputs:
  - `liquidationCode: string`
  - `rejectionMessage: string | undefined`
- Outputs:
  - `ItauLiquidationMapping`
  - `ItauRejectionMessageMapping | undefined`

## API / Signature

```ts
export const ITAU_LIQUIDATION_CODE_MAP: Record<ItauLiquidationCode, ItauLiquidationMapping>;

export function isValidItauLiquidationCode(
  liquidationCode: string,
): boolean;

export function mapItauLiquidationCode(liquidationCode: string): ItauLiquidationMapping;

export function mapItauRejectionMessage(
  rejectionMessage: string | undefined,
): ItauRejectionMessageMapping | undefined;
```

## Main flow

```mermaid
flowchart TD
  A[Return metadata fields] --> B{Liquidation code present?}
  B -- Yes --> C[Validate and map liquidation channel]
  B -- No --> D[Skip liquidation mapping]
  A --> E{Rejection message present?}
  E -- Yes --> F[Normalize as code or text]
  E -- No --> G[Return undefined]
```

## Error handling and edge cases

- Rejects malformed liquidation codes (not two letters or digits) in the strict mapping function.
- Returns `undefined` for empty rejection message area.
- Returns `undefined` for blank/whitespace-only rejection message area.
- Returns `undefined` for all-zero numeric rejection message payloads.
- Distinguishes numeric rejection payloads from free-text messages.
- Uses known-code descriptions when available, otherwise falls back to generic code description.
- Adds `source` metadata so SDK consumers can distinguish catalog-driven versus inferred descriptions.
- Converts short numeric codes (for example `1`) to canonical 8-digit codes (`00000001`).
- Includes a known-code catalog with common Itaú rejection causes (`00000001`, `00000002`, `00000003`, `00000004`, `00000005`, `00000006`, `00000010`).

## Examples

```ts
mapItauLiquidationCode('B1');
// { code: 'B1', category: 'other-bank', funds: 'to-clear', description: 'Other banks - barcode' }

mapItauLiquidationCode(' b9 ');
// { code: 'B9', category: 'other', funds: 'unknown', description: 'Itaú liquidation code B9 is not in the CNAB400 layout table (note 28)' }

mapItauRejectionMessage('12345678');
// {
//   raw: '12345678',
//   category: 'code',
//   code: '12345678',
//   source: 'fallback',
//   description: 'Itaú rejection code from return message area: 12345678'
// }

mapItauRejectionMessage('00000001');
// {
//   raw: '00000001',
//   category: 'code',
//   code: '00000001',
//   source: 'catalog',
//   description: 'Rejected due to invalid wallet code'
// }

mapItauRejectionMessage('1');
// {
//   raw: '1',
//   category: 'code',
//   code: '00000001',
//   source: 'catalog',
//   description: 'Rejected due to invalid wallet code'
// }

mapItauRejectionMessage('123');
// {
//   raw: '123',
//   category: 'code',
//   code: '00000123',
//   source: 'fallback',
//   description: 'Itaú rejection code from return message area: 00000123'
// }

mapItauRejectionMessage('TITLEERR');
// {
//   raw: 'TITLEERR',
//   category: 'text',
//   source: 'free-text',
//   description: 'Itaú free-text rejection message from return message area'
// }

mapItauRejectionMessage('  TITLEERR  ');
// {
//   raw: 'TITLEERR',
//   category: 'text',
//   source: 'free-text',
//   description: 'Itaú free-text rejection message from return message area'
// }
```

## Dependencies and integrations

- Depends on `src/types/adapters/itau/index.ts`.
- Depends on `src/constants/bancos/ItauRejectionCodes.ts`.
- Consumed by `src/adapters/itau/ItauAdapter.ts`.
