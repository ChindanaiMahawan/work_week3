import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateEquipmentDto } from './dto/create-equipment.dto.js';
import { UpdateEquipmentDto } from './dto/update-equipment.dto.js';
import { equipments, Equipment } from './equipments.data.js';

@Injectable()
export class EquipmentsService {
  private items: Equipment[] = [...equipments];
  private nextId = 11;

  findAll(
    type: string | undefined,
    status: string | undefined,
    page: number,
    limit: number,
  ) {
    let filtered = this.items;

    if (type !== undefined) {
      filtered = filtered.filter((e) => e.type === type);
    }

    if (status !== undefined) {
      filtered = filtered.filter((e) => e.status === status);
    }
    const start = (page - 1) * limit;
    return {
      data: filtered.slice(start, start + limit),
      meta: {
        page,
        limit,
        total: filtered.length,
        totalPages: Math.ceil(filtered.length / limit),
      },
    };
  }

  search(q: string) {
    const keyword = q.trim().toLowerCase();
    return this.items.filter((e) => e.name.toLowerCase().includes(keyword));
  }

  findOne(id: number) {
    const item = this.items.find((e) => e.id === id);
    if (!item) throw new NotFoundException(`ไม่พบอุปกรณ์ id ${id}`);
    return item;
  }

  create(dto: CreateEquipmentDto) {
    const item = { id: this.nextId++, ...dto };
    this.items.push(item);
    return item;
  }

  update(id: number, dto: UpdateEquipmentDto) {
    const item = this.findOne(id);
    Object.assign(item, dto);
    return item;
  }

  remove(id: number): void {
    const index = this.items.findIndex((e) => e.id === id);
    if (index === -1) throw new NotFoundException(`ไม่พบอุปกรณ์ id ${id}`);
    this.items.splice(index, 1);
  }
}
