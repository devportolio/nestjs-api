import { Test, TestingModule } from '@nestjs/testing';
import { AppModule } from '../src/app.module';
import { AuthGuard } from '@nestjs/passport';
import {
  ExecutionContext,
  INestApplication,
  ValidationPipe,
} from '@nestjs/common';
import { User } from '../src/user/user.entity';
import { useContainer } from 'class-validator';

const mockUser = () => {
  const user = new User();

  user.id = Date.now();
  user.userId = 'id-234';
  user.emailAddress = 'e@gmail.com';
  user.tenant = 'tenant';
  user.isDisabled = false;
  user.isSuperuser = false;
  user.created_on = new Date();
  user.updated_on = new Date();

  return user;
};

let app: INestApplication;
let moduleFixture: TestingModule;

export const getMultipleAuthModuleFixture = () => {
  return Test.createTestingModule({
    imports: [AppModule],
  })
    .overrideGuard(AuthGuard(['jwt', 'api-key']))
    .useValue((context: ExecutionContext) => {
      const req = context.switchToHttp().getRequest();
      req.user = mockUser();
      return true;
    });
};

export const getAuthModuleFixture = () => {
  return Test.createTestingModule({
    imports: [AppModule],
  })
    .overrideGuard(AuthGuard('jwt'))
    .useValue((context: ExecutionContext) => {
      const req = context.switchToHttp().getRequest();
      req.user = mockUser();
      return true;
    });
};

export const getBaseModuleFixture = async (multipleAuth = false) => {
  if (!moduleFixture) {
    moduleFixture = multipleAuth
      ? await getMultipleAuthModuleFixture().compile()
      : await getAuthModuleFixture().compile();

    return moduleFixture;
  }

  return moduleFixture;
};

export const getBaseApp = async (multipleAuth = false) => {
  if (!app) {
    app = (await getBaseModuleFixture(multipleAuth)).createNestApplication();
    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe());
    useContainer(app.select(AppModule), { fallbackOnErrors: true });

    await app.init();

    return app;
  }

  return app;
};

export const closeApp = async () => {
  if (!app) {
    return;
  }

  await app.close();
};
