import { Router } from "express";
import { transactionController } from "../controllers/transactionController";

export const transactionsRouter = Router();
transactionsRouter.post("/transactions/:id/documents", transactionController.uploadDocument);
transactionsRouter.post("/transactions/:id/request-funding", transactionController.requestFunding);
