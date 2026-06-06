import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty } from 'class-validator';
import { User } from '../user/user.entity';
import { Role } from '../role/role.entity';
import { Customer } from './../customer/customer.entity';

export class LoginRequest {
  @ApiProperty({ description: 'Email' })
  email: string;

  @ApiProperty({ description: 'Password' })
  password: string;
}

export class LoginResponse {
  @ApiProperty({ description: 'Bearer token' })
  jwtToken: string;

  @ApiProperty({ description: 'Local user' })
  user?: User;

  @ApiProperty({ description: 'User roles', type: [Role] })
  roles?: Role[];

  @ApiProperty({ description: 'User customers', type: [Customer] })
  customers?: Customer[];
}

export class RegisterRequest {
  @ApiProperty({ description: 'Given Name' })
  given_name: string;

  @ApiProperty({ description: 'Family Name' })
  family_name: string;

  @ApiProperty({ description: 'Email' })
  email: string;

  @ApiProperty({ description: 'Password' })
  password: string;
}

export class ForgotPasswordRequest {
  @IsEmail()
  @IsNotEmpty()
  @ApiProperty({ description: 'Registered Email' })
  email: string;
}

export class ConfirmPasswordRequest {
  @IsEmail()
  @IsNotEmpty()
  @ApiProperty({ description: 'Registered Email' })
  email: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Verification Code' })
  verificationCode: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'New Password' })
  newPassword: string;
}

export class ResetPasswordResponse {
  @ApiProperty({ description: 'Success status' })
  success: boolean;

  @ApiProperty({ description: 'Response message' })
  message: string;
}
