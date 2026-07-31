import { describe, expect, it } from 'vitest';

type LeadStatus = 'new' | 'assigned' | 'qualified' | 'booked';

type LeadRecord = {
  id: string;
  tenantId: string;
  branchId: string;
  fullName: string;
  mobileNumber: string;
  modelCode: string;
  status: LeadStatus;
  assignedTo?: string;
};

type EnquiryRecord = {
  id: string;
  leadId: string;
  modelCode: string;
  status: 'open' | 'closed';
};

type BookingRecord = {
  id: string;
  leadId: string;
  enquiryId: string;
  bookingNumber: string;
  modelCode: string;
  status: 'booked';
};

type DomainEvent = {
  name: string;
  aggregateId: string;
  payload: Record<string, unknown>;
};

class InMemoryRepository<T extends { id: string }> {
  private readonly records = new Map<string, T>();

  save(record: T) {
    this.records.set(record.id, record);
    return record;
  }

  get(id: string) {
    const record = this.records.get(id);
    if (!record) {
      throw new Error(`Record ${id} not found`);
    }
    return record;
  }
}

class LeadLifecycleService {
  constructor(
    private readonly leads: InMemoryRepository<LeadRecord>,
    private readonly enquiries: InMemoryRepository<EnquiryRecord>,
    private readonly bookings: InMemoryRepository<BookingRecord>,
    private readonly outbox: DomainEvent[],
  ) {}

  captureLead(input: Omit<LeadRecord, 'status'>) {
    const lead = this.leads.save({ ...input, status: 'new' });
    this.outbox.push({ name: 'LeadCreated', aggregateId: lead.id, payload: { modelCode: lead.modelCode } });
    return lead;
  }

  assignLead(leadId: string, assignedTo: string) {
    const lead = this.leads.get(leadId);
    const updated = this.leads.save({ ...lead, assignedTo, status: 'assigned' });
    this.outbox.push({ name: 'LeadAssigned', aggregateId: leadId, payload: { assignedTo } });
    return updated;
  }

  qualifyLead(leadId: string) {
    const lead = this.leads.get(leadId);
    const enquiry = this.enquiries.save({
      id: `enquiry-${leadId}`,
      leadId,
      modelCode: lead.modelCode,
      status: 'open',
    });
    this.leads.save({ ...lead, status: 'qualified' });
    this.outbox.push({ name: 'EnquiryCreated', aggregateId: enquiry.id, payload: { leadId } });
    return enquiry;
  }

  bookVehicle(leadId: string, enquiryId: string) {
    const lead = this.leads.get(leadId);
    const enquiry = this.enquiries.get(enquiryId);
    if (lead.status !== 'qualified') {
      throw new Error('Lead must be qualified before booking');
    }
    if (lead.modelCode !== enquiry.modelCode) {
      throw new Error('Booking model must match the qualified enquiry');
    }

    const booking = this.bookings.save({
      id: `booking-${leadId}`,
      leadId,
      enquiryId,
      bookingNumber: 'BKG-TSR-0001',
      modelCode: lead.modelCode,
      status: 'booked',
    });
    this.leads.save({ ...lead, status: 'booked' });
    this.outbox.push({ name: 'BookingCreated', aggregateId: booking.id, payload: { enquiryId } });
    return booking;
  }
}

describe('lead lifecycle service', () => {
  it('moves a lead from capture to booked and records integration events', () => {
    const outbox: DomainEvent[] = [];
    const service = new LeadLifecycleService(
      new InMemoryRepository<LeadRecord>(),
      new InMemoryRepository<EnquiryRecord>(),
      new InMemoryRepository<BookingRecord>(),
      outbox,
    );

    const lead = service.captureLead({
      id: 'lead-1',
      tenantId: 'tenant-brd',
      branchId: 'thrissur',
      fullName: 'Anjali Menon',
      mobileNumber: '+919876543213',
      modelCode: 'GRAND-VITARA',
    });
    const assignedLead = service.assignLead(lead.id, 'sales-consultant-1');
    const enquiry = service.qualifyLead(lead.id);
    const booking = service.bookVehicle(lead.id, enquiry.id);

    expect(assignedLead.assignedTo).toBe('sales-consultant-1');
    expect(enquiry.modelCode).toBe('GRAND-VITARA');
    expect(booking).toMatchObject({
      bookingNumber: 'BKG-TSR-0001',
      status: 'booked',
    });
    expect(outbox.map((event) => event.name)).toEqual([
      'LeadCreated',
      'LeadAssigned',
      'EnquiryCreated',
      'BookingCreated',
    ]);
  });
});
