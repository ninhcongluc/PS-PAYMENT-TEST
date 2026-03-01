import { Injectable } from '@nestjs/common';
import { Payment } from '../payment/entities/payment.entity';
import { Invoice } from '../invoice/entities/invoice.entity';
import { generateId } from 'src/common/utils/common.util';
import { Receipt } from './receipt.interface';

@Injectable()
export class ReceiptService {
  generateReceipt(payment: Payment, invoice: Invoice): Receipt {
    return {
      receiptId: generateId(),
      invoiceId: invoice.id,
      paymentId: payment.id,
      amountPaid: payment.amount,
      invoiceTotal: invoice.totalAmount,
      issuedAt: new Date(),
    };
  }
}
