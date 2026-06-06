import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  CreateDateColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('asset_registry')
export class AssetRegistry {
  @ApiProperty()
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ nullable: true })
  @Column({ type: 'text', nullable: true })
  external_id?: string;

  @ApiProperty({ nullable: true })
  @Column({ type: 'text', nullable: true, unique: true })
  device_identifier?: string;

  @ApiProperty()
  @Column({ type: 'text' })
  display_name: string;

  @ApiProperty({ isArray: true })
  @Column({ type: 'text', array: true })
  price_area: string[];

  @ApiProperty({ type: Boolean })
  @Column({ type: 'boolean' })
  can_control: boolean;

  @ApiProperty()
  @Column({ type: 'text' })
  device_category: string;

  @ApiProperty({ nullable: true })
  @Column({ type: 'text', nullable: true })
  device_supplier?: string;

  @ApiProperty()
  @Column({ type: 'text' })
  tenant: string;

  @ApiProperty({ nullable: true })
  @Column({ type: 'uuid', nullable: true }) // vpp_customers.id
  owner?: string;

  @ApiProperty({ nullable: true })
  @Column({ type: 'uuid', nullable: true }) // customer_sites.id
  at_site?: string;

  @ApiProperty()
  @Column({ type: 'text' })
  control_plane: string;

  @ApiProperty()
  @UpdateDateColumn({ type: 'timestamp', name: 'updated_on' })
  updated_on: Date;

  @ApiProperty()
  @CreateDateColumn({ type: 'timestamp', name: 'created_on' })
  created_on: Date;
}
