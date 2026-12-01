export class Booking {
  id: number;
  room: string;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
}

export const bookings: Booking[] = [
  {
    id: 1,
    room: 'R301',
    bookedBy: 'สมชาย ใจดี',
    date: '2026-11-30',
    startHour: 8,
    hours: 2,
  },
  {
    id: 2,
    room: 'R301',
    bookedBy: 'สมหญิง รักเรียน',
    date: '2026-11-30',
    startHour: 13,
    hours: 3,
  },
  {
    id: 3,
    room: 'R302',
    bookedBy: 'วิชัย พัฒนา',
    date: '2026-11-30',
    startHour: 9,
    hours: 1,
  },
  {
    id: 4,
    room: 'R401',
    bookedBy: 'นภา สดใส',
    date: '2026-12-01',
    startHour: 10,
    hours: 4,
  },
  {
    id: 5,
    room: 'R402',
    bookedBy: 'กิตติพงษ์ มั่นคง',
    date: '2026-12-01',
    startHour: 14,
    hours: 2,
  },
  {
    id: 6,
    room: 'R302',
    bookedBy: 'Arthit Charoen',
    date: '2026-12-01',
    startHour: 16,
    hours: 2,
  },
  {
    id: 7,
    room: 'R401',
    bookedBy: 'Nattapong S.',
    date: '2026-12-02',
    startHour: 8,
    hours: 3,
  },
  {
    id: 8,
    room: 'R301',
    bookedBy: 'พิมพ์ชนก วงศ์ใหญ่',
    date: '2026-12-02',
    startHour: 11,
    hours: 1,
  },
  {
    id: 9,
    room: 'R402',
    bookedBy: 'ธนากร ศรีสุข',
    date: '2026-12-03',
    startHour: 15,
    hours: 2,
  },
  {
    id: 10,
    room: 'R302',
    bookedBy: 'วรัญญา แก้วใส',
    date: '2026-12-03',
    startHour: 18,
    hours: 1,
  },
];