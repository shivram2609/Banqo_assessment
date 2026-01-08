# Banqo Full-Stack Engineer Assessment (Backend)

Node.js + TypeScript + Express implementation of a simplified supply-chain financing workflow.


This project implements a simplified backend workflow for a supply-chain financing platform.
The focus is correctness, clarity, and clean structure rather than completeness or scale.

## Features
- Create / ingest Purchase Orders (creates a Transaction)
- Upload documents (INVOICE, POS) to a transaction
- Request funding (only allowed when both INVOICE + POS exist)
- Apply fixed discount (2%)
- Record an internal LedgerEntry

## Tech
- Node.js
- TypeScript
- Express
- In-memory storage (Map)

## How to Run

Important: Make sure your System has node installed (version >= 22.21.1).

### Install
npm install


### For Dev
npm run dev

http://localhost:3000

### Build & Start
npm run build
npm start

http://localhost:3000

## Endpoints
Please Check test-routes.txt.


## Rules:

1. Fails if POS is missing
2. Fails if Invoice is missing
3. Succeeds only when both exist
4. Applies a fixed 2% discount
5. Records a ledger entry

## Assumptions

1. Invoice amount is provided at PO creation time for simplicity.
2. Funding approval is immediate (no async approval workflow).
3. Monetary values are stored as integer cents to avoid floating-point issues.
4. Data is stored in memory and resets on server restart.
5. Authentication and persistence are intentionally omitted per assessment instructions.

## Notes

The code is structured using clear separation of concerns:
1. Controllers handle HTTP
2. Services contain business logic
3. Repositories abstract storage
4. Domain models define core entities