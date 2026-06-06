import { Test } from '@nestjs/testing';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Customer } from './customer.entity';
import { CustomerSiteModule } from '../customer-site/customer-site.module';
import { CustomerController } from './customer.controller';
import { CustomerService } from './customer.service';

export const customerModule = () => {
  return Test.createTestingModule({
    imports: [TypeOrmModule.forFeature([Customer]), CustomerSiteModule],
    controllers: [CustomerController],
    providers: [CustomerService],
  });
};
