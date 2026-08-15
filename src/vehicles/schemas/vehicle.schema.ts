import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { FuelType, TransmissionType, VehicleCategory } from '../enums/vehicle.enums';

export type VehicleDocument = HydratedDocument<Vehicle>;

@Schema({ timestamps: true })
export class Vehicle {
  @Prop({ required: true, trim: true, index: true })
  make: string;

  @Prop({ required: true, trim: true, index: true })
  model: string;

  @Prop({ required: true, min: 1950, max: 2100, index: true })
  year: number;

  @Prop({ enum: VehicleCategory, default: VehicleCategory.OTHER })
  category: VehicleCategory;

  @Prop({ enum: FuelType, default: FuelType.GASOLINE })
  fuelType: FuelType;

  @Prop({ enum: TransmissionType, default: TransmissionType.MANUAL })
  transmission: TransmissionType;

  @Prop({ min: 0, max: 20 })
  engineLiters?: number;

  @Prop({ type: [String], default: [] })
  tags: string[];

  @Prop({ default: true, index: true })
  active: boolean;

  @Prop({ trim: true })
  notes?: string;
}

export const VehicleSchema = SchemaFactory.createForClass(Vehicle);
VehicleSchema.index({ make: 1, model: 1, year: 1 }, { unique: true });
