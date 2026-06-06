import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('market_price_data')
export class MarketPriceData {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'timestamp' })
  time_period: Date;

  @Column({ type: 'text' })
  country_code: string;

  @Column({ type: 'text' })
  market_name: string;

  @Column({ type: 'text' })
  market_area: string;

  @Column({ type: 'text', unique: true, nullable: true })
  unit?: string;

  @Column({ type: 'numeric', nullable: true })
  value_dkk?: number;

  @Column({ type: 'numeric', nullable: true })
  value_eur?: number;

  @Column({ type: 'text', nullable: true })
  trace_id?: string;

  @Column({ type: 'jsonb', nullable: true, default: {} })
  additional_tags?: object;

  @CreateDateColumn({ type: 'timestamp', name: 'created_on' })
  created_on: Date;

  // Computed columns
  ts: string;
  value: number;
}
