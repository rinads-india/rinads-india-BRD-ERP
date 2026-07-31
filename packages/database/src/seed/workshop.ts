import { v5 as uuidv5 } from 'uuid';

import { db } from '../client.js';
import {
  appointmentBayBookings,
  appointmentSlots,
  bayDefinitions,
  departments,
  jobCardComplaints,
  jobCardLines,
  jobCards,
  labourOperations,
  labourRateCardItems,
  labourRateCards,
  serviceAppointments,
  teams,
  technicianProfiles,
  users,
} from '../schema/index.js';

const SEED_NAMESPACE = '7c8a16d0-3df2-5dc0-8f7f-4fcf7f58f6b9';

const id = (name: string) => uuidv5(`brd-one:${name}`, SEED_NAMESPACE);

const tenantId = id('tenant:brd-group');
const branchId = id('branch:thrissur');
const salesManagerUserId = id('user:sales-manager');
const dealerPrincipalUserId = id('user:dealer-principal');
const serviceAdvisorUserId = id('user:service-advisor');
const masterTechnicianUserId = id('user:master-technician');
const workshopDepartmentId = id('department:workshop');
const workshopTeamId = id('team:nexa-workshop');
const sampleLeadId = id('lead:thrissur-grand-vitara');
const fronxVariantId = id('variant:fronx-alpha-turbo');
const generalBayId = id('workshop:bay:general-01');
const expressBayId = id('workshop:bay:express-01');
const labourRateCardId = id('workshop:labour-rate-card:nexa-standard');
const periodicServiceOperationId = id('workshop:labour-operation:periodic-service-10k');
const brakeInspectionOperationId = id('workshop:labour-operation:brake-inspection');
const technicianProfileId = id('workshop:technician-profile:master-technician');
const appointmentSlotId = id('workshop:appointment-slot:2026-04-18-1000');
const sampleServiceAppointmentId = id('workshop:appointment:baleno-service');
const sampleAppointmentBayBookingId = id('workshop:appointment-bay-booking:baleno-service');
const sampleJobCardId = id('workshop:job-card:baleno-service');

