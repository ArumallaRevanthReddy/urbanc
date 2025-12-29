import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsDefined,
  IsInt,
  IsNotEmpty,
  IsNotEmptyObject,
  IsNumber,
  IsObject,
  IsPositive,
  IsString,
  MaxLength,
  MinLength,
  ValidateNested,
} from 'class-validator';

// workshift
class ShiftDto {
  @IsString()
  @IsNotEmpty()
  public startTime: string;

  @IsString()
  @IsNotEmpty()
  public endTime: string;
}

export class CreateCalendarShiftDto {
  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => ShiftDto)
  public shift: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ShiftDto)
  public breaks: ShiftDto[];

  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(32)
  public workshiftName: string;

  @IsBoolean()
  @IsNotEmpty()
  public isRegularShift: boolean;
}

// holidays
export class PostBusinessHolidaysDto {
  @IsInt()
  @IsPositive()
  public locationId: number;

  @IsArray()
  // @IsNumber({}, { each: true })
  public holidayIds: number[];
}

// leaves
export class CreateorUpdateCalendarLeavesDto {
  @IsInt()
  @IsPositive()
  public profileId: number;

  @IsInt()
  @IsPositive()
  public year: number;
  @IsInt()
  @IsPositive()
  public annualLeave: number;

  @IsInt()
  @IsPositive()
  public sickLeave: number;

  @IsInt()
  @IsPositive()
  public bereavementLeave: number;
}

export class CreateProfileDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(32)
  public name: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(32)
  public description: string;
}
