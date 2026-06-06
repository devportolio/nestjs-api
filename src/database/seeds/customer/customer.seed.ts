import { Customer } from '../../../customer/customer.entity';
import { Factory, Seeder } from 'typeorm-seeding';

export default class CustomerSeed implements Seeder {
  public async run(factory: Factory): Promise<void> {
    await factory(Customer)().makeMany(10);
  }
}