export async function seedWorkshopData() {
  await db
    .insert(users)
    .values([
      {
        id: serviceAdvisorUserId,
        tenantId,
        branchId,
        employeeCode: 'BRD0300',
        email: 'service.advisor@brdgroup.in',
        phone: '+919876543214',
        username: 'service.advisor',
        displayName: 'Service Advisor',
        status: 'active',
        userType: 'employee',
        primaryBranchId: branchId,
        managerUserId: salesManagerUserId,
        emailVerifiedAt: new Date('2026-04-01T00:00:00.000Z'),
      },
      {
        id: masterTechnicianUserId,
        tenantId,
        branchId,
        employeeCode: 'BRD0400',
        email: 'master.technician@brdgroup.in',
        phone: '+919876543215',
        username: 'master.technician',
        displayName: 'Master Technician',
        status: 'active',
        userType: 'employee',
        primaryBranchId: branchId,
        managerUserId: serviceAdvisorUserId,
        emailVerifiedAt: new Date('2026-04-01T00:00:00.000Z'),
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(departments)
    .values({
      id: workshopDepartmentId,
      tenantId,
      branchId,
      code: 'WORKSHOP',
      name: 'NEXA Workshop Department',
      departmentType: 'service',
      headUserId: serviceAdvisorUserId,
      status: 'active',
    })
    .onConflictDoNothing();

  await db
    .insert(teams)
    .values({
      id: workshopTeamId,
      tenantId,
      branchId,
      departmentId: workshopDepartmentId,
      code: 'NEXA-WORKSHOP',
      name: 'NEXA Workshop Team',
      teamType: 'service_workshop',
      leadUserId: serviceAdvisorUserId,
      rosterPolicy: { weekdays: ['mon', 'tue', 'wed', 'thu', 'fri', 'sat'], shift: '09:00-18:00' },
      status: 'active',
    })
    .onConflictDoNothing();

  await db
    .insert(technicianProfiles)
    .values({
      id: technicianProfileId,
      tenantId,
      branchId,
      userId: masterTechnicianUserId,
      employeeCode: 'BRD0400',
      displayName: 'Master Technician',
      technicianGrade: 'L3',
      oemTechnicianCode: 'MSIL-TSR-0400',
      primarySkillCategory: 'periodic_service',
      mobileNumber: '+919876543215',
      joinedAt: '2024-04-01',
      productivityTargetHours: '7.00',
      efficiencyTargetPercent: '90.00',
      isActive: true,
      status: 'active',
    })
    .onConflictDoNothing();

  await db
    .insert(bayDefinitions)
    .values([
      {
        id: generalBayId,
        tenantId,
        branchId,
        bayCode: 'G-BAY-01',
        bayName: 'General Service Bay 01',
        bayType: 'general_service',
        serviceLine: 'periodic_service',
        floorLocation: 'Workshop Floor A',
        liftAvailable: true,
        evReady: false,
        expressEligible: false,
        hourlyCapacity: '1.00',
        isActive: true,
        status: 'available',
      },
      {
        id: expressBayId,
        tenantId,
        branchId,
        bayCode: 'EXP-BAY-01',
        bayName: 'Express Service Bay 01',
        bayType: 'express_service',
        serviceLine: 'quick_service',
        floorLocation: 'Workshop Floor A',
        liftAvailable: true,
        evReady: false,
        expressEligible: true,
        hourlyCapacity: '1.50',
        isActive: true,
        status: 'available',
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(labourOperations)
    .values([
      {
        id: periodicServiceOperationId,
        tenantId,
        branchId,
        operationCode: 'MSIL-PMS-10K',
        operationName: '10,000 km periodic maintenance service',
        operationCategory: 'periodic_service',
        serviceType: 'paid_service',
        modelFamily: 'Baleno',
        standardHours: '1.50',
        skillLevelRequired: 'L2',
        warrantyAllowed: false,
        amcAllowed: true,
        hsnSacCode: '998729',
        gstRate: '18.00',
        isActive: true,
        status: 'active',
      },
      {
        id: brakeInspectionOperationId,
        tenantId,
        branchId,
        operationCode: 'MSIL-BRK-INSP',
        operationName: 'Brake system inspection and cleaning',
        operationCategory: 'running_repair',
        serviceType: 'paid_service',
        modelFamily: 'Baleno',
        standardHours: '0.80',
        skillLevelRequired: 'L2',
        warrantyAllowed: true,
        amcAllowed: false,
        hsnSacCode: '998729',
        gstRate: '18.00',
        isActive: true,
        status: 'active',
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(labourRateCards)
    .values({
      id: labourRateCardId,
      tenantId,
      branchId,
      rateCardCode: 'NEXA-TSR-LAB-2026',
      rateCardName: 'NEXA Thrissur Workshop Standard Labour FY26',
      channelCode: 'NEXA',
      customerSegment: 'retail',
      effectiveFrom: '2026-04-01',
      effectiveTo: '2027-03-31',
      currencyCode: 'INR',
      approvedBy: dealerPrincipalUserId,
      approvedAt: new Date('2026-04-01T03:30:00.000Z'),
      isDefault: true,
      status: 'active',
    })
    .onConflictDoNothing();

  await db
    .insert(labourRateCardItems)
    .values([
      {
        id: id('workshop:labour-rate-item:periodic-service-10k'),
        tenantId,
        branchId,
        labourRateCardId,
        labourOperationId: periodicServiceOperationId,
        operationCode: 'MSIL-PMS-10K',
        fixedPrice: '1650.00',
        hourlyRate: '1100.00',
        minimumBillableHours: '1.50',
        discountAllowed: true,
        warrantyRate: '0.00',
        status: 'active',
      },
      {
        id: id('workshop:labour-rate-item:brake-inspection'),
        tenantId,
        branchId,
        labourRateCardId,
        labourOperationId: brakeInspectionOperationId,
        operationCode: 'MSIL-BRK-INSP',
        fixedPrice: '900.00',
        hourlyRate: '1125.00',
        minimumBillableHours: '0.80',
        discountAllowed: true,
        warrantyRate: '650.00',
        status: 'active',
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(appointmentSlots)
    .values({
      id: appointmentSlotId,
      tenantId,
      branchId,
      slotCode: 'TSR-NEXA-20260418-1000',
      serviceDate: '2026-04-18',
      startsAt: '10:00',
      endsAt: '12:00',
      serviceType: 'paid_service',
      channelCode: 'NEXA',
      maxAppointments: 4,
      bookedAppointments: 1,
      waitlistCapacity: 2,
      isExpressSlot: false,
      isActive: true,
      status: 'open',
    })
    .onConflictDoNothing();

  await db
    .insert(serviceAppointments)
    .values({
      id: sampleServiceAppointmentId,
      tenantId,
      branchId,
      appointmentNumber: 'SA-TSR-2026-0001',
      customerId: sampleLeadId,
      vehicleId: fronxVariantId,
      registrationNumber: 'KL08BR2026',
      vin: 'MA3EWB22S00A12345',
      customerName: 'Anjali Menon',
      customerPhone: '+919876543213',
      customerEmail: 'anjali.menon@example.com',
      serviceType: 'paid_service',
      serviceAdvisorId: serviceAdvisorUserId,
      preferredTechnicianId: masterTechnicianUserId,
      scheduledStartAt: new Date('2026-04-18T04:30:00.000Z'),
      scheduledEndAt: new Date('2026-04-18T06:30:00.000Z'),
      promisedReadyAt: new Date('2026-04-18T10:30:00.000Z'),
      odometerReading: 10240,
      pickupRequired: false,
      dropRequired: false,
      waitingCustomer: true,
      sourceChannel: 'phone',
      bookingRemarks: 'Customer requested 10K PMS and brake noise inspection.',
      status: 'scheduled',
    })
    .onConflictDoNothing();

  await db
    .insert(appointmentBayBookings)
    .values({
      id: sampleAppointmentBayBookingId,
      tenantId,
      branchId,
      serviceAppointmentId: sampleServiceAppointmentId,
      appointmentSlotId,
      bayId: generalBayId,
      bayCode: 'G-BAY-01',
      bookedStartAt: new Date('2026-04-18T04:30:00.000Z'),
      bookedEndAt: new Date('2026-04-18T06:30:00.000Z'),
      allocationType: 'planned',
      status: 'booked',
    })
    .onConflictDoNothing();

  await db
    .insert(jobCards)
    .values({
      id: sampleJobCardId,
      tenantId,
      branchId,
      jobCardNumber: 'JC-TSR-2026-0001',
      serviceAppointmentId: sampleServiceAppointmentId,
      customerId: sampleLeadId,
      vehicleId: fronxVariantId,
      registrationNumber: 'KL08BR2026',
      vin: 'MA3EWB22S00A12345',
      modelCode: 'BALENO',
      serviceAdvisorId: serviceAdvisorUserId,
      leadTechnicianId: masterTechnicianUserId,
      jobCardType: 'periodic_service',
      serviceCategory: 'paid_service',
      openedAt: new Date('2026-04-18T04:40:00.000Z'),
      promisedReadyAt: new Date('2026-04-18T10:30:00.000Z'),
      odometerIn: 10240,
      fuelLevelInPercent: '55.00',
      customerVoice: '10K periodic service. Customer reports mild brake squeal at low speed.',
      internalRemarks: 'Seed open job card for Wave 2 workshop module.',
      priority: 2,
      status: 'open',
    })
    .onConflictDoNothing();

  await db
    .insert(jobCardComplaints)
    .values({
      id: id('workshop:job-card-complaint:baleno-brake-squeal'),
      tenantId,
      branchId,
      jobCardId: sampleJobCardId,
      complaintNumber: 1,
      complaintCategory: 'brake_noise',
      symptomCode: 'BRK-SQUEAL-LOW-SPEED',
      customerDescription: 'Brake squeal while slowing down in city traffic.',
      advisorObservation: 'Noise reported during customer road-test explanation.',
      diagnosisRequired: true,
      status: 'open',
    })
    .onConflictDoNothing();

  await db
    .insert(jobCardLines)
    .values([
      {
        id: id('workshop:job-card-line:baleno-pms-10k'),
        tenantId,
        branchId,
        jobCardId: sampleJobCardId,
        lineNumber: 1,
        lineType: 'labour',
        sourceType: 'advisor',
        operationCode: 'MSIL-PMS-10K',
        description: '10,000 km periodic maintenance service labour',
        technicianId: masterTechnicianUserId,
        bayId: generalBayId,
        quantity: '1.000',
        estimatedHours: '1.50',
        labourAmount: '1650.00',
        partsAmount: '0.00',
        discountAmount: '0.00',
        taxAmount: '297.00',
        warrantyEligible: false,
        customerApproved: true,
        approvalRequired: false,
        status: 'planned',
      },
      {
        id: id('workshop:job-card-line:baleno-brake-inspection'),
        tenantId,
        branchId,
        jobCardId: sampleJobCardId,
        lineNumber: 2,
        lineType: 'labour',
        sourceType: 'complaint',
        operationCode: 'MSIL-BRK-INSP',
        description: 'Brake system inspection and cleaning for squeal complaint',
        technicianId: masterTechnicianUserId,
        bayId: generalBayId,
        quantity: '1.000',
        estimatedHours: '0.80',
        labourAmount: '900.00',
        partsAmount: '0.00',
        discountAmount: '0.00',
        taxAmount: '162.00',
        warrantyEligible: true,
        customerApproved: true,
        approvalRequired: false,
        status: 'planned',
      },
    ])
    .onConflictDoNothing();
}
