import { Router } from "express";
import { purchaseOrdersRouter } from "./purchaseOrders.routes";
import { transactionsRouter } from "./transactions.routes";

export const router = Router();
router.use(purchaseOrdersRouter);
router.use(transactionsRouter);
