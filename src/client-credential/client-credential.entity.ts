import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from '../user/user.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity('client_credentials')
export class ClientCredential {
  @ApiProperty()
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty()
  @Column('uuid')
  client_id: string;

  @ApiProperty()
  @Column({ unique: true })
  api_key: string;

  @ApiProperty()
  @Column({ default: false })
  is_disabled?: boolean;

  @ApiProperty({ nullable: true })
  @ManyToOne(() => User)
  @JoinColumn({ name: 'user' })
  @Column({ nullable: true })
  user?: User;

  @CreateDateColumn({ name: 'created_on' })
  created_on?: Date;
}
