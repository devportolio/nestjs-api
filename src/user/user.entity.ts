import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToMany,
  JoinTable,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Role } from '../role/role.entity';
import { Customer } from '../customer/customer.entity';
import { UserRole } from './user.enum';

@Entity('users')
export class User {
  @ApiProperty()
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty()
  @Column()
  userId: string;

  @ApiProperty()
  @Column()
  tenant: string;

  @ApiProperty()
  @Column()
  emailAddress: string;

  @ApiProperty()
  @Column({ type: 'boolean', default: false })
  isDisabled: boolean;

  @Column({ type: 'boolean', default: false })
  isSuperuser: boolean;

  @ApiProperty()
  @UpdateDateColumn({ name: 'updated_on' })
  updated_on?: Date;

  @ApiProperty()
  @CreateDateColumn({ name: 'created_on' })
  created_on?: Date;

  @ManyToMany(() => Role, (role: Role) => role.users)
  @JoinTable({
    name: 'user_role',
    joinColumn: {
      name: 'user_id',
      referencedColumnName: 'id',
    },
    inverseJoinColumn: {
      name: 'role_id',
      referencedColumnName: 'id',
    },
  })
  roles?: Role[];

  @ManyToMany(() => Customer, (customer: Customer) => customer.users)
  @JoinTable({
    name: 'user_at_customer',
    joinColumn: {
      name: 'user_id',
      referencedColumnName: 'id',
    },
    inverseJoinColumn: {
      name: 'customer_id',
      referencedColumnName: 'id',
    },
  })
  customers?: Customer[];

  isAdministrator?(): boolean {
    return !!this.roles.find(
      (role) => role.role_name == UserRole.Administrator,
    );
  }
}
