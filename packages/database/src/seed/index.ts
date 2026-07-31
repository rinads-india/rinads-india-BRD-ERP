import { v5 as uuidv5 } from 'uuid';

import { closeDatabase, db, isDatabaseConfigured } from '../client.js';
import { seedAssetsData } from './assets.js';
import { seedHrData } from './hr.js';
import { seedMarketingData } from './marketing.js';
import { seedProcurementData } from './procurement.js';
import { seedWorkshopData } from './workshop.js';
import {
  bookingAmounts,
  bookings,
  branches,
  brandChannels,
  companies,
  departments,
  enquiries,
  enquiryLines,
  leadSourceChannels,
  leadSources,
  leads,
  leadInterests,
  oemBrands,
  permissions,
  regions,
  rolePermissions,
  roles,
  teams,
  tenants,
  userProfiles,
  userRoles,
  users,
  vehicleFuelTypes,
  vehicleMakes,
  vehicleModels,
  vehicleTransmissions,
  vehicleVariants,
  warehouses,
} from '../schema/index.js';

const SEED_NAMESPACE = '7c8a16d0-3df2-5dc0-8f7f-4fcf7f58f6b9';

const id = (name: string) => uuidv5(`brd-one:${name}`, SEED_NAMESPACE);

const tenantId = id('tenant:brd-group');
const companyId = id('company:brd-automobiles');
const brandId = id('oem:maruti-suzuki');
const channelId = id('channel:nexa');
const regionId = id('region:kerala');
const branchId = id('branch:thrissur');
const warehouseId = id('warehouse:thrissur-vehicle-yard');
const salesDepartmentId = id('department:sales');
const salesTeamId = id('team:nexa-sales');
const dealerPrincipalRoleId = id('role:dealer-principal');
const salesManagerRoleId = id('role:sales-manager');
const salesConsultantRoleId = id('role:sales-consultant');
const manageLeadsPermissionId = id('permission:crm.leads.manage');
const createBookingPermissionId = id('permission:sales.bookings.create');
const viewStockPermissionId = id('permission:stock.inventory.view');
const dealerPrincipalUserId = id('user:dealer-principal');
const salesManagerUserId = id('user:sales-manager');
const salesConsultantUserId = id('user:sales-consultant');
const digitalChannelId = id('lead-source-channel:digital');
const showroomChannelId = id('lead-source-channel:showroom');
const nexaWebsiteSourceId = id('lead-source:nexa-website');
const showroomWalkinSourceId = id('lead-source:showroom-walkin');
const marutiMakeId = id('make:maruti-suzuki');
const grandVitaraModelId = id('model:grand-vitara');
const fronxModelId = id('model:fronx');
const petrolFuelId = id('fuel:petrol');
const hybridFuelId = id('fuel:smart-hybrid');
const manualTransmissionId = id('transmission:manual');
const automaticTransmissionId = id('transmission:automatic');
const grandVitaraVariantId = id('variant:grand-vitara-alpha-plus');
const fronxVariantId = id('variant:fronx-alpha-turbo');
const sampleLeadId = id('lead:thrissur-grand-vitara');
const sampleEnquiryId = id('enquiry:thrissur-grand-vitara');
const sampleBookingId = id('booking:thrissur-grand-vitara');
const sampleBookingAmountId = id('booking-amount:thrissur-grand-vitara');

