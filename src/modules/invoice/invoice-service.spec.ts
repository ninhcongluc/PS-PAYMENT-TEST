import { InvoiceService } from './invoice.service';
import { InvoiceStatus } from '../../common/enums/invoice.enum';
import { HttpBadRequestException } from '../../common/exceptions/http-bad-request.exception';
import { ErrorCode } from '../../common/constants/ error-code';

describe('InvoiceService', () => {
  let service: InvoiceService;

  beforeEach(() => {
    service = new InvoiceService();
  });

  it('should create invoice with PENDING status', () => {
    const items = [{ description: 'phone', quantity: 1, unitPrice: 1000 }];

    const invoice = service.createInvoice(items, 0.1);

    expect(invoice.subtotal).toBe(1000);
    expect(invoice.totalPaid).toBe(0);
    expect(invoice.status).toBe(InvoiceStatus.PENDING);
  });

  it('should return invoice by id', () => {
    const items = [{ description: 'phone', quantity: 1, unitPrice: 1000 }];

    const invoice = service.createInvoice(items, 0.1);
    const found = service.getInvoiceById(invoice.id);

    expect(found).toEqual(invoice);
  });

  it('should throw error if invoice not found', () => {
    expect(() => service.getInvoiceById('non-existing-id')).toThrow(
      HttpBadRequestException,
    );

    try {
      service.getInvoiceById('non-existing-id');
    } catch (error: any) {
      expect(error.response.errorCode).toBe(ErrorCode.INVOICE_NOT_FOUND);
    }
  });
});
