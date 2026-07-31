import { defineWorkflow } from "../definition.js";

export const deliveryHandoverWorkflow = defineWorkflow("delivery-handover", "Delivery Handover")
  .step({ code: "pre_delivery_check", name: "Pre-delivery inspection", type: "start", roles: ["delivery.coordinator"], slaHours: 8 })
  .step({ code: "documents_check", name: "Documents check", type: "task", roles: ["delivery.coordinator"], slaHours: 4 })
  .step({ code: "customer_handover", name: "Customer handover", type: "task", roles: ["sales.consultant"], slaHours: 4 })
  .step({ code: "delivered", name: "Vehicle delivered", type: "end", roles: ["delivery.manager"], final: true })
  .step({ code: "blocked", name: "Delivery blocked", type: "end", roles: ["delivery.manager"], final: true })
  .transition({ from: "pre_delivery_check", to: "documents_check", action: "complete_pdi", roles: ["delivery.coordinator"] })
  .transition({ from: "documents_check", to: "customer_handover", action: "approve", roles: ["delivery.coordinator", "delivery.manager"] })
  .transition({ from: "customer_handover", to: "delivered", action: "complete", roles: ["sales.consultant", "delivery.manager"] })
  .transition({ from: "pre_delivery_check", to: "blocked", action: "reject", roles: ["delivery.manager"] })
  .transition({ from: "documents_check", to: "blocked", action: "reject", roles: ["delivery.manager"] })
  .transition({ from: "customer_handover", to: "blocked", action: "reject", roles: ["delivery.manager"] })
  .build();
