import { defineWorkflow } from "../definition.js";

export const campaignApprovalWorkflow = defineWorkflow("campaign-approval", "Campaign Approval")
  .step({ code: "draft", name: "Campaign drafted", type: "start", roles: ["marketing.executive"], slaHours: 4 })
  .step({ code: "marketing_head_review", name: "Marketing head review", type: "approval", roles: ["marketing.head"], slaHours: 8 })
  .step({ code: "finance_review", name: "Budget and ROI review", type: "approval", roles: ["finance.manager"], slaHours: 8 })
  .step({ code: "dealer_principal_review", name: "Dealer principal approval", type: "approval", roles: ["dealer.principal"], slaHours: 12 })
  .step({ code: "approved", name: "Campaign approved", type: "end", roles: ["marketing.head"], final: true })
  .step({ code: "rejected", name: "Campaign rejected", type: "end", roles: ["marketing.head"], final: true })
  .transition({ from: "draft", to: "marketing_head_review", action: "submit", roles: ["marketing.executive", "marketing.manager"] })
  .transition({ from: "marketing_head_review", to: "finance_review", action: "approve", roles: ["marketing.head"] })
  .transition({ from: "marketing_head_review", to: "rejected", action: "reject", roles: ["marketing.head"] })
  .transition({ from: "finance_review", to: "dealer_principal_review", action: "approve", roles: ["finance.manager"] })
  .transition({ from: "finance_review", to: "rejected", action: "reject", roles: ["finance.manager"] })
  .transition({ from: "dealer_principal_review", to: "approved", action: "approve", roles: ["dealer.principal"] })
  .transition({ from: "dealer_principal_review", to: "rejected", action: "reject", roles: ["dealer.principal"] })
  .build();
