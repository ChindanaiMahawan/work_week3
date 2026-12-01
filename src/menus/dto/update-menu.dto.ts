import { PartialType } from '@nestjs/mapped-types';
import { CreateMenuDto } from './create-menu.dto.js';

export class UpdateMenuDto extends PartialType(CreateMenuDto) {
  name!: string;
  shop!: string;
  category!: string;
  price!: number;
  spicyLevel!: number;
}
