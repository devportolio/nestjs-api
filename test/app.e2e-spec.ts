import { Test, TestingModule } from '@nestjs/testing';
import { HttpStatus, INestApplication } from '@nestjs/common';
import request from 'supertest';

import { createMock } from '@golevelup/ts-jest';
import { AppController } from '../src/app.controller';
import { AppService } from '../src/app.service';

describe('AppController (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    })
      .useMocker(createMock)
      .compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/Get root', () => {
    return request(app.getHttpServer()).get('/').expect(HttpStatus.OK);
  });

  it('/Get health check', () => {
    return request(app.getHttpServer())
      .get('/healthcheck')
      .expect(HttpStatus.OK);
  });

  afterAll(async () => {
    await app.close();
  });
});
