/**
 * BRD Car World Limited — authorised Maruti Suzuki dealer network.
 *
 * Single source of truth for the physical dealer footprint, shared by the
 * internal BRD CAR WORLD enterprise app (org hierarchy, branch directory,
 * executive rollups) and the public brdcarworld.in marketing site
 * (locate-a-dealer, service booking, contact directory).
 */

export type Vertical = 'ARENA' | 'NEXA' | 'TRUE_VALUE' | 'LUXE' | 'COMMERCIAL';

export type District = 'Thrissur' | 'Ernakulam' | 'Palakkad';

export type ServiceCapability =
  | 'sales'
  | 'service'
  | 'bodyshop'
  | 'spares'
  | 'insurance'
  | 'finance'
  | 'accessories';

export interface DealerLocation {
  id: string;
  name: string;
  vertical: Vertical;
  district: District;
  locality: string;
  address: string;
  phones: string[];
  hours: string;
  isHeadOffice?: boolean;
  capabilities: ServiceCapability[];
}

export interface VerticalMeta {
  id: Vertical;
  label: string;
  fullName: string;
  tagline: string;
  description: string;
  colorClass: string;
}

export const CUSTOMER_CARE_PHONE = '+91 80625 14964';
export const CUSTOMER_CARE_HOURS = '9:00 AM – 7:00 PM, Monday – Saturday';
export const HEAD_OFFICE_EMAIL = 'care@brdcarworld.in';
export const ESTABLISHED_YEAR = 2009;

export const verticalMeta: VerticalMeta[] = [
  {
    id: 'ARENA',
    label: 'ARENA',
    fullName: 'Maruti Suzuki ARENA',
    tagline: 'Mass-mobility showrooms',
    description:
      'Hatchbacks, sedans, and family SUVs — Alto K10, S-Presso, WagonR, Swift, Dzire, Ertiga, Brezza, and Victoris — sold and serviced across 13 ARENA touchpoints.',
    colorClass: 'text-arena-red',
  },
  {
    id: 'NEXA',
    label: 'NEXA',
    fullName: 'Maruti Suzuki NEXA',
    tagline: 'Premium retail experience',
    description:
      'Baleno, Ciaz, XL6, Grand Vitara, Jimny, Fronx, and Invicto in a premium, concierge-driven showroom format.',
    colorClass: 'text-nexa-blue',
  },
  {
    id: 'TRUE_VALUE',
    label: 'True Value',
    fullName: 'Maruti Suzuki True Value',
    tagline: 'Certified pre-owned cars',
    description:
      '150-point inspected, warranty-backed pre-owned cars with transparent pricing, exchange, and finance.',
    colorClass: 'text-slate-700',
  },
  {
    id: 'LUXE',
    label: 'LUXE',
    fullName: 'Maruti Suzuki LUXE',
    tagline: 'Genuine accessories & lifestyle',
    description:
      'Genuine accessories, detailing, and lifestyle merchandise curated for every Maruti Suzuki owner.',
    colorClass: 'text-slate-700',
  },
  {
    id: 'COMMERCIAL',
    label: 'Commercial',
    fullName: 'Maruti Suzuki Commercial',
    tagline: 'Light commercial vehicles',
    description:
      'Eeco Cargo, Super Carry, and fleet solutions with dedicated finance and AMC plans for businesses.',
    colorClass: 'text-slate-700',
  },
];

