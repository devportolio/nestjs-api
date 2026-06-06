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
import { ApiProperty } from '@nestjs/swagger';

@Entity('roles')
export class Role {
  @ApiProperty({ description: 'Role Id' })
  @PrimaryGeneratedColumn()
  id: string;

  @ApiProperty({ description: 'Role Name' })
  @Column()
  role_name: string;

  @ApiProperty({ description: 'Description', nullable: true })
  @Column({ nullable: true })
  description?: string;

  @UpdateDateColumn({ name: 'updated_on', select: false })
  updated_on: Date;

  @CreateDateColumn({ name: 'created_on', select: false })
  created_on: Date;

  @ManyToMany(() => User, (user) => user.roles)
  @JoinTable({
    name: 'user_role',
    joinColumn: {
      name: 'role_id',
      referencedColumnName: 'id',
    },
    inverseJoinColumn: {
      name: 'user_id',
      referencedColumnName: 'id',
    },
  })
  users: User[];
}
