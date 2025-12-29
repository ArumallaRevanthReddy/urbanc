import { IsDefined, IsNotEmpty, IsString } from 'class-validator';

export class BankDetailsDto {
  @IsString()
  @IsNotEmpty()
  public bsb: string;

  @IsString()
  @IsNotEmpty()
  public bankName: string;

  @IsString()
  @IsNotEmpty()
  public accountNo: string;
}
