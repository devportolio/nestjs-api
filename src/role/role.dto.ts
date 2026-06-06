import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class CreateRoleDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Role Name' })
  role_name: string;

  @ApiProperty({ description: 'Description', nullable: true })
  description?: string;
}

export class UpdateRoleDto {
  @ApiProperty({ description: 'Role Name' })
  role_name: string;

  @ApiProperty({ description: 'Description', nullable: true })
  description?: string;
}
