import { Module } from '@nestjs/common';
import { CustomerSiteService } from './customer-site.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CustomerSite } from './customer-site.entity';
import { CustomerSiteController } from './customer-site.controller';
import { Customer } from '../customer/customer.entity';
import { UniqueCustomerSiteName } from '../custom-validators/unique-customer-site-name';

@Module({
  imports: [TypeOrmModule.forFeature([CustomerSite, Customer])],
  providers: [CustomerSiteService, UniqueCustomerSiteName],
  exports: [CustomerSiteService],
  controllers: [CustomerSiteController],
})
export class CustomerSiteModule {}
