import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ClientCredentialService } from './client-credential.service';
import { ClientCredentialController } from './client-credential.controller';
import { ClientCredential } from './client-credential.entity';
import { User } from '../user/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ClientCredential, User])],
  providers: [ClientCredentialService],
  exports: [ClientCredentialService],
  controllers: [ClientCredentialController],
})
export class ClientCredentialModule {}
