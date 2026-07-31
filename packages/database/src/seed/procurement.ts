import { v5 as uuidv5 } from 'uuid';

import { db } from '../client.js';
import {
  goodsReceiptNotes,
  grnLines,
  itemMasters,
  itemUoms,
  poLines,
  prApprovals,
  prLines,
  procurementCategories,
  purchaseOrders,
  purchaseRequisitions,
  vendorAddresses,
  vendorBillLines,
  vendorBills,
  vendorContacts,
  vendorPaymentAllocations,
  vendorPayments,
  vendorTaxProfiles,
  vendors,
} from '../schema/index.js';

const SEED_NAMESPACE = '7c8a16d0-3df2-5dc0-8f7f-4fcf7f58f6b9';
const id = (name: string) => uuidv5(`brd-one:${name}`, SEED_NAMESPACE);

const tenantId = id('tenant:brd-group');
const branchId = id('branch:thrissur');
const requesterUserId = id('user:sales-manager');
const approverUserId = id('user:dealer-principal');
const buyerUserId = id('user:service-advisor');
const warehouseId = id('warehouse:thrissur-vehicle-yard');
const categoryId = id('procurement:category:workshop-consumables');
const itemId = id('procurement:item:engine-oil-0w20');
const vendorId = id('procurement:vendor:kerala-auto-supplies');
const requisitionId = id('procurement:pr:workshop-oil-apr-2026');
const prLineId = id('procurement:pr-line:workshop-oil-apr-2026');
const poId = id('procurement:po:workshop-oil-apr-2026');
const poLineId = id('procurement:po-line:workshop-oil-apr-2026');
const grnId = id('procurement:grn:workshop-oil-apr-2026');
const grnLineId = id('procurement:grn-line:workshop-oil-apr-2026');
const billId = id('procurement:bill:workshop-oil-apr-2026');
const billLineId = id('procurement:bill-line:workshop-oil-apr-2026');
const paymentId = id('procurement:payment:workshop-oil-apr-2026');

