import { defineWorkflow } from "../definition.js";

export const leaveApprovalWorkflow = defineWorkflow("leave-approval", "Leave Approval")
  .step({ code: "requested", name: "Leave requested", type: "start", roles: ["employee"], slaHours: 1 })
  .step({ code: "manager_review", name: "Reporting manager review", type: "approval", roles: ["manager"], slaHours: 8 })
  .step({ code: "hr_review", name: "HR policy review", type: "approval", roles: ["hr.manager"], slaHours: 8 })
  .step({ code: "approved", name: "Leave approved", type: "end", roles: ["manager", "hr.manager"], final: true })
  .step({ code: "rejected", name: "Leave rejected", type: "end", roles: ["manager", "hr.manager"], final: true })
  .transition({ from: "requested", to: "manager_review", action: "submit", roles: ["employee", "hr.executive"] })
  .transition({ from: "manager_review", to: "approved", action: "approve_short_leave", roles: ["manager"] })
  .transition({ from: "manager_review", to: "hr_review", action: "approve_policy_review", roles: ["manager"] })
  .transition({ from: "manager_review", to: "rejected", action: "reject", roles: ["manager"] })
  .transition({ from: "hr_review", to: "approved", action: "approve", roles: ["hr.manager"] })
  .transition({ from: "hr_review", to: "rejected", action: "reject", roles: ["hr.manager"] })
  .build();
