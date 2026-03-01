export interface Receipt {
  receiptId: string;
  invoiceId: string;
  paymentId: string;
  amountPaid: number;
  invoiceTotal: number;
  issuedAt: Date;
}
