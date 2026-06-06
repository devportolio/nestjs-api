import { AuthConfig } from './auth.config';
import { Injectable } from '@nestjs/common';
import {
  ConfirmPasswordRequest,
  ForgotPasswordRequest,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
} from './auth.dto';
import { CognitoService } from '../cognito/cognito.service';
import { CognitoUserSession } from 'amazon-cognito-identity-js';
import { UserService } from '../user/user.service';
import { User } from '../user/user.entity';
import { CreateUserDto } from '../user/user.dto';
import { ClientCredentialService } from '../client-credential/client-credential.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly authConfig: AuthConfig,
    private readonly cognitoService: CognitoService,
    private readonly userService: UserService,
    private readonly clientCredentialService: ClientCredentialService,
  ) {}

  async registerUser(registerRequest: RegisterRequest): Promise<User> {
    const createUserDto: CreateUserDto = {
      given_name: registerRequest.given_name,
      family_name: registerRequest.family_name,
      emailAddress: registerRequest.email,
      password: registerRequest.password,
    };

    const createdUser = await this.userService.createLocalAndCognitoUser(
      createUserDto,
    );

    return await this.userService.addAdminRole(createdUser.userId);
  }

  async login(loginRequest: LoginRequest): Promise<LoginResponse> {
    const cognitoUser: CognitoUserSession =
      await this.cognitoService.authenticateUser(loginRequest);

    const localUser = await this.userService.getUserByUserId(
      cognitoUser.getIdToken().payload.sub,
      true,
    );

    const jwtToken = cognitoUser.getIdToken().getJwtToken();

    if (!localUser) {
      return {
        jwtToken,
        user: null,
        roles: [],
        customers: [],
      };
    }

    const { roles, customers, ...user } = localUser;

    return {
      jwtToken,
      user,
      roles,
      customers,
    };
  }

  async validateApiKey(apiKey: string): Promise<boolean> {
    return await this.clientCredentialService.isFoundAndActive(apiKey);
  }

  async forgotPassword(forgotPasswordRequest: ForgotPasswordRequest) {
    return await this.cognitoService.forgotPassword(forgotPasswordRequest);
  }

  async confirmPassword(confirmPasswordRequest: ConfirmPasswordRequest) {
    return await this.cognitoService.confirmPassword(confirmPasswordRequest);
  }
}
