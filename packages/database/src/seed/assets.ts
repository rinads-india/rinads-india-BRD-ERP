import { v5 as uuidv5 } from 'uuid';

import { db } from '../client.js';
import {
  assetCategories,
  assetDepreciationSchedules,
  assetFixedAssets,
  assetInsurancePolicies,
  assetLocations,
  assetTags,
  assetTransferLines,
  assetTransfers,
  buildings,
  demoVehicleInsurance,
  demoVehicles,
  equipmentItems,
  floors,
  furnitureItems,
  itAssets,
  rooms,
  softwareLicenses,
} from '../schema/index.js';

const SEED_NAMESPACE = '7c8a16d0-3df2-5dc0-8f7f-4fcf7f58f6b9';
const id = (name: string) => uuidv5(`brd-one:${name}`, SEED_NAMESPACE);

const tenantId = id('tenant:brd-group');
const branchId = id('branch:thrissur');
const assetManagerUserId = id('user:dealer-principal');
const custodianUserId = id('user:service-advisor');
const buildingCategoryId = id('assets:category:building');
const itCategoryId = id('assets:category:it-equipment');
const vehicleCategoryId = id('assets:category:demo-vehicle');
const equipmentCategoryId = id('assets:category:workshop-equipment');
const mainLocationId = id('assets:location:thrissur-campus');
const workshopLocationId = id('assets:location:thrissur-workshop');
const fixedAssetId = id('assets:fixed:workshop-lift-01');
const demoAssetId = id('assets:fixed:demo-fronx-alpha');
const demoVehicleId = id('assets:demo:fronx-alpha');
const buildingId = id('assets:building:thrissur-nexa');
const floorId = id('assets:floor:thrissur-nexa-ground');
const roomId = id('assets:room:thrissur-nexa-showroom');
const itAssetId = id('assets:it:service-advisor-laptop');
const furnitureId = id('assets:furniture:customer-lounge-sofa');
const equipmentId = id('assets:equipment:two-post-lift-01');
const policyId = id('assets:policy:fy26-property');
const transferId = id('assets:transfer:laptop-to-service-advisor');

