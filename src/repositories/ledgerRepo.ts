import { db } from "./inMemoryDb";
import { LedgerEntry } from "../domain/models";

export const ledgerRepo = {
  create(entry: LedgerEntry) {
    db.ledger.set(entry.id, entry);
    return entry;
  },
  list() {
    return Array.from(db.ledger.values());
  },
};