export const dealerLocations: DealerLocation[] = [
  {
    id: 'arena-konikkara',
    name: 'ARENA Konikkara — Head Office',
    vertical: 'ARENA',
    district: 'Thrissur',
    locality: 'Konikkara',
    address: 'Brd Car World Limited, NH Bypass Road, Konikkara, Thrissur, Kerala 680309',
    phones: ['+91 80625 14961', '+91 80625 14962', '+91 80625 14963', '+91 80625 14964'],
    hours: '9:00 AM – 7:00 PM, Monday – Saturday',
    isHeadOffice: true,
    capabilities: ['sales', 'service', 'bodyshop', 'spares', 'insurance', 'finance'],
  },
  {
    id: 'arena-kunnamkulam',
    name: 'ARENA Kunnamkulam',
    vertical: 'ARENA',
    district: 'Thrissur',
    locality: 'Kunnamkulam',
    address: 'Brd Car World Limited, Industrial Estate, Calicut Road, Karikkad, Kunnamkulam, Thrissur, Kerala 680503',
    phones: ['+91 80625 14965'],
    hours: '9:00 AM – 7:00 PM, Monday – Saturday',
    capabilities: ['sales', 'service', 'spares'],
  },
  {
    id: 'arena-chalakudy',
    name: 'ARENA Chalakudy',
    vertical: 'ARENA',
    district: 'Thrissur',
    locality: 'Chalakudy',
    address: 'Brd Car World Limited, Muringoor P.O, Chalakudy, Thrissur, Kerala 680309',
    phones: ['+91 80625 14966'],
    hours: '9:00 AM – 7:00 PM, Monday – Saturday',
    capabilities: ['sales', 'service', 'spares'],
  },
  {
    id: 'arena-irinjalakuda',
    name: 'ARENA Irinjalakuda',
    vertical: 'ARENA',
    district: 'Thrissur',
    locality: 'Irinjalakuda',
    address: 'Brd Car World Limited, Konathukunnu, Kodungallur Road, Karupadanna, Irinjalakuda, Thrissur, Kerala 680125',
    phones: ['+91 80625 14967'],
    hours: '9:00 AM – 7:00 PM, Monday – Saturday',
    capabilities: ['sales', 'service'],
  },
  {
    id: 'arena-punkunnam',
    name: 'ARENA Punkunnam',
    vertical: 'ARENA',
    district: 'Thrissur',
    locality: 'Punkunnam',
    address: 'Brd Car World Limited, Punkunnam, Thrissur, Kerala 680002',
    phones: ['+91 80625 14968'],
    hours: '9:00 AM – 7:00 PM, Monday – Saturday',
    capabilities: ['sales', 'insurance', 'finance'],
  },
  {
    id: 'arena-wadakkanchery',
    name: 'ARENA Wadakkanchery',
    vertical: 'ARENA',
    district: 'Thrissur',
    locality: 'Wadakkanchery',
    address: 'Brd Car World Limited, Wadakkanchery, Thrissur, Kerala 680582',
    phones: ['+91 80625 14969'],
    hours: '9:00 AM – 7:00 PM, Monday – Saturday',
    capabilities: ['sales', 'service'],
  },
  {
    id: 'arena-chavakkad',
    name: 'ARENA Chavakkad',
    vertical: 'ARENA',
    district: 'Thrissur',
    locality: 'Chavakkad',
    address: 'Brd Car World Limited, Chavakkad, Thrissur, Kerala 680506',
    phones: ['+91 80625 14970'],
    hours: '9:00 AM – 7:00 PM, Monday – Saturday',
    capabilities: ['sales'],
  },
  {
    id: 'arena-triprayar',
    name: 'ARENA Triprayar',
    vertical: 'ARENA',
    district: 'Thrissur',
    locality: 'Triprayar',
    address: 'Brd Car World Limited, Triprayar, Thrissur, Kerala 680566',
    phones: ['+91 80625 14971'],
    hours: '9:00 AM – 7:00 PM, Monday – Saturday',
    capabilities: ['sales'],
  },
  {
    id: 'nexa-kokkalai',
    name: 'NEXA Kokkalai',
    vertical: 'NEXA',
    district: 'Thrissur',
    locality: 'Kokkalai',
    address: 'Brd Car World Limited, NEXA Showroom, Kokkalai, Thrissur, Kerala 680001',
    phones: ['+91 80625 14972'],
    hours: '9:30 AM – 7:30 PM, Monday – Saturday',
    capabilities: ['sales', 'insurance', 'finance'],
  },
  {
    id: 'nexa-kuriachira',
    name: 'NEXA Kuriachira Service Hub',
    vertical: 'NEXA',
    district: 'Thrissur',
    locality: 'Kuriachira',
    address: 'Brd Car World Limited, NEXA Service Centre, Kuriachira, Thrissur, Kerala 680006',
    phones: ['+91 80625 14973'],
    hours: '8:00 AM – 6:00 PM, Monday – Saturday',
    capabilities: ['service', 'bodyshop', 'spares'],
  },
  {
    id: 'commercial-kuttanellur',
    name: 'Commercial Kuttanellur',
    vertical: 'COMMERCIAL',
    district: 'Thrissur',
    locality: 'Kuttanellur',
    address: 'Brd Car World Limited, Commercial Vehicle Showroom, Kuttanellur, Thrissur, Kerala 680014',
    phones: ['+91 80625 14974'],
    hours: '9:00 AM – 6:30 PM, Monday – Saturday',
    capabilities: ['sales', 'service', 'finance'],
  },
  {
    id: 'true-value-konikkara',
    name: 'True Value Konikkara',
    vertical: 'TRUE_VALUE',
    district: 'Thrissur',
    locality: 'Konikkara',
    address: 'Brd Car World Limited, True Value Outlet, NH Bypass Road, Konikkara, Thrissur, Kerala 680309',
    phones: ['+91 80625 14975'],
    hours: '9:00 AM – 7:00 PM, Monday – Saturday',
    capabilities: ['sales', 'finance', 'insurance'],
  },
  {
    id: 'luxe-konikkara',
    name: 'LUXE Konikkara',
    vertical: 'LUXE',
    district: 'Thrissur',
    locality: 'Konikkara',
    address: 'Brd Car World Limited, LUXE Accessories Lounge, NH Bypass Road, Konikkara, Thrissur, Kerala 680309',
    phones: ['+91 80625 14976'],
    hours: '9:00 AM – 7:00 PM, Monday – Saturday',
    capabilities: ['accessories', 'sales'],
  },
  {
    id: 'arena-north-paravur',
    name: 'ARENA North Paravur',
    vertical: 'ARENA',
    district: 'Ernakulam',
    locality: 'North Paravur',
    address: 'Brd Car World Limited, North Paravur, Ernakulam, Kerala 683513',
    phones: ['+91 80625 14977'],
    hours: '9:00 AM – 7:00 PM, Monday – Saturday',
    capabilities: ['sales', 'service'],
  },
  {
    id: 'arena-kakkanad',
    name: 'ARENA Kakkanad',
    vertical: 'ARENA',
    district: 'Ernakulam',
    locality: 'Kakkanad',
    address: 'Brd Car World Limited, Kakkanad, Ernakulam, Kerala 682030',
    phones: ['+91 80625 14978'],
    hours: '9:00 AM – 7:00 PM, Monday – Saturday',
    capabilities: ['sales', 'insurance', 'finance'],
  },
  {
    id: 'arena-irumpanam',
    name: 'ARENA Irumpanam Service Centre',
    vertical: 'ARENA',
    district: 'Ernakulam',
    locality: 'Irumpanam',
    address: 'Brd Car World Limited, Irumpanam, Ernakulam, Kerala 682309',
    phones: ['+91 80625 14979'],
    hours: '8:00 AM – 6:00 PM, Monday – Saturday',
    capabilities: ['service', 'bodyshop', 'spares'],
  },
  {
    id: 'arena-ottapalam',
    name: 'ARENA Ottapalam',
    vertical: 'ARENA',
    district: 'Palakkad',
    locality: 'Ottapalam',
    address: 'Brd Car World Limited, Ottapalam, Palakkad, Kerala 679101',
    phones: ['+91 80625 14980'],
    hours: '9:00 AM – 7:00 PM, Monday – Saturday',
    capabilities: ['sales', 'service'],
  },
];

export const headOffice = dealerLocations.find((location) => location.isHeadOffice) ?? dealerLocations[0]!;

export const districts: District[] = ['Thrissur', 'Ernakulam', 'Palakkad'];

export function groupByDistrict(locations: DealerLocation[] = dealerLocations) {
  return districts.map((district) => ({
    district,
    locations: locations.filter((location) => location.district === district),
  }));
}

export function groupByVertical(locations: DealerLocation[] = dealerLocations) {
  return verticalMeta.map((meta) => ({
    vertical: meta,
    locations: locations.filter((location) => location.vertical === meta.id),
  }));
}

export function findVerticalMeta(vertical: Vertical): VerticalMeta {
  return verticalMeta.find((meta) => meta.id === vertical)!;
}

export const networkSummary = {
  totalLocations: dealerLocations.length,
  districts: districts.length,
  verticals: verticalMeta.length,
  establishedYear: ESTABLISHED_YEAR,
  yearsOfTrust: new Date().getFullYear() - ESTABLISHED_YEAR,
};
