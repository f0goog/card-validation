import { BadRequestException, Injectable } from "@nestjs/common";
import { ValidateCardDto } from "./dtos/validate.card.dto";
import { ERROR_CODES, ERROR_MESSAGES } from "../utils/error.codes";

@Injectable()
export class CardsService {
  validate ({ cardNumber, expYear, expMonth }: ValidateCardDto) {
    if (!this.luhnValidation(cardNumber)) 
      throw new BadRequestException({ code: ERROR_CODES.INVALID_CARD_NUMBER, message: ERROR_MESSAGES[ERROR_CODES.INVALID_CARD_NUMBER] });
    
    if (!this.expireValidation(expYear, expMonth))
      throw new BadRequestException({ code: ERROR_CODES.CARD_EXPIRED, message: ERROR_MESSAGES[ERROR_CODES.CARD_EXPIRED] });
    
    return { valid: true };
  }

  private luhnValidation(cardNumber: string): boolean {
    if (!/^[0-9]{13,19}$/.test(cardNumber)) return false;
    
    let sum = 0;
    let shouldDouble = false;
    for (let i = cardNumber.length - 1; i >= 0; i--) {
      let digit = parseInt(cardNumber.charAt(i), 10);
      if (shouldDouble) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      
      sum += digit;
      shouldDouble = !shouldDouble;
    }
    
    return sum % 10 === 0;
  }

  private expireValidation (expYear: number, expMonth: number) {
    const now = new Date();
    const exp = new Date(expYear, expMonth, 0, 23, 59, 59, 999);
    return exp > now
  }
}