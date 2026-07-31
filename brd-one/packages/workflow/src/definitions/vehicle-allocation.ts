import { defineWorkflow } from "../definition.js";

export const vehicleAllocationWorkflow = defineWorkflow("vehicle-allocation", "Vehicle Allocation")
  .step({ code: "booking_ready", name: "Booking ready for allocation", type: "start", roles: ["stock.controller"], slaHours: 4 })
  .step({ code: "stock_match", name: "Stock match", type: "task", roles: ["stock.controller"], slaHours: 8 })
  .step({ code: "manager_approval", name: "Stock manager approval", type: "approval", roles: ["stock.manager"], slaHours: 6 })
  .step({ code: "allocated", name: "Vehicle allocated", type: "end", roles: ["stock.controller"], final: true })
  .step({ code: "waitlisted", name: "Vehicle waitlisted", type: "end", roles: ["stock.manager"], final: true })
  .transition({ from: "booking_ready", to: "stock_match", action: "match_stock", roles: ["stock.controller"] })
  .transition({ from: "stock_match", to: "manager_approval", action: "reserve", roles: ["stock.controller"] })
  .transition({ from: "manager_approval", to: "allocated", action: "approve", roles: ["stock.manager"] })
  .transition({ from: "stock_match", to: "waitlisted", action: "waitlist", roles: ["stock.controller", "stock.manager"] })
  .transition({ from: "manager_approval", to: "waitlisted", action: "reject", roles: ["stock.manager"] })
  .build();
