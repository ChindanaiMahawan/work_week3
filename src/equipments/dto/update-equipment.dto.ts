import { PartialType } from '@nestjs/mapped-types';
import { CreateEquipmentDto } from './create-equipment.dto.js';
import { EquipmentStatus, EquipmentType } from '../equipments.data.js';

export class UpdateEquipmentDto extends PartialType(CreateEquipmentDto) {
  name?: string;
  type?: EquipmentType;
  status?: EquipmentStatus;
  pricePerDay?: number;
  year?: number;
}
