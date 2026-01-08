import { db } from "./inMemoryDb";
import { PurchaseOrder } from "../domain/models";

export const purchaseOrderRepo = {
  create(po: PurchaseOrder) {
    db.purchaseOrders.set(po.id, po);
    return po;
  },
  getById(id: string) {
    return db.purchaseOrders.get(id) || null;
  },
};
