import { EProductBundleValidity } from '@/enums/productBundle.enum';
import { IsBoolean, IsEnum, IsInt, IsNotEmpty, IsOptional, IsPositive, IsString, isEnum } from 'class-validator';

export class CreateProductBundleDto {
  @IsString()
  @IsNotEmpty()
  public bundleType: string;

  @IsString()
  @IsOptional()
  public description: string;

  @IsInt()
  @IsPositive()
  @IsOptional()
  public tradieLicenseCost: number;

  @IsInt()
  @IsPositive()
  @IsOptional()
  public managerLicenseCost: number;

  @IsInt()
  @IsPositive()
  @IsOptional()
  public annualDiscount: number;

  @IsInt()
  @IsPositive()
  @IsOptional()
  public monthlyDiscount: number;

  @IsEnum(EProductBundleValidity)
  @IsOptional()
  public validity: EProductBundleValidity;
}

export class UpdateProductBundleFeaturesDto {
  @IsBoolean()
  @IsNotEmpty()
  public jobSchedulingAndMonitoring: boolean;

  @IsBoolean()
  @IsNotEmpty()
  public routePlanningAndTracking: boolean;

  @IsBoolean()
  @IsNotEmpty()
  public assetManagement: boolean;
}

export class ProductBundleDiscountDto {
  @IsString()
  @IsNotEmpty()
  public name: string;

  @IsString()
  @IsNotEmpty()
  public startTime: string;

  @IsString()
  @IsNotEmpty()
  public endTime: string;

  @IsInt()
  @IsPositive()
  @IsNotEmpty()
  public discount: number;
}

export class BusinessProductBundleDto {
  @IsInt()
  @IsPositive()
  @IsNotEmpty()
  public bundleId: number;

  @IsInt()
  @IsPositive()
  @IsNotEmpty()
  public tradieLicenseNo: number;

  @IsInt()
  @IsPositive()
  @IsNotEmpty()
  public managerLicenseNo: number;
}
