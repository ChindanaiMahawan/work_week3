export type EquipmentType = 'camera' | 'laptop' | 'sensor' | 'projector';
export type EquipmentStatus = 'available' | 'borrowed' | 'repair';

export type Equipment = {
  id: number;
  name: string; // 1 ถึง 120 อักขระ
  type: EquipmentType;
  status: EquipmentStatus;
  pricePerDay: number; // จำนวนเต็ม 0 ถึง 5000
  year: number; // จำนวนเต็ม 2550 ถึง 2569 (พ.ศ.)
};

export const equipments: Equipment[] = [
  {
    id: 1,
    name: 'Canon EOS R6',
    type: 'camera',
    status: 'available',
    pricePerDay: 1500,
    year: 2563,
  },
  {
    id: 2,
    name: 'Sony Alpha A7 III',
    type: 'camera',
    status: 'borrowed',
    pricePerDay: 1800,
    year: 2562,
  },
  {
    id: 3,
    name: 'MacBook Pro 14 นิ้ว',
    type: 'laptop',
    status: 'available',
    pricePerDay: 900,
    year: 2566,
  },
  {
    id: 4,
    name: 'Dell XPS 15',
    type: 'laptop',
    status: 'repair',
    pricePerDay: 700,
    year: 2564,
  },
  {
    id: 5,
    name: 'Lenovo ThinkPad X1 Carbon',
    type: 'laptop',
    status: 'borrowed',
    pricePerDay: 600,
    year: 2565,
  },
  {
    id: 6,
    name: 'เซนเซอร์วัดอุณหภูมิ DHT22',
    type: 'sensor',
    status: 'available',
    pricePerDay: 50,
    year: 2567,
  },
  {
    id: 7,
    name: 'เซนเซอร์ตรวจจับความเคลื่อนไหว PIR',
    type: 'sensor',
    status: 'available',
    pricePerDay: 0,
    year: 2568,
  },
  {
    id: 8,
    name: 'Epson EB-X49 Projector',
    type: 'projector',
    status: 'available',
    pricePerDay: 1200,
    year: 2561,
  },
  {
    id: 9,
    name: 'BenQ MW535A Projector',
    type: 'projector',
    status: 'repair',
    pricePerDay: 1000,
    year: 2560,
  },
  {
    id: 10,
    name: 'Nikon Z6 II',
    type: 'camera',
    status: 'available',
    pricePerDay: 5000,
    year: 2569,
  },
];
