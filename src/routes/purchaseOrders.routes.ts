import { Router } from "express";
import { purchaseOrderController } from "../controllers/purchaseOrderController";

export const purchaseOrdersRouter = Router();
purchaseOrdersRouter.post("/purchase-orders", purchaseOrderController.create);