export async function seedProcurementData() {
  await db
    .insert(procurementCategories)
    .values({
      id: categoryId,
      tenantId,
      branchId,
      categoryCode: 'WORKSHOP-CONSUMABLES',
      categoryName: 'Workshop consumables',
      categoryType: 'goods',
      buyerGroupCode: 'WORKSHOP',
      spendControlType: 'budgeted',
      status: 'active',
    })
    .onConflictDoNothing();

  await db
    .insert(itemMasters)
    .values({
      id: itemId,
      tenantId,
      branchId,
      itemCode: 'MSIL-ENG-OIL-0W20',
      itemName: 'Maruti Suzuki 0W20 engine oil 3.5L',
      categoryId,
      itemType: 'consumable',
      hsnSacCode: '27101980',
      defaultUomCode: 'CAN',
      reorderLevel: '24.000',
      reorderQuantity: '48.000',
      isStocked: true,
      status: 'active',
    })
    .onConflictDoNothing();

  await db
    .insert(itemUoms)
    .values({
      id: id('procurement:item-uom:engine-oil-can'),
      tenantId,
      branchId,
      itemId,
      uomCode: 'CAN',
      uomName: 'Can',
      conversionFactor: '1.000',
      isPurchaseUom: true,
      isStockUom: true,
      status: 'active',
    })
    .onConflictDoNothing();

  await db
    .insert(vendors)
    .values({
      id: vendorId,
      tenantId,
      branchId,
      vendorCode: 'VEN-KAS-0001',
      legalName: 'Kerala Auto Supplies Pvt Ltd',
      tradeName: 'Kerala Auto Supplies',
      vendorType: 'goods',
      gstin: '32ABCDE1234F1Z5',
      pan: 'ABCDE1234F',
      email: 'accounts@keralaautosupplies.example',
      phone: '+914872420100',
      onboardingStatus: 'approved',
      riskRating: 'low',
      paymentTermCode: 'NET30',
      status: 'active',
    })
    .onConflictDoNothing();

  await db
    .insert(vendorContacts)
    .values({
      id: id('procurement:vendor-contact:kas-primary'),
      tenantId,
      branchId,
      vendorId,
      contactName: 'Suresh Nair',
      designation: 'Key Account Manager',
      email: 'suresh.nair@keralaautosupplies.example',
      mobile: '+919876543230',
      contactType: 'commercial',
      isPrimary: true,
      status: 'active',
    })
    .onConflictDoNothing();

  await db
    .insert(vendorAddresses)
    .values({
      id: id('procurement:vendor-address:kas-registered'),
      tenantId,
      branchId,
      vendorId,
      addressType: 'registered',
      line1: 'Industrial Estate, Ollur',
      city: 'Thrissur',
      stateCode: 'KL',
      pincode: '680306',
      gstin: '32ABCDE1234F1Z5',
      isDefault: true,
      status: 'active',
    })
    .onConflictDoNothing();

  await db
    .insert(vendorTaxProfiles)
    .values({
      id: id('procurement:vendor-tax:kas-gst'),
      tenantId,
      branchId,
      vendorId,
      taxRegistrationType: 'gst',
      registrationNumber: '32ABCDE1234F1Z5',
      stateCode: 'KL',
      tdsSection: '194C',
      tdsRate: '2.0000',
      validFrom: '2026-04-01',
      status: 'active',
    })
    .onConflictDoNothing();

  await db
    .insert(purchaseRequisitions)
    .values({
      id: requisitionId,
      tenantId,
      branchId,
      requisitionNumber: 'PR-TSR-2026-0001',
      requisitionType: 'stock',
      requesterUserId,
      requestingDepartmentId: id('department:workshop'),
      priority: 'normal',
      requiredBy: '2026-04-20',
      budgetCode: 'WORKSHOP-FY26',
      costCenterCode: 'WORKSHOP',
      estimatedAmount: '76800.00',
      submittedAt: new Date('2026-04-16T04:30:00.000Z'),
      businessJustification:
        'Replenish fast-moving workshop engine oil inventory for scheduled services.',
      status: 'approved',
    })
    .onConflictDoNothing();

  await db
    .insert(prLines)
    .values({
      id: prLineId,
      tenantId,
      branchId,
      requisitionId,
      lineNumber: 1,
      itemId,
      categoryId,
      itemDescription: '0W20 engine oil 3.5L cans for NEXA workshop',
      uomCode: 'CAN',
      quantity: '48.000',
      estimatedUnitPrice: '1600.00',
      estimatedTaxAmount: '13824.00',
      requiredBy: '2026-04-20',
      status: 'approved',
    })
    .onConflictDoNothing();

  await db
    .insert(prApprovals)
    .values({
      id: id('procurement:pr-approval:workshop-oil'),
      tenantId,
      branchId,
      requisitionId,
      approvalLevel: 1,
      approverUserId,
      approvalRole: 'dealer.principal',
      decision: 'approved',
      decisionAt: new Date('2026-04-16T05:00:00.000Z'),
      remarks: 'Approved for April workshop stocking.',
      status: 'approved',
    })
    .onConflictDoNothing();

  await db
    .insert(purchaseOrders)
    .values({
      id: poId,
      tenantId,
      branchId,
      poNumber: 'PO-TSR-2026-0001',
      vendorId,
      requisitionId,
      poType: 'standard',
      poDate: '2026-04-16',
      expectedDeliveryDate: '2026-04-18',
      buyerUserId,
      subtotalAmount: '76800.00',
      taxAmount: '13824.00',
      totalAmount: '90624.00',
      paymentTermCode: 'NET30',
      deliveryLocationId: warehouseId,
      approvedAt: new Date('2026-04-16T05:30:00.000Z'),
      status: 'approved',
    })
    .onConflictDoNothing();

  await db
    .insert(poLines)
    .values({
      id: poLineId,
      tenantId,
      branchId,
      poId,
      prLineId,
      itemId,
      lineNumber: 1,
      itemDescription: '0W20 engine oil 3.5L cans for NEXA workshop',
      uomCode: 'CAN',
      orderedQuantity: '48.000',
      receivedQuantity: '48.000',
      unitPrice: '1600.00',
      taxAmount: '13824.00',
      lineTotal: '90624.00',
      requiredBy: '2026-04-18',
      deliveryLocationId: warehouseId,
      status: 'received',
    })
    .onConflictDoNothing();

  await db
    .insert(goodsReceiptNotes)
    .values({
      id: grnId,
      tenantId,
      branchId,
      grnNumber: 'GRN-TSR-2026-0001',
      poId,
      vendorId,
      receiptDate: '2026-04-18',
      receivedAt: new Date('2026-04-18T04:00:00.000Z'),
      receivedBy: buyerUserId,
      warehouseId,
      deliveryChallanNumber: 'KAS-DC-2241',
      invoiceNumber: 'KAS-INV-2241',
      status: 'posted',
    })
    .onConflictDoNothing();

  await db
    .insert(grnLines)
    .values({
      id: grnLineId,
      tenantId,
      branchId,
      grnId,
      poLineId,
      itemId,
      lineNumber: 1,
      receivedQuantity: '48.000',
      acceptedQuantity: '48.000',
      uomCode: 'CAN',
      unitPrice: '1600.00',
      status: 'accepted',
    })
    .onConflictDoNothing();

  await db
    .insert(vendorBills)
    .values({
      id: billId,
      tenantId,
      branchId,
      billNumber: 'VB-TSR-2026-0001',
      vendorInvoiceNumber: 'KAS-INV-2241',
      vendorId,
      poId,
      grnId,
      billDate: '2026-04-18',
      receivedDate: '2026-04-18',
      dueDate: '2026-05-18',
      subtotalAmount: '76800.00',
      taxAmount: '13824.00',
      totalAmount: '90624.00',
      matchedAmount: '90624.00',
      payableAmount: '90624.00',
      status: 'matched',
    })
    .onConflictDoNothing();

  await db
    .insert(vendorBillLines)
    .values({
      id: billLineId,
      tenantId,
      branchId,
      vendorBillId: billId,
      poLineId,
      grnLineId,
      lineNumber: 1,
      itemDescription: '0W20 engine oil 3.5L cans for NEXA workshop',
      uomCode: 'CAN',
      billedQuantity: '48.000',
      unitPrice: '1600.00',
      taxableAmount: '76800.00',
      taxAmount: '13824.00',
      lineTotal: '90624.00',
      status: 'matched',
    })
    .onConflictDoNothing();

  await db
    .insert(vendorPayments)
    .values({
      id: paymentId,
      tenantId,
      branchId,
      paymentNumber: 'VPAY-TSR-2026-0001',
      vendorId,
      paymentDate: '2026-05-10',
      paymentMode: 'neft',
      bankReference: 'N123456789012',
      grossAmount: '90624.00',
      netAmount: '90624.00',
      executedBy: approverUserId,
      executedAt: new Date('2026-05-10T06:00:00.000Z'),
      status: 'executed',
    })
    .onConflictDoNothing();

  await db
    .insert(vendorPaymentAllocations)
    .values({
      id: id('procurement:payment-allocation:workshop-oil'),
      tenantId,
      branchId,
      paymentId,
      vendorBillId: billId,
      allocationType: 'bill',
      allocationAmount: '90624.00',
      status: 'allocated',
    })
    .onConflictDoNothing();
}
