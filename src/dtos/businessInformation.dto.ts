import { ArrayMinSize, IsArray, IsInt, IsNotEmpty, IsNumber, IsObject, IsOptional, IsPositive, IsString, ValidateNested } from 'class-validator';

export class BusinessOwnerDto {
  @IsString()
  @IsNotEmpty()
  public email: string;

  @IsString()
  @IsNotEmpty()
  public name: string;

  @IsString()
  @IsNotEmpty()
  public phone: string;
}

export class UpdateBusinessOwnerDto {
  @IsString()
  @IsOptional()
  public email: string;

  @IsString()
  @IsOptional()
  public name: string;

  @IsString()
  @IsOptional()
  public phone: string;
}

export class BusinessDetailsDto {
  @IsString()
  @IsNotEmpty()
  public businessName: string;

  @IsString()
  @IsNotEmpty()
  public businessType: string;

  @IsString()
  @IsNotEmpty()
  public phone: string;

  @IsString()
  @IsNotEmpty()
  public email: string;

  @IsInt()
  @IsPositive()
  @IsNotEmpty()
  public ABN: number;

  @IsInt()
  @IsPositive()
  @IsNotEmpty()
  public TFN: number;
}

export class UpdateBusinessDetailsDto {
  @IsString()
  @IsOptional()
  public businessName: string;

  @IsString()
  @IsOptional()
  public businessType: string;

  @IsString()
  @IsOptional()
  public phone: string;

  @IsString()
  @IsOptional()
  public email: string;

  @IsInt()
  @IsPositive()
  @IsOptional()
  public ABN: number;

  @IsInt()
  @IsPositive()
  @IsNotEmpty()
  public TFN: number;
}

class AddressDto {
  @IsString()
  @IsNotEmpty()
  public address: string;

  @IsNumber()
  @IsNotEmpty()
  public stateId: number;
}

export class BusinessAddressDto {
  @ValidateNested()
  @IsObject()
  @IsNotEmpty()
  public mainOffice: AddressDto;

  @ValidateNested({ each: true })
  @IsArray()
  @ArrayMinSize(1)
  public branchOffices: AddressDto[];
}
