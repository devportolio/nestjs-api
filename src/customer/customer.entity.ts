import { ApiProperty } from '@nestjs/swagger';
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToMany,
  JoinTable,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { User } from '../user/user.entity';

@Entity('vpp_customers')
export class Customer {
  @ApiProperty({ description: 'Customer Id' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ description: 'Customer Name' })
  @Column({ type: 'text', unique: true })
  customer_name: string;

  @ApiProperty({ description: 'Country' })
  @Column({ type: 'text', nullable: true })
  country?: string;

  @ApiProperty({ description: 'Address Line 1' })
  @Column({ type: 'text', nullable: true })
  address_line_1?: string;

  @ApiProperty({ description: 'Address Line 2' })
  @Column({ type: 'text', nullable: true })
  address_line_2?: string;

  @ApiProperty({ description: 'Postal Code' })
  @Column({ type: 'text', nullable: true })
  postal_code?: string;

  @ApiProperty({ description: 'City' })
  @Column({ type: 'text', nullable: true })
  city?: string;

  @ApiProperty({ description: 'Additional Tags' })
  @Column({ type: 'jsonb', default: {} })
  additional_tags?: object;

  @UpdateDateColumn({ type: 'timestamp', name: 'updated_on' })
  updated_on?: Date;

  @CreateDateColumn({ type: 'timestamp', name: 'created_on' })
  created_on?: Date;

  @ManyToMany(() => User, (user) => user.customers)
  @JoinTable({
    name: 'user_at_customer',
    joinColumn: {
      name: 'customer_id',
      referencedColumnName: 'id',
    },
    inverseJoinColumn: {
      name: 'user_id',
      referencedColumnName: 'id',
    },
  })
  users?: User[];
}
