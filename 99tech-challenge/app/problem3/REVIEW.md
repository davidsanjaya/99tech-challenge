# Problem 3 Review

## 1. Missing Imports and Undefined References

### Problem

The component references several identifiers that are not defined anywhere:

- useMemo
- BoxProps
- WalletRow
- useWalletBalances
- usePrices
- classes

This causes compilation errors and prevents the component from running.

### Fix

Import the missing dependencies or create implementations for them.

Example:

```ts
import { useMemo } from "react";
import WalletRow from "./WalletRow";
import { useWalletBalances } from "./hooks/useWalletBalances";
import { usePrices } from "./hooks/usePrices";
```

## If these dependencies do not exist, they should be implemented or mocked.

Then:

````md
## 2. WalletBalance Type Does Not Match Usage

### Problem

The WalletBalance interface is declared as:

```ts
interface WalletBalance {
  currency: string;
  amount: number;
}
```
````

However the code later accesses:

balance.blockchain

The interface definition does not contain this property.

Impact

TypeScript compilation fails and the actual data structure is unclear.

Fix
interface WalletBalance {
currency: string;
blockchain: Blockchain;
amount: number;
}

---

Then:

`````md
## 3. Use of any

### Problem

````ts
const getPriority = (blockchain: any): number

Using any removes type safety.

Impact

Invalid blockchain values can be passed without TypeScript warnings.

Fix
type Blockchain =
  | "Osmosis"
  | "Ethereum"
  | "Arbitrum"
  | "Zilliqa"
  | "Neo";


const getPriority = (blockchain: Blockchain): number


---


Then:


```md
## 4. Incorrect Filtering Logic


### Problem


The current implementation:


```ts
if (lhsPriority > -99) {
  if (balance.amount <= 0) {
    return true;
  }
}

keeps balances with zero or negative amounts.

Impact

Wallet rows with no usable balance are displayed.

Fix
return lhsPriority > -99 && balance.amount > 0;


---


And continue like that for all 12 issues.


---


For the code itself, I'd also create a **working refactor**.


Something like:


```txt
problem3/
├── page.tsx
├── WalletRow.tsx
├── types.ts
└── REVIEW.md

with:

// types.ts


export type Blockchain =
  | "Osmosis"
  | "Ethereum"
  | "Arbitrum"
  | "Zilliqa"
  | "Neo";


export interface WalletBalance {
  currency: string;
  blockchain: Blockchain;
  amount: number;
}


export interface FormattedWalletBalance extends WalletBalance {
  formatted: string;
}

and a clean WalletRow.tsx.
````
`````

```

# Problem 2 - Currency Swap

## Run

npm install
npm run dev

## Build

npm run build

## Features

- Currency swap form
- Searchable token selector
- Token icons
- Exchange rate calculation
- Loading state simulation
- Responsive layout
```
