import { IsNotEmpty, IsNumberString, IsInt, Min, Max, IsString } from 'class-validator';
import { Transform, Type } from 'class-transformer';

export class ValidateCardDto {
  @IsNotEmpty()
  @IsNumberString()
  cardNumber: string;

  @IsNotEmpty()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(12)
  expMonth: number;

  @IsNotEmpty()
  @Type(() => Number)
  @IsInt()
  expYear: number;
}