import { Injectable, NotFoundException } from '@nestjs/common';
import { menus } from './menus.data.js';

@Injectable()
export class MenusService {
  private items = [...menus];
  private nextId = 11;

  findAll(
    shop: string | undefined,
    maxPrice: number | undefined,
    page: number,
    limit: number,
  ) {
    let filtered = this.items;

    if (shop !== undefined) {
      filtered = filtered.filter((m) => m.shop === shop);
    }

    if (maxPrice !== undefined) {
      filtered = filtered.filter((m) => m.price <= maxPrice);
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

  search(keyword: string) {
    const k = keyword.trim().toLowerCase();
    return this.items.filter((m) => {
      const text = `${m.name} ${m.shop}`.toLowerCase();
      return text.includes(k);
    });
  }

  findOne(id: number) {
    const menu = this.items.find((m) => m.id === id);
    if (!menu) {
      throw new NotFoundException(`ไม่พบเมนูรหัส ${id}`);
    }
    return menu;
  }

  create(input: Omit<(typeof menus)[number], 'id'>) {
    //Omit คือ ตัวช่วยของ TypeScript ที่ "ตัดบางฟิลด์ออกจาก type"แล้วเราจะตัดบางฟิลด์ทำไม เพราะ ข้อมูลที่ "เข้ามา" กับข้อมูลที่ "เก็บจริง" ไม่ได้มีฟิลด์เหมือนกัน
    const menu = {
      id: this.nextId++,
      name: input.name,
      shop: input.shop,
      category: input.category,
      price: input.price,
      spicyLevel: input.spicyLevel,
    };
    this.items.push(menu);
    return menu;
  }

  update(id: number, changes: Partial<Omit<(typeof menus)[number], 'id'>>) {
    const menu = this.findOne(id);
    Object.assign(menu, changes);
    return menu;
  }

  remove(id: number): void {
    const menu = this.findOne(id);
    this.items.splice(this.items.indexOf(menu), 1);
  }
}
