import { defineWorkflow } from "../definition.js";

export const loanApprovalWorkflow = defineWorkflow("loan-approval", "Loan Approval")
  .step({ code: "documents_pending", name: "Documents pending", type: "start", roles: ["finance.executive"], slaHours: 12 })
  .step({ code: "lender_submission", name: "Submitted to lender", type: "task", roles: ["finance.executive"], slaHours: 24 })
  .step({ code: "credit_review", name: "Credit review follow-up", type: "task", roles: ["finance.manager"], slaHours: 24 })
  .step({ code: "approved", name: "Loan approved", type: "end", roles: ["finance.manager"], final: true })
  .step({ code: "rejected", name: "Loan rejected", type: "end", roles: ["finance.manager"], final: true })
  .transition({ from: "documents_pending", to: "lender_submission", action: "submit", roles: ["finance.executive"] })
  .transition({ from: "lender_submission", to: "credit_review", action: "follow_up", roles: ["finance.executive", "finance.manager"] })
  .transition({ from: "credit_review", to: "approved", action: "approve", roles: ["finance.manager"] })
  .transition({ from: "lender_submission", to: "approved", action: "approve", roles: ["finance.manager"] })
  .transition({ from: "credit_review", to: "rejected", action: "reject", roles: ["finance.manager"] })
  .transition({ from: "lender_submission", to: "rejected", action: "reject", roles: ["finance.manager"] })
  .build();
