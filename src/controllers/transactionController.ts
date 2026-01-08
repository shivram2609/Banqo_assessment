import { Request, Response } from "express";
import { transactionService } from "../services/transactionService";
import { fundingService } from "../services/fundingService";
import { DocumentType } from "../domain/enums";
import { ApiError } from "../errors/ApiError";

export const transactionController = {
  uploadDocument: (req: Request, res: Response) => {
    const txId = req.params.id;

    const { type, reference } = req.body as { type: string; reference: string };

    if (type !== DocumentType.INVOICE && type !== DocumentType.POS) {
      throw new ApiError(400, "type must be either INVOICE or POS");
    }

    const updated = transactionService.addDocument(txId, {
      type: type as DocumentType,
      reference,
    });

    return res.status(200).json(updated);
  },

  requestFunding: (req: Request, res: Response) => {
    const txId = req.params.id;
    const result = fundingService.requestFunding(txId);
    return res.status(200).json(result);
  },
};
