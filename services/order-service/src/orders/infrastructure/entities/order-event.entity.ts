import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, Index } from 'typeorm';

@Entity('order_events')
export class OrderEventEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  @Index()
  orderId: string;

  @Column()
  eventType: string;

  @Column('jsonb')
  eventData: any;

  @CreateDateColumn()
  createdAt: Date;
}

