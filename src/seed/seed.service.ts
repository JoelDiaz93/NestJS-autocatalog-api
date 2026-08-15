import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Vehicle } from '../vehicles/schemas/vehicle.schema';
import { seedVehicles } from './seed.data';

@Injectable()
export class SeedService {
  constructor(@InjectModel(Vehicle.name) private readonly vehicleModel: Model<Vehicle>) {}
  async run() {
    await this.vehicleModel.deleteMany({});
    await this.vehicleModel.insertMany(seedVehicles);
    return { seeded: seedVehicles.length };
  }
}
