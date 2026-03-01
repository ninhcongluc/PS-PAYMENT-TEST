import { InvoiceStatus } from '../enums/invoice.enum';

export function getStatus(total: number, paid: number): InvoiceStatus {
  if (paid === 0) return InvoiceStatus.PENDING;
  if (paid < total) return InvoiceStatus.PARTIAL;
  if (paid === total) return InvoiceStatus.PAID;
  return InvoiceStatus.OVERPAID;
}
