import { Type } from 'class-transformer';
import { IsArray, IsBoolean, IsEnum, IsInt, IsNumber, IsOptional, IsString, Max, Min, MinLength } from 'class-validator';
import { FuelType, TransmissionType, VehicleCategory } from '../enums/vehicle.enums';

export class CreateVehicleDto {
  @IsString() @MinLength(2) make: string;
  @IsString() @MinLength(1) model: string;
  @Type(() => Number) @IsInt() @Min(1950) @Max(2100) year: number;
  @IsOptional() @IsEnum(VehicleCategory) category?: VehicleCategory;
  @IsOptional() @IsEnum(FuelType) fuelType?: FuelType;
  @IsOptional() @IsEnum(TransmissionType) transmission?: TransmissionType;
  @IsOptional() @Type(() => Number) @IsNumber() @Min(0) @Max(20) engineLiters?: number;
  @IsOptional() @IsArray() @IsString({ each: true }) tags?: string[];
  @IsOptional() @IsBoolean() active?: boolean;
  @IsOptional() @IsString() notes?: string;
}
