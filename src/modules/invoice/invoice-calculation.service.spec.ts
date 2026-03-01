import { InvoiceCalculationService } from './invoice-calculation.service';
import { HttpBadRequestException } from '../../common/exceptions/http-bad-request.exception';
import { ErrorCode } from '../../common/constants/ error-code';

describe('InvoiceCalculationService', () => {
  let service: InvoiceCalculationService;

  beforeEach(() => {
    service = new InvoiceCalculationService();
  });

  describe('Basic calculation', () => {
    it('should calculate subtotal, gst and total correctly', () => {
      const items = [
        { description: 'Monthly free', quantity: 1, unitPrice: 500.0 },
        { description: 'Activity free', quantity: 2, unitPrice: 25.5 },
      ];

      const result = service.calculateInvoiceTotal(items, 0.07);

      expect(result.subtotal).toBe(551.0);
      expect(result.tax).toBe(38.57);
      expect(result.total).toBe(589.57);
    });
  });

  describe('Edge cases', () => {
    it('should return 0 for empty items', () => {
      const result = service.calculateInvoiceTotal([], 0.1);

      expect(result.subtotal).toBe(0);
      expect(result.tax).toBe(0);
      expect(result.total).toBe(0);
    });

    it('should throw error if quantity is negative', () => {
      const items = [
        { description: 'Invalid Item', quantity: -1, unitPrice: 100 },
      ];

      expect(() => service.calculateInvoiceTotal(items, 0.1)).toThrow(
        HttpBadRequestException,
      );

      try {
        service.calculateInvoiceTotal(items, 0.1);
      } catch (error: any) {
        expect(error.response.errorCode).toBe(ErrorCode.INVALID_QUANTITY);
      }
    });

    it('should throw error if unit price is negative', () => {
      const items = [
        { description: 'Invalid Item', quantity: 1, unitPrice: -100 },
      ];

      expect(() => service.calculateInvoiceTotal(items, 0.1)).toThrow(
        HttpBadRequestException,
      );

      try {
        service.calculateInvoiceTotal(items, 0.1);
      } catch (error: any) {
        expect(error.response.errorCode).toBe(ErrorCode.INVALID_UNIT_PRICE);
      }
    });

    it('should handle zero GST', () => {
      const items = [{ description: 'Item A', quantity: 2, unitPrice: 100 }];

      const result = service.calculateInvoiceTotal(items, 0);

      expect(result.subtotal).toBe(200);
      expect(result.tax).toBe(0);
      expect(result.total).toBe(200);
    });

    it('should round to 2 decimal places', () => {
      const items = [{ description: 'Item A', quantity: 1, unitPrice: 99.999 }];

      const result = service.calculateInvoiceTotal(items, 0.1);

      expect(result.subtotal).toBeCloseTo(100, 2);
      expect(result.tax).toBeCloseTo(10, 2);
      expect(result.total).toBeCloseTo(110, 2);
    });

    it('should handle very large amounts correctly', () => {
      const items = [
        {
          description: 'Enterprise Contract',
          quantity: 1_000_000,
          unitPrice: 9_999_999,
        },
      ];

      const result = service.calculateInvoiceTotal(items, 0.07);

      expect(result.subtotal).toBeGreaterThan(0);
      expect(result.total).toBeGreaterThan(result.subtotal);
    });
  });
});
