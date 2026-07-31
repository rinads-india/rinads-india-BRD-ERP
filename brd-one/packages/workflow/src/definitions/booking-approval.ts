import { defineWorkflow } from "../definition.js";

export const bookingApprovalWorkflow = defineWorkflow("booking-approval", "Booking Approval")
  .step({ code: "draft", name: "Booking draft", type: "start", roles: ["sales.consultant"], slaHours: 4 })
  .step({ code: "manager_review", name: "Sales manager review", type: "approval", roles: ["sales.manager"], slaHours: 8 })
  .step({ code: "accounts_review", name: "Accounts review", type: "approval", roles: ["accounts.manager"], slaHours: 8 })
  .step({ code: "confirmed", name: "Booking confirmed", type: "end", roles: ["sales.manager"], final: true })
  .step({ code: "rejected", name: "Booking rejected", type: "end", roles: ["sales.manager"], final: true })
  .transition({ from: "draft", to: "manager_review", action: "submit", roles: ["sales.consultant", "sales.manager"] })
  .transition({ from: "manager_review", to: "accounts_review", action: "approve", roles: ["sales.manager"] })
  .transition({ from: "accounts_review", to: "confirmed", action: "approve", roles: ["accounts.manager"] })
  .transition({ from: "manager_review", to: "rejected", action: "reject", roles: ["sales.manager"] })
  .transition({ from: "accounts_review", to: "rejected", action: "reject", roles: ["accounts.manager"] })
  .build();
