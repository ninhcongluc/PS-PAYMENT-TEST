import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Receipt } from './receipt.entity';

@Entity('receipt_items')
export class ReceiptItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Receipt, (receipt) => receipt.items, {
    onDelete: 'CASCADE',
  })
  receipt: Receipt;

  @Column()
  invoiceItemId: string;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  allocatedAmount: number;
}
