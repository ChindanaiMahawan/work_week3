import {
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
import { ZodValidationPipe } from '../common/zod-validation.pipe.js';
import {
  CreateBookingSchema,
  UpdateBookingSchema,
  QueryBookingsSchema,
  SearchBookingsSchema,
} from '../schemas/booking.schemas.js';
import type {
  CreateBookingDto,
  UpdateBookingDto,
  QueryBookingsDto,
  SearchBookingsDto,
} from '../schemas/booking.schemas.js';


@Controller({ path: 'bookings', version: '2' })
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Get()
  findAll(
    @Query(new ZodValidationPipe(QueryBookingsSchema))
    query: QueryBookingsDto,
  ) {
    const { room, date, page, limit } = query;
    return this.bookingsService.findAll(room, date, page, limit);
  }

  @Get('search')
  search(
    @Query(new ZodValidationPipe(SearchBookingsSchema))
    query: SearchBookingsDto,
  ) {
    return { data: this.bookingsService.search(query.q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bookingsService.findOne(id);
  }

  @Post()
  create(
    @Body(new ZodValidationPipe(CreateBookingSchema))
    dto: CreateBookingDto,
  ) {
    return this.bookingsService.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(UpdateBookingSchema))
    dto: UpdateBookingDto,
  ) {
    return this.bookingsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.bookingsService.remove(id);
  }
}