import { INestApplication, HttpStatus } from '@nestjs/common';
import request from 'supertest';
import { v4 as uuidV4 } from 'uuid';
import { closeApp, getBaseApp, getBaseModuleFixture } from './base-test';
import { Repository } from 'typeorm';
import { Customer } from '../src/customer/customer.entity';

describe('CustomerController (e2e)', () => {
  let app: INestApplication;
  let customerRepository: Repository<Customer>;

  beforeAll(async () => {
    app = await getBaseApp();
    customerRepository = (await getBaseModuleFixture()).get(
      'CustomerRepository',
    );
  });

  it('POST: /customers (It should create a customer)', async () => {
    const customerId = uuidV4();

    return request(app.getHttpServer())
      .post('/customers')
      .send({
        customer_name: 'Test customer ' + customerId,
        country: 'string',
        address_line_1: 'string',
        address_line_2: 'string',
        postal_code: 'string',
        city: 'string',
      })
      .expect(HttpStatus.CREATED);
  });

  it('GET: /customers (It should load all the users)', () => {
    return request(app.getHttpServer()).get('/customers').expect(HttpStatus.OK);
  });

  it('POST: /customers (It should validate empty customer name)', () => {
    return request(app.getHttpServer())
      .post('/customers')
      .send({
        country: 'string',
        address_line_1: 'string',
        address_line_2: 'string',
        postal_code: 'string',
        city: 'string',
      })
      .expect(HttpStatus.BAD_REQUEST);
  });

  it('POST: /customer (It should validate not found customer)', () => {
    const customerId = uuidV4();
    return request(app.getHttpServer())
      .get(`/customer?customer_id=${customerId}`)
      .expect(HttpStatus.NOT_FOUND);
  });

  it('GET: /customer (It should not get existing customer via id for non admin and non customer member)', async () => {
    const customerId = uuidV4();

    await customerRepository.insert({
      id: customerId,
      customer_name: 'sample customer name ' + customerId,
    });

    return request(app.getHttpServer())
      .get(`/customer?customer_id=${customerId}`)
      .expect(HttpStatus.NOT_FOUND);
  });

  afterAll(async () => {
    await customerRepository.createQueryBuilder().delete();
    await closeApp();
  });
});
