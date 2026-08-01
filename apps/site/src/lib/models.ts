export interface CarModel {
  name: string;
  vertical: 'ARENA' | 'NEXA';
  bodyType: 'Hatchback' | 'Sedan' | 'MUV' | 'SUV' | 'Van';
  priceFrom: string;
  tagline: string;
}

export const carModels: CarModel[] = [
  { name: 'S-Presso', vertical: 'ARENA', bodyType: 'Hatchback', priceFrom: '₹3.49 Lakh', tagline: 'Made for more' },
  { name: 'Alto K10', vertical: 'ARENA', bodyType: 'Hatchback', priceFrom: '₹3.69 Lakh', tagline: 'Ekdum Khadedaar' },
  { name: 'Celerio', vertical: 'ARENA', bodyType: 'Hatchback', priceFrom: '₹4.69 Lakh', tagline: 'Chalo befikar' },
  { name: 'WagonR', vertical: 'ARENA', bodyType: 'Hatchback', priceFrom: '₹4.98 Lakh', tagline: 'Suno duniya ki bas' },
  { name: 'Swift', vertical: 'ARENA', bodyType: 'Hatchback', priceFrom: '₹5.79 Lakh', tagline: 'The true blue sportback' },
  { name: 'Dzire', vertical: 'ARENA', bodyType: 'Sedan', priceFrom: '₹6.79 Lakh', tagline: 'Bharosa aapka, dum sabka' },
  { name: 'Eeco', vertical: 'ARENA', bodyType: 'Van', priceFrom: '₹5.20 Lakh', tagline: 'Family ka non-stop partner' },
  { name: 'Ertiga', vertical: 'ARENA', bodyType: 'MUV', priceFrom: '₹8.99 Lakh', tagline: 'Life ka + point' },
  { name: 'Brezza', vertical: 'ARENA', bodyType: 'SUV', priceFrom: '₹8.34 Lakh', tagline: 'Ready hai India' },
  {
    name: 'Victoris',
    vertical: 'ARENA',
    bodyType: 'SUV',
    priceFrom: '₹10.49 Lakh',
    tagline: 'ICOTY 2026 — For the ones who have it all',
  },
  { name: 'Baleno', vertical: 'NEXA', bodyType: 'Hatchback', priceFrom: '₹6.66 Lakh', tagline: 'Elevate your status' },
  { name: 'Fronx', vertical: 'NEXA', bodyType: 'SUV', priceFrom: '₹7.51 Lakh', tagline: 'Bold and beyond' },
  { name: 'Grand Vitara', vertical: 'NEXA', bodyType: 'SUV', priceFrom: '₹11.44 Lakh', tagline: 'Enemy of ordinary' },
  { name: 'Invicto', vertical: 'NEXA', bodyType: 'MUV', priceFrom: '₹25.14 Lakh', tagline: 'Royal by design' },
  { name: 'XL6', vertical: 'NEXA', bodyType: 'MUV', priceFrom: '₹12.06 Lakh', tagline: 'Live it large' },
];
