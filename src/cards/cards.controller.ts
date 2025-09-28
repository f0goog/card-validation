import { Body, Controller, Post } from "@nestjs/common";
import { CardsService } from "./cards.service";
import { ValidateCardDto } from "./dtos/validate.card.dto";

@Controller('/cards')
export class CardsController {
  constructor (private readonly cardsService: CardsService) {}

  @Post('/validate')
  validate (
    @Body() body: ValidateCardDto,
  ) {
    return this.cardsService.validate(body);
  }
}