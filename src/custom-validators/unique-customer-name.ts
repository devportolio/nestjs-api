import {
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';
import { Injectable } from '@nestjs/common';
import { CustomerService } from '../customer/customer.service';

@ValidatorConstraint({ name: 'customer_name', async: true })
@Injectable()
export class UniqueCustomerName implements ValidatorConstraintInterface {
  constructor(private readonly customerService: CustomerService) {}

  async validate(value: string): Promise<boolean> {
    return !(await this.customerService.isCustomerNameExists(value));
  }

  defaultMessage(): string {
    return 'Site name already exists';
  }
}
