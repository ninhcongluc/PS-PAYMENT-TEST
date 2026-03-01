import { Invoice } from 'src/modules/invoice/entities/invoice.entity';
import { PaymentMethod, PaymentStatus } from 'src/common/enums/payment.enum';
import {
  Column,
  Entity,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Receipt } from 'src/modules/receipt/entities/receipt.entity';

@Entity('payments')
export class Payment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Invoice, (invoice) => invoice.payments)
  invoice: Invoice;

  @Column({
    type: 'enum',
    enum: PaymentMethod,
  })
  paymentMethod: PaymentMethod;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  amount: number;

  @Column({ type: 'timestamp' })
  paymentDate: Date;

  @Column()
  referenceNumber: string;

  @Column({
    type: 'enum',
    enum: PaymentStatus,
  })
  status: PaymentStatus;

  @OneToOne(() => Receipt, (receipt) => receipt.payment, {
    cascade: true,
  })
  receipt: Receipt;
}
