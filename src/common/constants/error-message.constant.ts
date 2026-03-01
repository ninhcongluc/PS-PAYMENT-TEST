import { ErrorCode } from './ error-code';

export const ERROR_MESSAGES: Record<ErrorCode, string> = {
  // INVOICE
  [ErrorCode.INVALID_QUANTITY]: 'Quantity cannot be negative',
  [ErrorCode.INVALID_UNIT_PRICE]: 'Unit price cannot be negative',
  [ErrorCode.INVALID_TAX_RATE]: 'Tax rate must be a non-negative number',
  [ErrorCode.INVOICE_ITEM_REQUIRED]: 'Invoice item is required',
  [ErrorCode.INVOICE_NOT_FOUND]: 'Invoice not found',

  // PAYMENT
  [ErrorCode.PAYMENT_AMOUNT_INVALID]: 'Payment amount must be greater than 0',
  [ErrorCode.INVOICE_REQUIRED]: 'Invoice is required',
};
