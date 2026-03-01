import { getStatus } from '../../common/utils/payment.util';
import { InvoiceStatus } from '../../common/enums/invoice.enum';
import { round } from '../../common/utils/common.util';

describe('Payment Logic Simulation', () => {
  describe('Payment Logic Simulation', () => {
    it('Scenario 2: Partial + Overpayment', () => {
      const invoice = {
        totalAmount: 1000,
        totalPaid: 0,
        outstandingAmount: 1000,
        status: InvoiceStatus.PENDING,
      };

      const applyPayment = (amount: number) => {
        invoice.totalPaid += amount;

        invoice.outstandingAmount = round(
          invoice.totalAmount - invoice.totalPaid,
        );

        invoice.status = getStatus(invoice.totalAmount, invoice.totalPaid);
      };

      // Payment 1
      applyPayment(300);

      expect(invoice.outstandingAmount).toBe(700);
      expect(invoice.status).toBe(InvoiceStatus.PARTIAL);

      // Payment 2 (overpay)
      applyPayment(750);

      expect(invoice.outstandingAmount).toBe(-50);
      expect(invoice.status).toBe(InvoiceStatus.OVERPAID);
    });
  });

  describe('Multiple payments for same invoice', () => {
    it('should update invoice status correctly with multiple payments', () => {
      const invoiceTotal = 100;

      let totalPaid = 0;

      // Payment 1
      totalPaid += 40;
      expect(getStatus(invoiceTotal, totalPaid)).toBe(InvoiceStatus.PARTIAL);

      // Payment 2
      totalPaid += 30;
      expect(getStatus(invoiceTotal, totalPaid)).toBe(InvoiceStatus.PARTIAL);

      // Payment 3 (overpay)
      totalPaid += 50;
      expect(getStatus(invoiceTotal, totalPaid)).toBe(InvoiceStatus.OVERPAID);
    });
  });
});
