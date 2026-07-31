import { defineWorkflow } from "../definition.js";

export const discountApprovalWorkflow = defineWorkflow("discount-approval", "Discount Approval")
  .step({ code: "requested", name: "Discount requested", type: "start", roles: ["sales.consultant"], slaHours: 2 })
  .step({ code: "sales_head_review", name: "Sales head review", type: "approval", roles: ["sales.head"], slaHours: 6 })
  .step({ code: "dealer_principal_review", name: "Dealer principal review", type: "approval", roles: ["dealer.principal"], slaHours: 12 })
  .step({ code: "approved", name: "Discount approved", type: "end", roles: ["sales.head"], final: true })
  .step({ code: "rejected", name: "Discount rejected", type: "end", roles: ["sales.head"], final: true })
  .transition({ from: "requested", to: "sales_head_review", action: "submit", roles: ["sales.consultant", "sales.manager"] })
  .transition({ from: "sales_head_review", to: "approved", action: "approve", roles: ["sales.head"] })
  .transition({ from: "sales_head_review", to: "dealer_principal_review", action: "escalate", roles: ["sales.head"] })
  .transition({ from: "dealer_principal_review", to: "approved", action: "approve", roles: ["dealer.principal"] })
  .transition({ from: "sales_head_review", to: "rejected", action: "reject", roles: ["sales.head"] })
  .transition({ from: "dealer_principal_review", to: "rejected", action: "reject", roles: ["dealer.principal"] })
  .build();
