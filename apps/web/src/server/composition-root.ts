import {
  CustomerService,
  LeadService,
  type CustomerEntity,
  type CustomerRepository,
  type CustomeraddaddressInput,
  type CustomeraddfamilymemberInput,
  type CustomercreateInput,
  type CustomerupdateInput,
  type LeadEntity,
  type LeadRepository,
  type LeadassignleadInput,
  type LeadconverttoenquiryInput,
  type LeadcreateleadInput,
  type LeaddetectduplicatesInput,
  type LeadmergeleadsInput,
  type LeadscoreleadInput,
  type ServiceContext as CrmServiceContext,
} from '@brd-one/domain-crm';
import {
  BookingPipelineService,
  BookingService,
  type BookingPipelineAction,
  type BookingPipelineActor,
  type BookingPipelineBooking,
  type BookingPipelineFilters,
  type BookingPipelineListItem,
  type BookingPipelineStageCode,
  type BookingPipelineStageWorkspace,
  type BookingEntity,
  type BookingRepository,
  type BookingcancelInput,
  type BookingcollectamountInput,
  type BookingconfirmInput,
  type BookingcreatebookingInput,
  type BookingcreateretailcommitmentInput,
  type ServiceContext as SalesServiceContext,
} from '@brd-one/domain-sales';
import {
  ComplaintService,
  type ComplaintEntity,
  type ComplaintRepository,
  type ComplaintcloseInput,
  type ComplaintescalateInput,
  type ComplaintraiseInput,
  type ComplaintresolveInput,
  type ServiceContext as CareServiceContext,
} from '@brd-one/domain-customercare';
import { createUuid, isUuid, type BranchId, type TenantId, type UserId, type Uuid } from '@brd-one/shared';
import type { AuthContext } from '@/lib/auth';
import { InMemoryBookingPipelineRepository } from '@/server/booking-pipeline-repo';

type DemoContext = CrmServiceContext & SalesServiceContext & CareServiceContext;
type DemoEntity = {
  readonly id: Uuid;
  readonly tenantId: TenantId;
  readonly branchId: BranchId | null;
  readonly createdAt: Date;
  readonly updatedAt: Date;
  readonly status: string;
  readonly code: string | null;
  readonly attributes: Record<string, unknown>;
};

const DEMO_TENANT_ID = '00000000-0000-4000-8000-000000000001' as TenantId;
const DEMO_ACTOR_ID = '00000000-0000-4000-8000-000000000101' as UserId;
const DEMO_CUSTOMER_ID = '00000000-0000-4000-8000-000000001001' as Uuid;
const DEMO_LEAD_ID = '00000000-0000-4000-8000-000000001101' as Uuid;
const DEMO_BOOKING_ID = '00000000-0000-4000-8000-000000001201' as Uuid;
const DEMO_COMPLAINT_ID = '00000000-0000-4000-8000-000000001301' as Uuid;

const asRecord = (value: unknown): Record<string, unknown> =>
  value && typeof value === 'object' && !Array.isArray(value) ? (value as Record<string, unknown>) : {};

const asOptionalUuid = (value: unknown): Uuid | undefined =>
  typeof value === 'string' && isUuid(value) ? (value as Uuid) : undefined;

const asTenantId = (value: string): TenantId => (isUuid(value) ? (value as TenantId) : DEMO_TENANT_ID);

const asUserId = (value: string): UserId => (isUuid(value) ? (value as UserId) : DEMO_ACTOR_ID);

export function contextFromAuth(auth: AuthContext): DemoContext {
  return {
    tenantId: asTenantId(auth.tenantId),
    branchId: undefined,
    permittedBranchIds: [],
    actorId: asUserId(auth.subject),
    correlationId: createUuid(),
  };
}

function createEntity<T extends DemoEntity>(
  context: DemoContext,
  options: {
    readonly id?: Uuid;
    readonly code: string;
    readonly status: string;
    readonly attributes: Record<string, unknown>;
  },
): T {
  const now = new Date();

  return {
    id: options.id ?? createUuid(),
    tenantId: context.tenantId,
    branchId: context.branchId ?? null,
    createdAt: now,
    updatedAt: now,
    status: options.status,
    code: options.code,
    attributes: options.attributes,
  } as T;
}

