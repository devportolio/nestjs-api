import { BadRequestException, Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ApiBody, ApiResponse, ApiTags } from '@nestjs/swagger';
import {
  ConfirmPasswordRequest,
  ForgotPasswordRequest,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  ResetPasswordResponse,
} from './auth.dto';
import { User } from '../user/user.entity';

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @ApiBody({
    description: 'User body',
    type: LoginRequest,
  })
  @ApiResponse({
    status: 201,
    description: 'Login Response',
    type: LoginResponse,
  })
  @Post('login')
  async login(@Body() loginRequest: LoginRequest): Promise<LoginResponse> {
    try {
      return await this.authService.login(loginRequest);
    } catch (e) {
      throw new BadRequestException(e.message);
    }
  }

  @ApiResponse({
    status: 201,
    description: 'Registered user',
    type: User,
  })
  @ApiBody({
    description: 'User body',
    type: RegisterRequest,
  })
  @Post('register')
  async register(@Body() registerRequest: RegisterRequest) {
    try {
      return await this.authService.registerUser(registerRequest);
    } catch (e) {
      throw new BadRequestException(e.message);
    }
  }

  @ApiBody({
    description: 'Forgot password body',
    type: ForgotPasswordRequest,
  })
  @ApiResponse({
    status: 201,
    description: 'Forgot Password Response',
    type: ResetPasswordResponse,
  })
  @Post('forgot-password')
  async forgotPassword(@Body() forgotPasswordRequest: ForgotPasswordRequest) {
    try {
      return await this.authService.forgotPassword(forgotPasswordRequest);
    } catch (e) {
      throw new BadRequestException(e.message);
    }
  }

  @ApiBody({
    description: 'Confirm password body',
    type: ConfirmPasswordRequest,
  })
  @ApiResponse({
    status: 201,
    description: 'Confirm Password Response',
    type: ResetPasswordResponse,
  })
  @Post('confirm-password')
  async confirmPassword(
    @Body() confirmPasswordRequest: ConfirmPasswordRequest,
  ) {
    try {
      return await this.authService.confirmPassword(confirmPasswordRequest);
    } catch (e) {
      throw new BadRequestException(e.message);
    }
  }
}