export async function seedAssetsData() {
  await db
    .insert(assetCategories)
    .values([
      {
        id: buildingCategoryId,
        tenantId,
        branchId,
        categoryCode: 'BUILDING',
        categoryName: 'Buildings and improvements',
        categoryType: 'facility',
        defaultUsefulLifeMonths: 240,
        defaultDepreciationMethod: 'straight_line',
        status: 'active',
      },
      {
        id: itCategoryId,
        tenantId,
        branchId,
        categoryCode: 'IT-EQUIPMENT',
        categoryName: 'IT equipment',
        categoryType: 'it',
        defaultUsefulLifeMonths: 36,
        defaultDepreciationMethod: 'straight_line',
        status: 'active',
      },
      {
        id: vehicleCategoryId,
        tenantId,
        branchId,
        categoryCode: 'DEMO-VEHICLE',
        categoryName: 'Demo vehicles',
        categoryType: 'vehicle',
        defaultUsefulLifeMonths: 48,
        defaultDepreciationMethod: 'written_down_value',
        status: 'active',
      },
      {
        id: equipmentCategoryId,
        tenantId,
        branchId,
        categoryCode: 'WORKSHOP-EQUIPMENT',
        categoryName: 'Workshop equipment',
        categoryType: 'equipment',
        defaultUsefulLifeMonths: 84,
        defaultDepreciationMethod: 'straight_line',
        status: 'active',
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(assetLocations)
    .values([
      {
        id: mainLocationId,
        tenantId,
        branchId,
        locationCode: 'TSR-NEXA-CAMPUS',
        locationName: 'Thrissur NEXA Campus',
        locationType: 'campus',
        branchRefId: branchId,
        custodianUserId,
        status: 'active',
      },
      {
        id: workshopLocationId,
        tenantId,
        branchId,
        locationCode: 'TSR-NEXA-WORKSHOP',
        locationName: 'Thrissur NEXA Workshop',
        locationType: 'workshop',
        parentLocationId: mainLocationId,
        branchRefId: branchId,
        custodianUserId,
        status: 'active',
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(assetFixedAssets)
    .values([
      {
        id: fixedAssetId,
        tenantId,
        branchId,
        assetNumber: 'FA-TSR-2026-0001',
        assetName: 'Two-post hydraulic lift 01',
        categoryId: equipmentCategoryId,
        locationId: workshopLocationId,
        assetType: 'equipment',
        acquisitionMode: 'purchase',
        acquisitionDate: '2026-04-05',
        capitalizationDate: '2026-04-06',
        serialNumber: 'LIFT-TSR-0001',
        manufacturerName: 'Rotary Lift',
        originalCost: '425000.00',
        residualValue: '25000.00',
        usefulLifeMonths: 84,
        custodianUserId,
        inServiceAt: new Date('2026-04-06T04:30:00.000Z'),
        status: 'in_use',
      },
      {
        id: demoAssetId,
        tenantId,
        branchId,
        assetNumber: 'FA-TSR-2026-0002',
        assetName: 'Fronx Alpha Turbo demo vehicle',
        categoryId: vehicleCategoryId,
        locationId: mainLocationId,
        assetType: 'vehicle',
        acquisitionMode: 'purchase',
        acquisitionDate: '2026-04-08',
        capitalizationDate: '2026-04-08',
        serialNumber: 'MA3EWB22S00D54321',
        manufacturerName: 'Maruti Suzuki',
        originalCost: '1180000.00',
        residualValue: '650000.00',
        usefulLifeMonths: 48,
        custodianUserId,
        inServiceAt: new Date('2026-04-08T05:00:00.000Z'),
        status: 'in_use',
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(assetTags)
    .values({
      id: id('assets:tag:workshop-lift-01'),
      tenantId,
      branchId,
      assetId: fixedAssetId,
      tagNumber: 'BRD-FA-TSR-0001',
      tagType: 'qr',
      encodedValue: 'BRD-FA-TSR-0001',
      issuedOn: '2026-04-06',
      isPrimary: true,
      status: 'active',
    })
    .onConflictDoNothing();

  await db
    .insert(assetDepreciationSchedules)
    .values({
      id: id('assets:depreciation:workshop-lift-01'),
      tenantId,
      branchId,
      assetId: fixedAssetId,
      scheduleCode: 'DEP-FA-TSR-0001-COMPANY',
      bookCode: 'company',
      method: 'straight_line',
      depreciationRate: '14.2857',
      usefulLifeMonths: 84,
      startsOn: '2026-04-06',
      salvageValue: '25000.00',
      status: 'active',
    })
    .onConflictDoNothing();

  await db
    .insert(demoVehicles)
    .values({
      id: demoVehicleId,
      tenantId,
      branchId,
      assetId: demoAssetId,
      vehicleNumber: 'DEMO-FRONX-TSR-01',
      registrationNumber: 'KL08BR2026',
      vin: 'MA3EWB22S00D54321',
      engineNumber: 'K10C54321',
      modelCode: 'FRONX',
      variantCode: 'FRONX-ALPHA-TURBO-MT',
      colorCode: 'NEXA-BLUE',
      fuelType: 'petrol',
      transmission: 'manual',
      currentLocationId: mainLocationId,
      currentOdometer: 1120,
      demoStartDate: '2026-04-09',
      status: 'available',
    })
    .onConflictDoNothing();

  await db
    .insert(demoVehicleInsurance)
    .values({
      id: id('assets:demo-insurance:fronx-alpha'),
      tenantId,
      branchId,
      demoVehicleId,
      policyNumber: 'DEMO-POL-TSR-2026-0001',
      insurerName: 'National Insurance Co Ltd',
      coverageType: 'comprehensive',
      policyStartDate: '2026-04-08',
      policyEndDate: '2027-04-07',
      insuredDeclaredValue: '1180000.00',
      premiumAmount: '36200.00',
      status: 'active',
    })
    .onConflictDoNothing();

  await db
    .insert(buildings)
    .values({
      id: buildingId,
      tenantId,
      branchId,
      buildingCode: 'TSR-NEXA-BLDG',
      buildingName: 'Thrissur NEXA Showroom and Workshop',
      locationId: mainLocationId,
      ownershipType: 'owned',
      address: 'Puzhakkal, Thrissur, Kerala 680553',
      builtUpAreaSqft: '42000.000',
      rentableAreaSqft: '38000.000',
      occupancyCapacity: 220,
      openedOn: '2026-04-01',
      status: 'active',
    })
    .onConflictDoNothing();

  await db
    .insert(floors)
    .values({
      id: floorId,
      tenantId,
      branchId,
      buildingId,
      floorCode: 'GROUND',
      floorName: 'Ground Floor',
      floorNumber: 0,
      areaSqft: '26000.000',
      occupancyCapacity: 160,
      emergencyExitCount: 6,
      status: 'active',
    })
    .onConflictDoNothing();

  await db
    .insert(rooms)
    .values({
      id: roomId,
      tenantId,
      branchId,
      floorId,
      roomCode: 'SHOWROOM',
      roomName: 'NEXA Showroom',
      roomType: 'showroom',
      areaSqft: '9000.000',
      seatCapacity: 45,
      accessRestrictionLevel: 'standard',
      isBookable: false,
      status: 'active',
    })
    .onConflictDoNothing();

  await db
    .insert(itAssets)
    .values({
      id: itAssetId,
      tenantId,
      branchId,
      assetTag: 'IT-TSR-2026-0001',
      deviceType: 'laptop',
      hostname: 'TSR-SA-001',
      serialNumber: 'DL-TSR-SA-001',
      manufacturerName: 'Dell',
      modelName: 'Latitude 5450',
      operatingSystem: 'Windows 11 Pro',
      memoryGb: 16,
      storageGb: 512,
      locationId: workshopLocationId,
      managedByUserId: assetManagerUserId,
      lastSeenAt: new Date('2026-04-18T03:30:00.000Z'),
      status: 'assigned',
    })
    .onConflictDoNothing();

  await db
    .insert(softwareLicenses)
    .values({
      id: id('assets:software-license:m365-business'),
      tenantId,
      branchId,
      licenseCode: 'M365-BUSINESS-PREMIUM',
      softwareName: 'Microsoft 365 Business Premium',
      vendorName: 'Microsoft',
      licenseType: 'subscription',
      licenseMetric: 'named_user',
      seatsPurchased: 25,
      seatsAllocated: 18,
      purchasedOn: '2026-04-01',
      expiresOn: '2027-03-31',
      annualCostAmount: '495000.00',
      status: 'active',
    })
    .onConflictDoNothing();

  await db
    .insert(furnitureItems)
    .values({
      id: furnitureId,
      tenantId,
      branchId,
      furnitureCode: 'FURN-LOUNGE-SOFA-01',
      furnitureType: 'sofa',
      materialType: 'leatherette',
      color: 'beige',
      dimensions: '3 seater',
      roomId,
      conditionGrade: 'good',
      purchaseCost: '48000.00',
      status: 'in_use',
    })
    .onConflictDoNothing();

  await db
    .insert(equipmentItems)
    .values({
      id: equipmentId,
      tenantId,
      branchId,
      assetId: fixedAssetId,
      equipmentCode: 'EQ-LIFT-TSR-01',
      equipmentType: 'hydraulic_lift',
      manufacturerName: 'Rotary Lift',
      modelNumber: 'SPOA10',
      serialNumber: 'LIFT-TSR-0001',
      installedOn: '2026-04-06',
      commissioningDate: '2026-04-06',
      capacityDescription: '4.5 tonne two-post lift',
      operatingLocationId: workshopLocationId,
      requiresCalibration: true,
      status: 'operational',
    })
    .onConflictDoNothing();

  await db
    .insert(assetInsurancePolicies)
    .values({
      id: policyId,
      tenantId,
      branchId,
      policyNumber: 'PROP-TSR-2026-0001',
      insurerName: 'National Insurance Co Ltd',
      policyType: 'property',
      coverageScope: 'branch_assets',
      startsOn: '2026-04-01',
      expiresOn: '2027-03-31',
      sumInsuredAmount: '25000000.00',
      premiumAmount: '185000.00',
      deductibleAmount: '25000.00',
      status: 'active',
    })
    .onConflictDoNothing();

  await db
    .insert(assetTransfers)
    .values({
      id: transferId,
      tenantId,
      branchId,
      transferNumber: 'AT-TSR-2026-0001',
      transferType: 'custodian',
      fromLocationId: mainLocationId,
      toLocationId: workshopLocationId,
      fromCustodianId: assetManagerUserId,
      toCustodianId: custodianUserId,
      requestedBy: assetManagerUserId,
      requestedAt: new Date('2026-04-18T04:00:00.000Z'),
      approvedBy: assetManagerUserId,
      approvedAt: new Date('2026-04-18T04:15:00.000Z'),
      shippedAt: new Date('2026-04-18T04:20:00.000Z'),
      receivedAt: new Date('2026-04-18T04:30:00.000Z'),
      reason: 'Assign service advisor laptop to workshop location.',
      status: 'received',
    })
    .onConflictDoNothing();

  await db
    .insert(assetTransferLines)
    .values({
      id: id('assets:transfer-line:laptop-to-service-advisor'),
      tenantId,
      branchId,
      transferId,
      assetId: fixedAssetId,
      lineNumber: 1,
      conditionOut: 'good',
      conditionIn: 'good',
      shippedAt: new Date('2026-04-18T04:20:00.000Z'),
      receivedAt: new Date('2026-04-18T04:30:00.000Z'),
      status: 'received',
    })
    .onConflictDoNothing();
}
