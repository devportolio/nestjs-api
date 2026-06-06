import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { CustomerModule } from './customer/customer.module';
import { MarketModule } from './market/market.module';
import { CustomerSiteModule } from './customer-site/customer-site.module';
import { RoleModule } from './role/role.module';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { AssetModule } from './asset/asset.module';
import { CognitoModule } from './cognito/cognito.module';
import { ClientCredentialModule } from './client-credential/client-credential.module';
import { DatabaseModule } from './database/database.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: process.env.NODE_ENV === 'test' ? '.env.testing' : '.env',
    }),
    DatabaseModule,
    UserModule,
    CustomerModule,
    MarketModule,
    CustomerSiteModule,
    RoleModule,
    AuthModule,
    AssetModule,
    CognitoModule,
    ClientCredentialModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