async function insertSeedData() {
  if (!isDatabaseConfigured()) {
    throw new Error('DATABASE_URL is required to seed BRD Group data');
  }

  console.info('Starting BRD Group seed data load with DATABASE_URL configured.');

  await db
    .insert(tenants)
    .values({
      id: tenantId,
      tenantId,
      slug: 'brd-group',
      legalName: 'BRD Group',
      displayName: 'BRD Group',
      dealerGroupCode: 'BRD',
      primaryDomain: 'brdgroup.in',
      status: 'active',
      timezone: 'Asia/Kolkata',
      defaultLocale: 'en-IN',
      billingCurrency: 'INR',
      countryCode: 'IN',
      stateCode: 'KL',
      city: 'Thrissur',
      onboardedAt: new Date('2026-04-01T00:00:00.000Z'),
    })
    .onConflictDoNothing();

  await db
    .insert(companies)
    .values({
      id: companyId,
      tenantId,
      code: 'BRD-AUTO',
      legalName: 'BRD Automobiles Pvt Ltd',
      tradeName: 'BRD Automobiles',
      status: 'active',
      registeredAddress: {
        line1: 'BRD ONE NEXA Campus',
        city: 'Thrissur',
        state: 'Kerala',
        country: 'India',
        pincode: '680001',
      },
    })
    .onConflictDoNothing();

  await db
    .insert(oemBrands)
    .values({
      id: brandId,
      tenantId,
      code: 'MSIL',
      name: 'Maruti Suzuki',
      manufacturerName: 'Maruti Suzuki India Limited',
      dealerCodePrefix: 'BRD',
      countryCode: 'IN',
      status: 'active',
    })
    .onConflictDoNothing();

  await db
    .insert(brandChannels)
    .values({
      id: channelId,
      tenantId,
      brandId,
      code: 'NEXA',
      name: 'NEXA',
      channelType: 'premium_retail',
      salesFormat: 'arena-nexa',
      serviceEnabled: true,
      status: 'active',
    })
    .onConflictDoNothing();

  await db
    .insert(regions)
    .values({
      id: regionId,
      tenantId,
      code: 'KL',
      name: 'Kerala',
      regionType: 'sales',
      stateCodes: ['KL'],
      managerUserId: salesManagerUserId,
      status: 'active',
    })
    .onConflictDoNothing();

  await db
    .insert(branches)
    .values({
      id: branchId,
      tenantId,
      branchId,
      companyId,
      regionId,
      brandId,
      channelId,
      code: 'TSR-NEXA',
      name: 'Thrissur NEXA',
      branchType: 'showroom',
      dealerCode: 'BRD-NEXA-TSR',
      address: {
        line1: 'Puzhakkal',
        city: 'Thrissur',
        state: 'Kerala',
        country: 'India',
        pincode: '680553',
      },
      phone: '+914872321000',
      email: 'thrissur.nexa@brdgroup.in',
      status: 'active',
    })
    .onConflictDoNothing();

  await db
    .insert(warehouses)
    .values({
      id: warehouseId,
      tenantId,
      branchId,
      branchRefId: branchId,
      code: 'TSR-YARD',
      name: 'Thrissur Vehicle Yard',
      warehouseType: 'vehicle_and_accessories',
      capacityUnits: 120,
      managerUserId: salesManagerUserId,
      status: 'active',
    })
    .onConflictDoNothing();

  await db
    .insert(departments)
    .values({
      id: salesDepartmentId,
      tenantId,
      branchId,
      code: 'SALES',
      name: 'Sales Department',
      departmentType: 'sales',
      headUserId: salesManagerUserId,
      status: 'active',
    })
    .onConflictDoNothing();

  await db
    .insert(teams)
    .values({
      id: salesTeamId,
      tenantId,
      branchId,
      departmentId: salesDepartmentId,
      code: 'NEXA-SALES',
      name: 'NEXA Sales Team',
      teamType: 'frontline_sales',
      leadUserId: salesManagerUserId,
      rosterPolicy: { weekdays: ['mon', 'tue', 'wed', 'thu', 'fri', 'sat'], shift: '09:30-18:30' },
      status: 'active',
    })
    .onConflictDoNothing();

  await db
    .insert(users)
    .values([
      {
        id: dealerPrincipalUserId,
        tenantId,
        branchId,
        employeeCode: 'BRD0001',
        email: 'dealer.principal@brdgroup.in',
        phone: '+919876543210',
        username: 'dealer.principal',
        displayName: 'Dealer Principal',
        status: 'active',
        userType: 'employee',
        primaryBranchId: branchId,
        emailVerifiedAt: new Date('2026-04-01T00:00:00.000Z'),
      },
      {
        id: salesManagerUserId,
        tenantId,
        branchId,
        employeeCode: 'BRD0100',
        email: 'sales.manager@brdgroup.in',
        phone: '+919876543211',
        username: 'sales.manager',
        displayName: 'Sales Manager',
        status: 'active',
        userType: 'employee',
        primaryBranchId: branchId,
        managerUserId: dealerPrincipalUserId,
        emailVerifiedAt: new Date('2026-04-01T00:00:00.000Z'),
      },
      {
        id: salesConsultantUserId,
        tenantId,
        branchId,
        employeeCode: 'BRD0200',
        email: 'sales.consultant@brdgroup.in',
        phone: '+919876543212',
        username: 'sales.consultant',
        displayName: 'Sales Consultant',
        status: 'active',
        userType: 'employee',
        primaryBranchId: branchId,
        managerUserId: salesManagerUserId,
        emailVerifiedAt: new Date('2026-04-01T00:00:00.000Z'),
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(userProfiles)
    .values([
      {
        id: id('profile:dealer-principal'),
        tenantId,
        branchId,
        userId: dealerPrincipalUserId,
        firstName: 'Dealer',
        lastName: 'Principal',
        designation: 'Dealer Principal',
        joiningDate: '2026-04-01',
      },
      {
        id: id('profile:sales-manager'),
        tenantId,
        branchId,
        userId: salesManagerUserId,
        firstName: 'Sales',
        lastName: 'Manager',
        designation: 'Sales Manager',
        joiningDate: '2026-04-01',
      },
      {
        id: id('profile:sales-consultant'),
        tenantId,
        branchId,
        userId: salesConsultantUserId,
        firstName: 'Sales',
        lastName: 'Consultant',
        designation: 'Sales Consultant',
        joiningDate: '2026-04-01',
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(roles)
    .values([
      {
        id: dealerPrincipalRoleId,
        tenantId,
        code: 'DEALER_PRINCIPAL',
        name: 'Dealer Principal',
        description: 'Tenant-level executive role with full dealership visibility.',
        roleType: 'system',
        appliesTo: 'tenant',
        isSystem: true,
        status: 'active',
      },
      {
        id: salesManagerRoleId,
        tenantId,
        branchId,
        code: 'SALES_MANAGER',
        name: 'Sales Manager',
        description: 'Branch sales leadership role.',
        roleType: 'system',
        appliesTo: 'branch',
        isSystem: true,
        status: 'active',
      },
      {
        id: salesConsultantRoleId,
        tenantId,
        branchId,
        code: 'SALES_CONSULTANT',
        name: 'Sales Consultant',
        description: 'Frontline consultant for leads, enquiries, test drives, and bookings.',
        roleType: 'system',
        appliesTo: 'branch',
        isSystem: true,
        status: 'active',
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(permissions)
    .values([
      {
        id: manageLeadsPermissionId,
        tenantId,
        code: 'crm.leads.manage',
        name: 'Manage CRM leads',
        domain: 'crm',
        resource: 'leads',
        action: 'manage',
        riskLevel: 'normal',
        status: 'active',
      },
      {
        id: createBookingPermissionId,
        tenantId,
        code: 'sales.bookings.create',
        name: 'Create sales bookings',
        domain: 'sales',
        resource: 'bookings',
        action: 'create',
        riskLevel: 'elevated',
        status: 'active',
      },
      {
        id: viewStockPermissionId,
        tenantId,
        code: 'stock.inventory.view',
        name: 'View stock inventory',
        domain: 'stock',
        resource: 'inventory',
        action: 'view',
        riskLevel: 'normal',
        status: 'active',
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(rolePermissions)
    .values([
      {
        id: id('role-permission:dp:crm-leads'),
        tenantId,
        roleId: dealerPrincipalRoleId,
        permissionId: manageLeadsPermissionId,
        effect: 'allow',
        condition: {},
      },
      {
        id: id('role-permission:dp:sales-bookings'),
        tenantId,
        roleId: dealerPrincipalRoleId,
        permissionId: createBookingPermissionId,
        effect: 'allow',
        condition: {},
      },
      {
        id: id('role-permission:dp:stock-view'),
        tenantId,
        roleId: dealerPrincipalRoleId,
        permissionId: viewStockPermissionId,
        effect: 'allow',
        condition: {},
      },
      {
        id: id('role-permission:sm:crm-leads'),
        tenantId,
        branchId,
        roleId: salesManagerRoleId,
        permissionId: manageLeadsPermissionId,
        effect: 'allow',
        condition: { branchScope: true },
      },
      {
        id: id('role-permission:sc:sales-bookings'),
        tenantId,
        branchId,
        roleId: salesConsultantRoleId,
        permissionId: createBookingPermissionId,
        effect: 'allow',
        condition: { ownRecords: true },
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(userRoles)
    .values([
      {
        id: id('user-role:dp'),
        tenantId,
        userId: dealerPrincipalUserId,
        roleId: dealerPrincipalRoleId,
        scopeType: 'tenant',
        scopeId: tenantId,
        status: 'active',
      },
      {
        id: id('user-role:sm'),
        tenantId,
        branchId,
        userId: salesManagerUserId,
        roleId: salesManagerRoleId,
        scopeType: 'branch',
        scopeId: branchId,
        status: 'active',
      },
      {
        id: id('user-role:sc'),
        tenantId,
        branchId,
        userId: salesConsultantUserId,
        roleId: salesConsultantRoleId,
        scopeType: 'branch',
        scopeId: branchId,
        status: 'active',
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(leadSourceChannels)
    .values([
      {
        id: digitalChannelId,
        tenantId,
        branchId,
        code: 'DIGITAL',
        name: 'Digital',
        channelType: 'digital',
        isDigital: true,
        isOemManaged: true,
        sortOrder: 10,
        isActive: true,
      },
      {
        id: showroomChannelId,
        tenantId,
        branchId,
        code: 'SHOWROOM',
        name: 'Showroom',
        channelType: 'offline',
        isDigital: false,
        isOemManaged: false,
        sortOrder: 20,
        isActive: true,
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(leadSources)
    .values([
      {
        id: nexaWebsiteSourceId,
        tenantId,
        branchId,
        channelId: digitalChannelId,
        code: 'NEXA-WEBSITE',
        name: 'NEXA Website',
        sourceType: 'oem_digital',
        providerName: 'Maruti Suzuki',
        oemProgramCode: 'NEXA-DIGITAL',
        defaultPriority: 2,
        defaultSlaMinutes: 15,
        captureMedium: 'webhook',
        costCenterCode: 'SALES',
        isActive: true,
      },
      {
        id: showroomWalkinSourceId,
        tenantId,
        branchId,
        channelId: showroomChannelId,
        code: 'SHOWROOM-WALKIN',
        name: 'Showroom Walk-in',
        sourceType: 'walk_in',
        defaultPriority: 1,
        defaultSlaMinutes: 5,
        captureMedium: 'manual',
        costCenterCode: 'SALES',
        isActive: true,
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(vehicleMakes)
    .values({
      id: marutiMakeId,
      tenantId,
      branchId,
      makeCode: 'MSIL',
      makeName: 'Maruti Suzuki',
      oemCode: 'MSIL',
      countryOfOrigin: 'India',
      isActive: true,
    })
    .onConflictDoNothing();

  await db
    .insert(vehicleFuelTypes)
    .values([
      {
        id: petrolFuelId,
        tenantId,
        branchId,
        fuelCode: 'PETROL',
        fuelName: 'Petrol',
        emissionCategory: 'BS6',
        sortOrder: 10,
        isActive: true,
      },
      {
        id: hybridFuelId,
        tenantId,
        branchId,
        fuelCode: 'SMART-HYBRID',
        fuelName: 'Smart Hybrid',
        emissionCategory: 'BS6',
        sortOrder: 20,
        isActive: true,
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(vehicleTransmissions)
    .values([
      {
        id: manualTransmissionId,
        tenantId,
        branchId,
        transmissionCode: 'MT',
        transmissionName: 'Manual',
        transmissionType: 'manual',
        sortOrder: 10,
        isActive: true,
      },
      {
        id: automaticTransmissionId,
        tenantId,
        branchId,
        transmissionCode: 'AT',
        transmissionName: 'Automatic',
        transmissionType: 'automatic',
        sortOrder: 20,
        isActive: true,
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(vehicleModels)
    .values([
      {
        id: grandVitaraModelId,
        tenantId,
        branchId,
        makeId: marutiMakeId,
        modelCode: 'GRAND-VITARA',
        modelName: 'Grand Vitara',
        modelFamily: 'Grand Vitara',
        brandChannel: 'NEXA',
        bodyType: 'SUV',
        segment: 'Mid SUV',
        launchYear: 2022,
        oemModelCode: 'GV',
        isActive: true,
      },
      {
        id: fronxModelId,
        tenantId,
        branchId,
        makeId: marutiMakeId,
        modelCode: 'FRONX',
        modelName: 'Fronx',
        modelFamily: 'Fronx',
        brandChannel: 'NEXA',
        bodyType: 'Compact SUV',
        segment: 'Compact SUV',
        launchYear: 2023,
        oemModelCode: 'FRX',
        isActive: true,
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(vehicleVariants)
    .values([
      {
        id: grandVitaraVariantId,
        tenantId,
        branchId,
        modelId: grandVitaraModelId,
        fuelTypeId: hybridFuelId,
        transmissionId: automaticTransmissionId,
        variantCode: 'GRAND-VITARA-ALPHA-PLUS-HYBRID-AT',
        variantName: 'Grand Vitara Alpha+ Hybrid AT',
        oemVariantCode: 'GV-ALPHA-PLUS-HYB-AT',
        seatingCapacity: 5,
        featureSummary: { highlights: ['strong hybrid', 'panoramic sunroof', 'connected car'] },
        sortOrder: 10,
        isActive: true,
      },
      {
        id: fronxVariantId,
        tenantId,
        branchId,
        modelId: fronxModelId,
        fuelTypeId: petrolFuelId,
        transmissionId: manualTransmissionId,
        variantCode: 'FRONX-ALPHA-TURBO-MT',
        variantName: 'Fronx Alpha Turbo MT',
        oemVariantCode: 'FRX-ALPHA-TURBO-MT',
        seatingCapacity: 5,
        featureSummary: { highlights: ['turbo petrol', 'head-up display', '360 camera'] },
        sortOrder: 20,
        isActive: true,
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(leads)
    .values({
      id: sampleLeadId,
      tenantId,
      branchId,
      leadNumber: 'LEAD-TSR-0001',
      sourceId: nexaWebsiteSourceId,
      sourceChannelId: digitalChannelId,
      fullName: 'Anjali Menon',
      mobileNumber: '+919876543213',
      email: 'anjali.menon@example.com',
      city: 'Thrissur',
      pincode: '680001',
      preferredLanguage: 'en-IN',
      leadType: 'retail',
      buyingIntent: 'new_vehicle',
      status: 'qualified',
      stage: 'enquiry',
      priority: 2,
      temperature: 'hot',
      assignedTo: salesConsultantUserId,
      assignedTeamId: salesTeamId,
      receivedAt: new Date('2026-04-10T04:30:00.000Z'),
      firstContactedAt: new Date('2026-04-10T04:42:00.000Z'),
      qualifiedAt: new Date('2026-04-10T05:00:00.000Z'),
      consentToContact: true,
      doNotCall: false,
      remarks: 'Interested in Grand Vitara Alpha+ Hybrid AT.',
      enrichmentData: { sourceCampaign: 'nexa-grand-vitara-kerala' },
    })
    .onConflictDoNothing();

  await db
    .insert(leadInterests)
    .values({
      id: id('lead-interest:thrissur-grand-vitara'),
      tenantId,
      branchId,
      leadId: sampleLeadId,
      brandCode: 'MSIL',
      modelCode: 'GRAND-VITARA',
      variantId: grandVitaraVariantId,
      fuelType: 'SMART-HYBRID',
      transmission: 'AT',
      colorPreference: 'Nexa Blue',
      purchaseTimeline: 'this_month',
      expectedBudget: '2200000.00',
      financeRequired: true,
      exchangeRequired: false,
      testDriveRequired: true,
      preferenceRank: 1,
    })
    .onConflictDoNothing();

  await db
    .insert(enquiries)
    .values({
      id: sampleEnquiryId,
      tenantId,
      branchId,
      enquiryNumber: 'ENQ-TSR-0001',
      leadId: sampleLeadId,
      assignedTo: salesConsultantUserId,
      enquiryType: 'new_vehicle',
      enquiryStage: 'quotation',
      status: 'open',
      brandCode: 'MSIL',
      purchaseTimeline: 'this_month',
      intendedUse: 'family',
      financeRequired: true,
      exchangeRequired: false,
      testDriveRequired: true,
      budgetMin: '2000000.00',
      budgetMax: '2400000.00',
      expectedBookingDate: '2026-04-15',
      expectedDeliveryDate: '2026-05-15',
      openedAt: new Date('2026-04-10T05:05:00.000Z'),
      notes: 'Customer requested hybrid automatic variant.',
    })
    .onConflictDoNothing();

  await db
    .insert(enquiryLines)
    .values({
      id: id('enquiry-line:thrissur-grand-vitara'),
      tenantId,
      branchId,
      enquiryId: sampleEnquiryId,
      lineNumber: 1,
      brandCode: 'MSIL',
      modelCode: 'GRAND-VITARA',
      variantId: grandVitaraVariantId,
      fuelType: 'SMART-HYBRID',
      transmission: 'AT',
      quantity: 1,
      priorityRank: 1,
      expectedPrice: '2245000.00',
      availabilityRequiredBy: '2026-05-15',
      isPrimaryChoice: true,
      remarks: 'Preferred Nexa Blue exterior.',
    })
    .onConflictDoNothing();

  await db
    .insert(bookings)
    .values({
      id: sampleBookingId,
      tenantId,
      branchId,
      bookingNumber: 'BKG-TSR-0001',
      enquiryId: sampleEnquiryId,
      salesExecutiveId: salesConsultantUserId,
      teamLeadId: salesManagerUserId,
      bookingType: 'retail',
      brandCode: 'MSIL',
      modelCode: 'GRAND-VITARA',
      variantId: grandVitaraVariantId,
      fuelType: 'SMART-HYBRID',
      transmission: 'AT',
      status: 'booked',
      bookingDate: '2026-04-15',
      expectedDeliveryDate: '2026-05-15',
      committedDeliveryDate: '2026-05-20',
      priority: 2,
      bookingSource: 'showroom',
      allocationStatus: 'pending',
      financeRequired: true,
      insuranceRequired: true,
      onRoadAmount: '2245000.00',
      remarks: 'Seed booking for Wave 1 sales spine.',
    })
    .onConflictDoNothing();

  await db
    .insert(bookingAmounts)
    .values({
      id: sampleBookingAmountId,
      tenantId,
      branchId,
      bookingId: sampleBookingId,
      amountType: 'booking_advance',
      amount: '25000.00',
      taxAmount: '0.00',
      paymentMode: 'upi',
      paymentReference: 'BRD-SEED-UPI-0001',
      receiptNumber: 'RCT-TSR-0001',
      receivedAt: new Date('2026-04-15T06:30:00.000Z'),
      receivedBy: salesConsultantUserId,
      status: 'received',
      notes: 'Sample booking advance.',
    })
    .onConflictDoNothing();
}

insertSeedData()
  .then(async () => {
    await seedWorkshopData();
    await seedProcurementData();
    await seedAssetsData();
    await seedMarketingData();
    await seedHrData();
    console.info(
      'Seeded BRD Group tenant hierarchy, Wave 1 sales spine, Wave 2 workshop, and Wave 3 procurement/assets/Marketing/HR sample data.',
    );
    await closeDatabase();
  })
  .catch(async (error) => {
    console.error('Failed to seed BRD Group data:', error);
    await closeDatabase();
    process.exitCode = 1;
  });
