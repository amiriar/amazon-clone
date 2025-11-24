import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity('notifications')
export class NotificationEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  type: string;

  @Column()
  recipient: string;

  @Column({ nullable: true })
  subject: string;

  @Column('text')
  body: string;

  @Column()
  status: string;

  @CreateDateColumn()
  createdAt: Date;
}

