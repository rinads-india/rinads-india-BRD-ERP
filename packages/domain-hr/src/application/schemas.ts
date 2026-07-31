import { inrMoneySchema, indianPhoneSchema, userIdSchema, uuidSchema } from '@brd-one/shared';
import { z } from 'zod';

const metadataSchema = z.record(z.string(), z.unknown()).default({});
const moneyPaiseSchema = inrMoneySchema.transform((money) => money.paise);

export const employeeOnboardSchema = z.object({
  employeeId: uuidSchema,
  employeeCode: z.string().trim().min(1).max(64),
  firstName: z.string().trim().min(1).max(100),
  lastName: z.string().trim().min(1).max(100),
  workEmail: z.string().trim().email(),
  mobileNumber: indianPhoneSchema,
  departmentId: uuidSchema.optional(),
  positionId: uuidSchema.optional(),
  joiningDate: z.coerce.date(),
  onboardedBy: userIdSchema,
  metadata: metadataSchema,
});
export type EmployeeOnboardInput = z.infer<typeof employeeOnboardSchema>;

export const attendanceRegularizeSchema = z.object({
  employeeId: uuidSchema,
  attendanceDate: z.coerce.date(),
  correctionType: z.enum(['missed_in', 'missed_out', 'wrong_shift', 'onsite_duty', 'work_from_home']),
  correctedInAt: z.coerce.date().optional(),
  correctedOutAt: z.coerce.date().optional(),
  reason: z.string().trim().min(1).max(1000),
  requestedBy: userIdSchema,
  metadata: metadataSchema,
});
export type AttendanceRegularizeInput = z.infer<typeof attendanceRegularizeSchema>;

export const leaveRequestSchema = z.object({
  leaveRequestId: uuidSchema,
  employeeId: uuidSchema,
  leaveTypeId: uuidSchema,
  fromDate: z.coerce.date(),
  toDate: z.coerce.date(),
  requestedDays: z.number().positive(),
  reason: z.string().trim().min(1).max(1000),
  requestedBy: userIdSchema,
  metadata: metadataSchema,
});
export type LeaveRequestInput = z.infer<typeof leaveRequestSchema>;

export const leaveApproveSchema = z.object({
  leaveRequestId: uuidSchema,
  employeeId: uuidSchema,
  approvedDays: z.number().positive(),
  approverId: userIdSchema,
  approvedAt: z.coerce.date().default(() => new Date()),
  remarks: z.string().trim().max(1000).optional(),
  metadata: metadataSchema,
});
export type LeaveApproveInput = z.infer<typeof leaveApproveSchema>;

export const payrollRunCompleteSchema = z.object({
  payrollRunId: uuidSchema,
  runNumber: z.string().trim().min(1).max(64),
  payrollMonth: z.string().trim().min(4).max(16),
  employeeCount: z.number().int().nonnegative(),
  grossAmountPaise: moneyPaiseSchema,
  deductionAmountPaise: moneyPaiseSchema,
  netPayAmountPaise: moneyPaiseSchema,
  completedBy: userIdSchema,
  completedAt: z.coerce.date().default(() => new Date()),
  metadata: metadataSchema,
});
export type PayrollRunCompleteInput = z.infer<typeof payrollRunCompleteSchema>;

export const candidateHireSchema = z.object({
  candidateId: uuidSchema,
  candidateNumber: z.string().trim().min(1).max(64),
  applicationId: uuidSchema,
  offerLetterId: uuidSchema.optional(),
  employeeId: uuidSchema,
  joiningDate: z.coerce.date(),
  hiredBy: userIdSchema,
  offeredCtcPaise: moneyPaiseSchema.optional(),
  metadata: metadataSchema,
});
export type CandidateHireInput = z.infer<typeof candidateHireSchema>;

export const appraisalFinalizeSchema = z.object({
  appraisalId: uuidSchema,
  employeeId: uuidSchema,
  performanceCycleId: uuidSchema,
  finalRating: z.number().min(0).max(5),
  finalizedBy: userIdSchema,
  finalizedAt: z.coerce.date().default(() => new Date()),
  comments: z.string().trim().max(2000).optional(),
  metadata: metadataSchema,
});
export type AppraisalFinalizeInput = z.infer<typeof appraisalFinalizeSchema>;