function updateEntity<T extends DemoEntity>(
  entity: T,
  status: string,
  attributes: Record<string, unknown>,
): T {
  return {
    ...entity,
    status,
    updatedAt: new Date(),
    attributes: {
      ...entity.attributes,
      ...attributes,
    },
  };
}

class EntityStore<T extends DemoEntity> {
  private readonly records = new Map<string, T>();

  constructor(initialRecords: readonly T[] = []) {
    for (const record of initialRecords) {
      this.records.set(record.id, record);
    }
  }

  list(context: DemoContext): readonly T[] {
    return Array.from(this.records.values()).filter((record) => record.tenantId === context.tenantId);
  }

  get(id: Uuid | undefined): T | undefined {
    return id ? this.records.get(id) : undefined;
  }

  first(context: DemoContext): T | undefined {
    return this.list(context)[0];
  }

  save(record: T): T {
    this.records.set(record.id, record);
    return record;
  }
}

class InMemoryLeadRepository implements LeadRepository {
  private readonly store = new EntityStore<LeadEntity>();
  private sequence = 1182;

  constructor(context: DemoContext) {
    this.store.save(
      createEntity<LeadEntity>(context, {
        id: DEMO_LEAD_ID,
        code: 'LD-2407-1182',
        status: 'qualified',
        attributes: {
          firstName: 'Nandita',
          lastName: 'Warrier',
          mobile: '+919847012345',
          email: 'nandita@example.com',
          source: 'website',
          stage: 'quoted',
        },
      }),
    );
  }

  list(context: DemoContext): readonly LeadEntity[] {
    return this.store.list(context);
  }

  async createLead(context: DemoContext, input: LeadcreateleadInput): Promise<LeadEntity> {
    const code = `LD-${new Date().getFullYear()}-${++this.sequence}`;
    return this.store.save(
      createEntity<LeadEntity>(context, {
        code,
        status: 'new',
        attributes: input,
      }),
    );
  }

  async assignLead(context: DemoContext, input: LeadassignleadInput): Promise<LeadEntity> {
    const lead = this.store.get(input.leadId) ?? this.store.first(context);
    const updated = updateEntity(lead ?? createEntity<LeadEntity>(context, {
      id: input.leadId,
      code: `LD-${++this.sequence}`,
      status: 'new',
      attributes: {},
    }), 'assigned', input);
    return this.store.save(updated);
  }

  async scoreLead(context: DemoContext, input: LeadscoreleadInput): Promise<LeadEntity> {
    const lead = this.store.get(input.leadId) ?? this.store.first(context);
    const updated = updateEntity(lead ?? createEntity<LeadEntity>(context, {
      id: input.leadId,
      code: `LD-${++this.sequence}`,
      status: 'new',
      attributes: {},
    }), 'scored', input);
    return this.store.save(updated);
  }

  async detectDuplicates(context: DemoContext, input: LeaddetectduplicatesInput): Promise<readonly LeadEntity[]> {
    return this.store
      .list(context)
      .filter((lead) => lead.id !== input.excludeLeadId)
      .filter((lead) => lead.attributes.mobile === input.mobile || lead.attributes.email === input.email);
  }

  async convertToEnquiry(context: DemoContext, input: LeadconverttoenquiryInput): Promise<LeadEntity> {
    const lead = this.store.get(input.leadId) ?? this.store.first(context);
    const updated = updateEntity(lead ?? createEntity<LeadEntity>(context, {
      id: input.leadId,
      code: `LD-${++this.sequence}`,
      status: 'new',
      attributes: {},
    }), 'converted_to_enquiry', input);
    return this.store.save(updated);
  }

  async mergeLeads(context: DemoContext, input: LeadmergeleadsInput): Promise<LeadEntity> {
    const lead = this.store.get(input.primaryLeadId) ?? this.store.first(context);
    const updated = updateEntity(lead ?? createEntity<LeadEntity>(context, {
      id: input.primaryLeadId,
      code: `LD-${++this.sequence}`,
      status: 'new',
      attributes: {},
    }), 'merged', input);
    return this.store.save(updated);
  }
}

class InMemoryCustomerRepository implements CustomerRepository {
  private readonly store = new EntityStore<CustomerEntity>();
  private sequence = 10248;

