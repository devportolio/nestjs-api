import { Injectable } from '@nestjs/common';
import {
  AuthenticationDetails,
  CognitoUser,
  CognitoUserAttribute,
  CognitoUserPool,
  CognitoUserSession,
  ISignUpResult,
} from 'amazon-cognito-identity-js';
import { CognitoConfig } from './cognito.config';
import { CognitoUserDto } from './cognito.dto';
import {
  ConfirmPasswordRequest,
  ForgotPasswordRequest,
  LoginRequest,
} from '../auth/auth.dto';

@Injectable()
export class CognitoService {
  private userPool: CognitoUserPool;

  constructor(private readonly cognitoConfig: CognitoConfig) {
    this.userPool = new CognitoUserPool({
      UserPoolId: this.cognitoConfig.userPoolId,
      ClientId: this.cognitoConfig.clientId,
    });
  }

  private getCognitoUser(email: string): CognitoUser {
    const userData = {
      Username: email,
      Pool: this.userPool,
    };

    return new CognitoUser(userData);
  }

  async createUser(cognitoUser: CognitoUserDto): Promise<ISignUpResult> {
    const { given_name, family_name, email, password } = cognitoUser;
    return new Promise((resolve, reject) => {
      return this.userPool.signUp(
        email,
        password,
        [
          new CognitoUserAttribute({ Name: 'given_name', Value: given_name }),
          new CognitoUserAttribute({ Name: 'family_name', Value: family_name }),
        ],
        null,
        (err, result) => {
          if (!result) {
            reject(err);
          } else {
            resolve(result);
          }
        },
      );
    });
  }

  async authenticateUser(user: LoginRequest): Promise<CognitoUserSession> {
    const { email, password } = user;

    const authenticationDetails = new AuthenticationDetails({
      Username: email,
      Password: password,
    });

    const cognitoUser = this.getCognitoUser(email);

    return new Promise((resolve, reject) => {
      return cognitoUser.authenticateUser(authenticationDetails, {
        onSuccess: (result) => {
          resolve(result);
        },
        onFailure: (err) => {
          reject(err);
        },
      });
    });
  }

  forgotPassword(forgotPasswordRequest: ForgotPasswordRequest) {
    const cognitoUser = this.getCognitoUser(forgotPasswordRequest.email);

    return new Promise((resolve, reject) => {
      return cognitoUser.forgotPassword({
        onSuccess: () => {
          resolve({
            success: true,
            message: 'Code will be sent to the registered email',
          });
        },
        onFailure: (err) => {
          reject(err);
        },
      });
    });
  }

  confirmPassword(confirmPasswordRequest: ConfirmPasswordRequest) {
    const cognitoUser = this.getCognitoUser(confirmPasswordRequest.email);

    return new Promise((resolve, reject) => {
      return cognitoUser.confirmPassword(
        confirmPasswordRequest.verificationCode,
        confirmPasswordRequest.newPassword,
        {
          onSuccess: () => {
            resolve({
              success: true,
              message: 'Password reset successfully',
            });
          },
          onFailure: (err) => {
            reject(err);
          },
        },
      );
    });
  }
}
