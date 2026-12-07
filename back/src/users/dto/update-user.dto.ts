import { OmitType, PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';
import { IsOptional, IsInt, IsString, IsEnum } from 'class-validator';
import { PositionEnum, RoleEnum } from 'prisma/src/generated/prisma/enums';

export class UpdateUserDto extends PartialType(
  OmitType(CreateUserDto, ['password'] as const),
  //on exclut le mot de passe de l'update, il sera géré spécifiquement
) {
  @IsEnum(RoleEnum)
  @IsOptional()
  role: RoleEnum;
  @IsOptional()
  @IsInt()
  profilePictureId?: number;
  @IsOptional()
  @IsInt()
  mediaId?: number;
  @IsOptional()
  @IsInt()
  height?: number;
  @IsOptional()
  @IsInt()
  weight?: number;
  @IsOptional()
  @IsString()
  bio?: string;
  @IsOptional()
  @IsEnum(PositionEnum)
  position?: PositionEnum;
  @IsOptional()
  @IsString()
  notes?: string;
}
