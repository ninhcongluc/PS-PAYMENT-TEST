import { InvoiceStatus } from '../../common/enums/invoice.enum';
import { InvoiceCalculationService } from './invoice-calculation.service';
import { generateId } from '../../common/utils/common.util';
import { Invoice, InvoiceItem } from './invoice.interface';
import { HttpBadRequestException } from '../../common/exceptions/http-bad-request.exception';
import { ErrorCode } from '../../common/constants/ error-code';

export class InvoiceService {
  private invoices: Invoice[] = [];
  private calculationService = new InvoiceCalculationService();

  createInvoice(items: InvoiceItem[], gstRate: number): Invoice {
    const calculation = this.calculationService.calculateInvoiceTotal(
      items,
      gstRate,
    );

    const invoice: Invoice = {
      id: generateId(),
      items,
      subtotal: calculation.subtotal,
      gst: calculation.tax,
      total: calculation.total,
      totalPaid: 0,
      status: InvoiceStatus.PENDING,
    };

    this.invoices.push(invoice);

    return invoice;
  }

  getInvoiceById(id: string): Invoice {
    const invoice = this.invoices.find((i) => i.id === id);

    if (!invoice) {
      throw new HttpBadRequestException(ErrorCode.INVOICE_NOT_FOUND);
    }

    return invoice;
  }

  updateStatus(invoice: Invoice): void {
    if (invoice.totalPaid === 0) {
      invoice.status = InvoiceStatus.PENDING;
    } else if (invoice.totalPaid < invoice.total) {
      invoice.status = InvoiceStatus.PARTIAL;
    } else if (invoice.totalPaid === invoice.total) {
      invoice.status = InvoiceStatus.PAID;
    } else {
      invoice.status = InvoiceStatus.OVERPAID;
    }
  }
}
