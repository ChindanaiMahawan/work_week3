import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { BookingsService } from './bookings.service.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { UpdateBookingDto } from './dto/update-booking.dto.js';

const MAX_LIMIT = 50;
const VALID_ROOMS = ['R301', 'R302', 'R401', 'R402'];
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

@Controller({ path: 'bookings', version: '2' })
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Get()
  findAll(
    @Query('room') room?: string,
    @Query('date') date?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    if (room !== undefined && !VALID_ROOMS.includes(room)) {
      throw new BadRequestException(
        `room ต้องเป็นหนึ่งใน ${VALID_ROOMS.join(', ')}`,
      );
    }
    if (date !== undefined && !DATE_REGEX.test(date)) {
      throw new BadRequestException('date ต้องอยู่ในรูปแบบ YYYY-MM-DD');
    }

    const pageNumber = Number(page);
    const limitNumber = Number(limit);
    if (!Number.isInteger(pageNumber) || pageNumber < 1) {
      throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
    }
    if (
      !Number.isInteger(limitNumber) ||
      limitNumber < 1 ||
      limitNumber > MAX_LIMIT
    ) {
      throw new BadRequestException(
        `limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`,
      );
    }
    return this.bookingsService.findAll(room, date, pageNumber, limitNumber);
  }

  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.bookingsService.search(q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bookingsService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateBookingDto) {
    if (
      !dto ||
      !VALID_ROOMS.includes(dto.room) ||
      typeof dto.bookedBy !== 'string' ||
      dto.bookedBy.length < 1 ||
      dto.bookedBy.length > 80 ||
      typeof dto.date !== 'string' ||
      !DATE_REGEX.test(dto.date) ||
      !Number.isInteger(dto.startHour) ||
      dto.startHour < 8 ||
      dto.startHour > 18 ||
      !Number.isInteger(dto.hours) ||
      dto.hours < 1 ||
      dto.hours > 4
    ) {
      throw new BadRequestException('ข้อมูลการจองไม่ถูกต้อง');
    }
    return this.bookingsService.create(dto);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateBookingDto) {
    if (
      !dto ||
      (dto.room !== undefined && !VALID_ROOMS.includes(dto.room)) ||
      (dto.bookedBy !== undefined &&
        (typeof dto.bookedBy !== 'string' ||
          dto.bookedBy.length < 1 ||
          dto.bookedBy.length > 80)) ||
      (dto.date !== undefined &&
        (typeof dto.date !== 'string' || !DATE_REGEX.test(dto.date))) ||
      (dto.startHour !== undefined &&
        (!Number.isInteger(dto.startHour) ||
          dto.startHour < 8 ||
          dto.startHour > 18)) ||
      (dto.hours !== undefined &&
        (!Number.isInteger(dto.hours) || dto.hours < 1 || dto.hours > 4))
    ) {
      throw new BadRequestException('ข้อมูลการจองไม่ถูกต้อง');
    }
    return this.bookingsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.bookingsService.remove(id);
  }
}
