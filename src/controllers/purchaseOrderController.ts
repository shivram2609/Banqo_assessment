import { Request, Response } from "express";
import { purchaseOrderService } from "../services/purchaseOrderService";

export const purchaseOrderController = {
  create: (req: Request, res: Response) => {
    const result = purchaseOrderService.createPurchaseOrder(req.body);
    return res.status(201).json(result);
  },
};
