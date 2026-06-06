import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CustomerSite } from './customer-site.entity';
import { CustomerSiteDto, SiteRecord } from './customer-site.dto';
import { Customer } from '../customer/customer.entity';

@Injectable()
export class CustomerSiteService {
  constructor(
    @InjectRepository(CustomerSite)
    private readonly customerSiteRepository: Repository<CustomerSite>,
    @InjectRepository(Customer)
    private readonly customerRepository: Repository<Customer>,
  ) {}

  async customerSites(customerId: string): Promise<SiteRecord[]> {
    return await this.customerSiteRepository.findBy({ site_owner: customerId });
  }

  async siteCustomer(customerId: string, siteId: string): Promise<SiteRecord> {
    return await this.customerSiteRepository.findOneBy({
      site_owner: customerId,
      id: siteId,
    });
  }

  async createSiteForCustomer(
    customerId: string,
    siteCustomerDto: CustomerSiteDto,
  ): Promise<SiteRecord> {
    const customer = await this.customerRepository.findOneBy({
      id: customerId,
    });

    if (!customer) {
      throw new NotFoundException('Customer not found');
    }

    console.log({
      ...siteCustomerDto,
      site_owner: customer.id,
    });
    return await this.customerSiteRepository.save({
      ...siteCustomerDto,
      site_owner: customer.id,
    });
  }

  async isCustomerNotFound(customerId: string): Promise<boolean> {
    return !(await this.customerRepository.findOneBy({ id: customerId }));
  }

  async isSiteNameExists(name: string): Promise<boolean> {
    return !!(await this.customerSiteRepository.findOneBy({ site_name: name }));
  }
}
