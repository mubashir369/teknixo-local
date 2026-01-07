// src/data/products.ts

export type NewProduct = {
  id: number;
  name: string;
  category: string;
  iconKey: string;
  mrp: number;
  price: number;
  rating: number;
  image: string;
};

export type CCTVProduct = {
  id: number;
  name: string;
  type: 'DVR' | 'NVR' | 'WiFi Camera' | 'Dome Camera' | 'Bullet Camera';
  iconKey: string;
  mrp: number;
  price: number;
  rating: number;
  image: string;
};

export type NetworkingProduct = {
  id: number;
  name: string;
  type: 'Router' | 'Modem' | 'CAT6 Cable' | 'WiFi Extender' | 'Jack';
  iconKey: string;
  price: number;
  image: string;
};

export type ComputerAccessory = {
  id: number;
  name: string;
  type: 'NVME' | 'CPU CABIN' | 'RAM' | 'MONITOR' | 'SSD' | 'CONNECTORS';
  iconKey: string;
  mrp: number;
  price: number;
  rating: number;
  image: string;
};

export const newProducts: NewProduct[] = [
  {
    id: 1,
    name: 'Kingston 240GB SSD',
    category: 'SSD',
    iconKey: 'ssd',
    mrp: 2999,
    price: 1999,
    rating: 4.8,
    image:
      'https://images.pexels.com/photos/50711/hard-drive-hard-disc-hdd-data-50711.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 2,
    name: 'Corsair 8GB DDR4 RAM',
    category: 'RAM',
    iconKey: 'ram',
    mrp: 3499,
    price: 2499,
    rating: 4.7,
    image:
      'https://images.pexels.com/photos/160768/hardware-computer-pc-ram-160768.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 3,
    name: '8CH HD DVR',
    category: 'DVR',
    iconKey: 'dvr',
    mrp: 5999,
    price: 4499,
    rating: 4.6,
    image:
      'https://images.pexels.com/photos/96612/pexels-photo-96612.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 4,
    name: 'TP-Link WiFi Router',
    category: 'Router',
    iconKey: 'router',
    mrp: 2499,
    price: 1799,
    rating: 4.5,
    image:
      'https://images.pexels.com/photos/373543/pexels-photo-373543.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

export const cctvProducts: CCTVProduct[] = [
  {
    id: 1,
    name: '8 Channel HD DVR',
    type: 'DVR',
    iconKey: 'dvr',
    mrp: 5999,
    price: 4499,
    rating: 4.6,
    image:
      'https://images.pexels.com/photos/96612/pexels-photo-96612.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 2,
    name: '8 Channel 4K NVR',
    type: 'NVR',
    iconKey: 'nvr',
    mrp: 9999,
    price: 7999,
    rating: 4.7,
    image:
      'https://images.pexels.com/photos/4252529/pexels-photo-4252529.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 3,
    name: 'WiFi Smart IP Camera',
    type: 'WiFi Camera',
    iconKey: 'wifi-camera',
    mrp: 3499,
    price: 2699,
    rating: 4.5,
    image:
      'https://images.pexels.com/photos/115907/pexels-photo-115907.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 4,
    name: '2MP IR Dome Camera',
    type: 'Dome Camera',
    iconKey: 'dome-camera',
    mrp: 2499,
    price: 1899,
    rating: 4.4,
    image:
      'https://images.pexels.com/photos/89235/pexels-photo-89235.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 5,
    name: '2MP IR Bullet Camera',
    type: 'Bullet Camera',
    iconKey: 'bullet-camera',
    mrp: 2699,
    price: 1999,
    rating: 4.5,
    image:
      'https://images.pexels.com/photos/3098680/pexels-photo-3098680.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

export const networkingProducts: NetworkingProduct[] = [
  {
    id: 1,
    name: 'Dual Band WiFi Router',
    type: 'Router',
    iconKey: 'router',
    price: 1999,
    image:
      'https://images.pexels.com/photos/373543/pexels-photo-373543.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 2,
    name: 'ADSL/VDSL Modem',
    type: 'Modem',
    iconKey: 'modem',
    price: 2299,
    image:
      'https://images.pexels.com/photos/325153/pexels-photo-325153.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 3,
    name: 'CAT6 Ethernet Cable 50m',
    type: 'CAT6 Cable',
    iconKey: 'cat6-cable',
    price: 1499,
    image:
      'https://images.pexels.com/photos/1054397/pexels-photo-1054397.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 4,
    name: 'WiFi Range Extender',
    type: 'WiFi Extender',
    iconKey: 'wifi-extender',
    price: 1799,
    image:
      'https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 5,
    name: 'RJ45 Keystone Jack (Pack of 10)',
    type: 'Jack',
    iconKey: 'jack',
    price: 799,
    image:
      'https://images.pexels.com/photos/159304/network-cable-ethernet-computer-159304.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

export const computerAccessories: ComputerAccessory[] = [
  {
    id: 1,
    name: 'M.2 NVMe SSD 500GB',
    type: 'NVME',
    iconKey: 'nvme',
    mrp: 4999,
    price: 3499,
    rating: 4.8,
    image:
      'https://images.pexels.com/photos/50711/hard-drive-hard-disc-hdd-data-50711.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 2,
    name: 'Mid Tower CPU Cabinet',
    type: 'CPU CABIN',
    iconKey: 'cpu-cabin',
    mrp: 3999,
    price: 2999,
    rating: 4.6,
    image:
      'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 3,
    name: '8GB DDR4 RAM 3200MHz',
    type: 'RAM',
    iconKey: 'ram',
    mrp: 3499,
    price: 2499,
    rating: 4.7,
    image:
      'https://images.pexels.com/photos/160768/hardware-computer-pc-ram-160768.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 4,
    name: '24" IPS LED Monitor',
    type: 'MONITOR',
    iconKey: 'monitor',
    mrp: 8999,
    price: 7499,
    rating: 4.5,
    image:
      'https://images.pexels.com/photos/1714205/pexels-photo-1714205.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 5,
    name: 'SATA SSD 240GB',
    type: 'SSD',
    iconKey: 'ssd',
    mrp: 2999,
    price: 1999,
    rating: 4.6,
    image:
      'https://images.pexels.com/photos/50711/hard-drive-hard-disc-hdd-data-50711.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 6,
    name: 'PC Connectors & Cable Kit',
    type: 'CONNECTORS',
    iconKey: 'connectors',
    mrp: 1499,
    price: 999,
    rating: 4.4,
    image:
      'https://images.pexels.com/photos/1054397/pexels-photo-1054397.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];
