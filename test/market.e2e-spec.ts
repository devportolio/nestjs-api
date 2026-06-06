import { HttpStatus, INestApplication } from '@nestjs/common';
import request from 'supertest';
import { closeApp, getBaseApp } from './base-test';

describe('MarketController (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    app = await getBaseApp(true);
  });

  it(`GET: /markets/price_data`, () => {
    return request(app.getHttpServer())
      .get(`/markets/price_data`)
      .expect(HttpStatus.OK);
  });

  it(`GET: /markets/aggregates`, () => {
    return request(app.getHttpServer())
      .get(`/markets/aggregates`)
      .expect(HttpStatus.OK);
  });

  afterAll(async () => {
    await closeApp();
  });
});
