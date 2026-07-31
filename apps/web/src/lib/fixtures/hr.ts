export type EmployeeStatus = 'active' | 'probation' | 'notice';
export type AttendanceStatus = 'present' | 'late' | 'absent' | 'weekly_off';
export type LeaveStatus = 'pending' | 'approved' | 'rejected';
export type PayrollStatus = 'draft' | 'locked' | 'paid';
export type RequisitionStatus = 'open' | 'screening' | 'offer' | 'closed';

export type Employee = {
  readonly id: string;
  readonly employeeCode: string;
  readonly name: string;
  readonly branch: string;
  readonly department: string;
  readonly role: string;
  readonly manager: string;
  readonly joiningDate: string;
  readonly status: EmployeeStatus;
  readonly attendancePercent: number;
  readonly ctc: number;
};

export type AttendanceRecord = {
  readonly id: string;
  readonly employeeId: string;
  readonly name: string;
  readonly branch: string;
  readonly date: string;
  readonly shift: string;
  readonly checkIn: string | null;
  readonly checkOut: string | null;
  readonly status: AttendanceStatus;
};

export type LeaveRequest = {
  readonly id: string;
  readonly employeeId: string;
  readonly name: string;
  readonly type: 'casual' | 'sick' | 'earned' | 'comp_off';
  readonly fromDate: string;
  readonly toDate: string;
  readonly days: number;
  readonly approver: string;
  readonly status: LeaveStatus;
};

export type PayrollRun = {
  readonly id: string;
  readonly month: string;
  readonly branch: string;
  readonly employees: number;
  readonly grossPay: number;
  readonly deductions: number;
  readonly netPay: number;
  readonly status: PayrollStatus;
  readonly releaseDate: string;
};

export type RecruitmentRequisition = {
  readonly id: string;
  readonly title: string;
  readonly branch: string;
  readonly department: string;
  readonly openings: number;
  readonly recruiter: string;
  readonly status: RequisitionStatus;
  readonly applicants: number;
  readonly targetCloseDate: string;
};

export const hrKpis = [
  { label: 'Headcount', value: 684, delta: '42 in probation' },
  { label: 'Attendance', value: 94.6, suffix: '%', delta: '+1.8 pts this week' },
  { label: 'Open leave', value: 27, delta: '9 pending approvals' },
  { label: 'Payroll status', value: 82, suffix: '%', delta: 'Jul payroll locked' },
  { label: 'Open requisitions', value: 18, delta: '7 sales advisors' },
] as const;

export const employees = [
  {
    id: 'EMP-10082',
    employeeCode: 'BRD-HR-10082',
    name: 'Ananya Menon',
    branch: 'NEXA Thrissur',
    department: 'Sales',
    role: 'Dealer Principal',
    manager: 'RINADS',
    joiningDate: '2018-04-12',
    status: 'active',
    attendancePercent: 98.4,
    ctc: 2850000,
  },
  {
    id: 'EMP-10244',
    employeeCode: 'BRD-SLS-10244',
    name: 'Akhil Krishnan',
    branch: 'NEXA Thrissur',
    department: 'Sales',
    role: 'Senior Relationship Manager',
    manager: 'Ananya Menon',
    joiningDate: '2021-06-07',
    status: 'active',
    attendancePercent: 96.1,
    ctc: 840000,
  },
  {
    id: 'EMP-10421',
    employeeCode: 'BRD-WS-10421',
    name: 'Sreedeep Narayanan',
    branch: 'NEXA Service Thrissur',
    department: 'Workshop',
    role: 'Service Advisor',
    manager: 'Lijo Thomas',
    joiningDate: '2020-11-18',
    status: 'active',
    attendancePercent: 93.8,
    ctc: 690000,
  },
  {
    id: 'EMP-10814',
    employeeCode: 'BRD-MKT-10814',
    name: 'Neha Varghese',
    branch: 'BRD Group HO',
    department: 'Marketing',
    role: 'Campaign Manager',
    manager: 'RINADS',
    joiningDate: '2023-08-01',
    status: 'probation',
    attendancePercent: 95.6,
    ctc: 960000,
  },
  {
    id: 'EMP-10902',
    employeeCode: 'BRD-FIN-10902',
    name: 'Deepak Pisharody',
    branch: 'BRD Group HO',
    department: 'Accounts',
    role: 'Payroll Executive',
    manager: 'Meera Iyer',
    joiningDate: '2022-02-14',
    status: 'active',
    attendancePercent: 97.2,
    ctc: 720000,
  },
] satisfies readonly Employee[];

