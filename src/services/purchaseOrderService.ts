import { POStatus } from "../domain/enums";
import { PurchaseOrder, Transaction } from "../domain/models";
import { purchaseOrderRepo } from "../repositories/purchaseOrderRepo";
import { transactionRepo } from "../repositories/transactionRepo";
import { newId } from "../utils/id";
import { ApiError } from "../errors/ApiError";
import { assertPositiveInt } from "../utils/money";

export const purchaseOrderService = {
  createPurchaseOrder(input: {
    poNumber: string;
    supplierId: string;
    invoiceAmountCents: number;
  }): { purchaseOrder: PurchaseOrder; transaction: Transaction } {
    const { poNumber, supplierId } = input;
    if (!poNumber || typeof poNumber !== "string") {
      throw new ApiError(400, "poNumber is required and must be a string");
    }
    if (!supplierId || typeof supplierId !== "string") {
      throw new ApiError(400, "supplierId is required and must be a string");
    }

    const invoiceAmountCents = assertPositiveInt(input.invoiceAmountCents, "invoiceAmountCents");

    const now = new Date().toISOString();

    const purchaseOrder: PurchaseOrder = {
      id: newId("po"),
      poNumber,
      supplierId,
      status: POStatus.ISSUED,
      createdAt: now,
    };

    const transaction: Transaction = {
      id: newId("tx"),
      purchaseOrderId: purchaseOrder.id,
      invoiceAmountCents,
      documents: [],
      fundingEligibility: {
        hasInvoice: false,
        hasPOS: false,
        isEligible: false,
      },
      createdAt: now,
    };

    purchaseOrderRepo.create(purchaseOrder);
    transactionRepo.create(transaction);

    return { purchaseOrder, transaction };
  },
};
