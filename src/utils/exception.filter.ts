import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus } from '@nestjs/common';
import { Response } from 'express';
import { ExceptionError, ERROR_CODES, ERROR_MESSAGES } from './error.codes';


@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const resBody = exception.getResponse();

      if (typeof resBody === 'object' && resBody !== null) {
        const body = resBody as ExceptionError;
        response.status(status).json({ 
          valid: false,
          error: { 
            code: body.code || ERROR_CODES.OTHER,
            message: body.message ||  String(resBody),
          } 
        });
      } else {
        response.status(status).json({ valid: false, error: { code: ERROR_CODES.OTHER, message: String(resBody) } });
      }
      return;
    }

    console.error('Unhandled exception', exception);
    response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({ 
      valid: false,
      error: { 
        code: ERROR_CODES.INTERNAL, 
        message: ERROR_MESSAGES[ERROR_CODES.INTERNAL] 
      } 
    });
  }
}