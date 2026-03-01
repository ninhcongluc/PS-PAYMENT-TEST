import { Injectable } from '@nestjs/common';
import { InvoiceStatus } from 'src/common/enums/invoice.enum';
import { PaymentMethod } from 'src/common/enums/payment.enum';
import { Payment, PaymentResult } from './payment.interface';
import { Invoice } from '../invoice/invoice.interface';
import { generateId, round } from 'src/common/utils/common.util';
import { HttpBadRequestException } from '../../common/exceptions/http-bad-request.exception';
import { ErrorCode } from '../../common/constants/ error-code';

@Injectable()
export class PaymentService {
  processPayment(
    invoice: Invoice,
    paymentAmount: number,
    paymentMethod: PaymentMethod,
  ): PaymentResult {
    if (!invoice) {
      throw new HttpBadRequestException(ErrorCode.INVOICE_REQUIRED);
    }

    if (!Number.isFinite(paymentAmount) || paymentAmount <= 0) {
      throw new HttpBadRequestException(ErrorCode.PAYMENT_AMOUNT_INVALID);
    }

    invoice.totalPaid += paymentAmount;

    let newStatus: InvoiceStatus;

    if (invoice.totalPaid === 0) {
      newStatus = InvoiceStatus.PENDING;
    } else if (invoice.totalPaid < invoice.total) {
      newStatus = InvoiceStatus.PARTIAL;
    } else if (invoice.totalPaid === invoice.total) {
      newStatus = InvoiceStatus.PAID;
    } else {
      newStatus = InvoiceStatus.OVERPAID;
    }

    invoice.status = newStatus;

    const payment: Payment = {
      id: generateId(),
      invoiceId: invoice.id,
      amount: paymentAmount,
      method: paymentMethod,
      createdAt: new Date(),
    };

    return {
      payment,
      invoiceStatus: newStatus,
      remainingAmount: round(invoice.total - invoice.totalPaid),
    };
  }
}
