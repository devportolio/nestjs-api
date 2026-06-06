import { Injectable } from '@nestjs/common';

@Injectable()
export class CognitoConfig {
  public userPoolId: string = process.env.COGNITO_USER_POOL_ID || 'local_id';
  public clientId: string = process.env.COGNITO_CLIENT_ID || 'clientId';
  public region: string = process.env.COGNITO_REGION || 'eu-central-1';
  public authority = `https://cognito-idp.${process.env.COGNITO_REGION}.amazonaws.com/${process.env.COGNITO_USER_POOL_ID}`;
  public apiKeys: string[] = [process.env.API_KEY_LANDINGPAGE];
}
