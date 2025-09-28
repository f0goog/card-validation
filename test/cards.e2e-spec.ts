import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';
import { HttpExceptionFilter } from '../src/utils/exception.filter';
import { ERROR_CODES } from '../src/utils/error.codes';
import { CustomValidationPipe } from '../src/utils/validation.pipe';
import { GetCurrentMonth, GetCurrentYear } from '../src/utils/helpers/date.helpers';

describe('CardsController (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(CustomValidationPipe);
    app.useGlobalFilters(new HttpExceptionFilter());
    await app.init();
  });

  it('/cards/validate (POST) valid card', () => {
    return request(app.getHttpServer())
      .post('/cards/validate')
      .send({ cardNumber: '4111111111111111', expMonth: GetCurrentMonth(), expYear: GetCurrentYear() + 1 })
      .expect(201)
      .expect({ valid: true });
  });

  it('/cards/validate (POST) invalid card number', () => {
    return request(app.getHttpServer())
      .post('/cards/validate')
      .send({ cardNumber: '1111111111111', expMonth: GetCurrentMonth(), expYear: GetCurrentYear() + 1 })
      .expect(400)
      .expect(res => {
        expect(res.body.error.code).toBe(ERROR_CODES.INVALID_CARD_NUMBER);
      });
  });

  it('/cards/validate (POST) expired card', () => {
    return request(app.getHttpServer())
      .post('/cards/validate')
      .send({ cardNumber: '4111111111111111', expMonth: GetCurrentMonth(), expYear: GetCurrentYear() - 1 })
      .expect(400)
      .expect(res => {
        expect(res.body.error.code).toBe(ERROR_CODES.CARD_EXPIRED);
      });
  });

  afterAll(async () => {
    await app.close();
  });
});
