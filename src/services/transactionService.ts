import { DocumentType } from "../domain/enums";
import { Document, Transaction } from "../domain/models";
import { transactionRepo } from "../repositories/transactionRepo";
import { ApiError } from "../errors/ApiError";
import { newId } from "../utils/id";

function recomputeEligibility(tx: Transaction): Transaction {
  const hasInvoice = tx.documents.some((d) => d.type === DocumentType.INVOICE);
  const hasPOS = tx.documents.some((d) => d.type === DocumentType.POS);

  tx.fundingEligibility = {
    hasInvoice,
    hasPOS,
    isEligible: hasInvoice && hasPOS,
  };

  return tx;
}

export const transactionService = {
  getTransactionOrThrow(transactionId: string): Transaction {
    const tx = transactionRepo.getById(transactionId);
    if (!tx) throw new ApiError(404, "Transaction not found");
    return tx;
  },

  addDocument(transactionId: string, input: { type: DocumentType; reference: string }) {
    const tx = this.getTransactionOrThrow(transactionId);

    if (!input.reference || typeof input.reference !== "string") {
      throw new ApiError(400, "reference is required and must be a string");
    }

    // Prevent duplicates for same doc type (keeps workflow explicit)
    if (tx.documents.some((d) => d.type === input.type)) {
      throw new ApiError(409, `Document of type ${input.type} already uploaded`);
    }

    const doc: Document = {
      id: newId("doc"),
      type: input.type,
      reference: input.reference,
      uploadedAt: new Date().toISOString(),
    };

    tx.documents.push(doc);
    recomputeEligibility(tx);
    transactionRepo.update(tx);

    return tx;
  },
};
