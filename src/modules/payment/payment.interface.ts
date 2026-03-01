import { InvoiceStatus } from 'src/common/enums/invoice.enum';
import { PaymentMethod } from 'src/common/enums/payment.enum';

export interface Payment {
  id: string;
  invoiceId: string;
  amount: number;
  method: PaymentMethod;
  createdAt: Date;
}

export interface PaymentResult {
  payment: Payment;
  invoiceStatus: InvoiceStatus;
  remainingAmount: number;
}