  constructor(context: DemoContext) {
    this.store.save(
      createEntity<CustomerEntity>(context, {
        id: DEMO_CUSTOMER_ID,
        code: 'CUS-10248',
        status: 'active',
        attributes: {
          displayName: 'Dr. Nandita Warrier',
          mobile: '+919847012345',
          email: 'nandita@example.com',
        },
      }),
    );
  }

  list(context: DemoContext): readonly CustomerEntity[] {
    return this.store.list(context);
  }

  async create(context: DemoContext, input: CustomercreateInput): Promise<CustomerEntity> {
    return this.store.save(
      createEntity<CustomerEntity>(context, {
        code: `CUS-${++this.sequence}`,
        status: 'active',
        attributes: input,
      }),
    );
  }

  async update(context: DemoContext, input: CustomerupdateInput): Promise<CustomerEntity> {
    const customer = this.store.get(input.customerId ?? input.id) ?? this.store.first(context);
    const updated = updateEntity(customer ?? createEntity<CustomerEntity>(context, {
      id: input.customerId ?? input.id,
      code: `CUS-${++this.sequence}`,
      status: 'active',
      attributes: {},
    }), input.status ?? 'updated', input);
    return this.store.save(updated);
  }

  async addFamilyMember(context: DemoContext, input: CustomeraddfamilymemberInput): Promise<CustomerEntity> {
    const customer = this.store.get(input.customerId) ?? this.store.first(context);
    const existingFamily = Array.isArray(customer?.attributes.family) ? customer.attributes.family : [];
    const updated = updateEntity(customer ?? createEntity<CustomerEntity>(context, {
      id: input.customerId,
      code: `CUS-${++this.sequence}`,
      status: 'active',
      attributes: {},
    }), 'family_updated', { family: [...existingFamily, input] });
    return this.store.save(updated);
  }

  async addAddress(context: DemoContext, input: CustomeraddaddressInput): Promise<CustomerEntity> {
    const customer = this.store.get(input.customerId) ?? this.store.first(context);
    const existingAddresses = Array.isArray(customer?.attributes.addresses) ? customer.attributes.addresses : [];
    const updated = updateEntity(customer ?? createEntity<CustomerEntity>(context, {
      id: input.customerId,
      code: `CUS-${++this.sequence}`,
      status: 'active',
      attributes: {},
    }), 'address_updated', { addresses: [...existingAddresses, input] });
    return this.store.save(updated);
  }
}

class InMemoryBookingRepository implements BookingRepository {
  private readonly store = new EntityStore<BookingEntity>();
  private sequence = 441;

  constructor(context: DemoContext) {
    this.store.save(
      createEntity<BookingEntity>(context, {
        id: DEMO_BOOKING_ID,
        code: 'BK-2407-0441',
        status: 'allocation_requested',
        attributes: {
          customerId: DEMO_CUSTOMER_ID,
          model: 'Fronx Turbo Alpha AT',
          bookedAmountPaise: '2500000',
        },
      }),
    );
  }

  list(context: DemoContext): readonly BookingEntity[] {
    return this.store.list(context);
  }

  async createBooking(context: DemoContext, input: BookingcreatebookingInput): Promise<BookingEntity> {
    return this.store.save(
      createEntity<BookingEntity>(context, {
        code: `BK-${new Date().getFullYear()}-${String(++this.sequence).padStart(4, '0')}`,
        status: 'booked',
        attributes: input,
      }),
    );
  }

  async confirm(context: DemoContext, input: BookingconfirmInput): Promise<BookingEntity> {
    return this.updateById(context, input.bookingId ?? input.id, input.status ?? 'confirmed', input);
  }

  async cancel(context: DemoContext, input: BookingcancelInput): Promise<BookingEntity> {
    return this.updateById(context, input.bookingId ?? input.id, input.status ?? 'cancelled', input);
  }

  async collectAmount(context: DemoContext, input: BookingcollectamountInput): Promise<BookingEntity> {
    return this.updateById(context, input.bookingId, 'payment_collected', input);
  }

  async createRetailCommitment(
    context: DemoContext,
    input: BookingcreateretailcommitmentInput,
  ): Promise<BookingEntity> {
    return this.updateById(context, input.bookingId ?? input.id, input.status ?? 'retail_commitment', input);
  }

