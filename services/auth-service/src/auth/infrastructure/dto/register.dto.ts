import { IsEmail, IsString, MinLength, IsOptional, IsArray } from 'class-validator';
import { UserRole } from '../../../../../shared/src/types/common.types';

export class RegisterDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  password: string;

  @IsOptional()
  @IsArray()
  roles?: UserRole[];
}

