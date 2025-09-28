import { BadRequestException, ValidationPipe } from '@nestjs/common';
import { ERROR_CODES } from './error.codes';

export const CustomValidationPipe = new ValidationPipe({
  whitelist: true,
  forbidNonWhitelisted: true,
  transform: true,
  exceptionFactory: (errors) => {
    const messages = errors
      .flatMap((e) => Object.values(e.constraints ?? {}))
      .join('; ');

    return new BadRequestException({
      code: ERROR_CODES.VALIDATION,
      message: messages,
    });
  },
});