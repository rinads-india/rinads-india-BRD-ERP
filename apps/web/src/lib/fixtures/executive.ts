export const executiveKpis = [
  { label: 'Enquiries', value: 1428, target: 1500, delta: '+12.4%' },
  { label: 'Bookings', value: 386, target: 420, delta: '+8.1%' },
  { label: 'Deliveries', value: 312, target: 340, delta: '+5.6%' },
  { label: 'Conversion', value: 27.0, target: 28.0, delta: '+1.8 pts', suffix: '%' },
  { label: 'Stock aging >45d', value: 64, target: 48, delta: '-11 units' },
];

export const executiveTrend = [
  { month: 'Feb', enquiries: 1180, bookings: 302, deliveries: 266 },
  { month: 'Mar', enquiries: 1254, bookings: 338, deliveries: 281 },
  { month: 'Apr', enquiries: 1302, bookings: 351, deliveries: 295 },
  { month: 'May', enquiries: 1368, bookings: 364, deliveries: 306 },
  { month: 'Jun', enquiries: 1408, bookings: 379, deliveries: 318 },
  { month: 'Jul', enquiries: 1428, bookings: 386, deliveries: 312 },
];

export const stockAging = [
  { bucket: '0-15d', units: 122 },
  { bucket: '16-30d', units: 86 },
  { bucket: '31-45d', units: 51 },
  { bucket: '46-60d', units: 38 },
  { bucket: '60d+', units: 26 },
];

export const branchPerformance = [
  { branch: 'NEXA Kokkalai', conversion: 31.4, deliveries: 118 },
  { branch: 'ARENA Konikkara', conversion: 24.8, deliveries: 72 },
  { branch: 'ARENA Irinjalakuda', conversion: 26.1, deliveries: 64 },
  { branch: 'ARENA Punkunnam', conversion: 22.5, deliveries: 58 },
];
