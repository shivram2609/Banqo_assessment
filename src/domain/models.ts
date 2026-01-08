import { DocumentType, POStatus } from "./enums";

export interface PurchaseOrder {
  id: string;
  poNumber: string;
  supplierId: string;
  status: POStatus;
  createdAt: string;
}

export interface Document {
  id: string;
  type: DocumentType;
  reference: string;
  uploadedAt: string;
}

export interface Transaction {
  id: string;
  purchaseOrderId: string;
  invoiceAmountCents: number;

  documents: Document[];

  fundingEligibility: {
    hasInvoice: boolean;
    hasPOS: boolean;
    isEligible: boolean;
  };

  funding?: FundingRequest;
  createdAt: string;
}

export interface FundingRequest {
  id: string;
  transactionId: string;
  requestedAt: string;
  approvedAt?: string;
  discountRate: number; 
  grossAmountCents: number;
  discountCents: number;
  netPaidCents: number;

  status: "APPROVED";
}

export interface LedgerEntry {
  id: string;
  transactionId: string;
  grossAmountCents: number;
  discountCents: number;
  netPaidCents: number;
  createdAt: string;
}