  private updateById(
    context: DemoContext,
    bookingId: Uuid | undefined,
    status: string,
    attributes: Record<string, unknown>,
  ): BookingEntity {
    const booking = this.store.get(bookingId) ?? this.store.first(context);
    const updated = updateEntity(booking ?? createEntity<BookingEntity>(context, {
      id: bookingId,
      code: `BK-${new Date().getFullYear()}-${String(++this.sequence).padStart(4, '0')}`,
      status: 'booked',
      attributes: {},
    }), status, attributes);
    return this.store.save(updated);
  }
}

class InMemoryComplaintRepository implements ComplaintRepository {
  private readonly store = new EntityStore<ComplaintEntity>();
  private sequence = 1028;

  constructor(context: DemoContext) {
    this.store.save(
      createEntity<ComplaintEntity>(context, {
        id: DEMO_COMPLAINT_ID,
        code: 'CMP-1028',
        status: 'service_recovery',
        attributes: {
          customerId: DEMO_CUSTOMER_ID,
          category: 'delivery_experience',
          severity: 'medium',
          description: 'Customer requested proactive update on accessory fitment.',
        },
      }),
    );
  }

  list(context: DemoContext): readonly ComplaintEntity[] {
    return this.store.list(context);
  }

  async raise(context: DemoContext, input: ComplaintraiseInput): Promise<ComplaintEntity> {
    return this.store.save(
      createEntity<ComplaintEntity>(context, {
        code: `CMP-${++this.sequence}`,
        status: 'open',
        attributes: input as Record<string, unknown>,
      }),
    );
  }

  async escalate(context: DemoContext, input: ComplaintescalateInput): Promise<ComplaintEntity> {
    return this.updateById(context, input.complaintId ?? input.id, input.status ?? 'escalated', input);
  }

  async resolve(context: DemoContext, input: ComplaintresolveInput): Promise<ComplaintEntity> {
    return this.updateById(context, input.complaintId ?? input.id, input.status ?? 'resolved', input);
  }

  async close(context: DemoContext, input: ComplaintcloseInput): Promise<ComplaintEntity> {
    return this.updateById(context, input.complaintId ?? input.id, input.status ?? 'closed', input);
  }

  private updateById(
    context: DemoContext,
    complaintId: Uuid | undefined,
    status: string,
    attributes: Record<string, unknown>,
  ): ComplaintEntity {
    const complaint = this.store.get(complaintId) ?? this.store.first(context);
    const updated = updateEntity(complaint ?? createEntity<ComplaintEntity>(context, {
      id: complaintId,
      code: `CMP-${++this.sequence}`,
      status: 'open',
      attributes: {},
    }), status, attributes);
    return this.store.save(updated);
  }
}

export class AppCompositionRoot {
  private readonly leadRepository: InMemoryLeadRepository;
  private readonly customerRepository: InMemoryCustomerRepository;
  private readonly bookingRepository: InMemoryBookingRepository;
  private readonly bookingPipelineRepository: InMemoryBookingPipelineRepository;
  private readonly complaintRepository: InMemoryComplaintRepository;
  private readonly leadService: LeadService;
  private readonly customerService: CustomerService;
  private readonly bookingService: BookingService;
  private readonly bookingPipelineService: BookingPipelineService;
  private readonly complaintService: ComplaintService;

  constructor(seedContext: DemoContext) {
    this.leadRepository = new InMemoryLeadRepository(seedContext);
    this.customerRepository = new InMemoryCustomerRepository(seedContext);
    this.bookingRepository = new InMemoryBookingRepository(seedContext);
    this.bookingPipelineRepository = new InMemoryBookingPipelineRepository();
    this.complaintRepository = new InMemoryComplaintRepository(seedContext);
    this.leadService = new LeadService(this.leadRepository);
    this.customerService = new CustomerService(this.customerRepository);
    this.bookingService = new BookingService(this.bookingRepository);
    this.bookingPipelineService = new BookingPipelineService(this.bookingPipelineRepository);
    this.complaintService = new ComplaintService(this.complaintRepository);
  }

  listLeads(context: DemoContext): readonly LeadEntity[] {
    return this.leadRepository.list(context);
  }

  createLead(context: DemoContext, payload: unknown): Promise<LeadEntity> {
    const data = asRecord(payload);
    return this.leadService.createLead(context, {
      firstName: String(data.firstName ?? 'Nandita'),
      lastName: typeof data.lastName === 'string' ? data.lastName : 'Warrier',
      mobile: String(data.mobile ?? '+919847012345'),
      email: typeof data.email === 'string' ? data.email : 'nandita@example.com',
      source: typeof data.source === 'string' ? data.source : 'website',
      campaignCode: typeof data.campaignCode === 'string' ? data.campaignCode : undefined,
      notes: typeof data.notes === 'string' ? data.notes : undefined,
    } as LeadcreateleadInput);
  }

