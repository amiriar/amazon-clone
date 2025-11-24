import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, Index } from 'typeorm';

@Entity('analytics_events')
export class AnalyticsEventEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  @Index()
  eventType: string;

  @Column('jsonb')
  payload: any;

  @Column({ nullable: true })
  @Index()
  userId: string;

  @CreateDateColumn()
  @Index()
  timestamp: Date;
}

