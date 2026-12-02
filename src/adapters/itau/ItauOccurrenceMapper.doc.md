# ItauOccurrenceMapper

## Overview

Normalizes Itaú CNAB400 return occurrence codes into semantic categories that are easier for SDK consumers to handle.

## Responsibilities

- Declare the canonical map of supported Itaú occurrence codes.
- Validate whether a raw occurrence code is supported.
- Translate a bank-specific code into a normalized category and description.
- Source of truth: Itaú "Cobrança CNAB 400" layout (jan/2017), table "(17) Código de Ocorrência (arquivo retorno)". Only `settlement` (06, 07, 08, 76) means money received; `09` is a simple write-off (maintenance) and `29` is an overdue-title maintenance fee (charge).

## Inputs and outputs

- Inputs:
  - `occurrenceCode: string`
- Outputs:
  - `ITAU_OCCURRENCE_CODE_MAP`
  - `isValidItauOccurrenceCode(occurrenceCode)`
  - `mapItauOccurrenceCode(occurrenceCode)`

## API / Signature

```ts
export const ITAU_OCCURRENCE_CODE_MAP: Record<ItauOccurrenceCode, ItauOccurrenceMapping>;

export function isValidItauOccurrenceCode(
  occurrenceCode: string,
): occurrenceCode is ItauOccurrenceCode;

export function mapItauOccurrenceCode(occurrenceCode: string): ItauOccurrenceMapping;
```

## Main flow

```mermaid
flowchart TD
  A[Raw occurrence code] --> B{Supported code?}
  B -- No --> C[Throw explicit error]
  B -- Yes --> D[Return normalized mapping]
```

## Error handling and edge cases

- Rejects non-numeric values.
- Rejects numeric codes not present in the Itaú occurrence map.
- Preserves the original bank code in the returned normalized object.

## Examples

```ts
isValidItauOccurrenceCode('06'); // true

mapItauOccurrenceCode('06');
// {
//   code: '06',
//   category: 'settlement',
//   description: 'Normal settlement',
// }
```

## Dependencies and integrations

- Depends on `src/types/adapters/itau/index.ts`.
- Is consumed by `src/adapters/itau/ItauAdapter.ts`.