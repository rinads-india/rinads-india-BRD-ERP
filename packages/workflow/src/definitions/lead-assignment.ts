import { defineWorkflow } from "../definition.js";

export const leadAssignmentWorkflow = defineWorkflow("lead-assignment", "Lead Assignment")
  .step({ code: "new", name: "New lead", type: "start", roles: ["crm.agent"], slaHours: 2 })
  .step({ code: "qualified", name: "Lead qualified", type: "task", roles: ["crm.agent"], slaHours: 4 })
  .step({ code: "assigned", name: "Assigned to consultant", type: "end", roles: ["sales.consultant"], final: true })
  .step({ code: "rejected", name: "Lead rejected", type: "end", roles: ["crm.manager"], final: true })
  .transition({ from: "new", to: "qualified", action: "qualify", roles: ["crm.agent", "crm.manager"] })
  .transition({ from: "qualified", to: "assigned", action: "assign", roles: ["crm.manager", "sales.manager"] })
  .transition({ from: "new", to: "rejected", action: "reject", roles: ["crm.manager"] })
  .transition({ from: "qualified", to: "rejected", action: "reject", roles: ["crm.manager"] })
  .build();
