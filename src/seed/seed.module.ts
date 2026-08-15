import { Module } from '@nestjs/common';
import { VehiclesModule } from '../vehicles/vehicles.module';
import { SeedController } from './seed.controller';
import { SeedService } from './seed.service';

@Module({ imports: [VehiclesModule], controllers: [SeedController], providers: [SeedService] })
export class SeedModule {}
