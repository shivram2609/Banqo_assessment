import { LedgerEntry, PurchaseOrder, Transaction } from "../domain/models";

export const db = {
  purchaseOrders: new Map<string, PurchaseOrder>(),
  transactions: new Map<string, Transaction>(),
  ledger: new Map<string, LedgerEntry>(),
};
