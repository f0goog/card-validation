export enum ERROR_CODES {
  OTHER = '000',
  INVALID_CARD_NUMBER = '001',
  CARD_EXPIRED = '002',
  VALIDATION = '003',
  INTERNAL = '999',
}

export const ERROR_MESSAGES = {
  [ERROR_CODES.INVALID_CARD_NUMBER]: 'Invalid card number',
  [ERROR_CODES.CARD_EXPIRED]: 'Card expired',
  [ERROR_CODES.INTERNAL]: 'Internal server error',
};

export interface ExceptionError {
  code: string,
  message: string,
}