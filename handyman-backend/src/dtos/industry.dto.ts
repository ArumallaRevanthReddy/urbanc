import { IsArray, IsInt, IsNotEmpty, IsPositive, IsString } from 'class-validator';

export class ServiceIndustryDto {
  @IsString()
  @IsNotEmpty()
  public name: string;

  @IsString()
  @IsNotEmpty()
  public description: string;
}

export class ServiceCategoryDto {
  @IsInt()
  @IsPositive()
  @IsNotEmpty()
  public industryId: number;

  @IsString()
  @IsNotEmpty()
  public name: string;

  @IsString()
  @IsNotEmpty()
  public description: string;
}

export class ServiceSubCategoryDto {
  @IsInt()
  @IsPositive()
  @IsNotEmpty()
  public categoryId: number;

  @IsString()
  @IsNotEmpty()
  public name: string;

  @IsString()
  @IsNotEmpty()
  public description: string;

  @IsArray()
  skillIds: number[];

  @IsInt()
  @IsPositive()
  @IsNotEmpty()
  public actualPrice: number;

  @IsInt()
  @IsPositive()
  @IsNotEmpty()
  public priceForCustomer: number;

  @IsString()
  @IsNotEmpty()
  public estimatedTime: string;
}

export class BusinessServiceIndustryDto {
  @IsArray()
  industryIds: number[];
}

export class UpdateServicePriceDto {
  @IsInt()
  @IsPositive()
  @IsNotEmpty()
  public price: number;

  @IsString()
  @IsNotEmpty()
  public estimatedTime: string;
}

export class BusinessServicePriceDto extends UpdateServicePriceDto {
  @IsInt()
  @IsPositive()
  @IsNotEmpty()
  public skillId: number;
}

export class ServiceSkillsDto {
  @IsString()
  @IsNotEmpty()
  public name: string;
}
