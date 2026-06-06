import {
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';
import { Injectable } from '@nestjs/common';
import { CustomerSiteService } from '../customer-site/customer-site.service';

@ValidatorConstraint({ name: 'site_name', async: true })
@Injectable()
export class UniqueCustomerSiteName implements ValidatorConstraintInterface {
  constructor(private readonly customerSiteService: CustomerSiteService) {}

  async validate(value: string): Promise<boolean> {
    return !(await this.customerSiteService.isSiteNameExists(value));
  }

  defaultMessage(): string {
    return 'Site name already exists';
  }
}
