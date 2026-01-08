import { db } from "./inMemoryDb";
import { Transaction } from "../domain/models";

export const transactionRepo = {
  create(tx: Transaction) {
    db.transactions.set(tx.id, tx);
    return tx;
  },
  getById(id: string) {
    return db.transactions.get(id) || null;
  },
  update(tx: Transaction) {
    db.transactions.set(tx.id, tx);
    return tx;
  },
};
