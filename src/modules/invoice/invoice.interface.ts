import { InvoiceStatus } from 'src/common/enums/invoice.enum';

export interface Invoice {
  id: string;
  items: InvoiceItem[];

  subtotal: number;
  gst: number;
  total: number;

  totalPaid: number;
  status: InvoiceStatus;
}
export interface InvoiceItem {
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface InvoiceTotals {
  subtotal: number;
  tax: number;
  total: number;
}
