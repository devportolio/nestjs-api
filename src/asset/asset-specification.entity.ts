import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  CreateDateColumn,
  Generated,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { TradeableMarkets } from './asset.enum';

@Entity('asset_specification')
export class AssetSpecification {
  @ApiProperty()
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty()
  @Generated('uuid')
  @Column()
  specification_id: string;

  @ApiProperty()
  @Column()
  asset_id: string;

  @ApiProperty()
  @Column()
  manufacturer: string;

  @ApiProperty({ nullable: true })
  @Column({ type: 'jsonb', nullable: true })
  inverter_metadata: string;

  @ApiProperty()
  @Column()
  rated_power_kw: number;

  @ApiProperty()
  @Column()
  rated_capacity_kwh: number;

  @ApiProperty()
  @Column()
  rated_cycles: number;

  @ApiProperty({ nullable: true })
  @Column({ nullable: true })
  charging_efficiency?: number;

  @ApiProperty({ nullable: true })
  @Column({ nullable: true })
  discharging_efficiency?: number;

  @ApiProperty()
  @Column()
  site_grid_conn_limit: number;

  @ApiProperty({ nullable: true })
  @Column({ type: 'text', nullable: true, array: true })
  available_markets: string | TradeableMarkets[];

  @ApiProperty({ nullable: true })
  @Column({ type: 'jsonb', nullable: true, default: '{}' })
  asset_metadata: string;

  @ApiProperty()
  @UpdateDateColumn({ name: 'updated_on' })
  updated_on?: Date;

  @ApiProperty()
  @CreateDateColumn({ name: 'created_on' })
  created_on?: Date;
}
