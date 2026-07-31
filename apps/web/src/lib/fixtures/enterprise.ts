export const orgHierarchy = {
  tenant: 'BRD Group',
  companies: [
    {
      name: 'BRD Motors Pvt Ltd',
      brands: [
        {
          name: 'Maruti Suzuki NEXA',
          branches: ['NEXA Thrissur', 'NEXA Guruvayur', 'NEXA Irinjalakuda'],
        },
        {
          name: 'Maruti Suzuki ARENA',
          branches: ['ARENA Punkunnam', 'ARENA Kunnamkulam'],
        },
      ],
    },
    {
      name: 'BRD Mobility Services',
      brands: [
        {
          name: 'True Value',
          branches: ['True Value Thrissur'],
        },
      ],
    },
  ],
};

export const adminMetrics = [
  { label: 'Active users', value: 248, delta: '+18 this month' },
  { label: 'Roles mapped', value: 34, delta: '7 portal groups' },
  { label: 'Branches live', value: 6, delta: '2 brands' },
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
    action: 'Updated NEXA Thrissur branch manager role scope',
    time: '09:18 AM',
  },
  {
    actor: 'BRD ONE System',
    action: 'Rotated notification webhook signing key',
    time: 'Yesterday',
  },
];
