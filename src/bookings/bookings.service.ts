import { Injectable, NotFoundException } from '@nestjs/common';
import { Booking, bookings } from './booking.data.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { UpdateBookingDto } from './dto/update-booking.dto.js';

@Injectable()
export class BookingsService {
  private items: Booking[] = [...bookings];
  private nextId = 11;

  findAll(
    room: string | undefined,
    date: string | undefined,
    page: number,
    limit: number,
  ) {
    let filtered = this.items;

    if (room !== undefined) {
      filtered = filtered.filter((b) => b.room === room);
    }

    if (date !== undefined) {
      filtered = filtered.filter((b) => b.date === date);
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
    return this.items.filter((b) => b.bookedBy.toLowerCase().includes(k));
  }

  findOne(id: number): Booking {
    const booking = this.items.find((b) => b.id === id);
    if (!booking) {
      throw new NotFoundException(`ไม่พบการจองรหัส ${id}`);
    }
    return booking;
  }

  create(input: CreateBookingDto): Booking {
    const booking: Booking = {
      id: this.nextId++,
      room: input.room,
      bookedBy: input.bookedBy,
      date: input.date,
      startHour: input.startHour,
      hours: input.hours,
    };
    this.items.push(booking);
    return booking;
  }

  update(id: number, changes: UpdateBookingDto): Booking {
    const booking = this.findOne(id);
    if (changes.room !== undefined) booking.room = changes.room;
    if (changes.bookedBy !== undefined) booking.bookedBy = changes.bookedBy;
    if (changes.date !== undefined) booking.date = changes.date;
    if (changes.startHour !== undefined) booking.startHour = changes.startHour;
    if (changes.hours !== undefined) booking.hours = changes.hours;
    return booking;
  }

  remove(id: number): void {
    const booking = this.findOne(id);
    this.items.splice(this.items.indexOf(booking), 1);
  }
}