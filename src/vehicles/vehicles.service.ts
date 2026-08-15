import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { CreateVehicleDto } from './dto/create-vehicle.dto';
import { UpdateVehicleDto } from './dto/update-vehicle.dto';
import { VehicleQueryDto } from './dto/vehicle-query.dto';
import { Vehicle } from './schemas/vehicle.schema';

@Injectable()
export class VehiclesService {
  constructor(@InjectModel(Vehicle.name) private readonly vehicleModel: Model<Vehicle>) {}

  async create(dto: CreateVehicleDto) {
    try {
      return await this.vehicleModel.create(this.normalize(dto));
    } catch (error: any) {
      if (error?.code === 11000) throw new BadRequestException('Vehicle already exists');
      throw error;
    }
  }

  async findAll(query: VehicleQueryDto) {
    const { limit = 20, offset = 0, search, make, year, category, fuelType } = query;
    const filter: Record<string, any> = {};
    if (search) filter.$or = [
      { make: { $regex: search, $options: 'i' } },
      { model: { $regex: search, $options: 'i' } },
      { tags: { $in: [new RegExp(search, 'i')] } },
    ];
    if (make) filter.make = { $regex: `^${make}$`, $options: 'i' };
    if (year) filter.year = year;
    if (category) filter.category = category;
    if (fuelType) filter.fuelType = fuelType;

    const [items, total] = await Promise.all([
      this.vehicleModel.find(filter).sort({ make: 1, model: 1, year: -1 }).skip(offset).limit(limit).lean(),
      this.vehicleModel.countDocuments(filter),
    ]);
    return { total, limit, offset, items };
  }

  async findOne(term: string) {
    const vehicle = isValidObjectId(term)
      ? await this.vehicleModel.findById(term)
      : await this.vehicleModel.findOne({
          $or: [
            { model: { $regex: `^${term}$`, $options: 'i' } },
            { make: { $regex: `^${term}$`, $options: 'i' } },
          ],
        });
    if (!vehicle) throw new NotFoundException(`Vehicle '${term}' not found`);
    return vehicle;
  }

  async update(id: string, dto: UpdateVehicleDto) {
    if (!isValidObjectId(id)) throw new BadRequestException('Invalid MongoDB id');
    const vehicle = await this.vehicleModel.findByIdAndUpdate(id, this.normalize(dto), { new: true, runValidators: true });
    if (!vehicle) throw new NotFoundException(`Vehicle '${id}' not found`);
    return vehicle;
  }

  async remove(id: string) {
    if (!isValidObjectId(id)) throw new BadRequestException('Invalid MongoDB id');
    const result = await this.vehicleModel.findByIdAndDelete(id);
    if (!result) throw new NotFoundException(`Vehicle '${id}' not found`);
    return { deleted: true, id };
  }

  private normalize<T extends Record<string, any>>(dto: T): T {
    const data = { ...dto };
    if (data.make) data.make = data.make.trim();
    if (data.model) data.model = data.model.trim();
    if (data.tags) data.tags = [...new Set(data.tags.map((tag: string) => tag.trim().toLowerCase()))];
    return data;
  }
}
