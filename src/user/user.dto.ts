import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';
import { UserRole } from './user.enum';

export class UserProfileResponse {
  @ApiProperty({ description: 'Email address' })
  emailAddress: string;

  @ApiProperty({ description: 'User ID' })
  userId: string;

  @ApiProperty({ description: 'Is Disabled' })
  isDisabled: boolean;

  @ApiProperty({ description: 'Is Superuser' })
  isSuperuser: boolean;
}

export class CreateUserForCustomerDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Given Name' })
  given_name: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Family Name' })
  family_name: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Email address' })
  emailAddress: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Password' })
  password: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Tenant' })
  tenant: string;

  @ApiProperty({ description: 'Is Disabled', default: false })
  isDisabled: boolean;
}

export class CreateUserForCustomerQuery {
  @IsNotEmpty({ message: 'Customer id in query is required' })
  @ApiProperty({ description: 'Customer Id' })
  customer_id: string;

  @IsNotEmpty({ message: 'User role in query is required' })
  @ApiProperty({
    description: 'User Role',
    enum: UserRole,
    default: UserRole.User,
  })
  user_role: string;
}

export class GetCustomerUsersQuery {
  @ApiProperty({ description: 'Customer Id' })
  customer_id: string;
}

export class CreateLocalUserDto {
  userId?: string;
  given_name: string;
  family_name: string;
  emailAddress: string;
  tenant?: string;
  isDisabled?: boolean;
}

export class CreateUserDto {
  given_name?: string;
  family_name?: string;
  tenant?: string;
  userId?: string;
  emailAddress?: string;
  isDisabled?: boolean;
  password?: string;
}
