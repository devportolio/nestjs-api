import { Module } from '@nestjs/common';
import { CognitoConfig } from './cognito.config';
import { CognitoService } from './cognito.service';

@Module({
  providers: [CognitoConfig, CognitoService],
  exports: [CognitoService],
})
export class CognitoModule {}
