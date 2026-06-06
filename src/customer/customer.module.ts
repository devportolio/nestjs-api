import { Module } from '@nestjs/common';
import { CustomerController } from './customer.controller';
import { CustomerService } from './customer.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Customer } from './customer.entity';
import { CustomerSiteModule } from '../customer-site/customer-site.module';
import { UniqueCustomerName } from '../custom-validators/unique-customer-name';
import { User } from './../user/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Customer, User]), CustomerSiteModule],
  controllers: [CustomerController],
  providers: [CustomerService, UniqueCustomerName],
})
export class CustomerModule {}
