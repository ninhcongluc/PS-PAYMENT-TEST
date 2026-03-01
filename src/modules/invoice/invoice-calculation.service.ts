import { round } from '../../common/utils/common.util';
import { InvoiceItem, InvoiceTotals } from './invoice.interface';
import { HttpBadRequestException } from '../../common/exceptions/http-bad-request.exception';
import { ErrorCode } from '../../common/constants/ error-code';

export class InvoiceCalculationService {
  calculateInvoiceTotal(items: InvoiceItem[], taxRate: number): InvoiceTotals {
    if (!Array.isArray(items) || items.length === 0) {
      return { subtotal: 0, tax: 0, total: 0 };
    }

    if (!Number.isFinite(taxRate) || taxRate < 0) {
      throw new HttpBadRequestException(ErrorCode.INVALID_TAX_RATE);
    }

    let subtotal = 0;

    for (const item of items) {
      if (!item) {
        throw new HttpBadRequestException(ErrorCode.INVOICE_ITEM_REQUIRED);
      }

      if (!Number.isFinite(item.quantity) || item.quantity < 0) {
        throw new HttpBadRequestException(ErrorCode.INVALID_QUANTITY);
      }

      if (!Number.isFinite(item.unitPrice) || item.unitPrice < 0) {
        throw new HttpBadRequestException(ErrorCode.INVALID_UNIT_PRICE);
      }

      subtotal += item.quantity * item.unitPrice;
    }

    subtotal = round(subtotal);
    const tax = round(subtotal * taxRate);
    const total = round(subtotal + tax);

    return { subtotal, tax, total };
  }
}
