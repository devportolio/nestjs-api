import { HttpStatus, INestApplication } from '@nestjs/common';
import { closeApp, getBaseApp, getBaseModuleFixture } from './base-test';
import request from 'supertest';
import { v4 as uuidV4 } from 'uuid';
import { Customer } from '../src/customer/customer.entity';
import { Repository } from 'typeorm';
import { CustomerSite } from '../src/customer-site/customer-site.entity';

describe('CustomerSiteController (e2e)', () => {
  let app: INestApplication;
  let customerRepository: Repository<Customer>;
  let customerSiteRepository: Repository<CustomerSite>;

  beforeAll(async () => {
    app = await getBaseApp();
    const moduleFixture = await getBaseModuleFixture();

    customerRepository = moduleFixture.get('CustomerRepository');
    customerSiteRepository = moduleFixture.get('CustomerSiteRepository');
  });

  it(`GET: /sites (Customer not found)`, () => {
    const customerId = uuidV4();

    return request(app.getHttpServer())
      .get(`/sites?customer_id=${customerId}`)
      .expect(HttpStatus.NOT_FOUND);
  });

  it(`GET: /sites (Customer found with no sites)`, async () => {
    const customerId = uuidV4();

    await customerRepository.insert({
      id: customerId,
      customer_name: 'sample customer name ' + customerId,
    });

    return request(app.getHttpServer())
      .get(`/sites?customer_id=${customerId}`)
      .expect(HttpStatus.OK);
  });

  it(`GET: /site (Customer found with no site)`, async () => {
    const siteId = uuidV4();
    const customerId = uuidV4();

    await customerRepository.insert({
      id: customerId,
      customer_name: 'sample customer name ' + customerId,
    });

    return request(app.getHttpServer())
      .get(`/site?customer_id=${customerId}&site_id=${siteId}`)
      .expect(HttpStatus.NOT_FOUND);
  });

  it(`GET: /site (Customer found with site)`, async () => {
    const siteId = uuidV4();
    const customerId = uuidV4();

    await customerRepository.insert({
      id: customerId,
      customer_name: 'sample customer name ' + customerId,
    });

    await customerSiteRepository.insert({
      id: siteId,
      site_name: 'sample site name ' + siteId,
      site_owner: customerId,
    });

    return request(app.getHttpServer())
      .get(`/site?customer_id=${customerId}&site_id=${siteId}`)
      .expect(HttpStatus.OK);
  });

  it(`POST: /site (Create site with customer not found)`, async () => {
    const customerId = uuidV4();

    return request(app.getHttpServer())
      .post(`/site?customer_id=${customerId}`)
      .send({ site_name: 'Something else ' + customerId })
      .expect(HttpStatus.NOT_FOUND);
  });

  it(`POST: /site (Validate customer site name to be unique)`, async () => {
    const customerId = uuidV4();
    const siteId = uuidV4();

    const siteName = 'Something not unique';

    await customerRepository.insert({
      id: customerId,
      customer_name: 'sample customer name ' + customerId,
    });

    await customerSiteRepository.insert({
      id: siteId,
      site_name: siteName,
      site_owner: customerId,
    });

    return request(app.getHttpServer())
      .post(`/site?customer_id=${customerId}`)
      .send({ site_name: siteName })
      .expect(HttpStatus.BAD_REQUEST);
  });

  afterAll(async () => {
    await customerSiteRepository.createQueryBuilder().delete();
    await customerRepository.createQueryBuilder().delete();
    await closeApp();
  });
});
