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

### Install
npm install


### For Dev
npm run dev

http://localhost:3000

### Build & Start
npm run build
npm start

## Endpoints
Please Check test-routes.txt.

