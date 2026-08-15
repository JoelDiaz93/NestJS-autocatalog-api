import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CreateVehicleDto } from './dto/create-vehicle.dto';
import { UpdateVehicleDto } from './dto/update-vehicle.dto';
import { VehicleQueryDto } from './dto/vehicle-query.dto';
import { VehiclesService } from './vehicles.service';

@ApiTags('vehicles')
@Controller('vehicles')
export class VehiclesController {
  constructor(private readonly vehiclesService: VehiclesService) {}
  @Post() create(@Body() dto: CreateVehicleDto) { return this.vehiclesService.create(dto); }
  @Get() findAll(@Query() query: VehicleQueryDto) { return this.vehiclesService.findAll(query); }
  @Get(':term') findOne(@Param('term') term: string) { return this.vehiclesService.findOne(term); }
  @Patch(':id') update(@Param('id') id: string, @Body() dto: UpdateVehicleDto) { return this.vehiclesService.update(id, dto); }
  @Delete(':id') remove(@Param('id') id: string) { return this.vehiclesService.remove(id); }
}
