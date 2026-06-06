import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthConfig {
  public userPoolId: string = process.env.COGNITO_USER_POOL_ID || 'local_id';
  public clientId: string = process.env.COGNITO_CLIENT_ID || 'clientId';
  public region: string = process.env.COGNITO_REGION || 'local';
  public authority = `https://cognito-idp.${process.env.COGNITO_REGION}.amazonaws.com/${process.env.COGNITO_USER_POOL_ID}`;
}
