import { transactionRepo } from "../repositories/transactionRepo";
import { ledgerRepo } from "../repositories/ledgerRepo";
import { ApiError } from "../errors/ApiError";
import { newId } from "../utils/id";
import { roundCents } from "../utils/money";

const DISCOUNT_RATE = 0.02; // 2%

export const fundingService = {
  requestFunding(transactionId: string) {
    const tx = transactionRepo.getById(transactionId);
    if (!tx) throw new ApiError(404, "Transaction not found");

    if (!tx.fundingEligibility.hasPOS) {
      throw new ApiError(422, "Cannot request funding: POS document is missing");
    }
    if (!tx.fundingEligibility.hasInvoice) {
      throw new ApiError(422, "Cannot request funding: INVOICE document is missing");
    }

    if (tx.funding) {
      throw new ApiError(409, "Funding already approved for this transaction");
    }

    const gross = tx.invoiceAmountCents;
    const discount = roundCents(gross * DISCOUNT_RATE);
    const net = gross - discount;

    const now = new Date().toISOString();

    const funding = {
      id: newId("fund"),
      transactionId: tx.id,
      requestedAt: now,
      approvedAt: now,
      discountRate: DISCOUNT_RATE,
      grossAmountCents: gross,
      discountCents: discount,
      netPaidCents: net,
      status: "APPROVED" as const,
    };

    tx.funding = funding;
    transactionRepo.update(tx);

    const entry = ledgerRepo.create({
      id: newId("led"),
      transactionId: tx.id,
      grossAmountCents: gross,
      discountCents: discount,
      netPaidCents: net,
      createdAt: now,
    });

    return {
      message: "Funding approved and ledger entry recorded",
      transactionId: tx.id,
      funding,
      ledgerEntry: entry,
    };
  },
};
