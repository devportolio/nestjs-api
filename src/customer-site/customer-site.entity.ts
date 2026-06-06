import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  CreateDateColumn,
  JoinColumn,
  ManyToOne,
} from 'typeorm';
import { Customer } from '../customer/customer.entity';

@Entity('customer_sites')
export class CustomerSite {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'text' })
  site_name!: string;

  @ManyToOne(() => Customer)
  @JoinColumn()
  @Column({ type: 'uuid' })
  site_owner: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ type: 'real', nullable: true })
  latitude?: number;

  @Column({ type: 'real', nullable: true })
  longitude?: number;

  @Column({ type: 'text', nullable: true })
  address_line_1?: string;

  @Column({ type: 'text', nullable: true })
  address_line_2?: string;

  @Column({ type: 'text', nullable: true })
  postal_code?: string;

  @Column({ type: 'text', nullable: true })
  city?: string;

  @Column({ type: 'text', nullable: true })
  country?: string;

  @Column({ type: 'jsonb', default: {} })
  additional_tags?: object;

  @UpdateDateColumn({ type: 'timestamp', name: 'updated_on' })
  updated_on: Date;

  @CreateDateColumn({ type: 'timestamp', name: 'created_on' })
  created_on: Date;
}
