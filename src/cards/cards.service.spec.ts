import { CardsService } from './cards.service';
import { BadRequestException } from '@nestjs/common';
import { ValidateCardDto } from './dtos/validate.card.dto';
import { ERROR_CODES, ERROR_MESSAGES } from '../utils/error.codes';
import { GetCurrentMonth, GetCurrentYear } from '../utils/helpers/date.helpers';

describe('CardsService', () => {
  let service: CardsService;

  beforeEach(() => {
    service = new CardsService();
  });

  it('should validate a correct card', () => {
    const dto: ValidateCardDto = {
      cardNumber: '4111111111111111',
      expMonth: GetCurrentMonth(),
      expYear: GetCurrentYear() + 1,
    };
    expect(service.validate(dto)).toEqual({ valid: true });
  });

  it('should throw error for invalid card number', () => {
    const dto: ValidateCardDto = {
      cardNumber: '1111111111111',
      expMonth: GetCurrentMonth(),
      expYear: GetCurrentYear() + 1,
    };

    try {
      service.validate(dto);
      fail('Expected error to be thrown');
    } catch (err) {
      console.log(err)
      expect(err).toBeInstanceOf(BadRequestException);

      const response = (err as BadRequestException).getResponse();

      expect(response).toHaveProperty('code', ERROR_CODES.INVALID_CARD_NUMBER);
      expect(response).toHaveProperty('message', ERROR_MESSAGES[ERROR_CODES.INVALID_CARD_NUMBER]);
    }
  });

  it('should throw error for expired card', () => {
    const dto: ValidateCardDto = {
      cardNumber: '4111111111111111',
      expMonth: GetCurrentMonth(),
      expYear: GetCurrentYear() - 1,
    };

    try {
      service.validate(dto);
      fail('Expected error to be thrown');
    } catch (err) {
      expect(err).toBeInstanceOf(BadRequestException);

      const response = (err as BadRequestException).getResponse();

      expect(response).toHaveProperty('code', ERROR_CODES.CARD_EXPIRED);
      expect(response).toHaveProperty('message', ERROR_MESSAGES[ERROR_CODES.CARD_EXPIRED]);
    }
  });

  it('should validate card with minimum length (13 digits) card', () => {
    const dto: ValidateCardDto = {
      cardNumber: '4222222222222',
      expMonth: GetCurrentMonth(),
      expYear: GetCurrentYear() + 1,
    };
    expect(service.validate(dto)).toEqual({ valid: true });
  });

  it('should throw error with length less then 13 digits', () => {
    const dto: ValidateCardDto = {
      cardNumber: '422222222222',
      expMonth: GetCurrentMonth(),
      expYear: GetCurrentYear() + 1,
    };
    try {
      service.validate(dto);
      fail('Expected error to be thrown');
    } catch (err) {
      console.log(err)
      expect(err).toBeInstanceOf(BadRequestException);

      const response = (err as BadRequestException).getResponse();

      expect(response).toHaveProperty('code', ERROR_CODES.INVALID_CARD_NUMBER);
      expect(response).toHaveProperty('message', ERROR_MESSAGES[ERROR_CODES.INVALID_CARD_NUMBER]);
    }
  });

  it('should validate card maximum length (19 digits) card', () => {
    const dto: ValidateCardDto = {
      cardNumber: '4000000000000000006',
      expMonth: GetCurrentMonth(),
      expYear: GetCurrentYear() + 1,
    };
    expect(service.validate(dto)).toEqual({ valid: true });
  });

  it('should throw error with length more then 19 digits', () => {
    const dto: ValidateCardDto = {
      cardNumber: '40000000000000000060',
      expMonth: GetCurrentMonth(),
      expYear: GetCurrentYear() + 1,
    };
    try {
      service.validate(dto);
      fail('Expected error to be thrown');
    } catch (err) {
      console.log(err)
      expect(err).toBeInstanceOf(BadRequestException);

      const response = (err as BadRequestException).getResponse();

      expect(response).toHaveProperty('code', ERROR_CODES.INVALID_CARD_NUMBER);
      expect(response).toHaveProperty('message', ERROR_MESSAGES[ERROR_CODES.INVALID_CARD_NUMBER]);
    }
  });
});