  listCustomers(context: DemoContext): readonly CustomerEntity[] {
    return this.customerRepository.list(context);
  }

  createCustomer(context: DemoContext, payload: unknown): Promise<CustomerEntity> {
    const data = asRecord(payload);
    return this.customerService.create(context, {
      displayName: String(data.displayName ?? data.name ?? 'Dr. Nandita Warrier'),
      mobile: String(data.mobile ?? '+919847012345'),
      email: typeof data.email === 'string' ? data.email : 'nandita@example.com',
      gstin: typeof data.gstin === 'string' ? data.gstin : null,
    } as CustomercreateInput);
  }

  listBookings(context: DemoContext): readonly BookingEntity[] {
    return this.bookingRepository.list(context);
  }

  createBooking(context: DemoContext, payload: unknown): Promise<BookingEntity> {
    const data = asRecord(payload);
    return this.bookingService.createBooking(context, {
      customerId: asOptionalUuid(data.customerId) ?? DEMO_CUSTOMER_ID,
      enquiryId: asOptionalUuid(data.enquiryId) ?? null,
      quotationId: asOptionalUuid(data.quotationId) ?? null,
      bookedAmountPaise:
        typeof data.bookedAmountPaise === 'object' && data.bookedAmountPaise !== null
          ? data.bookedAmountPaise
          : { currency: 'INR', paise: String(data.bookedAmountPaise ?? '2500000') },
      expectedDeliveryDate:
        typeof data.expectedDeliveryDate === 'string' || data.expectedDeliveryDate instanceof Date
          ? new Date(data.expectedDeliveryDate)
          : undefined,
    } as unknown as BookingcreatebookingInput);
  }

  listPipelineBookings(
    context: DemoContext,
    filters: BookingPipelineFilters = {},
  ): Promise<readonly BookingPipelineListItem[]> {
    return this.bookingPipelineService.listPipelineBookings(context, filters);
  }

  getPipelineBooking(context: DemoContext, id: string): Promise<BookingPipelineBooking | null> {
    return this.bookingPipelineService.getPipelineBooking(context, id);
  }

  advancePipelineStage(
    context: DemoContext,
    bookingId: string,
    action: BookingPipelineAction,
    actor: BookingPipelineActor,
  ): Promise<BookingPipelineBooking> {
    return this.bookingPipelineService.advanceStage(context, bookingId, action, actor);
  }

  getPipelineStageWorkspace(
    context: DemoContext,
    bookingId: string,
    stageCode: BookingPipelineStageCode,
  ): Promise<BookingPipelineStageWorkspace | null> {
    return this.bookingPipelineService.getStageWorkspace(context, bookingId, stageCode);
  }

  listComplaints(context: DemoContext): readonly ComplaintEntity[] {
    return this.complaintRepository.list(context);
  }

  raiseComplaint(context: DemoContext, payload: unknown): Promise<ComplaintEntity> {
    const data = asRecord(payload);
    return this.complaintService.raise(context, {
      customerId: asOptionalUuid(data.customerId) ?? DEMO_CUSTOMER_ID,
      category: String(data.category ?? 'delivery_experience'),
      severity: String(data.severity ?? 'medium'),
      description: String(data.description ?? 'Customer requested proactive service recovery.'),
      raisedAt:
        typeof data.raisedAt === 'string' || data.raisedAt instanceof Date ? new Date(data.raisedAt) : new Date(),
    } as ComplaintraiseInput);
  }
}

declare global {
  // eslint-disable-next-line no-var
  var __brdOneCompositionRoot: AppCompositionRoot | undefined;
}

export function getCompositionRoot(): AppCompositionRoot {
  if (!globalThis.__brdOneCompositionRoot) {
    globalThis.__brdOneCompositionRoot = new AppCompositionRoot({
      tenantId: DEMO_TENANT_ID,
      branchId: undefined,
      permittedBranchIds: [],
      actorId: DEMO_ACTOR_ID,
      correlationId: createUuid(),
    });
  }

  return globalThis.__brdOneCompositionRoot;
}
