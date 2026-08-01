import { dealerLocations, districts, groupByDistrict, groupByVertical, headOffice } from '@brd-one/dealer-network';

export const orgHierarchy = {
  tenant: 'BRD Group',
  companies: [
    {
      name: 'BRD Car World Limited',
      brands: groupByVertical()
        .filter((group) => group.locations.length > 0)
        .map((group) => ({
          name: group.vertical.fullName,
          branches: group.locations.map((location) => location.name.replace(/^ARENA |^NEXA /, '')),
        })),
    },
  ],
};

export const networkByDistrict = groupByDistrict();

export const headOfficeLocation = headOffice;

export const adminMetrics = [
  { label: 'Active users', value: 248, delta: '+18 this month' },
  { label: 'Roles mapped', value: 34, delta: '7 portal groups' },
  { label: 'Branches live', value: dealerLocations.length, delta: `${districts.length} districts` },
  { label: 'Workflow SLAs', value: 92, delta: 'compliance score' },
];

export const auditTrail = [
  {
    actor: 'Ananya Menon',
    action: 'Published booking allocation approval workflow',
    time: '10:42 AM',
  },
  {
    actor: 'Vivek Raj',
    action: 'Updated ARENA Punkunnam branch manager role scope',
    time: '09:18 AM',
  },
  {
    actor: 'BRD CAR WORLD System',
    action: 'Rotated notification webhook signing key',
    time: 'Yesterday',
  },
];
