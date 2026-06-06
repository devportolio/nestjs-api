import { define } from 'typeorm-seeding';
import { faker } from '@faker-js/faker';

import { Customer } from '../../../customer/customer.entity';

define(Customer, () => {
  const customer = new Customer();
  customer.id = faker.datatype.uuid();
  customer.customer_name = faker.company.name();

  return customer;
});
