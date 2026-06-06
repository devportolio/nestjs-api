import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { AuthConfig } from './auth.config';
import { JwtStrategy } from './jwt.strategy';
import { PassportModule } from '@nestjs/passport';
import { ApiKeyStrategy } from './api-key.strategy';
import { CognitoModule } from '../cognito/cognito.module';
import { UserModule } from '../user/user.module';
import { ClientCredentialModule } from '../client-credential/client-credential.module';

@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }),
    CognitoModule,
    UserModule,
    ClientCredentialModule,
  ],
  providers: [AuthConfig, AuthService, JwtStrategy, ApiKeyStrategy],
  controllers: [AuthController],
})
export class AuthModule {}
