import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCustomerDto, CustomerRecord } from './customer.dto';
import { User } from '../user/user.entity';
import { Customer } from './customer.entity';

@Injectable()
export class CustomerService {
  constructor(
    @InjectRepository(Customer)
    private readonly customerRepository: Repository<Customer>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async all(user?: User): Promise<CustomerRecord[]> {
    if (!user) {
      return [];
    }

    if (user.isAdministrator()) {
      return await this.customerRepository.find();
    }

    return await this.getUserCustomersByUserId(user.userId);
  }

  async one(user: User, id: string): Promise<CustomerRecord> {
    if (!user) {
      return null;
    }

    if (user.isAdministrator()) {
      return await this.customerRepository.findOneBy({ id });
    }

    const customers = await this.getUserCustomersByUserId(user.userId);

    return customers.find((customer) => customer.id === id);
  }

  async createCustomer(
    customerDto: CreateCustomerDto,
  ): Promise<CustomerRecord> {
    return await this.customerRepository.save(customerDto);
  }

  async isCustomerNameExists(name: string): Promise<boolean> {
    return !!(await this.customerRepository.findOneBy({ customer_name: name }));
  }

  async getUserCustomersByUserId(userId: string): Promise<CustomerRecord[]> {
    const authUser = await this.userRepository.findOne({
      where: {
        userId,
      },
      relations: ['customers'],
    });

    return authUser.customers;
  }
}
