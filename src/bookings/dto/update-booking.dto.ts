import { PartialType } from '@nestjs/mapped-types';
import { CreateBookingDto } from './create-booking.dto.js';

export class UpdateBookingDto extends PartialType(CreateBookingDto) {
  room!: string;
  bookedBy!: string;
  date!: string;
  startHour!: number;
  hours!: number;
}
