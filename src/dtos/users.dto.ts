import { IsEmail, IsString, IsNotEmpty, MinLength, MaxLength, IsInt, IsPositive } from 'class-validator';

export class CreateUserDto {
  @IsEmail()
  public email: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(9)
  @MaxLength(32)
  public password: string;

  @IsInt()
  @IsPositive()
  public role: number;

  @IsString()
  @IsNotEmpty()
  @MinLength(9)
  @MaxLength(32)
  public licenseKey: string;
}

export class LoginDto {
  @IsEmail()
  public email: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(9)
  @MaxLength(32)
  public password: string;
}
