import { defineWorkflow } from "../definition.js";

export const complaintEscalationWorkflow = defineWorkflow("complaint-escalation", "Complaint Escalation")
  .step({ code: "raised", name: "Complaint raised", type: "start", roles: ["care.executive"], slaHours: 4 })
  .step({ code: "branch_resolution", name: "Branch resolution", type: "task", roles: ["branch.manager"], slaHours: 24 })
  .step({ code: "regional_escalation", name: "Regional escalation", type: "task", roles: ["regional.manager"], slaHours: 24 })
  .step({ code: "resolved", name: "Complaint resolved", type: "end", roles: ["care.executive"], final: true })
  .step({ code: "closed_unresolved", name: "Closed unresolved", type: "end", roles: ["regional.manager"], final: true })
  .transition({ from: "raised", to: "branch_resolution", action: "assign", roles: ["care.executive", "care.manager"] })
  .transition({ from: "branch_resolution", to: "resolved", action: "resolve", roles: ["branch.manager", "care.manager"] })
  .transition({ from: "branch_resolution", to: "regional_escalation", action: "escalate", roles: ["branch.manager", "care.manager"] })
  .transition({ from: "regional_escalation", to: "resolved", action: "resolve", roles: ["regional.manager"] })
  .transition({ from: "regional_escalation", to: "closed_unresolved", action: "reject", roles: ["regional.manager"] })
  .build();
