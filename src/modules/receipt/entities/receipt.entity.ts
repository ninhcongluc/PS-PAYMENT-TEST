import { Payment } from 'src/modules/payment/entities/payment.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { ReceiptItem } from './receipt-item.entity';

@Entity('receipts')
export class Receipt {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @OneToOne(() => Payment, (payment) => payment.receipt)
  @JoinColumn()
  payment: Payment;

  @Column({ unique: true })
  receiptNumber: string;

  @Column({ type: 'timestamp' })
  receiptDate: Date;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  totalPaid: number;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  remainingBalance: number;

  @OneToMany(() => ReceiptItem, (item) => item.receipt, {
    cascade: true,
    eager: true,
  })
  items: ReceiptItem[];
}
