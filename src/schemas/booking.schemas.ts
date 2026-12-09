import { z } from 'zod';

export const RoomSchema = z.enum(['R301', 'R302', 'R401', 'R402']);

const DateStringSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'date ต้องอยู่ในรูปแบบ YYYY-MM-DD')
  .refine((value) => {
    const d = new Date(`${value}T00:00:00Z`);
    return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value;
  }, 'date ไม่ใช่วันที่ที่ถูกต้อง');

export const CreateBookingSchema = z.object({
  room: RoomSchema,
  bookedBy: z.string().trim().min(1, 'ต้องระบุชื่อผู้จอง').max(80),
  date: DateStringSchema,
  startHour: z
    .number()
    .int('startHour ต้องเป็นจำนวนเต็ม')
    .min(8, 'startHour ต้องไม่น้อยกว่า 8')
    .max(18, 'startHour ต้องไม่เกิน 18'),
  hours: z
    .number()
    .int('hours ต้องเป็นจำนวนเต็ม')
    .min(1, 'hours ต้องไม่น้อยกว่า 1')
    .max(4, 'hours ต้องไม่เกิน 4'),
});

export const UpdateBookingSchema = CreateBookingSchema.partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  });

export const QueryBookingsSchema = z.object({
  room: RoomSchema.optional(),
  date: DateStringSchema.optional(),
  page: z.coerce
    .number()
    .int('page ต้องเป็นจำนวนเต็ม')
    .min(1, 'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .default(1),
  limit: z.coerce
    .number()
    .int('limit ต้องเป็นจำนวนเต็ม')
    .min(1, 'limit ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .max(50, 'limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50')
    .default(10),
});

export const SearchBookingsSchema = z.object({
  q: z
    .string({ error: 'ต้องระบุคำค้น q ใน Query String' })
    .trim()
    .min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export type CreateBookingDto = z.infer<typeof CreateBookingSchema>;
export type UpdateBookingDto = z.infer<typeof UpdateBookingSchema>;
export type QueryBookingsDto = z.infer<typeof QueryBookingsSchema>;
export type SearchBookingsDto = z.infer<typeof SearchBookingsSchema>;