export const attendanceRecords = [
  {
    id: 'ATT-2026-0731-10082',
    employeeId: 'EMP-10082',
    name: 'Ananya Menon',
    branch: 'NEXA Thrissur',
    date: '2026-07-31',
    shift: 'General',
    checkIn: '09:21',
    checkOut: '18:42',
    status: 'present',
  },
  {
    id: 'ATT-2026-0731-10244',
    employeeId: 'EMP-10244',
    name: 'Akhil Krishnan',
    branch: 'NEXA Thrissur',
    date: '2026-07-31',
    shift: 'Showroom',
    checkIn: '09:48',
    checkOut: null,
    status: 'late',
  },
  {
    id: 'ATT-2026-0731-10421',
    employeeId: 'EMP-10421',
    name: 'Sreedeep Narayanan',
    branch: 'NEXA Service Thrissur',
    date: '2026-07-31',
    shift: 'Workshop A',
    checkIn: '08:54',
    checkOut: null,
    status: 'present',
  },
  {
    id: 'ATT-2026-0731-10814',
    employeeId: 'EMP-10814',
    name: 'Neha Varghese',
    branch: 'BRD Group HO',
    date: '2026-07-31',
    shift: 'General',
    checkIn: null,
    checkOut: null,
    status: 'weekly_off',
  },
] satisfies readonly AttendanceRecord[];

export const leaveRequests = [
  {
    id: 'LEV-2026-4421',
    employeeId: 'EMP-10244',
    name: 'Akhil Krishnan',
    type: 'earned',
    fromDate: '2026-08-08',
    toDate: '2026-08-10',
    days: 3,
    approver: 'Ananya Menon',
    status: 'pending',
  },
  {
    id: 'LEV-2026-4418',
    employeeId: 'EMP-10421',
    name: 'Sreedeep Narayanan',
    type: 'comp_off',
    fromDate: '2026-08-03',
    toDate: '2026-08-03',
    days: 1,
    approver: 'Lijo Thomas',
    status: 'approved',
  },
  {
    id: 'LEV-2026-4414',
    employeeId: 'EMP-10902',
    name: 'Deepak Pisharody',
    type: 'sick',
    fromDate: '2026-07-30',
    toDate: '2026-07-31',
    days: 2,
    approver: 'Meera Iyer',
    status: 'approved',
  },
] satisfies readonly LeaveRequest[];

export const payrollRuns = [
  {
    id: 'PAY-2026-07-HO',
    month: 'Jul 2026',
    branch: 'BRD Group HO',
    employees: 84,
    grossPay: 7320000,
    deductions: 912000,
    netPay: 6408000,
    status: 'locked',
    releaseDate: '2026-08-02',
  },
  {
    id: 'PAY-2026-07-NEXA',
    month: 'Jul 2026',
    branch: 'NEXA Thrissur',
    employees: 126,
    grossPay: 9840000,
    deductions: 1184000,
    netPay: 8656000,
    status: 'draft',
    releaseDate: '2026-08-03',
  },
  {
    id: 'PAY-2026-06-SERVICE',
    month: 'Jun 2026',
    branch: 'NEXA Service Thrissur',
    employees: 96,
    grossPay: 6240000,
    deductions: 728000,
    netPay: 5512000,
    status: 'paid',
    releaseDate: '2026-07-02',
  },
] satisfies readonly PayrollRun[];

export const recruitmentRequisitions = [
  {
    id: 'REQ-2026-0182',
    title: 'Relationship Manager - NEXA',
    branch: 'NEXA Thrissur',
    department: 'Sales',
    openings: 4,
    recruiter: 'Sneha Raj',
    status: 'screening',
    applicants: 46,
    targetCloseDate: '2026-08-20',
  },
  {
    id: 'REQ-2026-0185',
    title: 'Diagnostic Technician',
    branch: 'NEXA Service Thrissur',
    department: 'Workshop',
    openings: 2,
    recruiter: 'Sneha Raj',
    status: 'open',
    applicants: 18,
    targetCloseDate: '2026-08-28',
  },
  {
    id: 'REQ-2026-0188',
    title: 'Procurement Executive',
    branch: 'BRD Group HO',
    department: 'Procurement',
    openings: 1,
    recruiter: 'Sneha Raj',
    status: 'offer',
    applicants: 21,
    targetCloseDate: '2026-08-12',
  },
] satisfies readonly RecruitmentRequisition[];
