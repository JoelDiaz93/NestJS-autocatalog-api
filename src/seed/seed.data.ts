import { FuelType, TransmissionType, VehicleCategory } from '../vehicles/enums/vehicle.enums';

export const seedVehicles = [
  { make: 'Nissan', model: 'X-Trail T30', year: 2010, category: VehicleCategory.SUV, fuelType: FuelType.GASOLINE, transmission: TransmissionType.MANUAL, engineLiters: 2.5, tags: ['suv', '4x4', 'japanese'] },
  { make: 'Volkswagen', model: 'Super Beetle', year: 1973, category: VehicleCategory.OTHER, fuelType: FuelType.GASOLINE, transmission: TransmissionType.MANUAL, engineLiters: 1.6, tags: ['classic', 'air-cooled'] },
  { make: 'Toyota', model: 'Hilux', year: 2024, category: VehicleCategory.PICKUP, fuelType: FuelType.DIESEL, transmission: TransmissionType.AUTOMATIC, engineLiters: 2.8, tags: ['pickup', 'work'] },
  { make: 'BYD', model: 'Song Plus DM-i', year: 2025, category: VehicleCategory.SUV, fuelType: FuelType.HYBRID, transmission: TransmissionType.AUTOMATIC, tags: ['hybrid', 'suv'] }
];
