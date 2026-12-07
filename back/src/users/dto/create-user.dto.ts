import { Type } from 'class-transformer';
import {
  IsDate,
  IsEmail,
  IsNotEmpty,
  IsString,
  IsStrongPassword,
  MaxDate,
  MinDate,
} from 'class-validator';

function age(years: number): Date {
  const date = new Date();
  date.setFullYear(date.getFullYear() - years);
  return date;
}
export class CreateUserDto {
  @IsEmail()
  email: string;
  @IsString()
  @IsNotEmpty()
  lastName: string;
  @IsString()
  @IsNotEmpty()
  firstName: string;
  @Type(() => Date)
  @IsDate()
  @MinDate(() => age(120), { message: 'Trop vieux' })
  @MaxDate(() => age(15), { message: 'Trop jeune' })
  birthDate: Date;
  @IsStrongPassword()
  //Pas besoin de changer les options par défaut:
  //minLength: 8, minLowercase: 1, minUppercase: 1, minNumbers: 1, minSymbols: 1...
  password: string;
}
