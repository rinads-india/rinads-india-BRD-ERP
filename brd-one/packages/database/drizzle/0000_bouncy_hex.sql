CREATE TABLE "asset_depreciations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"fixed_asset_id" uuid NOT NULL,
	"fiscal_period_id" uuid,
	"depreciation_run_number" varchar(80) NOT NULL,
	"period_code" varchar(40) NOT NULL,
	"opening_book_value" numeric(16, 2) NOT NULL,
	"depreciation_amount" numeric(16, 2) NOT NULL,
	"accumulated_depreciation" numeric(16, 2) NOT NULL,
	"closing_book_value" numeric(16, 2) NOT NULL,
	"journal_entry_id" uuid,
	"posted_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'calculated' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "budget_lines" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"budget_id" uuid NOT NULL,
	"ledger_account_id" uuid NOT NULL,
	"cost_center_id" uuid,
	"period_code" varchar(40),
	"line_number" integer NOT NULL,
	"budget_amount" numeric(16, 2) DEFAULT '0' NOT NULL,
	"committed_amount" numeric(16, 2) DEFAULT '0' NOT NULL,
	"actual_amount" numeric(16, 2) DEFAULT '0' NOT NULL,
	"variance_threshold_percent" numeric(5, 2) DEFAULT '10' NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "budgets" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"budget_code" varchar(80) NOT NULL,
	"ledger_id" uuid NOT NULL,
	"fiscal_year" integer NOT NULL,
	"budget_name" varchar(180) NOT NULL,
	"budget_type" varchar(60) DEFAULT 'operating' NOT NULL,
	"owner_user_id" uuid,
	"version_number" integer DEFAULT 1 NOT NULL,
	"approved_by" uuid,
	"approved_at" timestamp with time zone,
	"total_budget_amount" numeric(16, 2) DEFAULT '0' NOT NULL,
	"status" varchar(40) DEFAULT 'draft' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "fiscal_periods" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"ledger_id" uuid NOT NULL,
	"period_code" varchar(40) NOT NULL,
	"fiscal_year" integer NOT NULL,
	"period_number" integer NOT NULL,
	"start_date" date NOT NULL,
	"end_date" date NOT NULL,
	"close_started_at" timestamp with time zone,
	"closed_at" timestamp with time zone,
	"closed_by" uuid,
	"status" varchar(40) DEFAULT 'open' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "fixed_assets" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"asset_number" varchar(80) NOT NULL,
	"ledger_id" uuid NOT NULL,
	"asset_class" varchar(80) NOT NULL,
	"asset_name" varchar(180) NOT NULL,
	"purchase_date" date NOT NULL,
	"capitalization_date" date NOT NULL,
	"purchase_cost" numeric(16, 2) NOT NULL,
	"salvage_value" numeric(16, 2) DEFAULT '0' NOT NULL,
	"useful_life_months" integer NOT NULL,
	"depreciation_method" varchar(60) DEFAULT 'straight_line' NOT NULL,
	"location_branch_id" uuid,
	"custodian_user_id" uuid,
	"disposed_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "journal_entries" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"ledger_id" uuid NOT NULL,
	"journal_number" varchar(80) NOT NULL,
	"journal_date" date NOT NULL,
	"posting_date" date NOT NULL,
	"source_module" varchar(60) NOT NULL,
	"source_type" varchar(80),
	"source_id" uuid,
	"narration" text NOT NULL,
	"total_debit" numeric(16, 2) DEFAULT '0' NOT NULL,
	"total_credit" numeric(16, 2) DEFAULT '0' NOT NULL,
	"posted_by" uuid,
	"posted_at" timestamp with time zone,
	"reversed_entry_id" uuid,
	"status" varchar(40) DEFAULT 'draft' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "journal_lines" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"journal_entry_id" uuid NOT NULL,
	"ledger_account_id" uuid NOT NULL,
	"line_number" integer NOT NULL,
	"cost_center_id" uuid,
	"party_type" varchar(60),
	"party_id" uuid,
	"description" text,
	"debit_amount" numeric(16, 2) DEFAULT '0' NOT NULL,
	"credit_amount" numeric(16, 2) DEFAULT '0' NOT NULL,
	"tax_code_id" uuid,
	"reconciliation_reference" varchar(120),
	"status" varchar(40) DEFAULT 'posted' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "ledger_accounts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"ledger_id" uuid NOT NULL,
	"account_code" varchar(80) NOT NULL,
	"account_name" varchar(180) NOT NULL,
	"account_type" varchar(60) NOT NULL,
	"account_sub_type" varchar(80),
	"parent_account_id" uuid,
	"normal_balance" varchar(20) NOT NULL,
	"tax_code_id" uuid,
	"is_control_account" boolean DEFAULT false NOT NULL,
	"allow_manual_posting" boolean DEFAULT true NOT NULL,
	"opening_balance" numeric(16, 2) DEFAULT '0' NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "ledgers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"ledger_code" varchar(80) NOT NULL,
	"ledger_name" varchar(180) NOT NULL,
	"company_id" uuid NOT NULL,
	"base_currency" varchar(3) DEFAULT 'INR' NOT NULL,
	"accounting_standard" varchar(60) DEFAULT 'ind_as' NOT NULL,
	"fiscal_year_start_month" integer DEFAULT 4 NOT NULL,
	"retained_earnings_account_id" uuid,
	"rounding_account_id" uuid,
	"status" varchar(40) DEFAULT 'active' NOT NULL,
	"settings" jsonb DEFAULT '{}'::jsonb NOT NULL
);
--> statement-breakpoint
CREATE TABLE "credit_notes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"credit_note_number" varchar(64) NOT NULL,
	"invoice_id" uuid NOT NULL,
	"credit_note_date" date NOT NULL,
	"reason_code" varchar(64) NOT NULL,
	"reason_description" text,
	"taxable_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"tax_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"total_amount" numeric(14, 2) NOT NULL,
	"irn" varchar(96),
	"issued_at" timestamp with time zone,
	"status" varchar(32) DEFAULT 'draft' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "debit_notes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"debit_note_number" varchar(64) NOT NULL,
	"invoice_id" uuid NOT NULL,
	"debit_note_date" date NOT NULL,
	"reason_code" varchar(64) NOT NULL,
	"reason_description" text,
	"taxable_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"tax_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"total_amount" numeric(14, 2) NOT NULL,
	"irn" varchar(96),
	"issued_at" timestamp with time zone,
	"status" varchar(32) DEFAULT 'draft' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "e_invoices" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"invoice_id" uuid NOT NULL,
	"irn" varchar(96) NOT NULL,
	"acknowledgement_number" varchar(96),
	"acknowledgement_date" timestamp with time zone,
	"signed_invoice_json_url" text,
	"signed_qr_code" text,
	"qr_code_image_url" text,
	"cancelled_at" timestamp with time zone,
	"cancellation_reason" text,
	"status" varchar(32) DEFAULT 'generated' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "e_way_bills" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"invoice_id" uuid NOT NULL,
	"e_invoice_id" uuid,
	"e_way_bill_number" varchar(64) NOT NULL,
	"generated_at" timestamp with time zone,
	"valid_until" timestamp with time zone,
	"transporter_id" uuid,
	"transporter_name" varchar(160),
	"vehicle_number" varchar(32),
	"distance_km" integer,
	"from_pincode" varchar(12),
	"to_pincode" varchar(12),
	"cancelled_at" timestamp with time zone,
	"cancellation_reason" text,
	"status" varchar(32) DEFAULT 'generated' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "gst_returns" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"return_number" varchar(64) NOT NULL,
	"gstin" varchar(15) NOT NULL,
	"return_type" varchar(32) NOT NULL,
	"tax_period_month" integer NOT NULL,
	"tax_period_year" integer NOT NULL,
	"outward_taxable_value" numeric(16, 2) DEFAULT '0' NOT NULL,
	"outward_tax_amount" numeric(16, 2) DEFAULT '0' NOT NULL,
	"input_tax_credit_amount" numeric(16, 2) DEFAULT '0' NOT NULL,
	"tax_payable_amount" numeric(16, 2) DEFAULT '0' NOT NULL,
	"filed_at" timestamp with time zone,
	"acknowledgement_number" varchar(96),
	"filing_url" text,
	"status" varchar(32) DEFAULT 'draft' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "hsn_sac_codes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"code" varchar(16) NOT NULL,
	"code_type" varchar(16) NOT NULL,
	"description" text NOT NULL,
	"default_tax_code_id" uuid,
	"unit_of_measure" varchar(24),
	"vehicle_category" varchar(48),
	"gst_rate" numeric(5, 2) DEFAULT '0' NOT NULL,
	"cess_rate" numeric(5, 2) DEFAULT '0' NOT NULL,
	"effective_from" date NOT NULL,
	"effective_to" date,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "invoice_lines" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"invoice_id" uuid NOT NULL,
	"line_number" integer NOT NULL,
	"item_type" varchar(48) NOT NULL,
	"item_id" uuid,
	"description" text NOT NULL,
	"hsn_sac_code_id" uuid,
	"tax_code_id" uuid,
	"quantity" numeric(12, 3) DEFAULT '1' NOT NULL,
	"unit_of_measure" varchar(24),
	"unit_price" numeric(14, 2) NOT NULL,
	"discount_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"taxable_amount" numeric(14, 2) NOT NULL,
	"tax_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"total_amount" numeric(14, 2) NOT NULL,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "invoice_tax_lines" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"invoice_id" uuid NOT NULL,
	"invoice_line_id" uuid,
	"tax_code_id" uuid NOT NULL,
	"tax_component" varchar(16) NOT NULL,
	"taxable_amount" numeric(14, 2) NOT NULL,
	"tax_rate" numeric(5, 2) NOT NULL,
	"tax_amount" numeric(14, 2) NOT NULL,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "invoices" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"invoice_number" varchar(64) NOT NULL,
	"invoice_type" varchar(48) NOT NULL,
	"invoice_date" date NOT NULL,
	"due_date" date,
	"customer_id" uuid NOT NULL,
	"sales_booking_id" uuid,
	"vehicle_id" uuid,
	"place_of_supply_state_code" varchar(8) NOT NULL,
	"seller_gstin" varchar(15) NOT NULL,
	"buyer_gstin" varchar(15),
	"billing_address" text,
	"shipping_address" text,
	"taxable_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"discount_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"cgst_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"sgst_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"igst_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"cess_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"round_off_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"total_amount" numeric(14, 2) NOT NULL,
	"balance_amount" numeric(14, 2) NOT NULL,
	"status" varchar(32) DEFAULT 'draft' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "payment_vouchers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"voucher_number" varchar(64) NOT NULL,
	"voucher_date" date NOT NULL,
	"payee_type" varchar(48) NOT NULL,
	"payee_id" uuid,
	"payee_name" varchar(160) NOT NULL,
	"expense_category" varchar(64) NOT NULL,
	"payment_mode" varchar(48) NOT NULL,
	"bank_account_id" uuid,
	"amount" numeric(14, 2) NOT NULL,
	"tds_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"net_amount" numeric(14, 2) NOT NULL,
	"payment_reference" varchar(96),
	"approved_by" uuid,
	"approved_at" timestamp with time zone,
	"paid_at" timestamp with time zone,
	"status" varchar(32) DEFAULT 'draft' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "receipt_allocations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"receipt_id" uuid NOT NULL,
	"invoice_id" uuid NOT NULL,
	"allocation_date" date NOT NULL,
	"allocated_amount" numeric(14, 2) NOT NULL,
	"tds_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"write_off_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"status" varchar(32) DEFAULT 'allocated' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "receipts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"receipt_number" varchar(64) NOT NULL,
	"receipt_date" date NOT NULL,
	"customer_id" uuid NOT NULL,
	"payer_name" varchar(160),
	"payment_mode" varchar(48) NOT NULL,
	"payment_reference" varchar(96),
	"bank_account_id" uuid,
	"received_amount" numeric(14, 2) NOT NULL,
	"allocated_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"unallocated_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"instrument_date" date,
	"cleared_at" timestamp with time zone,
	"status" varchar(32) DEFAULT 'received' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "tax_codes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"tax_code" varchar(32) NOT NULL,
	"tax_name" varchar(120) NOT NULL,
	"tax_type" varchar(32) NOT NULL,
	"gst_rate" numeric(5, 2) DEFAULT '0' NOT NULL,
	"cgst_rate" numeric(5, 2) DEFAULT '0' NOT NULL,
	"sgst_rate" numeric(5, 2) DEFAULT '0' NOT NULL,
	"igst_rate" numeric(5, 2) DEFAULT '0' NOT NULL,
	"cess_rate" numeric(5, 2) DEFAULT '0' NOT NULL,
	"applicable_for" varchar(64) NOT NULL,
	"effective_from" date NOT NULL,
	"effective_to" date,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "call_logs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"thread_id" uuid,
	"message_id" uuid,
	"lead_id" uuid,
	"customer_id" uuid,
	"call_provider" varchar(80),
	"provider_call_id" varchar(180),
	"direction" varchar(20) NOT NULL,
	"from_number" varchar(30) NOT NULL,
	"to_number" varchar(30) NOT NULL,
	"agent_user_id" uuid,
	"started_at" timestamp with time zone NOT NULL,
	"answered_at" timestamp with time zone,
	"ended_at" timestamp with time zone,
	"duration_seconds" integer DEFAULT 0 NOT NULL,
	"recording_url" text,
	"transcript_url" text,
	"disposition" varchar(80),
	"quality_score" integer,
	"notes" text
);
--> statement-breakpoint
CREATE TABLE "communication_messages" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"thread_id" uuid NOT NULL,
	"message_number" varchar(40) NOT NULL,
	"channel" varchar(40) NOT NULL,
	"direction" varchar(20) NOT NULL,
	"sender_type" varchar(40) NOT NULL,
	"sender_address" varchar(180),
	"recipient_address" varchar(180) NOT NULL,
	"subject" varchar(240),
	"body_text" text,
	"body_html" text,
	"provider_name" varchar(80),
	"provider_message_id" varchar(180),
	"delivery_status" varchar(40) DEFAULT 'queued' NOT NULL,
	"sent_at" timestamp with time zone,
	"delivered_at" timestamp with time zone,
	"read_at" timestamp with time zone,
	"failed_at" timestamp with time zone,
	"failure_reason" text,
	"attachments" jsonb
);
--> statement-breakpoint
CREATE TABLE "communication_threads" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"thread_number" varchar(40) NOT NULL,
	"lead_id" uuid,
	"enquiry_id" uuid,
	"customer_id" uuid,
	"subject" varchar(240),
	"channel" varchar(40) NOT NULL,
	"direction" varchar(20) NOT NULL,
	"status" varchar(40) DEFAULT 'open' NOT NULL,
	"owner_user_id" uuid,
	"participant_customer_contact" varchar(180),
	"participant_dealer_contact" varchar(180),
	"started_at" timestamp with time zone DEFAULT now() NOT NULL,
	"last_message_at" timestamp with time zone,
	"closed_at" timestamp with time zone,
	"tags" jsonb
);
--> statement-breakpoint
CREATE TABLE "email_messages" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"message_id" uuid NOT NULL,
	"from_email" varchar(180) NOT NULL,
	"to_emails" jsonb NOT NULL,
	"cc_emails" jsonb,
	"bcc_emails" jsonb,
	"reply_to_email" varchar(180),
	"template_code" varchar(120),
	"provider_email_id" varchar(180),
	"bounce_type" varchar(60),
	"opened_at" timestamp with time zone,
	"clicked_at" timestamp with time zone,
	"unsubscribe_requested" boolean DEFAULT false NOT NULL
);
--> statement-breakpoint
CREATE TABLE "sms_messages" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"message_id" uuid NOT NULL,
	"sender_id" varchar(20),
	"phone_number" varchar(30) NOT NULL,
	"template_id" varchar(120),
	"dlt_entity_id" varchar(120),
	"dlt_template_id" varchar(120),
	"provider_sms_id" varchar(180),
	"segment_count" integer DEFAULT 1 NOT NULL,
	"unicode_message" boolean DEFAULT false NOT NULL,
	"status" varchar(40) DEFAULT 'queued' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "whatsapp_messages" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"message_id" uuid NOT NULL,
	"phone_number" varchar(30) NOT NULL,
	"business_number" varchar(30) NOT NULL,
	"template_name" varchar(120),
	"template_language" varchar(20) DEFAULT 'en_IN',
	"conversation_id" varchar(180),
	"provider_message_id" varchar(180),
	"message_type" varchar(40) NOT NULL,
	"interactive_payload" jsonb,
	"opt_in_checked" boolean DEFAULT false NOT NULL,
	"status" varchar(40) DEFAULT 'queued' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "customer_insights" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"customer_id" uuid NOT NULL,
	"insight_type" varchar(80) NOT NULL,
	"insight_code" varchar(100) NOT NULL,
	"title" varchar(180) NOT NULL,
	"description" text NOT NULL,
	"confidence_score" numeric(5, 2) NOT NULL,
	"severity" varchar(40) DEFAULT 'medium' NOT NULL,
	"recommended_action" text,
	"generated_by" varchar(80) DEFAULT 'system' NOT NULL,
	"generated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"expires_at" timestamp with time zone,
	"acknowledged_at" timestamp with time zone,
	"acknowledged_by" uuid,
	"is_active" boolean DEFAULT true NOT NULL,
	"evidence" jsonb
);
--> statement-breakpoint
CREATE TABLE "customer_lifetime_value" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"customer_id" uuid NOT NULL,
	"snapshot_date" date NOT NULL,
	"total_vehicle_revenue" numeric(16, 2) DEFAULT '0' NOT NULL,
	"total_service_revenue" numeric(16, 2) DEFAULT '0' NOT NULL,
	"total_insurance_revenue" numeric(16, 2) DEFAULT '0' NOT NULL,
	"total_accessory_revenue" numeric(16, 2) DEFAULT '0' NOT NULL,
	"total_finance_payout" numeric(16, 2) DEFAULT '0' NOT NULL,
	"gross_margin" numeric(16, 2) DEFAULT '0' NOT NULL,
	"vehicle_count" integer DEFAULT 0 NOT NULL,
	"referral_count" integer DEFAULT 0 NOT NULL,
	"retention_score" numeric(5, 2),
	"churn_risk_score" numeric(5, 2),
	"next_best_offer" varchar(160),
	"calculation_version" varchar(60) NOT NULL,
	"calculation_inputs" jsonb
);
--> statement-breakpoint
CREATE TABLE "customer_timeline_events" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"customer_id" uuid NOT NULL,
	"event_type" varchar(80) NOT NULL,
	"event_category" varchar(80) NOT NULL,
	"event_title" varchar(180) NOT NULL,
	"event_description" text,
	"occurred_at" timestamp with time zone NOT NULL,
	"source_system" varchar(80) NOT NULL,
	"source_entity_type" varchar(80),
	"source_entity_id" uuid,
	"actor_user_id" uuid,
	"importance" integer DEFAULT 3 NOT NULL,
	"visibility" varchar(40) DEFAULT 'internal' NOT NULL,
	"payload" jsonb
);
--> statement-breakpoint
CREATE TABLE "customer_addresses" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"customer_id" uuid NOT NULL,
	"address_type" varchar(40) NOT NULL,
	"line1" varchar(180) NOT NULL,
	"line2" varchar(180),
	"landmark" varchar(160),
	"city" varchar(100) NOT NULL,
	"district" varchar(100),
	"state" varchar(100) NOT NULL,
	"pincode" varchar(12) NOT NULL,
	"country" varchar(80) DEFAULT 'India' NOT NULL,
	"latitude" numeric(10, 7),
	"longitude" numeric(10, 7),
	"is_primary" boolean DEFAULT false NOT NULL,
	"verified_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "customer_consent" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"customer_id" uuid NOT NULL,
	"consent_type" varchar(80) NOT NULL,
	"channel" varchar(40) NOT NULL,
	"consent_status" varchar(40) NOT NULL,
	"consent_text_version" varchar(60),
	"captured_at" timestamp with time zone DEFAULT now() NOT NULL,
	"captured_by" uuid,
	"capture_source" varchar(80),
	"expires_at" timestamp with time zone,
	"revoked_at" timestamp with time zone,
	"evidence_url" text
);
--> statement-breakpoint
CREATE TABLE "customer_contacts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"customer_id" uuid NOT NULL,
	"contact_type" varchar(40) NOT NULL,
	"contact_value" varchar(180) NOT NULL,
	"country_code" varchar(8) DEFAULT '+91',
	"label" varchar(80),
	"is_primary" boolean DEFAULT false NOT NULL,
	"is_verified" boolean DEFAULT false NOT NULL,
	"verified_at" timestamp with time zone,
	"do_not_use" boolean DEFAULT false NOT NULL
);
--> statement-breakpoint
CREATE TABLE "customer_documents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"customer_id" uuid NOT NULL,
	"document_type" varchar(80) NOT NULL,
	"document_number" varchar(120),
	"document_name" varchar(180) NOT NULL,
	"file_url" text NOT NULL,
	"file_hash" varchar(128),
	"issuing_authority" varchar(160),
	"issued_at" date,
	"expires_at" date,
	"verification_status" varchar(40) DEFAULT 'pending' NOT NULL,
	"verified_by" uuid,
	"verified_at" timestamp with time zone,
	"rejection_reason" text
);
--> statement-breakpoint
CREATE TABLE "customer_family_members" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"customer_id" uuid NOT NULL,
	"full_name" varchar(180) NOT NULL,
	"relationship" varchar(60) NOT NULL,
	"date_of_birth" date,
	"mobile_number" varchar(20),
	"email" varchar(180),
	"occupation" varchar(120),
	"is_decision_maker" boolean DEFAULT false NOT NULL,
	"influence_level" varchar(40)
);
--> statement-breakpoint
CREATE TABLE "customer_preferences" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"customer_id" uuid NOT NULL,
	"preference_scope" varchar(60) NOT NULL,
	"preference_key" varchar(100) NOT NULL,
	"preference_value" jsonb NOT NULL,
	"source" varchar(60) DEFAULT 'explicit' NOT NULL,
	"confidence_score" numeric(5, 2),
	"captured_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "customer_profiles" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"customer_id" uuid NOT NULL,
	"date_of_birth" date,
	"anniversary_date" date,
	"gender" varchar(30),
	"occupation" varchar(120),
	"employer_name" varchar(180),
	"annual_income_band" varchar(60),
	"household_size" integer,
	"driving_pattern" varchar(80),
	"preferred_fuel_type" varchar(40),
	"preferred_transmission" varchar(40),
	"lifestyle_tags" jsonb,
	"social_profiles" jsonb
);
--> statement-breakpoint
CREATE TABLE "customer_segment_members" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"segment_id" uuid NOT NULL,
	"customer_id" uuid NOT NULL,
	"membership_source" varchar(60) DEFAULT 'rule' NOT NULL,
	"score" numeric(8, 2),
	"joined_at" timestamp with time zone DEFAULT now() NOT NULL,
	"expires_at" timestamp with time zone,
	"is_active" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "customer_segments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"segment_code" varchar(80) NOT NULL,
	"segment_name" varchar(160) NOT NULL,
	"segment_type" varchar(60) NOT NULL,
	"description" text,
	"rule_definition" jsonb,
	"refresh_frequency" varchar(40) DEFAULT 'manual' NOT NULL,
	"last_refreshed_at" timestamp with time zone,
	"is_active" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "customer_vehicles_owned" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"customer_id" uuid NOT NULL,
	"ownership_type" varchar(40) DEFAULT 'owned' NOT NULL,
	"make" varchar(80) NOT NULL,
	"model" varchar(120) NOT NULL,
	"variant" varchar(120),
	"registration_number" varchar(30),
	"vin" varchar(40),
	"purchase_date" date,
	"purchase_dealer" varchar(180),
	"odometer_reading" integer,
	"insurance_expiry" date,
	"warranty_expiry" date,
	"service_due_date" date,
	"is_current_vehicle" boolean DEFAULT true NOT NULL,
	"notes" text
);
--> statement-breakpoint
CREATE TABLE "customers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"customer_number" varchar(40) NOT NULL,
	"customer_type" varchar(40) DEFAULT 'individual' NOT NULL,
	"salutation" varchar(20),
	"first_name" varchar(100),
	"middle_name" varchar(100),
	"last_name" varchar(100),
	"display_name" varchar(180) NOT NULL,
	"company_name" varchar(180),
	"primary_mobile" varchar(20) NOT NULL,
	"alternate_mobile" varchar(20),
	"primary_email" varchar(180),
	"pan_number" varchar(20),
	"gstin" varchar(24),
	"preferred_language" varchar(40) DEFAULT 'en-IN' NOT NULL,
	"lifecycle_stage" varchar(40) DEFAULT 'prospect' NOT NULL,
	"kyc_status" varchar(40) DEFAULT 'pending' NOT NULL,
	"source_lead_id" uuid,
	"owner_user_id" uuid,
	"first_purchase_date" date,
	"last_interaction_at" timestamp with time zone,
	"risk_flags" jsonb,
	"notes" text
);
--> statement-breakpoint
CREATE TABLE "enquiries" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"enquiry_number" varchar(40) NOT NULL,
	"lead_id" uuid,
	"customer_id" uuid,
	"assigned_to" uuid,
	"enquiry_type" varchar(40) DEFAULT 'new_vehicle' NOT NULL,
	"enquiry_stage" varchar(40) DEFAULT 'needs_analysis' NOT NULL,
	"status" varchar(40) DEFAULT 'open' NOT NULL,
	"brand_code" varchar(40) NOT NULL,
	"purchase_timeline" varchar(40),
	"intended_use" varchar(80),
	"finance_required" boolean DEFAULT false NOT NULL,
	"exchange_required" boolean DEFAULT false NOT NULL,
	"test_drive_required" boolean DEFAULT false NOT NULL,
	"budget_min" numeric(14, 2),
	"budget_max" numeric(14, 2),
	"expected_booking_date" date,
	"expected_delivery_date" date,
	"opened_at" timestamp with time zone DEFAULT now() NOT NULL,
	"closed_at" timestamp with time zone,
	"closure_reason" varchar(120),
	"notes" text
);
--> statement-breakpoint
CREATE TABLE "enquiry_competitors" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"enquiry_id" uuid NOT NULL,
	"competitor_make" varchar(80) NOT NULL,
	"competitor_model" varchar(120) NOT NULL,
	"competitor_variant" varchar(120),
	"quoted_price" numeric(14, 2),
	"dealership_name" varchar(180),
	"perceived_strengths" text,
	"perceived_weaknesses" text,
	"customer_leaning" varchar(40) DEFAULT 'undecided' NOT NULL,
	"captured_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "enquiry_lines" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"enquiry_id" uuid NOT NULL,
	"line_number" integer NOT NULL,
	"brand_code" varchar(40) NOT NULL,
	"model_code" varchar(80) NOT NULL,
	"variant_id" uuid,
	"exterior_color_id" uuid,
	"interior_color" varchar(80),
	"fuel_type" varchar(40),
	"transmission" varchar(40),
	"quantity" integer DEFAULT 1 NOT NULL,
	"priority_rank" integer DEFAULT 1 NOT NULL,
	"expected_price" numeric(14, 2),
	"availability_required_by" date,
	"is_primary_choice" boolean DEFAULT false NOT NULL,
	"remarks" text
);
--> statement-breakpoint
CREATE TABLE "enquiry_lost_reasons" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"enquiry_id" uuid NOT NULL,
	"reason_code" varchar(80) NOT NULL,
	"reason_category" varchar(80) NOT NULL,
	"competitor_make" varchar(80),
	"competitor_model" varchar(120),
	"lost_to_dealer" varchar(180),
	"price_gap" numeric(14, 2),
	"lost_at" timestamp with time zone DEFAULT now() NOT NULL,
	"recorded_by" uuid,
	"followup_allowed" boolean DEFAULT true NOT NULL,
	"remarks" text
);
--> statement-breakpoint
CREATE TABLE "enquiry_status_history" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"enquiry_id" uuid NOT NULL,
	"from_status" varchar(40),
	"to_status" varchar(40) NOT NULL,
	"from_stage" varchar(40),
	"to_stage" varchar(40),
	"changed_by" uuid,
	"changed_at" timestamp with time zone DEFAULT now() NOT NULL,
	"reason_code" varchar(80),
	"notes" text
);
--> statement-breakpoint
CREATE TABLE "followup_outcomes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"followup_id" uuid NOT NULL,
	"outcome_code" varchar(80) NOT NULL,
	"outcome_category" varchar(60) NOT NULL,
	"disposition" varchar(80) NOT NULL,
	"customer_sentiment" varchar(40),
	"contact_successful" boolean DEFAULT false NOT NULL,
	"next_action" varchar(120),
	"next_action_at" timestamp with time zone,
	"recorded_by" uuid NOT NULL,
	"recorded_at" timestamp with time zone DEFAULT now() NOT NULL,
	"notes" text,
	"structured_outcome" jsonb
);
--> statement-breakpoint
CREATE TABLE "followup_schedules" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"schedule_code" varchar(80) NOT NULL,
	"entity_type" varchar(40) NOT NULL,
	"entity_id" uuid NOT NULL,
	"template_id" uuid,
	"cadence_type" varchar(40) NOT NULL,
	"start_at" timestamp with time zone NOT NULL,
	"end_at" timestamp with time zone,
	"interval_minutes" integer,
	"max_occurrences" integer,
	"occurrences_created" integer DEFAULT 0 NOT NULL,
	"last_generated_at" timestamp with time zone,
	"next_generate_at" timestamp with time zone,
	"owner_user_id" uuid,
	"status" varchar(40) DEFAULT 'active' NOT NULL,
	"schedule_rules" jsonb
);
--> statement-breakpoint
CREATE TABLE "followup_templates" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"template_code" varchar(80) NOT NULL,
	"template_name" varchar(160) NOT NULL,
	"entity_type" varchar(40) NOT NULL,
	"channel" varchar(40) NOT NULL,
	"trigger_event" varchar(80) NOT NULL,
	"delay_minutes" integer DEFAULT 0 NOT NULL,
	"priority" integer DEFAULT 3 NOT NULL,
	"subject_template" varchar(240),
	"body_template" text NOT NULL,
	"variables" jsonb,
	"is_active" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "followups" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"followup_number" varchar(40) NOT NULL,
	"lead_id" uuid,
	"enquiry_id" uuid,
	"customer_id" uuid,
	"template_id" uuid,
	"assigned_to" uuid NOT NULL,
	"assigned_team_id" uuid,
	"followup_type" varchar(40) NOT NULL,
	"channel" varchar(40) NOT NULL,
	"priority" integer DEFAULT 3 NOT NULL,
	"status" varchar(40) DEFAULT 'scheduled' NOT NULL,
	"scheduled_at" timestamp with time zone NOT NULL,
	"started_at" timestamp with time zone,
	"completed_at" timestamp with time zone,
	"due_at" timestamp with time zone NOT NULL,
	"outcome_code" varchar(80),
	"next_followup_at" timestamp with time zone,
	"escalation_level" integer DEFAULT 0 NOT NULL,
	"notes" text
);
--> statement-breakpoint
CREATE TABLE "campaign_touchpoints" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"campaign_id" uuid,
	"lead_source_id" uuid,
	"external_visitor_id" varchar(160),
	"session_id" varchar(160),
	"touchpoint_type" varchar(50) NOT NULL,
	"touchpoint_at" timestamp with time zone NOT NULL,
	"landing_page_url" text,
	"referrer_url" text,
	"device_type" varchar(40),
	"geo_city" varchar(100),
	"ip_address" varchar(80),
	"user_agent" text,
	"attribution_weight" integer DEFAULT 100 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "lead_source_channels" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"code" varchar(40) NOT NULL,
	"name" varchar(120) NOT NULL,
	"parent_channel_id" uuid,
	"channel_type" varchar(40) NOT NULL,
	"is_digital" boolean DEFAULT false NOT NULL,
	"is_oem_managed" boolean DEFAULT false NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "lead_sources" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"channel_id" uuid,
	"code" varchar(50) NOT NULL,
	"name" varchar(160) NOT NULL,
	"source_type" varchar(50) NOT NULL,
	"provider_name" varchar(120),
	"oem_program_code" varchar(80),
	"dealer_portal_ref" varchar(120),
	"default_priority" integer DEFAULT 3 NOT NULL,
	"default_sla_minutes" integer DEFAULT 30 NOT NULL,
	"capture_medium" varchar(40) NOT NULL,
	"cost_center_code" varchar(60),
	"is_active" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "utm_campaigns" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"lead_source_id" uuid,
	"campaign_code" varchar(80) NOT NULL,
	"campaign_name" varchar(180) NOT NULL,
	"utm_source" varchar(120) NOT NULL,
	"utm_medium" varchar(120),
	"utm_campaign" varchar(180) NOT NULL,
	"utm_term" varchar(180),
	"utm_content" varchar(180),
	"oem_campaign_id" varchar(120),
	"budget_amount" integer,
	"start_date" date,
	"end_date" date,
	"status" varchar(40) DEFAULT 'active' NOT NULL,
	"targeting_rules" jsonb
);
--> statement-breakpoint
CREATE TABLE "lead_assignment_rules" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"rule_code" varchar(60) NOT NULL,
	"rule_name" varchar(160) NOT NULL,
	"source_id" uuid,
	"channel_id" uuid,
	"brand_code" varchar(40),
	"model_family" varchar(80),
	"city" varchar(100),
	"pincode_prefix" varchar(12),
	"priority" integer DEFAULT 100 NOT NULL,
	"routing_strategy" varchar(40) DEFAULT 'round_robin' NOT NULL,
	"target_team_id" uuid,
	"target_user_id" uuid,
	"max_open_leads" integer,
	"effective_from" timestamp with time zone DEFAULT now() NOT NULL,
	"effective_to" timestamp with time zone,
	"is_active" boolean DEFAULT true NOT NULL,
	"rule_definition" jsonb NOT NULL
);
--> statement-breakpoint
CREATE TABLE "lead_assignments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"lead_id" uuid NOT NULL,
	"assigned_to" uuid NOT NULL,
	"assigned_by" uuid,
	"team_id" uuid,
	"assignment_type" varchar(40) DEFAULT 'manual' NOT NULL,
	"assignment_reason" varchar(180),
	"assigned_at" timestamp with time zone DEFAULT now() NOT NULL,
	"accepted_at" timestamp with time zone,
	"released_at" timestamp with time zone,
	"release_reason" varchar(160),
	"sla_due_at" timestamp with time zone,
	"is_current" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "lead_duplicates" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"lead_id" uuid NOT NULL,
	"duplicate_lead_id" uuid NOT NULL,
	"match_type" varchar(40) NOT NULL,
	"match_score" numeric(5, 2) NOT NULL,
	"match_keys" jsonb NOT NULL,
	"detected_at" timestamp with time zone DEFAULT now() NOT NULL,
	"resolution_status" varchar(40) DEFAULT 'open' NOT NULL,
	"resolved_at" timestamp with time zone,
	"resolved_by" uuid,
	"resolution_notes" text
);
--> statement-breakpoint
CREATE TABLE "lead_interests" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"lead_id" uuid NOT NULL,
	"brand_code" varchar(40) NOT NULL,
	"model_code" varchar(80) NOT NULL,
	"variant_id" uuid,
	"fuel_type" varchar(40),
	"transmission" varchar(40),
	"color_preference" varchar(80),
	"purchase_timeline" varchar(40),
	"expected_budget" numeric(14, 2),
	"finance_required" boolean DEFAULT false NOT NULL,
	"exchange_required" boolean DEFAULT false NOT NULL,
	"test_drive_required" boolean DEFAULT false NOT NULL,
	"preference_rank" integer DEFAULT 1 NOT NULL,
	"notes" text
);
--> statement-breakpoint
CREATE TABLE "lead_merge_history" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"surviving_lead_id" uuid NOT NULL,
	"merged_lead_id" uuid NOT NULL,
	"merge_reason" varchar(160) NOT NULL,
	"merged_by" uuid NOT NULL,
	"merged_at" timestamp with time zone DEFAULT now() NOT NULL,
	"field_resolution" jsonb NOT NULL,
	"moved_entities" jsonb NOT NULL,
	"reversal_available_until" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "lead_score_history" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"lead_id" uuid NOT NULL,
	"lead_score_id" uuid,
	"previous_score" numeric(6, 2),
	"new_score" numeric(6, 2) NOT NULL,
	"previous_grade" varchar(10),
	"new_grade" varchar(10) NOT NULL,
	"change_reason" varchar(160) NOT NULL,
	"changed_by_type" varchar(40) DEFAULT 'system' NOT NULL,
	"changed_at" timestamp with time zone DEFAULT now() NOT NULL,
	"model_version" varchar(60),
	"contributing_signals" jsonb
);
--> statement-breakpoint
CREATE TABLE "lead_scores" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"lead_id" uuid NOT NULL,
	"score_model" varchar(80) NOT NULL,
	"score_value" numeric(6, 2) NOT NULL,
	"grade" varchar(10) NOT NULL,
	"propensity_bucket" varchar(40) NOT NULL,
	"factors" jsonb NOT NULL,
	"calculated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"expires_at" timestamp with time zone,
	"is_current" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "lead_status_history" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"lead_id" uuid NOT NULL,
	"from_status" varchar(40),
	"to_status" varchar(40) NOT NULL,
	"from_stage" varchar(40),
	"to_stage" varchar(40),
	"changed_by" uuid,
	"changed_by_type" varchar(40) DEFAULT 'user' NOT NULL,
	"changed_at" timestamp with time zone DEFAULT now() NOT NULL,
	"reason_code" varchar(80),
	"remarks" text,
	"next_action" varchar(120)
);
--> statement-breakpoint
CREATE TABLE "lead_tags" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"lead_id" uuid NOT NULL,
	"tag_code" varchar(80) NOT NULL,
	"tag_name" varchar(120) NOT NULL,
	"tag_category" varchar(60) DEFAULT 'general' NOT NULL,
	"applied_by" uuid,
	"applied_at" timestamp with time zone DEFAULT now() NOT NULL,
	"expires_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "leads" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"lead_number" varchar(40) NOT NULL,
	"source_id" uuid,
	"source_channel_id" uuid,
	"campaign_id" uuid,
	"first_touchpoint_id" uuid,
	"primary_customer_id" uuid,
	"full_name" varchar(180) NOT NULL,
	"mobile_number" varchar(20) NOT NULL,
	"alternate_mobile_number" varchar(20),
	"email" varchar(180),
	"city" varchar(100),
	"pincode" varchar(12),
	"preferred_language" varchar(40) DEFAULT 'en-IN' NOT NULL,
	"lead_type" varchar(40) DEFAULT 'retail' NOT NULL,
	"buying_intent" varchar(40) DEFAULT 'new_vehicle' NOT NULL,
	"status" varchar(40) DEFAULT 'new' NOT NULL,
	"stage" varchar(40) DEFAULT 'unqualified' NOT NULL,
	"priority" integer DEFAULT 3 NOT NULL,
	"temperature" varchar(20) DEFAULT 'warm' NOT NULL,
	"assigned_to" uuid,
	"assigned_team_id" uuid,
	"received_at" timestamp with time zone DEFAULT now() NOT NULL,
	"first_contacted_at" timestamp with time zone,
	"qualified_at" timestamp with time zone,
	"next_followup_at" timestamp with time zone,
	"lost_at" timestamp with time zone,
	"lost_reason_code" varchar(80),
	"consent_to_contact" boolean DEFAULT true NOT NULL,
	"do_not_call" boolean DEFAULT false NOT NULL,
	"duplicate_group_key" varchar(120),
	"remarks" text,
	"enrichment_data" jsonb
);
--> statement-breakpoint
CREATE TABLE "ad_clicks" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"click_id" varchar(160) NOT NULL,
	"platform" varchar(60) NOT NULL,
	"ad_account_id" uuid,
	"campaign_external_id" varchar(160),
	"ad_set_external_id" varchar(160),
	"ad_external_id" varchar(160),
	"keyword" varchar(180),
	"match_type" varchar(40),
	"gclid" varchar(240),
	"fbclid" varchar(240),
	"landing_page_id" uuid,
	"clicked_at" timestamp with time zone NOT NULL,
	"cost_amount" numeric(14, 4) DEFAULT '0' NOT NULL,
	"attribution_metadata" jsonb DEFAULT '{}'::jsonb NOT NULL
);
--> statement-breakpoint
CREATE TABLE "attribution_paths" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"lead_id" uuid NOT NULL,
	"path_number" varchar(80) NOT NULL,
	"first_touch_source" varchar(80),
	"last_touch_source" varchar(80),
	"conversion_touchpoint_id" uuid,
	"attribution_model" varchar(60) DEFAULT 'last_touch' NOT NULL,
	"touchpoint_count" integer DEFAULT 1 NOT NULL,
	"conversion_value" numeric(14, 2) DEFAULT '0' NOT NULL,
	"converted_at" timestamp with time zone,
	"path_data" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "corporate_accounts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"account_code" varchar(80) NOT NULL,
	"account_name" varchar(200) NOT NULL,
	"account_type" varchar(60) DEFAULT 'corporate' NOT NULL,
	"industry" varchar(100),
	"gstin" varchar(15),
	"pan" varchar(10),
	"billing_address" text,
	"fleet_size" integer DEFAULT 0 NOT NULL,
	"relationship_owner_id" uuid,
	"credit_limit" numeric(14, 2) DEFAULT '0' NOT NULL,
	"payment_terms_days" integer DEFAULT 0 NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "event_campaigns" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"campaign_code" varchar(80) NOT NULL,
	"campaign_name" varchar(180) NOT NULL,
	"event_type" varchar(60) NOT NULL,
	"venue_name" varchar(180),
	"venue_address" text,
	"starts_at" timestamp with time zone NOT NULL,
	"ends_at" timestamp with time zone NOT NULL,
	"capacity" integer DEFAULT 0 NOT NULL,
	"budget_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"target_leads" integer DEFAULT 0 NOT NULL,
	"owner_user_id" uuid,
	"status" varchar(40) DEFAULT 'planned' NOT NULL,
	"campaign_metadata" jsonb DEFAULT '{}'::jsonb NOT NULL
);
--> statement-breakpoint
CREATE TABLE "event_registrations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"registration_number" varchar(80) NOT NULL,
	"event_campaign_id" uuid NOT NULL,
	"lead_id" uuid,
	"customer_id" uuid,
	"attendee_name" varchar(180) NOT NULL,
	"mobile_number" varchar(24) NOT NULL,
	"email" varchar(180),
	"attendee_count" integer DEFAULT 1 NOT NULL,
	"check_in_at" timestamp with time zone,
	"source_channel" varchar(60),
	"assigned_to" uuid,
	"status" varchar(40) DEFAULT 'registered' NOT NULL,
	"preferences" jsonb DEFAULT '{}'::jsonb NOT NULL
);
--> statement-breakpoint
CREATE TABLE "form_submissions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"submission_number" varchar(80) NOT NULL,
	"landing_page_id" uuid,
	"lead_id" uuid,
	"form_type" varchar(60) NOT NULL,
	"full_name" varchar(180) NOT NULL,
	"mobile_number" varchar(24) NOT NULL,
	"email" varchar(180),
	"city" varchar(100),
	"model_code" varchar(80),
	"consent_captured" boolean DEFAULT true NOT NULL,
	"ip_address" varchar(64),
	"user_agent" text,
	"submitted_at" timestamp with time zone DEFAULT now() NOT NULL,
	"raw_payload" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"status" varchar(40) DEFAULT 'received' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "landing_pages" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"page_code" varchar(80) NOT NULL,
	"slug" varchar(140) NOT NULL,
	"title" varchar(180) NOT NULL,
	"campaign_id" uuid,
	"primary_model_code" varchar(80),
	"channel" varchar(60) NOT NULL,
	"locale" varchar(20) DEFAULT 'en-IN' NOT NULL,
	"published_url" text NOT NULL,
	"form_schema" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"seo_metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"published_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'draft' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "referral_partners" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"partner_code" varchar(80) NOT NULL,
	"partner_name" varchar(180) NOT NULL,
	"partner_type" varchar(60) NOT NULL,
	"contact_name" varchar(160),
	"mobile_number" varchar(24),
	"email" varchar(180),
	"gstin" varchar(15),
	"payout_model" varchar(60) DEFAULT 'per_retail' NOT NULL,
	"payout_rate" numeric(10, 2) DEFAULT '0' NOT NULL,
	"contract_start_date" date,
	"contract_end_date" date,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "call_agents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"user_id" uuid NOT NULL,
	"agent_code" varchar(80) NOT NULL,
	"display_name" varchar(160) NOT NULL,
	"primary_queue_id" uuid,
	"extension_number" varchar(20),
	"skill_tags" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"languages" jsonb DEFAULT '["en-IN"]'::jsonb NOT NULL,
	"max_concurrent_chats" integer DEFAULT 3 NOT NULL,
	"current_presence" varchar(40) DEFAULT 'offline' NOT NULL,
	"last_presence_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "call_assignments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"assignment_number" varchar(80) NOT NULL,
	"queue_id" uuid NOT NULL,
	"agent_id" uuid,
	"customer_id" uuid,
	"lead_id" uuid,
	"complaint_id" uuid,
	"call_direction" varchar(40) NOT NULL,
	"caller_number" varchar(30) NOT NULL,
	"priority" integer DEFAULT 3 NOT NULL,
	"assigned_at" timestamp with time zone DEFAULT now() NOT NULL,
	"answered_at" timestamp with time zone,
	"completed_at" timestamp with time zone,
	"disposition_code" varchar(80),
	"recording_url" text,
	"status" varchar(40) DEFAULT 'queued' NOT NULL,
	"context" jsonb DEFAULT '{}'::jsonb NOT NULL
);
--> statement-breakpoint
CREATE TABLE "call_queues" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"queue_code" varchar(80) NOT NULL,
	"queue_name" varchar(160) NOT NULL,
	"queue_type" varchar(60) NOT NULL,
	"phone_number" varchar(30),
	"default_language" varchar(20) DEFAULT 'en-IN' NOT NULL,
	"service_level_seconds" integer DEFAULT 30 NOT NULL,
	"max_wait_seconds" integer DEFAULT 300 NOT NULL,
	"overflow_queue_id" uuid,
	"business_hours_policy" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "csi_answers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"response_number" varchar(80) NOT NULL,
	"question_id" uuid NOT NULL,
	"customer_id" uuid,
	"booking_id" uuid,
	"delivery_id" uuid,
	"complaint_id" uuid,
	"score_value" numeric(8, 2),
	"answer_text" text,
	"sentiment" varchar(40),
	"answered_at" timestamp with time zone DEFAULT now() NOT NULL,
	"captured_by" uuid,
	"status" varchar(40) DEFAULT 'recorded' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "csi_questions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"question_code" varchar(80) NOT NULL,
	"survey_type" varchar(60) NOT NULL,
	"question_text" text NOT NULL,
	"response_type" varchar(40) NOT NULL,
	"scale_min" integer,
	"scale_max" integer,
	"weight" numeric(6, 3) DEFAULT '1' NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"is_mandatory" boolean DEFAULT true NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "escalation_matrices" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"matrix_code" varchar(80) NOT NULL,
	"matrix_name" varchar(160) NOT NULL,
	"applies_to_type" varchar(60) NOT NULL,
	"severity" varchar(40),
	"brand_code" varchar(60),
	"branch_scope_id" uuid,
	"sla_policy" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"effective_from" timestamp with time zone DEFAULT now() NOT NULL,
	"effective_to" timestamp with time zone,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "escalation_matrix_levels" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"escalation_matrix_id" uuid NOT NULL,
	"level_number" integer NOT NULL,
	"level_name" varchar(120) NOT NULL,
	"trigger_after_minutes" integer NOT NULL,
	"assignee_role_code" varchar(80),
	"assignee_user_id" uuid,
	"notification_template_code" varchar(80),
	"auto_escalate" boolean DEFAULT true NOT NULL,
	"requires_manager_approval" boolean DEFAULT false NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "knowledge_articles" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"article_number" varchar(80) NOT NULL,
	"category_id" uuid NOT NULL,
	"title" varchar(220) NOT NULL,
	"summary" text,
	"body_markdown" text NOT NULL,
	"keywords" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"article_type" varchar(60) DEFAULT 'how_to' NOT NULL,
	"version_number" integer DEFAULT 1 NOT NULL,
	"published_at" timestamp with time zone,
	"reviewed_at" timestamp with time zone,
	"owner_user_id" uuid,
	"status" varchar(40) DEFAULT 'draft' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "knowledge_categories" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"category_code" varchar(80) NOT NULL,
	"category_name" varchar(160) NOT NULL,
	"parent_category_id" uuid,
	"owner_module" varchar(60) DEFAULT 'customercare' NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"visibility" varchar(40) DEFAULT 'internal' NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "complaint_attachments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"complaint_id" uuid NOT NULL,
	"attachment_type" varchar(64) NOT NULL,
	"file_name" varchar(240) NOT NULL,
	"file_url" text NOT NULL,
	"mime_type" varchar(96),
	"file_size_bytes" integer,
	"uploaded_by_customer" boolean DEFAULT false NOT NULL,
	"visibility" varchar(32) DEFAULT 'internal' NOT NULL,
	"status" varchar(32) DEFAULT 'uploaded' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "complaint_categories" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"category_code" varchar(48) NOT NULL,
	"category_name" varchar(160) NOT NULL,
	"parent_category_id" uuid,
	"department_code" varchar(48) NOT NULL,
	"severity_default" varchar(24) DEFAULT 'medium' NOT NULL,
	"description" text,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "complaint_escalations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"complaint_id" uuid NOT NULL,
	"escalation_level" integer NOT NULL,
	"escalated_from_user_id" uuid,
	"escalated_to_user_id" uuid,
	"escalated_to_department" varchar(64),
	"escalated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"escalation_reason" text NOT NULL,
	"acknowledged_at" timestamp with time zone,
	"resolved_at" timestamp with time zone,
	"status" varchar(32) DEFAULT 'open' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "complaint_resolutions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"complaint_id" uuid NOT NULL,
	"resolution_code" varchar(64) NOT NULL,
	"resolution_summary" text NOT NULL,
	"corrective_action" text,
	"goodwill_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"resolved_by" uuid,
	"resolved_at" timestamp with time zone NOT NULL,
	"customer_accepted" boolean DEFAULT false NOT NULL,
	"accepted_at" timestamp with time zone,
	"reopened_at" timestamp with time zone,
	"status" varchar(32) DEFAULT 'proposed' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "complaint_sla_policies" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"policy_code" varchar(48) NOT NULL,
	"policy_name" varchar(160) NOT NULL,
	"complaint_category_id" uuid,
	"severity" varchar(24) NOT NULL,
	"response_sla_hours" integer NOT NULL,
	"resolution_sla_hours" integer NOT NULL,
	"escalation_sla_hours" integer NOT NULL,
	"business_hours_only" boolean DEFAULT true NOT NULL,
	"effective_from" date NOT NULL,
	"effective_to" date,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "complaint_status_history" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"complaint_id" uuid NOT NULL,
	"from_status" varchar(32),
	"to_status" varchar(32) NOT NULL,
	"changed_by" uuid,
	"changed_at" timestamp with time zone DEFAULT now() NOT NULL,
	"reason_code" varchar(64),
	"remarks" text,
	"status" varchar(32) DEFAULT 'recorded' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "complaints" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"complaint_number" varchar(64) NOT NULL,
	"customer_id" uuid NOT NULL,
	"vehicle_id" uuid,
	"sales_booking_id" uuid,
	"service_repair_order_id" uuid,
	"complaint_category_id" uuid NOT NULL,
	"complaint_sla_policy_id" uuid,
	"source_channel" varchar(48) NOT NULL,
	"subject" varchar(200) NOT NULL,
	"description" text NOT NULL,
	"severity" varchar(24) DEFAULT 'medium' NOT NULL,
	"priority" varchar(24) DEFAULT 'normal' NOT NULL,
	"assigned_department" varchar(64),
	"assigned_owner_id" uuid,
	"due_at" timestamp with time zone,
	"first_response_at" timestamp with time zone,
	"resolved_at" timestamp with time zone,
	"closed_at" timestamp with time zone,
	"status" varchar(32) DEFAULT 'open' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "csi_surveys" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"csi_survey_number" varchar(64) NOT NULL,
	"customer_id" uuid NOT NULL,
	"vehicle_id" uuid,
	"sales_booking_id" uuid,
	"survey_type" varchar(48) NOT NULL,
	"survey_date" date NOT NULL,
	"sales_experience_score" integer,
	"delivery_experience_score" integer,
	"service_experience_score" integer,
	"product_explanation_score" integer,
	"overall_score" numeric(5, 2),
	"comments" text,
	"submitted_at" timestamp with time zone,
	"status" varchar(32) DEFAULT 'draft' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "nps_responses" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"nps_survey_id" uuid NOT NULL,
	"customer_id" uuid NOT NULL,
	"vehicle_id" uuid,
	"sales_booking_id" uuid,
	"service_repair_order_id" uuid,
	"response_token" varchar(96) NOT NULL,
	"score" integer NOT NULL,
	"classification" varchar(24) NOT NULL,
	"comments" text,
	"responded_at" timestamp with time zone NOT NULL,
	"channel" varchar(48),
	"follow_up_required" boolean DEFAULT false NOT NULL,
	"complaint_id" uuid,
	"status" varchar(32) DEFAULT 'submitted' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "nps_surveys" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"survey_code" varchar(48) NOT NULL,
	"survey_name" varchar(160) NOT NULL,
	"touchpoint" varchar(64) NOT NULL,
	"channel" varchar(48) NOT NULL,
	"question_text" text NOT NULL,
	"start_date" date NOT NULL,
	"end_date" date,
	"target_audience" varchar(64) NOT NULL,
	"min_score" integer DEFAULT 0 NOT NULL,
	"max_score" integer DEFAULT 10 NOT NULL,
	"promoter_threshold" integer DEFAULT 9 NOT NULL,
	"detractor_threshold" integer DEFAULT 6 NOT NULL,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "psf_calls" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"psf_call_number" varchar(64) NOT NULL,
	"customer_id" uuid NOT NULL,
	"vehicle_id" uuid,
	"sales_booking_id" uuid,
	"service_repair_order_id" uuid,
	"psf_type" varchar(48) NOT NULL,
	"psf_stage" varchar(48) NOT NULL,
	"scheduled_at" timestamp with time zone NOT NULL,
	"attempted_at" timestamp with time zone,
	"completed_at" timestamp with time zone,
	"assigned_agent_id" uuid,
	"customer_phone" varchar(24) NOT NULL,
	"call_direction" varchar(24) DEFAULT 'outbound' NOT NULL,
	"call_duration_seconds" integer,
	"disposition" varchar(64),
	"next_follow_up_at" timestamp with time zone,
	"status" varchar(32) DEFAULT 'scheduled' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "psf_outcomes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"psf_call_id" uuid NOT NULL,
	"outcome_code" varchar(64) NOT NULL,
	"satisfaction_rating" integer,
	"issue_reported" boolean DEFAULT false NOT NULL,
	"complaint_id" uuid,
	"feedback_summary" text,
	"action_required" boolean DEFAULT false NOT NULL,
	"action_owner_id" uuid,
	"action_due_at" timestamp with time zone,
	"closed_at" timestamp with time zone,
	"status" varchar(32) DEFAULT 'recorded' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "delivery_appointments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"delivery_plan_id" uuid NOT NULL,
	"appointment_number" varchar(64) NOT NULL,
	"scheduled_start_at" timestamp with time zone NOT NULL,
	"scheduled_end_at" timestamp with time zone NOT NULL,
	"confirmed_at" timestamp with time zone,
	"reminder_sent_at" timestamp with time zone,
	"customer_contact_name" varchar(120),
	"customer_contact_phone" varchar(24),
	"appointment_location" text,
	"reschedule_count" integer DEFAULT 0 NOT NULL,
	"cancellation_reason" text,
	"status" varchar(32) DEFAULT 'scheduled' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "delivery_checklist_items" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"delivery_checklist_id" uuid NOT NULL,
	"item_code" varchar(48) NOT NULL,
	"item_name" varchar(160) NOT NULL,
	"item_category" varchar(64) NOT NULL,
	"expected_value" text,
	"observed_value" text,
	"result" varchar(32) DEFAULT 'pending' NOT NULL,
	"mandatory" boolean DEFAULT true NOT NULL,
	"checked_by" uuid,
	"checked_at" timestamp with time zone,
	"remarks" text,
	"status" varchar(32) DEFAULT 'pending' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "delivery_checklists" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"delivery_plan_id" uuid NOT NULL,
	"checklist_number" varchar(64) NOT NULL,
	"checklist_type" varchar(48) NOT NULL,
	"started_at" timestamp with time zone,
	"completed_at" timestamp with time zone,
	"completed_by" uuid,
	"total_items" integer DEFAULT 0 NOT NULL,
	"passed_items" integer DEFAULT 0 NOT NULL,
	"failed_items" integer DEFAULT 0 NOT NULL,
	"remarks" text,
	"status" varchar(32) DEFAULT 'pending' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "delivery_documents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"delivery_plan_id" uuid NOT NULL,
	"delivery_handover_id" uuid,
	"document_type" varchar(64) NOT NULL,
	"document_number" varchar(96),
	"file_name" varchar(240) NOT NULL,
	"file_url" text NOT NULL,
	"mime_type" varchar(96),
	"file_size_bytes" integer,
	"customer_visible" boolean DEFAULT true NOT NULL,
	"status" varchar(32) DEFAULT 'uploaded' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "delivery_events" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"delivery_plan_id" uuid NOT NULL,
	"event_type" varchar(64) NOT NULL,
	"event_at" timestamp with time zone DEFAULT now() NOT NULL,
	"event_by" uuid,
	"location" text,
	"odometer_reading" integer,
	"notes" text,
	"status" varchar(32) DEFAULT 'recorded' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "delivery_handovers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"delivery_plan_id" uuid NOT NULL,
	"delivery_appointment_id" uuid,
	"handover_number" varchar(64) NOT NULL,
	"handed_over_at" timestamp with time zone,
	"handed_over_by" uuid,
	"received_by_name" varchar(160) NOT NULL,
	"received_by_phone" varchar(24),
	"relationship_to_customer" varchar(48),
	"identity_document_type" varchar(48),
	"identity_document_number" varchar(80),
	"customer_signature_url" text,
	"odometer_reading" integer,
	"fuel_level_percent" numeric(5, 2),
	"remarks" text,
	"status" varchar(32) DEFAULT 'pending' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "delivery_plans" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"delivery_plan_number" varchar(64) NOT NULL,
	"sales_booking_id" uuid NOT NULL,
	"customer_id" uuid NOT NULL,
	"vehicle_id" uuid NOT NULL,
	"vin" varchar(64) NOT NULL,
	"planned_delivery_date" date NOT NULL,
	"planned_delivery_slot" varchar(48),
	"delivery_type" varchar(48) DEFAULT 'showroom' NOT NULL,
	"delivery_location" text,
	"assigned_delivery_advisor_id" uuid,
	"pdi_required" boolean DEFAULT true NOT NULL,
	"rto_clearance_required" boolean DEFAULT true NOT NULL,
	"finance_clearance_required" boolean DEFAULT false NOT NULL,
	"insurance_clearance_required" boolean DEFAULT true NOT NULL,
	"readiness_status" varchar(32) DEFAULT 'pending' NOT NULL,
	"status" varchar(32) DEFAULT 'planned' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "driver_trips" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"delivery_plan_id" uuid NOT NULL,
	"gate_pass_id" uuid,
	"trip_number" varchar(64) NOT NULL,
	"driver_id" uuid,
	"driver_name" varchar(120) NOT NULL,
	"driver_phone" varchar(24),
	"start_location" text,
	"end_location" text,
	"started_at" timestamp with time zone,
	"completed_at" timestamp with time zone,
	"start_odometer" integer,
	"end_odometer" integer,
	"distance_km" numeric(10, 2),
	"fuel_expense_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"toll_expense_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"status" varchar(32) DEFAULT 'assigned' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "gate_passes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"delivery_plan_id" uuid NOT NULL,
	"delivery_handover_id" uuid,
	"gate_pass_number" varchar(64) NOT NULL,
	"issued_at" timestamp with time zone,
	"issued_by" uuid,
	"security_cleared_at" timestamp with time zone,
	"security_cleared_by" uuid,
	"exit_gate" varchar(48),
	"driver_name" varchar(120),
	"driver_phone" varchar(24),
	"vehicle_number" varchar(32),
	"status" varchar(32) DEFAULT 'issued' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "banks" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"bank_code" varchar(32) NOT NULL,
	"bank_name" varchar(160) NOT NULL,
	"rbi_code" varchar(32),
	"bank_category" varchar(48) NOT NULL,
	"ifsc_prefix" varchar(8),
	"headquarters_city" varchar(80),
	"priority_rank" integer DEFAULT 100 NOT NULL,
	"relationship_manager_name" varchar(120),
	"relationship_manager_phone" varchar(24),
	"relationship_manager_email" varchar(160),
	"portal_url" text,
	"is_preferred" boolean DEFAULT false NOT NULL,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "lender_branch_mappings" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"lender_product_id" uuid NOT NULL,
	"dealer_branch_id" uuid NOT NULL,
	"lender_branch_code" varchar(48) NOT NULL,
	"lender_branch_name" varchar(160) NOT NULL,
	"lender_ifsc_code" varchar(16),
	"city" varchar(80),
	"state" varchar(80),
	"contact_name" varchar(120),
	"contact_phone" varchar(24),
	"contact_email" varchar(160),
	"tat_hours" integer,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "lender_commission_slabs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"lender_product_id" uuid NOT NULL,
	"slab_code" varchar(48) NOT NULL,
	"vehicle_category" varchar(48),
	"customer_segment" varchar(48),
	"finance_amount_from" numeric(14, 2) NOT NULL,
	"finance_amount_to" numeric(14, 2),
	"tenure_from_months" integer,
	"tenure_to_months" integer,
	"commission_type" varchar(24) NOT NULL,
	"commission_rate" numeric(7, 4),
	"flat_amount" numeric(14, 2),
	"payout_frequency" varchar(24) DEFAULT 'monthly' NOT NULL,
	"effective_from" date NOT NULL,
	"effective_to" date,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "lender_products" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"lender_type" varchar(24) NOT NULL,
	"bank_id" uuid,
	"nbfc_id" uuid,
	"product_code" varchar(48) NOT NULL,
	"product_name" varchar(160) NOT NULL,
	"vehicle_category" varchar(48) NOT NULL,
	"customer_segment" varchar(48) NOT NULL,
	"borrower_profile" varchar(64),
	"min_loan_amount" numeric(14, 2) NOT NULL,
	"max_loan_amount" numeric(14, 2) NOT NULL,
	"min_tenure_months" integer NOT NULL,
	"max_tenure_months" integer NOT NULL,
	"base_interest_rate" numeric(5, 2) NOT NULL,
	"max_ltv_percent" numeric(5, 2) NOT NULL,
	"processing_fee_percent" numeric(5, 2),
	"foreclosure_charge_percent" numeric(5, 2),
	"subvention_eligible" boolean DEFAULT false NOT NULL,
	"effective_from" date NOT NULL,
	"effective_to" date,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "nbfcs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"nbfc_code" varchar(32) NOT NULL,
	"nbfc_name" varchar(160) NOT NULL,
	"cin" varchar(32),
	"rbi_registration_number" varchar(64),
	"headquarters_city" varchar(80),
	"focus_segments" text,
	"priority_rank" integer DEFAULT 100 NOT NULL,
	"relationship_manager_name" varchar(120),
	"relationship_manager_phone" varchar(24),
	"relationship_manager_email" varchar(160),
	"portal_url" text,
	"is_preferred" boolean DEFAULT false NOT NULL,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "cibil_checks" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"loan_application_id" uuid NOT NULL,
	"loan_applicant_id" uuid NOT NULL,
	"bureau_reference_number" varchar(96) NOT NULL,
	"bureau_name" varchar(48) DEFAULT 'cibil' NOT NULL,
	"score" integer,
	"score_band" varchar(24),
	"enquiry_purpose" varchar(64) DEFAULT 'auto_loan' NOT NULL,
	"report_url" text,
	"checked_at" timestamp with time zone NOT NULL,
	"consent_captured_at" timestamp with time zone,
	"consent_reference" varchar(96),
	"result" varchar(32) NOT NULL,
	"status" varchar(32) DEFAULT 'completed' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "loan_applicants" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"loan_application_id" uuid NOT NULL,
	"applicant_type" varchar(32) NOT NULL,
	"customer_id" uuid,
	"full_name" varchar(160) NOT NULL,
	"mobile_number" varchar(24) NOT NULL,
	"email" varchar(160),
	"pan_number" varchar(16) NOT NULL,
	"aadhaar_last4" varchar(4),
	"date_of_birth" date,
	"employment_type" varchar(48),
	"employer_name" varchar(160),
	"monthly_income" numeric(14, 2),
	"existing_emi_amount" numeric(14, 2),
	"address_line1" text,
	"city" varchar(80),
	"state" varchar(80),
	"pincode" varchar(12),
	"kyc_status" varchar(32) DEFAULT 'pending' NOT NULL,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "loan_applications" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"application_number" varchar(64) NOT NULL,
	"sales_booking_id" uuid,
	"customer_id" uuid NOT NULL,
	"vehicle_id" uuid,
	"variant_id" uuid,
	"lender_product_id" uuid,
	"application_date" date NOT NULL,
	"loan_purpose" varchar(48) DEFAULT 'vehicle_purchase' NOT NULL,
	"on_road_price" numeric(14, 2) NOT NULL,
	"down_payment_amount" numeric(14, 2) NOT NULL,
	"requested_loan_amount" numeric(14, 2) NOT NULL,
	"requested_tenure_months" integer NOT NULL,
	"requested_interest_rate" numeric(5, 2),
	"source_channel" varchar(48),
	"assigned_to" uuid,
	"priority" varchar(24) DEFAULT 'normal' NOT NULL,
	"status" varchar(32) DEFAULT 'draft' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "loan_approvals" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"loan_application_id" uuid NOT NULL,
	"lender_product_id" uuid,
	"approval_reference_number" varchar(96) NOT NULL,
	"approved_loan_amount" numeric(14, 2) NOT NULL,
	"approved_tenure_months" integer NOT NULL,
	"approved_interest_rate" numeric(5, 2) NOT NULL,
	"approved_ltv_percent" numeric(5, 2),
	"processing_fee_amount" numeric(14, 2),
	"conditions" text,
	"approved_by" uuid,
	"approved_at" timestamp with time zone,
	"valid_until" date,
	"status" varchar(32) DEFAULT 'approved' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "loan_commissions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"loan_application_id" uuid NOT NULL,
	"loan_disbursement_id" uuid,
	"lender_commission_slab_id" uuid,
	"commission_number" varchar(96) NOT NULL,
	"finance_amount" numeric(14, 2) NOT NULL,
	"commission_rate" numeric(7, 4),
	"commission_amount" numeric(14, 2) NOT NULL,
	"gst_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"tds_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"net_receivable_amount" numeric(14, 2) NOT NULL,
	"invoice_id" uuid,
	"payout_due_date" date,
	"payout_received_at" timestamp with time zone,
	"utr_number" varchar(96),
	"status" varchar(32) DEFAULT 'accrued' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "loan_disbursements" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"loan_application_id" uuid NOT NULL,
	"loan_sanction_id" uuid NOT NULL,
	"disbursement_number" varchar(96) NOT NULL,
	"disbursement_date" date NOT NULL,
	"gross_disbursement_amount" numeric(14, 2) NOT NULL,
	"deductions_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"net_disbursement_amount" numeric(14, 2) NOT NULL,
	"utr_number" varchar(96),
	"beneficiary_name" varchar(160),
	"beneficiary_bank_account" varchar(48),
	"beneficiary_ifsc" varchar(16),
	"disbursed_to" varchar(48) NOT NULL,
	"status" varchar(32) DEFAULT 'initiated' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "loan_documents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"loan_application_id" uuid NOT NULL,
	"loan_applicant_id" uuid,
	"document_type" varchar(64) NOT NULL,
	"document_number" varchar(80),
	"file_name" varchar(240) NOT NULL,
	"file_url" text NOT NULL,
	"mime_type" varchar(96),
	"file_size_bytes" integer,
	"verification_status" varchar(32) DEFAULT 'pending' NOT NULL,
	"verified_by" uuid,
	"verified_at" timestamp with time zone,
	"rejection_reason" text,
	"status" varchar(32) DEFAULT 'uploaded' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "loan_emis" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"loan_application_id" uuid NOT NULL,
	"loan_sanction_id" uuid NOT NULL,
	"installment_number" integer NOT NULL,
	"due_date" date NOT NULL,
	"principal_amount" numeric(14, 2) NOT NULL,
	"interest_amount" numeric(14, 2) NOT NULL,
	"emi_amount" numeric(14, 2) NOT NULL,
	"paid_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"paid_at" timestamp with time zone,
	"payment_reference" varchar(96),
	"status" varchar(32) DEFAULT 'scheduled' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "loan_sanctions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"loan_application_id" uuid NOT NULL,
	"loan_approval_id" uuid NOT NULL,
	"sanction_number" varchar(96) NOT NULL,
	"sanction_date" date NOT NULL,
	"sanctioned_amount" numeric(14, 2) NOT NULL,
	"margin_money_amount" numeric(14, 2),
	"repayment_mode" varchar(48) NOT NULL,
	"emi_amount" numeric(14, 2) NOT NULL,
	"first_emi_date" date,
	"last_emi_date" date,
	"sanction_letter_url" text,
	"status" varchar(32) DEFAULT 'sanctioned' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "loan_settlements" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"loan_application_id" uuid NOT NULL,
	"loan_sanction_id" uuid NOT NULL,
	"settlement_number" varchar(96) NOT NULL,
	"settlement_type" varchar(48) NOT NULL,
	"settlement_date" date NOT NULL,
	"outstanding_principal" numeric(14, 2) NOT NULL,
	"foreclosure_charges" numeric(14, 2) DEFAULT '0' NOT NULL,
	"waiver_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"final_settlement_amount" numeric(14, 2) NOT NULL,
	"noc_received" boolean DEFAULT false NOT NULL,
	"noc_received_at" timestamp with time zone,
	"status" varchar(32) DEFAULT 'pending' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "loan_status_history" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"loan_application_id" uuid NOT NULL,
	"from_status" varchar(32),
	"to_status" varchar(32) NOT NULL,
	"changed_by" uuid,
	"changed_at" timestamp with time zone DEFAULT now() NOT NULL,
	"reason_code" varchar(64),
	"remarks" text,
	"status" varchar(32) DEFAULT 'recorded' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "bank_reconciliation_lines" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"bank_reconciliation_id" uuid NOT NULL,
	"line_number" integer NOT NULL,
	"transaction_date" date NOT NULL,
	"value_date" date,
	"description" text NOT NULL,
	"bank_reference" varchar(160),
	"debit_amount" numeric(16, 2) DEFAULT '0' NOT NULL,
	"credit_amount" numeric(16, 2) DEFAULT '0' NOT NULL,
	"running_balance" numeric(16, 2),
	"matched_reference_type" varchar(60),
	"matched_reference_id" uuid,
	"matched_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'unmatched' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "bank_reconciliations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"reconciliation_number" varchar(80) NOT NULL,
	"bank_account_id" uuid NOT NULL,
	"statement_number" varchar(120),
	"statement_start_date" date NOT NULL,
	"statement_end_date" date NOT NULL,
	"opening_balance" numeric(16, 2) NOT NULL,
	"closing_balance" numeric(16, 2) NOT NULL,
	"matched_amount" numeric(16, 2) DEFAULT '0' NOT NULL,
	"unmatched_amount" numeric(16, 2) DEFAULT '0' NOT NULL,
	"imported_at" timestamp with time zone DEFAULT now() NOT NULL,
	"reconciled_by" uuid,
	"reconciled_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'imported' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "chargebacks" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"chargeback_number" varchar(80) NOT NULL,
	"payment_gateway_transaction_id" uuid,
	"provider_dispute_id" varchar(160),
	"customer_id" uuid,
	"reason_code" varchar(80) NOT NULL,
	"disputed_amount" numeric(14, 2) NOT NULL,
	"fee_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"received_at" timestamp with time zone NOT NULL,
	"response_due_at" timestamp with time zone,
	"evidence_submitted_at" timestamp with time zone,
	"resolved_at" timestamp with time zone,
	"outcome" varchar(40),
	"status" varchar(40) DEFAULT 'open' NOT NULL,
	"evidence" jsonb DEFAULT '{}'::jsonb NOT NULL
);
--> statement-breakpoint
CREATE TABLE "payment_gateway_transactions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"transaction_number" varchar(80) NOT NULL,
	"payment_link_id" uuid,
	"provider" varchar(60) NOT NULL,
	"provider_payment_id" varchar(160) NOT NULL,
	"provider_order_id" varchar(160),
	"customer_id" uuid,
	"amount" numeric(14, 2) NOT NULL,
	"fee_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"tax_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"net_amount" numeric(14, 2) NOT NULL,
	"payment_method" varchar(60),
	"bank_reference" varchar(120),
	"captured_at" timestamp with time zone,
	"settled_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'authorized' NOT NULL,
	"gateway_payload" jsonb DEFAULT '{}'::jsonb NOT NULL
);
--> statement-breakpoint
CREATE TABLE "payment_links" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"link_number" varchar(80) NOT NULL,
	"provider" varchar(60) NOT NULL,
	"gateway_account_id" uuid,
	"customer_id" uuid,
	"reference_type" varchar(60) NOT NULL,
	"reference_id" uuid NOT NULL,
	"amount" numeric(14, 2) NOT NULL,
	"currency" varchar(3) DEFAULT 'INR' NOT NULL,
	"description" text,
	"short_url" text,
	"provider_link_id" varchar(160),
	"expires_at" timestamp with time zone,
	"paid_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'created' NOT NULL,
	"link_metadata" jsonb DEFAULT '{}'::jsonb NOT NULL
);
--> statement-breakpoint
CREATE TABLE "refunds" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"refund_number" varchar(80) NOT NULL,
	"payment_gateway_transaction_id" uuid,
	"provider_refund_id" varchar(160),
	"customer_id" uuid,
	"reference_type" varchar(60),
	"reference_id" uuid,
	"refund_reason" varchar(120) NOT NULL,
	"requested_amount" numeric(14, 2) NOT NULL,
	"approved_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"processed_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"requested_by" uuid,
	"approved_by" uuid,
	"processed_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'requested' NOT NULL,
	"notes" text
);
--> statement-breakpoint
CREATE TABLE "abac_attributes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"code" varchar(120) NOT NULL,
	"name" varchar(180) NOT NULL,
	"attribute_type" varchar(60) NOT NULL,
	"source_type" varchar(60) NOT NULL,
	"source_path" varchar(240) NOT NULL,
	"data_type" varchar(40) NOT NULL,
	"is_sensitive" boolean DEFAULT false NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "abac_policies" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"code" varchar(120) NOT NULL,
	"name" varchar(180) NOT NULL,
	"domain" varchar(80) NOT NULL,
	"resource_type" varchar(100) NOT NULL,
	"action" varchar(80) NOT NULL,
	"effect" varchar(20) DEFAULT 'allow' NOT NULL,
	"priority" integer DEFAULT 100 NOT NULL,
	"expression" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"status" varchar(40) DEFAULT 'draft' NOT NULL,
	"published_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "abac_policy_bindings" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"policy_id" uuid NOT NULL,
	"principal_type" varchar(60) NOT NULL,
	"principal_id" uuid,
	"scope_type" varchar(60) DEFAULT 'tenant' NOT NULL,
	"scope_id" uuid,
	"condition" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"starts_at" timestamp with time zone,
	"ends_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "resource_attributes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"resource_type" varchar(100) NOT NULL,
	"resource_id" uuid NOT NULL,
	"attribute_code" varchar(120) NOT NULL,
	"attribute_value" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"source" varchar(80) DEFAULT 'system' NOT NULL,
	"captured_at" timestamp with time zone DEFAULT now() NOT NULL,
	"expires_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "activity_timeline" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"entity_type" varchar(120) NOT NULL,
	"entity_id" uuid NOT NULL,
	"actor_user_id" uuid,
	"activity_type" varchar(120) NOT NULL,
	"title" varchar(240) NOT NULL,
	"description" varchar(1000),
	"importance" varchar(40) DEFAULT 'normal' NOT NULL,
	"occurred_at" timestamp with time zone DEFAULT now() NOT NULL,
	"payload" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"visibility" varchar(40) DEFAULT 'internal' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "attachments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"entity_type" varchar(120) NOT NULL,
	"entity_id" uuid NOT NULL,
	"storage_object_id" uuid NOT NULL,
	"file_name" varchar(240) NOT NULL,
	"mime_type" varchar(120) NOT NULL,
	"attachment_type" varchar(80) DEFAULT 'general' NOT NULL,
	"uploaded_by_user_id" uuid,
	"caption" varchar(500),
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "comment_mentions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"comment_id" uuid NOT NULL,
	"mentioned_user_id" uuid NOT NULL,
	"mentioned_by_user_id" uuid NOT NULL,
	"notification_id" uuid,
	"read_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'unread' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "comments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"entity_type" varchar(120) NOT NULL,
	"entity_id" uuid NOT NULL,
	"author_user_id" uuid NOT NULL,
	"parent_comment_id" uuid,
	"body" varchar(5000) NOT NULL,
	"body_format" varchar(40) DEFAULT 'plain' NOT NULL,
	"visibility" varchar(40) DEFAULT 'internal' NOT NULL,
	"is_pinned" boolean DEFAULT false NOT NULL,
	"resolved_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "entity_tags" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"tag_id" uuid NOT NULL,
	"entity_type" varchar(120) NOT NULL,
	"entity_id" uuid NOT NULL,
	"applied_by_user_id" uuid,
	"applied_at" timestamp with time zone DEFAULT now() NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "tags" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"code" varchar(120) NOT NULL,
	"name" varchar(160) NOT NULL,
	"color" varchar(20),
	"domain" varchar(80),
	"description" varchar(500),
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "api_idempotency_keys" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"idempotency_key_hash" varchar(255) NOT NULL,
	"api_key_id" uuid,
	"user_id" uuid,
	"method" varchar(12) NOT NULL,
	"route" varchar(300) NOT NULL,
	"request_hash" varchar(128) NOT NULL,
	"response_status" integer,
	"response_body" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"status" varchar(40) DEFAULT 'processing' NOT NULL,
	"expires_at" timestamp with time zone NOT NULL
);
--> statement-breakpoint
CREATE TABLE "api_keys" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"key_prefix" varchar(40) NOT NULL,
	"key_hash" varchar(255) NOT NULL,
	"name" varchar(180) NOT NULL,
	"owner_user_id" uuid,
	"integration_name" varchar(160),
	"scopes" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"last_used_at" timestamp with time zone,
	"expires_at" timestamp with time zone,
	"revoked_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "api_rate_limits" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"principal_type" varchar(60) NOT NULL,
	"principal_id" uuid,
	"route_pattern" varchar(240) NOT NULL,
	"limit_per_minute" integer NOT NULL,
	"burst_limit" integer NOT NULL,
	"window_seconds" integer DEFAULT 60 NOT NULL,
	"enforcement_mode" varchar(40) DEFAULT 'block' NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "api_request_logs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"request_id" uuid DEFAULT gen_random_uuid() NOT NULL,
	"api_key_id" uuid,
	"user_id" uuid,
	"method" varchar(12) NOT NULL,
	"route" varchar(300) NOT NULL,
	"status_code" integer NOT NULL,
	"duration_ms" integer NOT NULL,
	"ip_address" varchar(45),
	"user_agent" varchar(500),
	"request_body_hash" varchar(128),
	"response_body_hash" varchar(128),
	"error_code" varchar(120),
	"occurred_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "audit_log_changes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"audit_log_id" uuid NOT NULL,
	"field_path" varchar(240) NOT NULL,
	"field_label" varchar(180),
	"old_value" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"new_value" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"change_type" varchar(40) DEFAULT 'updated' NOT NULL,
	"sensitivity" varchar(40) DEFAULT 'normal' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "audit_logs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"actor_user_id" uuid,
	"action" varchar(120) NOT NULL,
	"entity_type" varchar(120) NOT NULL,
	"entity_id" uuid,
	"entity_business_key" varchar(180),
	"source" varchar(80) DEFAULT 'application' NOT NULL,
	"ip_address" varchar(45),
	"user_agent" varchar(500),
	"correlation_id" uuid,
	"outcome" varchar(40) DEFAULT 'success' NOT NULL,
	"occurred_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "data_access_logs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"actor_user_id" uuid,
	"entity_type" varchar(120) NOT NULL,
	"entity_id" uuid,
	"access_type" varchar(60) NOT NULL,
	"purpose" varchar(160),
	"lawful_basis" varchar(120),
	"fields_accessed" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"ip_address" varchar(45),
	"occurred_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "security_events" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"actor_user_id" uuid,
	"event_type" varchar(120) NOT NULL,
	"severity" varchar(40) DEFAULT 'medium' NOT NULL,
	"source" varchar(80) DEFAULT 'application' NOT NULL,
	"ip_address" varchar(45),
	"user_agent" varchar(500),
	"risk_score" varchar(20) DEFAULT '0' NOT NULL,
	"details" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"status" varchar(40) DEFAULT 'open' NOT NULL,
	"occurred_at" timestamp with time zone DEFAULT now() NOT NULL,
	"resolved_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "branch_configs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"branch_ref_id" uuid NOT NULL,
	"category" varchar(80) NOT NULL,
	"key" varchar(160) NOT NULL,
	"value" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"value_type" varchar(40) DEFAULT 'json' NOT NULL,
	"source" varchar(80) DEFAULT 'branch_admin' NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL,
	"effective_from" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "config_history" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"config_scope" varchar(60) NOT NULL,
	"config_record_id" uuid NOT NULL,
	"category" varchar(80) NOT NULL,
	"key" varchar(160) NOT NULL,
	"old_value" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"new_value" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"change_reason" varchar(500),
	"changed_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "system_configs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"category" varchar(80) NOT NULL,
	"key" varchar(160) NOT NULL,
	"value" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"value_type" varchar(40) DEFAULT 'json' NOT NULL,
	"description" varchar(500),
	"is_secret" boolean DEFAULT false NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL,
	"effective_from" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "tenant_configs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"category" varchar(80) NOT NULL,
	"key" varchar(160) NOT NULL,
	"value" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"value_type" varchar(40) DEFAULT 'json' NOT NULL,
	"source" varchar(80) DEFAULT 'admin' NOT NULL,
	"is_locked" boolean DEFAULT false NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL,
	"effective_from" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "document_folders" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"parent_folder_id" uuid,
	"name" varchar(180) NOT NULL,
	"path" varchar(1000) NOT NULL,
	"owner_user_id" uuid,
	"entity_type" varchar(120),
	"entity_id" uuid,
	"visibility" varchar(40) DEFAULT 'internal' NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "document_ocr_results" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"document_version_id" uuid NOT NULL,
	"provider" varchar(80) NOT NULL,
	"extraction_status" varchar(40) DEFAULT 'queued' NOT NULL,
	"confidence_score" integer,
	"extracted_text" varchar(20000),
	"extracted_fields" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"validation_errors" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"processed_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "document_shares" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"document_id" uuid NOT NULL,
	"shared_with_type" varchar(60) NOT NULL,
	"shared_with_id" uuid,
	"access_level" varchar(40) DEFAULT 'read' NOT NULL,
	"share_token_hash" varchar(255),
	"expires_at" timestamp with time zone,
	"last_accessed_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "document_signatures" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"document_id" uuid NOT NULL,
	"document_version_id" uuid NOT NULL,
	"signer_user_id" uuid,
	"signer_name" varchar(180) NOT NULL,
	"signer_email" varchar(240),
	"provider" varchar(80) NOT NULL,
	"provider_envelope_id" varchar(180),
	"signature_status" varchar(40) DEFAULT 'pending' NOT NULL,
	"requested_at" timestamp with time zone DEFAULT now() NOT NULL,
	"signed_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "document_types" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"code" varchar(120) NOT NULL,
	"name" varchar(180) NOT NULL,
	"domain" varchar(80) NOT NULL,
	"entity_type" varchar(120),
	"retention_policy" varchar(120),
	"required_for_stages" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"allowed_mime_types" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"max_size_mb" integer DEFAULT 25 NOT NULL,
	"requires_signature" boolean DEFAULT false NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "document_versions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"document_id" uuid NOT NULL,
	"version_number" integer NOT NULL,
	"storage_object_id" uuid NOT NULL,
	"file_name" varchar(240) NOT NULL,
	"mime_type" varchar(120) NOT NULL,
	"size_bytes" integer NOT NULL,
	"checksum_sha256" varchar(64) NOT NULL,
	"uploaded_by_user_id" uuid,
	"uploaded_at" timestamp with time zone DEFAULT now() NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "documents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"document_type_id" uuid NOT NULL,
	"folder_id" uuid,
	"entity_type" varchar(120) NOT NULL,
	"entity_id" uuid NOT NULL,
	"title" varchar(240) NOT NULL,
	"document_number" varchar(120),
	"issuer_name" varchar(180),
	"issue_date" timestamp with time zone,
	"expiry_date" timestamp with time zone,
	"current_version_id" uuid,
	"verification_status" varchar(40) DEFAULT 'pending' NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "domain_events" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"event_id" uuid DEFAULT gen_random_uuid() NOT NULL,
	"aggregate_type" varchar(120) NOT NULL,
	"aggregate_id" uuid NOT NULL,
	"event_type" varchar(160) NOT NULL,
	"event_version" integer DEFAULT 1 NOT NULL,
	"sequence_number" bigint NOT NULL,
	"payload" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"headers" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"correlation_id" uuid,
	"causation_id" uuid,
	"occurred_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "event_dead_letters" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"source_table" varchar(80) NOT NULL,
	"source_record_id" uuid NOT NULL,
	"topic" varchar(160) NOT NULL,
	"event_type" varchar(160) NOT NULL,
	"payload" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"failure_reason" varchar(1000) NOT NULL,
	"attempts" integer DEFAULT 0 NOT NULL,
	"status" varchar(40) DEFAULT 'open' NOT NULL,
	"replayed_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "event_inbox" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"message_id" varchar(180) NOT NULL,
	"source" varchar(120) NOT NULL,
	"topic" varchar(160) NOT NULL,
	"event_type" varchar(160) NOT NULL,
	"payload_hash" varchar(128) NOT NULL,
	"status" varchar(40) DEFAULT 'received' NOT NULL,
	"processed_at" timestamp with time zone,
	"failed_at" timestamp with time zone,
	"error_message" varchar(1000)
);
--> statement-breakpoint
CREATE TABLE "event_outbox" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"domain_event_id" uuid NOT NULL,
	"topic" varchar(160) NOT NULL,
	"partition_key" varchar(160),
	"payload" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"headers" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"status" varchar(40) DEFAULT 'pending' NOT NULL,
	"attempts" integer DEFAULT 0 NOT NULL,
	"next_attempt_at" timestamp with time zone,
	"published_at" timestamp with time zone,
	"error_message" varchar(1000)
);
--> statement-breakpoint
CREATE TABLE "event_subscriptions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"code" varchar(120) NOT NULL,
	"name" varchar(180) NOT NULL,
	"event_pattern" varchar(240) NOT NULL,
	"destination_type" varchar(80) NOT NULL,
	"destination_config" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"filter_expression" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"retry_policy" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "feature_flag_evaluations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"feature_flag_id" uuid NOT NULL,
	"flag_key" varchar(160) NOT NULL,
	"subject_type" varchar(60) NOT NULL,
	"subject_id" uuid,
	"evaluated_value" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"matched_rule" varchar(160),
	"evaluation_context" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"evaluated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "feature_flag_overrides" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"feature_flag_id" uuid NOT NULL,
	"scope_type" varchar(60) NOT NULL,
	"scope_id" uuid,
	"override_value" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"reason" varchar(500),
	"priority" integer DEFAULT 100 NOT NULL,
	"starts_at" timestamp with time zone,
	"ends_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "feature_flags" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"key" varchar(160) NOT NULL,
	"name" varchar(180) NOT NULL,
	"description" varchar(500),
	"domain" varchar(80) NOT NULL,
	"flag_type" varchar(40) DEFAULT 'boolean' NOT NULL,
	"default_value" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"rollout_strategy" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL,
	"starts_at" timestamp with time zone,
	"ends_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "login_attempts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"user_id" uuid,
	"identifier" varchar(240) NOT NULL,
	"ip_address" varchar(45),
	"user_agent" varchar(500),
	"auth_method" varchar(60) DEFAULT 'password' NOT NULL,
	"outcome" varchar(40) NOT NULL,
	"failure_reason" varchar(160),
	"attempted_at" timestamp with time zone DEFAULT now() NOT NULL,
	"risk_score" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "mfa_factors" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"user_id" uuid NOT NULL,
	"factor_type" varchar(60) NOT NULL,
	"secret_hash" varchar(255),
	"phone" varchar(30),
	"email" varchar(240),
	"is_primary" boolean DEFAULT false NOT NULL,
	"verified_at" timestamp with time zone,
	"last_used_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'pending' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "password_history" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"user_id" uuid NOT NULL,
	"password_hash" varchar(255) NOT NULL,
	"password_algorithm" varchar(60) NOT NULL,
	"changed_reason" varchar(80) DEFAULT 'user_change' NOT NULL,
	"changed_ip_address" varchar(45),
	"expires_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "sso_connections" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"provider" varchar(80) NOT NULL,
	"provider_tenant_id" varchar(180),
	"name" varchar(160) NOT NULL,
	"issuer_url" varchar(500),
	"client_id" varchar(240),
	"certificate_fingerprint" varchar(160),
	"attribute_mapping" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "user_devices" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"user_id" uuid NOT NULL,
	"device_fingerprint" varchar(180) NOT NULL,
	"device_name" varchar(160),
	"platform" varchar(60) NOT NULL,
	"app_version" varchar(40),
	"push_enabled" boolean DEFAULT false NOT NULL,
	"trusted_at" timestamp with time zone,
	"last_seen_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "user_profiles" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"user_id" uuid NOT NULL,
	"first_name" varchar(100) NOT NULL,
	"middle_name" varchar(100),
	"last_name" varchar(100),
	"preferred_name" varchar(120),
	"date_of_birth" date,
	"gender" varchar(30),
	"designation" varchar(140),
	"joining_date" date,
	"aadhaar_last4" varchar(4),
	"emergency_contact" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"profile_photo_object_id" uuid
);
--> statement-breakpoint
CREATE TABLE "user_sessions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"user_id" uuid NOT NULL,
	"session_token_hash" varchar(255) NOT NULL,
	"refresh_token_hash" varchar(255),
	"ip_address" varchar(45),
	"user_agent" varchar(500),
	"device_id" uuid,
	"auth_method" varchar(60) DEFAULT 'password' NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL,
	"issued_at" timestamp with time zone DEFAULT now() NOT NULL,
	"expires_at" timestamp with time zone NOT NULL,
	"revoked_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"employee_code" varchar(60),
	"email" varchar(240) NOT NULL,
	"phone" varchar(30),
	"username" varchar(120),
	"display_name" varchar(160) NOT NULL,
	"password_hash" varchar(255),
	"password_algorithm" varchar(60),
	"status" varchar(40) DEFAULT 'invited' NOT NULL,
	"user_type" varchar(60) DEFAULT 'employee' NOT NULL,
	"primary_branch_id" uuid,
	"manager_user_id" uuid,
	"last_login_at" timestamp with time zone,
	"locked_until" timestamp with time zone,
	"email_verified_at" timestamp with time zone,
	"phone_verified_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "google_ad_accounts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"account_code" varchar(80) NOT NULL,
	"customer_id" varchar(40) NOT NULL,
	"manager_customer_id" varchar(40),
	"account_name" varchar(180) NOT NULL,
	"currency" varchar(3) DEFAULT 'INR' NOT NULL,
	"timezone_name" varchar(80) DEFAULT 'Asia/Kolkata' NOT NULL,
	"developer_token_ref" varchar(160) NOT NULL,
	"refresh_token_ref" varchar(160) NOT NULL,
	"conversion_customer_id" varchar(40),
	"last_synced_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "meta_ad_accounts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"account_code" varchar(80) NOT NULL,
	"meta_business_id" varchar(120) NOT NULL,
	"ad_account_id" varchar(120) NOT NULL,
	"account_name" varchar(180) NOT NULL,
	"currency" varchar(3) DEFAULT 'INR' NOT NULL,
	"timezone_name" varchar(80) DEFAULT 'Asia/Kolkata' NOT NULL,
	"access_token_ref" varchar(160) NOT NULL,
	"pixel_id" varchar(120),
	"lead_webhook_subscribed" boolean DEFAULT false NOT NULL,
	"last_synced_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "oem_integrations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"integration_code" varchar(80) NOT NULL,
	"oem_brand_id" uuid NOT NULL,
	"channel_id" uuid,
	"provider" varchar(80) NOT NULL,
	"integration_type" varchar(60) NOT NULL,
	"endpoint_url" text NOT NULL,
	"auth_mode" varchar(40) NOT NULL,
	"credential_ref" varchar(160) NOT NULL,
	"api_version" varchar(40),
	"dealer_code" varchar(80),
	"sync_mode" varchar(40) DEFAULT 'scheduled' NOT NULL,
	"last_synced_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'active' NOT NULL,
	"configuration" jsonb DEFAULT '{}'::jsonb NOT NULL
);
--> statement-breakpoint
CREATE TABLE "telephony_trunks" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"trunk_code" varchar(80) NOT NULL,
	"provider" varchar(80) NOT NULL,
	"trunk_type" varchar(40) NOT NULL,
	"pilot_number" varchar(30) NOT NULL,
	"caller_id_number" varchar(30),
	"sip_domain" varchar(180),
	"auth_user" varchar(120),
	"auth_secret_ref" varchar(160),
	"recording_enabled" boolean DEFAULT true NOT NULL,
	"concurrent_call_limit" integer DEFAULT 10 NOT NULL,
	"failover_trunk_id" uuid,
	"status" varchar(40) DEFAULT 'active' NOT NULL,
	"routing_rules" jsonb DEFAULT '{}'::jsonb NOT NULL
);
--> statement-breakpoint
CREATE TABLE "webhook_deliveries" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"endpoint_id" uuid NOT NULL,
	"delivery_number" varchar(80) NOT NULL,
	"event_type" varchar(120) NOT NULL,
	"aggregate_type" varchar(80),
	"aggregate_id" uuid,
	"payload_hash" varchar(128) NOT NULL,
	"response_status_code" integer,
	"response_body" text,
	"attempt_count" integer DEFAULT 0 NOT NULL,
	"next_retry_at" timestamp with time zone,
	"delivered_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'pending' NOT NULL,
	"request_headers" jsonb DEFAULT '{}'::jsonb NOT NULL
);
--> statement-breakpoint
CREATE TABLE "webhook_endpoints" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"endpoint_code" varchar(80) NOT NULL,
	"owner_module" varchar(60) NOT NULL,
	"provider" varchar(80) NOT NULL,
	"event_type" varchar(120) NOT NULL,
	"url" text NOT NULL,
	"secret_ref" varchar(160) NOT NULL,
	"signing_algorithm" varchar(40) DEFAULT 'hmac-sha256' NOT NULL,
	"retry_policy" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"timeout_seconds" integer DEFAULT 10 NOT NULL,
	"is_internal" boolean DEFAULT false NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "whatsapp_accounts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"account_code" varchar(80) NOT NULL,
	"provider" varchar(60) DEFAULT 'meta' NOT NULL,
	"business_account_id" varchar(120) NOT NULL,
	"phone_number_id" varchar(120) NOT NULL,
	"display_phone_number" varchar(30) NOT NULL,
	"display_name" varchar(120) NOT NULL,
	"quality_rating" varchar(40),
	"messaging_limit_tier" varchar(60),
	"webhook_verify_token_ref" varchar(160),
	"access_token_ref" varchar(160) NOT NULL,
	"default_language" varchar(20) DEFAULT 'en-IN' NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "locales" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"code" varchar(20) NOT NULL,
	"language_code" varchar(10) NOT NULL,
	"country_code" varchar(2) DEFAULT 'IN' NOT NULL,
	"display_name" varchar(120) NOT NULL,
	"native_name" varchar(120) NOT NULL,
	"text_direction" varchar(10) DEFAULT 'ltr' NOT NULL,
	"number_format" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"date_format" varchar(40) DEFAULT 'dd/MM/yyyy' NOT NULL,
	"currency_code" varchar(3) DEFAULT 'INR' NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "tenant_locale_settings" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"locale_id" uuid NOT NULL,
	"branch_ref_id" uuid,
	"is_default" boolean DEFAULT false NOT NULL,
	"enabled_for_customers" boolean DEFAULT true NOT NULL,
	"enabled_for_employees" boolean DEFAULT true NOT NULL,
	"fallback_locale_id" uuid,
	"effective_from" timestamp with time zone,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "translations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"locale_id" uuid NOT NULL,
	"locale_code" varchar(20) NOT NULL,
	"namespace" varchar(120) NOT NULL,
	"key" varchar(240) NOT NULL,
	"value" varchar(5000) NOT NULL,
	"interpolation_schema" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"source" varchar(80) DEFAULT 'product' NOT NULL,
	"reviewed_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'draft' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "notification_channels" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"code" varchar(120) NOT NULL,
	"name" varchar(180) NOT NULL,
	"channel_type" varchar(60) NOT NULL,
	"provider" varchar(80) NOT NULL,
	"sender_identity" varchar(240),
	"config" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"rate_limit_per_minute" integer,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "notification_deliveries" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"notification_id" uuid NOT NULL,
	"channel_id" uuid,
	"provider_message_id" varchar(180),
	"delivery_status" varchar(40) DEFAULT 'pending' NOT NULL,
	"attempt_number" integer DEFAULT 1 NOT NULL,
	"provider_response" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"error_code" varchar(80),
	"error_message" varchar(1000),
	"attempted_at" timestamp with time zone DEFAULT now() NOT NULL,
	"delivered_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "notification_preferences" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"user_id" uuid NOT NULL,
	"notification_type" varchar(120) NOT NULL,
	"channel_type" varchar(60) NOT NULL,
	"enabled" boolean DEFAULT true NOT NULL,
	"quiet_hours" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"locale" varchar(20) DEFAULT 'en-IN' NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "notification_templates" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"code" varchar(120) NOT NULL,
	"name" varchar(180) NOT NULL,
	"channel_type" varchar(60) NOT NULL,
	"locale" varchar(20) DEFAULT 'en-IN' NOT NULL,
	"subject_template" varchar(500),
	"body_template" varchar(5000) NOT NULL,
	"variables_schema" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"status" varchar(40) DEFAULT 'draft' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "notifications" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"template_id" uuid,
	"recipient_user_id" uuid,
	"recipient_type" varchar(60) DEFAULT 'user' NOT NULL,
	"recipient_address" varchar(240),
	"title" varchar(240) NOT NULL,
	"body" varchar(5000) NOT NULL,
	"channel_type" varchar(60) NOT NULL,
	"priority" varchar(40) DEFAULT 'normal' NOT NULL,
	"status" varchar(40) DEFAULT 'queued' NOT NULL,
	"entity_type" varchar(120),
	"entity_id" uuid,
	"scheduled_at" timestamp with time zone,
	"sent_at" timestamp with time zone,
	"read_at" timestamp with time zone,
	"payload" jsonb DEFAULT '{}'::jsonb NOT NULL
);
--> statement-breakpoint
CREATE TABLE "push_tokens" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"user_id" uuid NOT NULL,
	"device_id" uuid,
	"provider" varchar(60) NOT NULL,
	"token_hash" varchar(255) NOT NULL,
	"platform" varchar(60) NOT NULL,
	"app_version" varchar(40),
	"last_used_at" timestamp with time zone,
	"expires_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "branches" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"company_id" uuid NOT NULL,
	"region_id" uuid,
	"brand_id" uuid,
	"channel_id" uuid,
	"code" varchar(50) NOT NULL,
	"name" varchar(160) NOT NULL,
	"branch_type" varchar(60) NOT NULL,
	"dealer_code" varchar(80),
	"workshop_code" varchar(80),
	"gstin" varchar(15),
	"address" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"latitude" numeric(10, 7),
	"longitude" numeric(10, 7),
	"phone" varchar(30),
	"email" varchar(240),
	"opening_date" timestamp with time zone,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "brand_channels" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"brand_id" uuid NOT NULL,
	"code" varchar(40) NOT NULL,
	"name" varchar(120) NOT NULL,
	"channel_type" varchar(60) NOT NULL,
	"sales_format" varchar(80),
	"service_enabled" boolean DEFAULT true NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "business_units" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"code" varchar(50) NOT NULL,
	"name" varchar(160) NOT NULL,
	"business_line" varchar(80) NOT NULL,
	"company_id" uuid NOT NULL,
	"brand_id" uuid,
	"head_user_id" uuid,
	"operating_model" varchar(80) DEFAULT 'branch_led' NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "companies" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"code" varchar(40) NOT NULL,
	"legal_name" varchar(240) NOT NULL,
	"trade_name" varchar(160) NOT NULL,
	"gstin" varchar(15),
	"pan" varchar(10),
	"cin" varchar(21),
	"registered_address" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL,
	"incorporated_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "cost_centers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"code" varchar(50) NOT NULL,
	"name" varchar(160) NOT NULL,
	"company_id" uuid NOT NULL,
	"department_id" uuid,
	"accounting_code" varchar(80),
	"budget_owner_user_id" uuid,
	"annual_budget" numeric(14, 2),
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "departments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"code" varchar(50) NOT NULL,
	"name" varchar(140) NOT NULL,
	"department_type" varchar(60) NOT NULL,
	"parent_department_id" uuid,
	"head_user_id" uuid,
	"cost_center_id" uuid,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "oem_brands" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"code" varchar(40) NOT NULL,
	"name" varchar(120) NOT NULL,
	"manufacturer_name" varchar(180) NOT NULL,
	"dealer_code_prefix" varchar(30),
	"country_code" varchar(2) DEFAULT 'IN' NOT NULL,
	"support_email" varchar(240),
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "regions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"code" varchar(40) NOT NULL,
	"name" varchar(120) NOT NULL,
	"region_type" varchar(60) DEFAULT 'sales' NOT NULL,
	"parent_region_id" uuid,
	"state_codes" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"manager_user_id" uuid,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "teams" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"department_id" uuid NOT NULL,
	"code" varchar(50) NOT NULL,
	"name" varchar(140) NOT NULL,
	"team_type" varchar(60) NOT NULL,
	"lead_user_id" uuid,
	"roster_policy" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "warehouses" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"branch_ref_id" uuid NOT NULL,
	"code" varchar(50) NOT NULL,
	"name" varchar(160) NOT NULL,
	"warehouse_type" varchar(60) NOT NULL,
	"address" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"capacity_units" integer DEFAULT 0 NOT NULL,
	"manager_user_id" uuid,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "permission_scopes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"code" varchar(100) NOT NULL,
	"name" varchar(160) NOT NULL,
	"scope_type" varchar(60) NOT NULL,
	"resource_pattern" varchar(240) NOT NULL,
	"matcher" varchar(60) DEFAULT 'exact' NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "permissions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"code" varchar(160) NOT NULL,
	"name" varchar(180) NOT NULL,
	"domain" varchar(80) NOT NULL,
	"resource" varchar(100) NOT NULL,
	"action" varchar(80) NOT NULL,
	"description" varchar(500),
	"risk_level" varchar(40) DEFAULT 'normal' NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "role_permissions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"role_id" uuid NOT NULL,
	"permission_id" uuid NOT NULL,
	"effect" varchar(20) DEFAULT 'allow' NOT NULL,
	"condition" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"granted_at" timestamp with time zone DEFAULT now() NOT NULL,
	"expires_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "roles" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"code" varchar(100) NOT NULL,
	"name" varchar(160) NOT NULL,
	"description" varchar(500),
	"role_type" varchar(60) DEFAULT 'custom' NOT NULL,
	"applies_to" varchar(80) DEFAULT 'tenant' NOT NULL,
	"is_system" boolean DEFAULT false NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "user_permissions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"user_id" uuid NOT NULL,
	"permission_id" uuid NOT NULL,
	"effect" varchar(20) NOT NULL,
	"scope_type" varchar(60) DEFAULT 'tenant' NOT NULL,
	"scope_id" uuid,
	"reason" varchar(500),
	"expires_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "user_roles" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"user_id" uuid NOT NULL,
	"role_id" uuid NOT NULL,
	"scope_type" varchar(60) DEFAULT 'tenant' NOT NULL,
	"scope_id" uuid,
	"assigned_at" timestamp with time zone DEFAULT now() NOT NULL,
	"expires_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "dashboard_definitions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"code" varchar(80) NOT NULL,
	"name" varchar(180) NOT NULL,
	"description" text,
	"module_code" varchar(80) NOT NULL,
	"layout" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"default_filters" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"owner_user_id" uuid,
	"is_system" boolean DEFAULT false NOT NULL,
	"status" varchar(40) DEFAULT 'draft' NOT NULL,
	"published_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "dashboard_widgets" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"dashboard_definition_id" uuid NOT NULL,
	"widget_key" varchar(80) NOT NULL,
	"title" varchar(180) NOT NULL,
	"widget_type" varchar(60) NOT NULL,
	"data_source_type" varchar(60) DEFAULT 'report' NOT NULL,
	"report_definition_id" uuid,
	"query_definition" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"visualization_config" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"refresh_interval_seconds" integer DEFAULT 0 NOT NULL,
	"display_order" integer DEFAULT 0 NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "export_job_files" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"export_job_id" uuid NOT NULL,
	"file_name" varchar(240) NOT NULL,
	"file_url" text NOT NULL,
	"mime_type" varchar(120) NOT NULL,
	"file_size_bytes" integer,
	"checksum" varchar(160),
	"expires_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'available' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "export_jobs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"export_number" varchar(80) NOT NULL,
	"source_type" varchar(60) NOT NULL,
	"source_id" uuid,
	"requested_by" uuid NOT NULL,
	"requested_format" varchar(40) NOT NULL,
	"parameters" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"row_count" integer DEFAULT 0 NOT NULL,
	"file_url" text,
	"file_expires_at" timestamp with time zone,
	"started_at" timestamp with time zone,
	"finished_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'queued' NOT NULL,
	"error_message" text
);
--> statement-breakpoint
CREATE TABLE "report_access_grants" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"subject_type" varchar(40) NOT NULL,
	"subject_id" uuid NOT NULL,
	"resource_type" varchar(40) NOT NULL,
	"resource_id" uuid NOT NULL,
	"grant_level" varchar(40) DEFAULT 'view' NOT NULL,
	"granted_by" uuid,
	"granted_at" timestamp with time zone DEFAULT now() NOT NULL,
	"expires_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "report_definition_versions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"report_definition_id" uuid NOT NULL,
	"version_number" integer NOT NULL,
	"query_definition" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"parameter_schema" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"change_summary" text,
	"published_by" uuid,
	"published_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'draft' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "report_definitions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"code" varchar(80) NOT NULL,
	"name" varchar(180) NOT NULL,
	"description" text,
	"module_code" varchar(80) NOT NULL,
	"report_type" varchar(60) DEFAULT 'tabular' NOT NULL,
	"owner_user_id" uuid,
	"query_definition" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"parameter_schema" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"default_format" varchar(40) DEFAULT 'xlsx' NOT NULL,
	"cache_ttl_seconds" integer DEFAULT 0 NOT NULL,
	"is_system" boolean DEFAULT false NOT NULL,
	"status" varchar(40) DEFAULT 'draft' NOT NULL,
	"published_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "report_runs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"report_definition_id" uuid NOT NULL,
	"report_schedule_id" uuid,
	"run_number" varchar(80) NOT NULL,
	"requested_by" uuid,
	"parameters" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"output_format" varchar(40) DEFAULT 'xlsx' NOT NULL,
	"row_count" integer DEFAULT 0 NOT NULL,
	"started_at" timestamp with time zone DEFAULT now() NOT NULL,
	"finished_at" timestamp with time zone,
	"error_message" text,
	"status" varchar(40) DEFAULT 'queued' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "report_schedules" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"report_definition_id" uuid NOT NULL,
	"name" varchar(160) NOT NULL,
	"cron_expression" varchar(120) NOT NULL,
	"timezone" varchar(80) DEFAULT 'Asia/Kolkata' NOT NULL,
	"parameters" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"delivery_channels" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"recipients" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"next_run_at" timestamp with time zone,
	"last_run_at" timestamp with time zone,
	"paused_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "saved_filters" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"subject_type" varchar(60) NOT NULL,
	"subject_code" varchar(120) NOT NULL,
	"name" varchar(160) NOT NULL,
	"owner_user_id" uuid NOT NULL,
	"filter_definition" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"sort_definition" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"is_default" boolean DEFAULT false NOT NULL,
	"visibility" varchar(40) DEFAULT 'private' NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "scheduled_report_deliveries" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"report_schedule_id" uuid NOT NULL,
	"report_run_id" uuid,
	"channel" varchar(40) NOT NULL,
	"recipient" varchar(240) NOT NULL,
	"delivered_at" timestamp with time zone,
	"retry_count" integer DEFAULT 0 NOT NULL,
	"provider_message_id" varchar(160),
	"error_message" text,
	"status" varchar(40) DEFAULT 'queued' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "cron_definitions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"code" varchar(120) NOT NULL,
	"name" varchar(180) NOT NULL,
	"cron_expression" varchar(120) NOT NULL,
	"timezone" varchar(80) DEFAULT 'Asia/Kolkata' NOT NULL,
	"description" varchar(500),
	"business_calendar_code" varchar(80),
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "job_locks" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"lock_key" varchar(180) NOT NULL,
	"owner_id" varchar(180) NOT NULL,
	"locked_until" timestamp with time zone NOT NULL,
	"acquired_at" timestamp with time zone DEFAULT now() NOT NULL,
	"heartbeat_at" timestamp with time zone,
	"fencing_token" integer DEFAULT 1 NOT NULL,
	"status" varchar(40) DEFAULT 'held' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "job_runs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"scheduled_job_id" uuid NOT NULL,
	"run_key" varchar(180) NOT NULL,
	"status" varchar(40) DEFAULT 'queued' NOT NULL,
	"attempt_number" integer DEFAULT 1 NOT NULL,
	"started_at" timestamp with time zone,
	"finished_at" timestamp with time zone,
	"duration_ms" integer,
	"result" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"error_message" varchar(1000)
);
--> statement-breakpoint
CREATE TABLE "scheduled_jobs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"code" varchar(120) NOT NULL,
	"name" varchar(180) NOT NULL,
	"job_type" varchar(80) NOT NULL,
	"handler_name" varchar(180) NOT NULL,
	"cron_expression" varchar(120),
	"timezone" varchar(80) DEFAULT 'Asia/Kolkata' NOT NULL,
	"payload" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"retry_policy" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL,
	"next_run_at" timestamp with time zone,
	"last_run_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "search_documents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"search_index_id" uuid NOT NULL,
	"entity_type" varchar(120) NOT NULL,
	"entity_id" uuid NOT NULL,
	"title" varchar(300) NOT NULL,
	"summary" varchar(1000),
	"search_text" varchar(20000) NOT NULL,
	"keywords" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"ranking_score" integer DEFAULT 0 NOT NULL,
	"permissions_hash" varchar(128),
	"indexed_at" timestamp with time zone DEFAULT now() NOT NULL,
	"stale_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'indexed' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "search_indexes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"code" varchar(120) NOT NULL,
	"name" varchar(180) NOT NULL,
	"entity_type" varchar(120) NOT NULL,
	"language" varchar(20) DEFAULT 'english' NOT NULL,
	"indexed_fields" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"ranking_config" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"refresh_mode" varchar(40) DEFAULT 'event' NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "search_synonyms" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"search_index_id" uuid,
	"locale" varchar(20) DEFAULT 'en-IN' NOT NULL,
	"term" varchar(160) NOT NULL,
	"synonyms" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"domain" varchar(80),
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "breach_incidents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"incident_number" varchar(80) NOT NULL,
	"severity" varchar(40) NOT NULL,
	"incident_type" varchar(80) NOT NULL,
	"detected_at" timestamp with time zone NOT NULL,
	"reported_by" uuid,
	"impacted_data_subjects" integer DEFAULT 0 NOT NULL,
	"impacted_systems" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"summary" text NOT NULL,
	"containment_status" varchar(40) DEFAULT 'open' NOT NULL,
	"regulator_notified_at" timestamp with time zone,
	"customers_notified_at" timestamp with time zone,
	"closed_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'investigating' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "consent_records" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"subject_type" varchar(60) DEFAULT 'customer' NOT NULL,
	"subject_id" uuid,
	"identifier" varchar(180) NOT NULL,
	"consent_purpose" varchar(120) NOT NULL,
	"consent_channel" varchar(60) NOT NULL,
	"consent_version" varchar(40) NOT NULL,
	"consent_text_hash" varchar(128) NOT NULL,
	"granted_at" timestamp with time zone,
	"revoked_at" timestamp with time zone,
	"expires_at" timestamp with time zone,
	"evidence_url" text,
	"status" varchar(40) DEFAULT 'granted' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "data_retention_policies" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"policy_code" varchar(80) NOT NULL,
	"data_domain" varchar(80) NOT NULL,
	"table_name" varchar(120) NOT NULL,
	"retention_days" integer NOT NULL,
	"archive_before_delete" boolean DEFAULT true NOT NULL,
	"legal_hold_exempt" boolean DEFAULT false NOT NULL,
	"deletion_mode" varchar(40) DEFAULT 'soft_delete' NOT NULL,
	"schedule_cron" varchar(80) NOT NULL,
	"last_run_at" timestamp with time zone,
	"next_run_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'active' NOT NULL,
	"policy_metadata" jsonb DEFAULT '{}'::jsonb NOT NULL
);
--> statement-breakpoint
CREATE TABLE "dpdpa_requests" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"request_number" varchar(80) NOT NULL,
	"request_type" varchar(60) NOT NULL,
	"subject_type" varchar(60) DEFAULT 'customer' NOT NULL,
	"subject_id" uuid,
	"requester_name" varchar(180) NOT NULL,
	"requester_email" varchar(180),
	"requester_phone" varchar(30),
	"identity_verified_at" timestamp with time zone,
	"due_date" date NOT NULL,
	"assigned_to" uuid,
	"resolution_summary" text,
	"completed_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'received' NOT NULL,
	"request_payload" jsonb DEFAULT '{}'::jsonb NOT NULL
);
--> statement-breakpoint
CREATE TABLE "ip_allowlists" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"rule_code" varchar(80) NOT NULL,
	"scope_type" varchar(40) DEFAULT 'tenant' NOT NULL,
	"scope_id" uuid,
	"cidr_block" varchar(64) NOT NULL,
	"description" text,
	"allowed_for" varchar(80) DEFAULT 'admin_console' NOT NULL,
	"effective_from" timestamp with time zone DEFAULT now() NOT NULL,
	"effective_to" timestamp with time zone,
	"approved_by" uuid,
	"approved_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "secrets_vault_refs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"secret_key" varchar(120) NOT NULL,
	"provider" varchar(60) DEFAULT 'aws-secrets-manager' NOT NULL,
	"vault_path" text NOT NULL,
	"purpose" varchar(120) NOT NULL,
	"owner_module" varchar(60) NOT NULL,
	"rotation_days" integer DEFAULT 90 NOT NULL,
	"last_rotated_at" timestamp with time zone,
	"next_rotation_at" timestamp with time zone,
	"access_policy" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "storage_access_grants" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"storage_object_id" uuid NOT NULL,
	"principal_type" varchar(60) NOT NULL,
	"principal_id" uuid,
	"access_level" varchar(40) DEFAULT 'read' NOT NULL,
	"token_hash" varchar(255),
	"max_downloads" integer,
	"download_count" integer DEFAULT 0 NOT NULL,
	"expires_at" timestamp with time zone,
	"revoked_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "storage_buckets" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"code" varchar(120) NOT NULL,
	"name" varchar(180) NOT NULL,
	"provider" varchar(80) NOT NULL,
	"region" varchar(80) DEFAULT 'ap-south-1' NOT NULL,
	"bucket_name" varchar(240) NOT NULL,
	"is_public" boolean DEFAULT false NOT NULL,
	"encryption_mode" varchar(80) DEFAULT 'provider_managed' NOT NULL,
	"lifecycle_policy" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "storage_objects" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"bucket_id" uuid NOT NULL,
	"object_key" varchar(1000) NOT NULL,
	"file_name" varchar(240) NOT NULL,
	"mime_type" varchar(120) NOT NULL,
	"size_bytes" bigint NOT NULL,
	"checksum_sha256" varchar(64) NOT NULL,
	"storage_class" varchar(80) DEFAULT 'standard' NOT NULL,
	"owner_user_id" uuid,
	"entity_type" varchar(120),
	"entity_id" uuid,
	"retention_until" timestamp with time zone,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "tenant_limits" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"limit_key" varchar(120) NOT NULL,
	"limit_scope" varchar(80) DEFAULT 'tenant' NOT NULL,
	"limit_value" integer NOT NULL,
	"used_value" integer DEFAULT 0 NOT NULL,
	"reset_period" varchar(40) DEFAULT 'monthly' NOT NULL,
	"reset_at" timestamp with time zone,
	"enforcement_mode" varchar(40) DEFAULT 'hard' NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "tenant_settings" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"category" varchar(80) NOT NULL,
	"key" varchar(120) NOT NULL,
	"scope" varchar(80) DEFAULT 'tenant' NOT NULL,
	"value" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"value_type" varchar(40) DEFAULT 'json' NOT NULL,
	"is_encrypted" integer DEFAULT 0 NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL,
	"effective_from" timestamp with time zone,
	"effective_to" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "tenant_subscriptions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"plan_code" varchar(80) NOT NULL,
	"subscription_ref" varchar(120),
	"status" varchar(40) DEFAULT 'trialing' NOT NULL,
	"billing_cycle" varchar(40) DEFAULT 'monthly' NOT NULL,
	"seats_included" integer DEFAULT 0 NOT NULL,
	"branches_included" integer DEFAULT 0 NOT NULL,
	"vehicles_per_month_included" integer DEFAULT 0 NOT NULL,
	"started_at" timestamp with time zone DEFAULT now() NOT NULL,
	"trial_ends_at" timestamp with time zone,
	"renews_at" timestamp with time zone,
	"cancelled_at" timestamp with time zone,
	"billing_contact_email" varchar(240)
);
--> statement-breakpoint
CREATE TABLE "tenants" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"slug" varchar(80) NOT NULL,
	"legal_name" varchar(240) NOT NULL,
	"display_name" varchar(160) NOT NULL,
	"dealer_group_code" varchar(60) NOT NULL,
	"gstin" varchar(15),
	"pan" varchar(10),
	"cin" varchar(21),
	"primary_domain" varchar(180),
	"status" varchar(40) DEFAULT 'onboarding' NOT NULL,
	"timezone" varchar(80) DEFAULT 'Asia/Kolkata' NOT NULL,
	"default_locale" varchar(20) DEFAULT 'en-IN' NOT NULL,
	"billing_currency" varchar(3) DEFAULT 'INR' NOT NULL,
	"country_code" varchar(2) DEFAULT 'IN' NOT NULL,
	"state_code" varchar(8),
	"city" varchar(120),
	"onboarded_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "workflow_approvals" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"workflow_instance_id" uuid NOT NULL,
	"workflow_instance_step_id" uuid NOT NULL,
	"approver_user_id" uuid NOT NULL,
	"approval_level" integer DEFAULT 1 NOT NULL,
	"decision" varchar(40) DEFAULT 'pending' NOT NULL,
	"decision_reason" varchar(500),
	"delegated_to_user_id" uuid,
	"decided_at" timestamp with time zone,
	"due_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "workflow_comments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"workflow_instance_id" uuid NOT NULL,
	"workflow_instance_step_id" uuid,
	"author_user_id" uuid NOT NULL,
	"comment_text" varchar(2000) NOT NULL,
	"visibility" varchar(40) DEFAULT 'internal' NOT NULL,
	"parent_comment_id" uuid,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "workflow_definitions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"code" varchar(120) NOT NULL,
	"name" varchar(180) NOT NULL,
	"domain" varchar(80) NOT NULL,
	"entity_type" varchar(100) NOT NULL,
	"trigger_type" varchar(80) NOT NULL,
	"owner_team_id" uuid,
	"is_system" boolean DEFAULT false NOT NULL,
	"status" varchar(40) DEFAULT 'draft' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "workflow_escalations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"workflow_instance_id" uuid NOT NULL,
	"workflow_instance_step_id" uuid,
	"escalation_level" integer DEFAULT 1 NOT NULL,
	"escalated_to_user_id" uuid,
	"escalated_to_role_id" uuid,
	"reason" varchar(500) NOT NULL,
	"status" varchar(40) DEFAULT 'open' NOT NULL,
	"escalated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"resolved_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "workflow_instance_steps" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"workflow_instance_id" uuid NOT NULL,
	"workflow_step_id" uuid NOT NULL,
	"step_key" varchar(120) NOT NULL,
	"assignee_user_id" uuid,
	"assignee_team_id" uuid,
	"status" varchar(40) DEFAULT 'pending' NOT NULL,
	"input_payload" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"output_payload" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"started_at" timestamp with time zone,
	"completed_at" timestamp with time zone,
	"due_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "workflow_instances" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"workflow_definition_id" uuid NOT NULL,
	"workflow_version_id" uuid NOT NULL,
	"entity_type" varchar(100) NOT NULL,
	"entity_id" uuid NOT NULL,
	"business_key" varchar(160),
	"current_step_id" uuid,
	"initiated_by" uuid,
	"status" varchar(40) DEFAULT 'running' NOT NULL,
	"priority" varchar(40) DEFAULT 'normal' NOT NULL,
	"context" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"started_at" timestamp with time zone DEFAULT now() NOT NULL,
	"completed_at" timestamp with time zone,
	"due_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "workflow_slas" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"workflow_definition_id" uuid NOT NULL,
	"workflow_step_id" uuid,
	"sla_name" varchar(160) NOT NULL,
	"duration_minutes" integer NOT NULL,
	"calendar_code" varchar(80) DEFAULT 'business_hours' NOT NULL,
	"breach_action" varchar(80) DEFAULT 'escalate' NOT NULL,
	"warning_threshold_percent" integer DEFAULT 80 NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "workflow_steps" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"workflow_version_id" uuid NOT NULL,
	"step_key" varchar(120) NOT NULL,
	"name" varchar(180) NOT NULL,
	"step_type" varchar(80) NOT NULL,
	"sequence" integer NOT NULL,
	"assignee_type" varchar(80),
	"assignee_expression" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"due_in_minutes" integer,
	"config" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "workflow_transitions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"workflow_version_id" uuid NOT NULL,
	"from_step_id" uuid,
	"to_step_id" uuid,
	"transition_key" varchar(120) NOT NULL,
	"name" varchar(180) NOT NULL,
	"event_name" varchar(120),
	"guard_expression" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"action_config" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "workflow_versions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"workflow_definition_id" uuid NOT NULL,
	"version_number" integer NOT NULL,
	"definition" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"change_summary" varchar(500),
	"status" varchar(40) DEFAULT 'draft' NOT NULL,
	"published_at" timestamp with time zone,
	"retired_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "discount_approvals" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"discount_id" uuid,
	"quotation_id" uuid,
	"requested_discount_amount" numeric(14, 2) NOT NULL,
	"approved_discount_amount" numeric(14, 2),
	"approval_level" integer DEFAULT 1 NOT NULL,
	"requested_by" uuid NOT NULL,
	"approver_user_id" uuid,
	"status" varchar(40) DEFAULT 'pending' NOT NULL,
	"requested_at" timestamp with time zone DEFAULT now() NOT NULL,
	"decided_at" timestamp with time zone,
	"reason" text NOT NULL,
	"decision_notes" text
);
--> statement-breakpoint
CREATE TABLE "discounts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"discount_code" varchar(80) NOT NULL,
	"discount_name" varchar(180) NOT NULL,
	"brand_code" varchar(40),
	"model_code" varchar(80),
	"variant_id" uuid,
	"discount_type" varchar(40) NOT NULL,
	"value_type" varchar(40) NOT NULL,
	"value_amount" numeric(14, 2) NOT NULL,
	"max_discount_amount" numeric(14, 2),
	"funding_source" varchar(60) DEFAULT 'dealer' NOT NULL,
	"eligibility_rules" jsonb,
	"effective_from" date NOT NULL,
	"effective_to" date,
	"requires_approval" boolean DEFAULT false NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "price_list_items" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"price_list_id" uuid NOT NULL,
	"item_code" varchar(100) NOT NULL,
	"item_type" varchar(40) NOT NULL,
	"model_code" varchar(80),
	"variant_id" uuid,
	"color_id" uuid,
	"accessory_id" uuid,
	"ex_showroom_price" numeric(14, 2) DEFAULT '0' NOT NULL,
	"road_tax_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"insurance_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"handling_charges" numeric(14, 2) DEFAULT '0' NOT NULL,
	"tcs_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"gst_rate" numeric(5, 2) DEFAULT '0' NOT NULL,
	"cess_rate" numeric(5, 2) DEFAULT '0' NOT NULL,
	"on_road_price" numeric(14, 2) DEFAULT '0' NOT NULL,
	"effective_from" date NOT NULL,
	"effective_to" date
);
--> statement-breakpoint
CREATE TABLE "price_lists" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"price_list_code" varchar(80) NOT NULL,
	"name" varchar(180) NOT NULL,
	"brand_code" varchar(40) NOT NULL,
	"price_list_type" varchar(60) DEFAULT 'retail' NOT NULL,
	"region_code" varchar(60),
	"effective_from" date NOT NULL,
	"effective_to" date,
	"currency_code" varchar(3) DEFAULT 'INR' NOT NULL,
	"tax_inclusive" boolean DEFAULT true NOT NULL,
	"status" varchar(40) DEFAULT 'draft' NOT NULL,
	"published_at" timestamp with time zone,
	"oem_reference" varchar(120)
);
--> statement-breakpoint
CREATE TABLE "quotation_approvals" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"quotation_id" uuid NOT NULL,
	"approval_type" varchar(60) NOT NULL,
	"approval_level" integer DEFAULT 1 NOT NULL,
	"requested_by" uuid NOT NULL,
	"requested_at" timestamp with time zone DEFAULT now() NOT NULL,
	"approver_user_id" uuid,
	"status" varchar(40) DEFAULT 'pending' NOT NULL,
	"approved_at" timestamp with time zone,
	"rejected_at" timestamp with time zone,
	"approval_notes" text,
	"policy_snapshot" jsonb
);
--> statement-breakpoint
CREATE TABLE "quotation_lines" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"quotation_id" uuid NOT NULL,
	"line_number" integer NOT NULL,
	"line_type" varchar(40) NOT NULL,
	"item_code" varchar(100) NOT NULL,
	"description" varchar(240) NOT NULL,
	"model_code" varchar(80),
	"variant_id" uuid,
	"color_id" uuid,
	"accessory_id" uuid,
	"quantity" integer DEFAULT 1 NOT NULL,
	"unit_price" numeric(14, 2) DEFAULT '0' NOT NULL,
	"discount_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"taxable_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"tax_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"line_total" numeric(14, 2) DEFAULT '0' NOT NULL,
	"applied_discount_id" uuid,
	"is_mandatory" boolean DEFAULT false NOT NULL
);
--> statement-breakpoint
CREATE TABLE "quotation_versions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"quotation_id" uuid NOT NULL,
	"version_number" integer NOT NULL,
	"change_summary" text NOT NULL,
	"snapshot" jsonb NOT NULL,
	"subtotal_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"on_road_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"changed_by" uuid NOT NULL,
	"changed_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "quotations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"quotation_number" varchar(40) NOT NULL,
	"enquiry_id" uuid,
	"customer_id" uuid,
	"price_list_id" uuid,
	"prepared_by" uuid NOT NULL,
	"assigned_to" uuid,
	"quotation_type" varchar(40) DEFAULT 'retail' NOT NULL,
	"status" varchar(40) DEFAULT 'draft' NOT NULL,
	"version_number" integer DEFAULT 1 NOT NULL,
	"valid_from" date NOT NULL,
	"valid_until" date NOT NULL,
	"subtotal_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"discount_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"tax_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"on_road_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"booking_recommended_amount" numeric(14, 2),
	"finance_scheme_id" uuid,
	"exchange_evaluation_id" uuid,
	"terms_and_conditions" text,
	"customer_notes" text,
	"internal_notes" text,
	"shared_at" timestamp with time zone,
	"accepted_at" timestamp with time zone,
	"rejected_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "driver_assignments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"schedule_id" uuid NOT NULL,
	"driver_user_id" uuid NOT NULL,
	"assigned_by" uuid,
	"assigned_at" timestamp with time zone DEFAULT now() NOT NULL,
	"accepted_at" timestamp with time zone,
	"released_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'assigned' NOT NULL,
	"notes" text
);
--> statement-breakpoint
CREATE TABLE "test_drive_feedback" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"test_drive_id" uuid NOT NULL,
	"customer_id" uuid,
	"overall_rating" integer NOT NULL,
	"vehicle_rating" integer,
	"executive_rating" integer,
	"route_rating" integer,
	"likes" text,
	"dislikes" text,
	"purchase_intent" varchar(40),
	"next_step_preference" varchar(80),
	"competitor_comparison" jsonb,
	"feedback_source" varchar(60) DEFAULT 'sales_app' NOT NULL,
	"captured_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "test_drive_requests" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"request_number" varchar(40) NOT NULL,
	"lead_id" uuid,
	"enquiry_id" uuid,
	"customer_id" uuid,
	"requested_by" uuid,
	"brand_code" varchar(40) NOT NULL,
	"model_code" varchar(80) NOT NULL,
	"variant_id" uuid,
	"preferred_location" varchar(180),
	"pickup_address_id" uuid,
	"preferred_date" date NOT NULL,
	"preferred_start_time" time,
	"preferred_end_time" time,
	"request_source" varchar(60) DEFAULT 'sales_executive' NOT NULL,
	"status" varchar(40) DEFAULT 'requested' NOT NULL,
	"special_instructions" text
);
--> statement-breakpoint
CREATE TABLE "test_drive_schedules" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"request_id" uuid NOT NULL,
	"vehicle_id" uuid,
	"driver_user_id" uuid,
	"sales_executive_id" uuid,
	"scheduled_start_at" timestamp with time zone NOT NULL,
	"scheduled_end_at" timestamp with time zone NOT NULL,
	"route_plan" text,
	"start_location" varchar(180),
	"end_location" varchar(180),
	"status" varchar(40) DEFAULT 'scheduled' NOT NULL,
	"reminder_sent_at" timestamp with time zone,
	"reschedule_count" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "test_drive_vehicles" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"fleet_code" varchar(80) NOT NULL,
	"vehicle_id" uuid,
	"registration_number" varchar(30) NOT NULL,
	"vin" varchar(40),
	"brand_code" varchar(40) NOT NULL,
	"model_code" varchar(80) NOT NULL,
	"variant_id" uuid,
	"color_id" uuid,
	"fuel_type" varchar(40),
	"transmission" varchar(40),
	"current_odometer" integer DEFAULT 0 NOT NULL,
	"vehicle_status" varchar(40) DEFAULT 'available' NOT NULL,
	"home_location_id" uuid,
	"insurance_expiry" date,
	"pollution_expiry" date,
	"is_active" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "test_drives" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"test_drive_number" varchar(40) NOT NULL,
	"request_id" uuid,
	"schedule_id" uuid,
	"vehicle_id" uuid,
	"customer_id" uuid,
	"sales_executive_id" uuid,
	"driver_user_id" uuid,
	"status" varchar(40) DEFAULT 'planned' NOT NULL,
	"started_at" timestamp with time zone,
	"ended_at" timestamp with time zone,
	"start_odometer" integer,
	"end_odometer" integer,
	"route_distance_km" numeric(8, 2),
	"fuel_used_litres" numeric(8, 2),
	"customer_signature_url" text,
	"license_verified" boolean DEFAULT false NOT NULL,
	"safety_briefing_completed" boolean DEFAULT false NOT NULL,
	"incident_reported" boolean DEFAULT false NOT NULL,
	"notes" text
);
--> statement-breakpoint
CREATE TABLE "exchange_approvals" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"evaluation_id" uuid NOT NULL,
	"approval_type" varchar(60) NOT NULL,
	"requested_amount" numeric(14, 2) NOT NULL,
	"approved_amount" numeric(14, 2),
	"requested_by" uuid NOT NULL,
	"approver_user_id" uuid,
	"approval_level" integer DEFAULT 1 NOT NULL,
	"status" varchar(40) DEFAULT 'pending' NOT NULL,
	"requested_at" timestamp with time zone DEFAULT now() NOT NULL,
	"decided_at" timestamp with time zone,
	"notes" text
);
--> statement-breakpoint
CREATE TABLE "exchange_documents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"evaluation_id" uuid NOT NULL,
	"document_type" varchar(80) NOT NULL,
	"document_number" varchar(120),
	"file_url" text NOT NULL,
	"file_hash" varchar(128),
	"verification_status" varchar(40) DEFAULT 'pending' NOT NULL,
	"verified_by" uuid,
	"verified_at" timestamp with time zone,
	"remarks" text
);
--> statement-breakpoint
CREATE TABLE "exchange_evaluations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"evaluation_number" varchar(40) NOT NULL,
	"enquiry_id" uuid,
	"customer_id" uuid,
	"booking_id" uuid,
	"evaluator_user_id" uuid,
	"status" varchar(40) DEFAULT 'draft' NOT NULL,
	"evaluation_type" varchar(40) DEFAULT 'in_person' NOT NULL,
	"requested_at" timestamp with time zone DEFAULT now() NOT NULL,
	"inspected_at" timestamp with time zone,
	"valid_until" date,
	"customer_expected_price" numeric(14, 2),
	"recommended_offer_price" numeric(14, 2),
	"final_offer_price" numeric(14, 2),
	"purchase_channel" varchar(60),
	"remarks" text
);
--> statement-breakpoint
CREATE TABLE "exchange_settlements" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"evaluation_id" uuid NOT NULL,
	"booking_id" uuid,
	"settlement_number" varchar(40) NOT NULL,
	"agreed_exchange_value" numeric(14, 2) NOT NULL,
	"loan_outstanding_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"lien_release_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"net_settlement_amount" numeric(14, 2) NOT NULL,
	"adjustment_against_booking" numeric(14, 2) DEFAULT '0' NOT NULL,
	"payout_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"settlement_status" varchar(40) DEFAULT 'pending' NOT NULL,
	"settled_at" timestamp with time zone,
	"payment_reference" varchar(120),
	"handover_checklist" jsonb
);
--> statement-breakpoint
CREATE TABLE "exchange_valuations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"evaluation_id" uuid NOT NULL,
	"valuation_source" varchar(80) NOT NULL,
	"valuation_type" varchar(60) DEFAULT 'market' NOT NULL,
	"base_value" numeric(14, 2) DEFAULT '0' NOT NULL,
	"refurbishment_cost" numeric(14, 2) DEFAULT '0' NOT NULL,
	"ownership_adjustment" numeric(14, 2) DEFAULT '0' NOT NULL,
	"kilometer_adjustment" numeric(14, 2) DEFAULT '0' NOT NULL,
	"accident_adjustment" numeric(14, 2) DEFAULT '0' NOT NULL,
	"final_value" numeric(14, 2) NOT NULL,
	"confidence_score" numeric(5, 2),
	"valuation_payload" jsonb,
	"valued_by" uuid,
	"valued_at" timestamp with time zone DEFAULT now() NOT NULL,
	"is_selected" boolean DEFAULT false NOT NULL
);
--> statement-breakpoint
CREATE TABLE "exchange_vehicles" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"evaluation_id" uuid NOT NULL,
	"registration_number" varchar(30) NOT NULL,
	"registration_state" varchar(80),
	"make" varchar(80) NOT NULL,
	"model" varchar(120) NOT NULL,
	"variant" varchar(120),
	"fuel_type" varchar(40),
	"transmission" varchar(40),
	"manufacturing_year" integer NOT NULL,
	"registration_date" date,
	"chassis_number" varchar(60),
	"engine_number" varchar(60),
	"odometer_reading" integer NOT NULL,
	"owner_serial" integer DEFAULT 1 NOT NULL,
	"insurance_type" varchar(60),
	"insurance_expiry" date,
	"hypothecation_bank" varchar(160),
	"rc_status" varchar(40) DEFAULT 'pending' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "booking_amounts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"booking_id" uuid NOT NULL,
	"amount_type" varchar(60) NOT NULL,
	"amount" numeric(14, 2) NOT NULL,
	"tax_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"payment_mode" varchar(60),
	"payment_reference" varchar(120),
	"receipt_number" varchar(60),
	"received_at" timestamp with time zone,
	"received_by" uuid,
	"adjustment_type" varchar(60),
	"status" varchar(40) DEFAULT 'pending' NOT NULL,
	"notes" text
);
--> statement-breakpoint
CREATE TABLE "booking_approvals" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"booking_id" uuid NOT NULL,
	"approval_type" varchar(80) NOT NULL,
	"approval_level" integer DEFAULT 1 NOT NULL,
	"requested_by" uuid NOT NULL,
	"requested_at" timestamp with time zone DEFAULT now() NOT NULL,
	"approver_user_id" uuid,
	"status" varchar(40) DEFAULT 'pending' NOT NULL,
	"decided_at" timestamp with time zone,
	"policy_snapshot" jsonb,
	"notes" text
);
--> statement-breakpoint
CREATE TABLE "booking_cancellations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"booking_id" uuid NOT NULL,
	"cancellation_number" varchar(40) NOT NULL,
	"requested_by" uuid NOT NULL,
	"requested_at" timestamp with time zone DEFAULT now() NOT NULL,
	"reason_category" varchar(80) NOT NULL,
	"reason_code" varchar(80) NOT NULL,
	"refund_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"cancellation_charges" numeric(14, 2) DEFAULT '0' NOT NULL,
	"approval_status" varchar(40) DEFAULT 'pending' NOT NULL,
	"approved_by" uuid,
	"approved_at" timestamp with time zone,
	"cancelled_at" timestamp with time zone,
	"refund_reference" varchar(120),
	"notes" text
);
--> statement-breakpoint
CREATE TABLE "booking_documents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"booking_id" uuid NOT NULL,
	"document_type" varchar(80) NOT NULL,
	"document_name" varchar(180) NOT NULL,
	"file_url" text NOT NULL,
	"file_hash" varchar(128),
	"verification_status" varchar(40) DEFAULT 'pending' NOT NULL,
	"verified_by" uuid,
	"verified_at" timestamp with time zone,
	"rejection_reason" text
);
--> statement-breakpoint
CREATE TABLE "booking_status_history" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"booking_id" uuid NOT NULL,
	"from_status" varchar(40),
	"to_status" varchar(40) NOT NULL,
	"changed_by" uuid,
	"changed_at" timestamp with time zone DEFAULT now() NOT NULL,
	"reason_code" varchar(80),
	"remarks" text,
	"payload" jsonb
);
--> statement-breakpoint
CREATE TABLE "bookings" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"booking_number" varchar(40) NOT NULL,
	"enquiry_id" uuid,
	"quotation_id" uuid,
	"customer_id" uuid,
	"sales_executive_id" uuid,
	"team_lead_id" uuid,
	"booking_type" varchar(40) DEFAULT 'retail' NOT NULL,
	"brand_code" varchar(40) NOT NULL,
	"model_code" varchar(80) NOT NULL,
	"variant_id" uuid,
	"color_id" uuid,
	"fuel_type" varchar(40),
	"transmission" varchar(40),
	"status" varchar(40) DEFAULT 'booked' NOT NULL,
	"booking_date" date NOT NULL,
	"expected_delivery_date" date,
	"committed_delivery_date" date,
	"priority" integer DEFAULT 3 NOT NULL,
	"booking_source" varchar(60) DEFAULT 'showroom' NOT NULL,
	"allocation_status" varchar(40) DEFAULT 'pending' NOT NULL,
	"allocated_vehicle_id" uuid,
	"finance_required" boolean DEFAULT false NOT NULL,
	"insurance_required" boolean DEFAULT true NOT NULL,
	"exchange_evaluation_id" uuid,
	"on_road_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"remarks" text
);
--> statement-breakpoint
CREATE TABLE "retail_commitments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"booking_id" uuid NOT NULL,
	"commitment_number" varchar(40) NOT NULL,
	"commitment_type" varchar(60) NOT NULL,
	"committed_by" uuid NOT NULL,
	"committed_to_customer_at" timestamp with time zone,
	"committed_delivery_date" date,
	"promised_benefit" text,
	"estimated_cost" numeric(14, 2) DEFAULT '0' NOT NULL,
	"owner_user_id" uuid,
	"status" varchar(40) DEFAULT 'open' NOT NULL,
	"fulfilled_at" timestamp with time zone,
	"fulfillment_evidence_url" text,
	"escalation_level" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "contest_campaigns" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"contest_code" varchar(80) NOT NULL,
	"contest_name" varchar(180) NOT NULL,
	"contest_type" varchar(60) NOT NULL,
	"metric_code" varchar(80) NOT NULL,
	"starts_on" date NOT NULL,
	"ends_on" date NOT NULL,
	"audience_rules" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"scoring_rules" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"reward_rules" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"budget_amount" numeric(14, 2),
	"owner_user_id" uuid,
	"status" varchar(40) DEFAULT 'draft' NOT NULL,
	"published_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "contest_leaderboards" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"contest_campaign_id" uuid NOT NULL,
	"snapshot_number" varchar(80) NOT NULL,
	"snapshot_at" timestamp with time zone DEFAULT now() NOT NULL,
	"leaderboard_scope" varchar(60) DEFAULT 'tenant' NOT NULL,
	"top_entries" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"total_participants" integer DEFAULT 0 NOT NULL,
	"generated_by" uuid,
	"status" varchar(40) DEFAULT 'published' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "contest_participants" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"contest_campaign_id" uuid NOT NULL,
	"participant_type" varchar(40) NOT NULL,
	"participant_id" uuid NOT NULL,
	"enrolled_by" uuid,
	"enrolled_at" timestamp with time zone DEFAULT now() NOT NULL,
	"baseline_value" numeric(14, 2) DEFAULT '0' NOT NULL,
	"current_value" numeric(14, 2) DEFAULT '0' NOT NULL,
	"score" numeric(14, 2) DEFAULT '0' NOT NULL,
	"rank" integer,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "contest_rewards" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"contest_campaign_id" uuid NOT NULL,
	"contest_participant_id" uuid,
	"reward_code" varchar(80) NOT NULL,
	"reward_name" varchar(160) NOT NULL,
	"reward_type" varchar(60) NOT NULL,
	"reward_value" numeric(14, 2),
	"rank_from" integer,
	"rank_to" integer,
	"awarded_by" uuid,
	"awarded_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'configured' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "incentive_adjustments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"incentive_earning_id" uuid NOT NULL,
	"adjustment_number" varchar(80) NOT NULL,
	"adjustment_type" varchar(60) NOT NULL,
	"amount" numeric(14, 2) NOT NULL,
	"reason_code" varchar(80) NOT NULL,
	"remarks" text,
	"requested_by" uuid,
	"approved_by" uuid,
	"approved_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'pending' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "incentive_earnings" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"incentive_scheme_id" uuid NOT NULL,
	"incentive_scheme_slab_id" uuid,
	"earning_number" varchar(80) NOT NULL,
	"earner_user_id" uuid NOT NULL,
	"period_start" date NOT NULL,
	"period_end" date NOT NULL,
	"metric_value" numeric(14, 2) NOT NULL,
	"gross_amount" numeric(14, 2) NOT NULL,
	"adjustment_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"payable_amount" numeric(14, 2) NOT NULL,
	"calculation_snapshot" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"approved_by" uuid,
	"approved_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'calculated' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "incentive_payouts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"payout_number" varchar(80) NOT NULL,
	"earner_user_id" uuid NOT NULL,
	"period_start" date NOT NULL,
	"period_end" date NOT NULL,
	"gross_amount" numeric(14, 2) NOT NULL,
	"deduction_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"net_amount" numeric(14, 2) NOT NULL,
	"payout_mode" varchar(60) DEFAULT 'payroll' NOT NULL,
	"payroll_reference" varchar(120),
	"paid_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'pending' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "incentive_scheme_assignments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"incentive_scheme_id" uuid NOT NULL,
	"assignee_type" varchar(40) NOT NULL,
	"assignee_id" uuid NOT NULL,
	"assigned_by" uuid,
	"assigned_at" timestamp with time zone DEFAULT now() NOT NULL,
	"effective_from" date NOT NULL,
	"effective_to" date,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "incentive_scheme_slabs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"incentive_scheme_id" uuid NOT NULL,
	"slab_code" varchar(80) NOT NULL,
	"slab_name" varchar(160) NOT NULL,
	"min_value" numeric(14, 2) NOT NULL,
	"max_value" numeric(14, 2),
	"payout_type" varchar(40) DEFAULT 'flat' NOT NULL,
	"payout_value" numeric(14, 2) NOT NULL,
	"accelerator_multiplier" numeric(6, 2) DEFAULT '1' NOT NULL,
	"display_order" integer DEFAULT 0 NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "incentive_schemes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"scheme_code" varchar(80) NOT NULL,
	"scheme_name" varchar(180) NOT NULL,
	"scheme_type" varchar(60) NOT NULL,
	"module_code" varchar(80) DEFAULT 'sales' NOT NULL,
	"target_metric" varchar(80) NOT NULL,
	"payout_frequency" varchar(40) DEFAULT 'monthly' NOT NULL,
	"effective_from" date NOT NULL,
	"effective_to" date,
	"eligibility_rules" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"calculation_rules" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"budget_amount" numeric(14, 2),
	"owner_user_id" uuid,
	"status" varchar(40) DEFAULT 'draft' NOT NULL,
	"published_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "executive_scorecards" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"scorecard_number" varchar(40) NOT NULL,
	"user_id" uuid NOT NULL,
	"team_id" uuid,
	"period_start" date NOT NULL,
	"period_end" date NOT NULL,
	"enquiries_assigned" integer DEFAULT 0 NOT NULL,
	"test_drives_completed" integer DEFAULT 0 NOT NULL,
	"bookings_achieved" integer DEFAULT 0 NOT NULL,
	"retail_achieved" integer DEFAULT 0 NOT NULL,
	"cancellation_count" integer DEFAULT 0 NOT NULL,
	"revenue_achieved" numeric(16, 2) DEFAULT '0' NOT NULL,
	"margin_achieved" numeric(16, 2) DEFAULT '0' NOT NULL,
	"conversion_rate" numeric(5, 2),
	"customer_satisfaction_score" numeric(5, 2),
	"overall_score" numeric(6, 2) DEFAULT '0' NOT NULL,
	"rank_in_branch" integer,
	"calculated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "hot_prospects" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"lead_id" uuid,
	"enquiry_id" uuid,
	"customer_id" uuid,
	"assigned_to" uuid,
	"heat_score" numeric(6, 2) NOT NULL,
	"heat_bucket" varchar(40) NOT NULL,
	"reason_codes" jsonb NOT NULL,
	"expected_booking_date" date,
	"expected_retail_value" numeric(14, 2),
	"next_best_action" varchar(160),
	"next_action_at" timestamp with time zone,
	"generated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"expires_at" timestamp with time zone,
	"is_active" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "lost_case_analyses" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"enquiry_id" uuid,
	"booking_id" uuid,
	"customer_id" uuid,
	"lost_case_number" varchar(40) NOT NULL,
	"lost_stage" varchar(60) NOT NULL,
	"primary_reason_code" varchar(80) NOT NULL,
	"secondary_reason_codes" jsonb,
	"lost_to_make" varchar(80),
	"lost_to_model" varchar(120),
	"lost_to_dealer" varchar(180),
	"price_gap" numeric(14, 2),
	"win_back_eligible" boolean DEFAULT true NOT NULL,
	"win_back_date" date,
	"analysed_by" uuid,
	"analysed_at" timestamp with time zone DEFAULT now() NOT NULL,
	"learning_notes" text
);
--> statement-breakpoint
CREATE TABLE "performance_reviews" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"review_number" varchar(40) NOT NULL,
	"user_id" uuid NOT NULL,
	"reviewer_user_id" uuid NOT NULL,
	"scorecard_id" uuid,
	"review_period_start" date NOT NULL,
	"review_period_end" date NOT NULL,
	"review_type" varchar(60) DEFAULT 'monthly' NOT NULL,
	"rating" varchar(40),
	"strengths" text,
	"improvement_areas" text,
	"action_plan" text,
	"training_recommended" boolean DEFAULT false NOT NULL,
	"review_status" varchar(40) DEFAULT 'draft' NOT NULL,
	"reviewed_at" timestamp with time zone,
	"acknowledged_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "sales_targets" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"target_code" varchar(80) NOT NULL,
	"target_name" varchar(180) NOT NULL,
	"target_period" varchar(40) NOT NULL,
	"period_start" date NOT NULL,
	"period_end" date NOT NULL,
	"brand_code" varchar(40),
	"model_code" varchar(80),
	"target_metric" varchar(60) NOT NULL,
	"target_value" numeric(14, 2) NOT NULL,
	"stretch_value" numeric(14, 2),
	"owner_type" varchar(40) DEFAULT 'branch' NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL,
	"approved_by" uuid,
	"approved_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "target_allocations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"target_id" uuid NOT NULL,
	"allocation_type" varchar(40) NOT NULL,
	"team_id" uuid,
	"user_id" uuid,
	"allocated_value" numeric(14, 2) NOT NULL,
	"weightage" numeric(5, 2) DEFAULT '100' NOT NULL,
	"period_start" date NOT NULL,
	"period_end" date NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL,
	"allocation_rules" jsonb
);
--> statement-breakpoint
CREATE TABLE "accessory_fitments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"fitment_number" varchar(80) NOT NULL,
	"accessory_order_id" uuid NOT NULL,
	"vehicle_id" uuid,
	"vin" varchar(40),
	"work_bay_code" varchar(60),
	"technician_id" uuid,
	"scheduled_at" timestamp with time zone,
	"started_at" timestamp with time zone,
	"completed_at" timestamp with time zone,
	"qc_completed_by" uuid,
	"qc_completed_at" timestamp with time zone,
	"customer_acknowledged_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'scheduled' NOT NULL,
	"checklist" jsonb DEFAULT '{}'::jsonb NOT NULL
);
--> statement-breakpoint
CREATE TABLE "accessory_order_lines" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"accessory_order_id" uuid NOT NULL,
	"accessory_quote_line_id" uuid,
	"line_number" integer NOT NULL,
	"accessory_item_id" uuid,
	"accessory_code" varchar(100) NOT NULL,
	"description" text NOT NULL,
	"ordered_quantity" numeric(12, 3) DEFAULT '1' NOT NULL,
	"issued_quantity" numeric(12, 3) DEFAULT '0' NOT NULL,
	"fitted_quantity" numeric(12, 3) DEFAULT '0' NOT NULL,
	"unit_price" numeric(14, 2) NOT NULL,
	"line_total" numeric(14, 2) NOT NULL,
	"status" varchar(40) DEFAULT 'pending' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "accessory_orders" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"order_number" varchar(80) NOT NULL,
	"accessory_quote_id" uuid,
	"customer_id" uuid NOT NULL,
	"booking_id" uuid,
	"vehicle_id" uuid,
	"order_date" date NOT NULL,
	"promised_fitment_date" date,
	"assigned_advisor_id" uuid,
	"payment_status" varchar(40) DEFAULT 'pending' NOT NULL,
	"fulfillment_status" varchar(40) DEFAULT 'pending' NOT NULL,
	"total_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"paid_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"status" varchar(40) DEFAULT 'confirmed' NOT NULL,
	"order_metadata" jsonb DEFAULT '{}'::jsonb NOT NULL
);
--> statement-breakpoint
CREATE TABLE "accessory_quote_lines" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"accessory_quote_id" uuid NOT NULL,
	"line_number" integer NOT NULL,
	"accessory_item_id" uuid,
	"accessory_code" varchar(100) NOT NULL,
	"description" text NOT NULL,
	"quantity" numeric(12, 3) DEFAULT '1' NOT NULL,
	"unit_price" numeric(14, 2) NOT NULL,
	"discount_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"tax_rate" numeric(5, 2) DEFAULT '18' NOT NULL,
	"tax_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"line_total" numeric(14, 2) NOT NULL,
	"fitment_required" boolean DEFAULT false NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "accessory_quotes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"quote_number" varchar(80) NOT NULL,
	"customer_id" uuid NOT NULL,
	"lead_id" uuid,
	"enquiry_id" uuid,
	"booking_id" uuid,
	"vehicle_id" uuid,
	"quoted_by" uuid NOT NULL,
	"quote_date" date NOT NULL,
	"valid_until" date,
	"sub_total" numeric(14, 2) DEFAULT '0' NOT NULL,
	"discount_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"tax_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"total_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"status" varchar(40) DEFAULT 'draft' NOT NULL,
	"notes" text
);
--> statement-breakpoint
CREATE TABLE "accessory_warranties" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"warranty_number" varchar(80) NOT NULL,
	"accessory_order_line_id" uuid NOT NULL,
	"accessory_fitment_id" uuid,
	"customer_id" uuid NOT NULL,
	"vehicle_id" uuid,
	"serial_number" varchar(120),
	"warranty_provider" varchar(120) DEFAULT 'oem' NOT NULL,
	"warranty_start_date" date NOT NULL,
	"warranty_end_date" date NOT NULL,
	"coverage_terms" text,
	"claim_count" integer DEFAULT 0 NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "accessories_catalog" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"accessory_code" varchar(100) NOT NULL,
	"accessory_name" varchar(180) NOT NULL,
	"category" varchar(80) NOT NULL,
	"sub_category" varchar(80),
	"compatible_model_id" uuid,
	"compatible_variant_id" uuid,
	"part_number" varchar(100),
	"hsn_code" varchar(20),
	"mrp" numeric(14, 2) DEFAULT '0' NOT NULL,
	"dealer_price" numeric(14, 2) DEFAULT '0' NOT NULL,
	"gst_rate" numeric(5, 2) DEFAULT '18' NOT NULL,
	"installation_required" boolean DEFAULT false NOT NULL,
	"warranty_months" integer,
	"is_active" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "vehicle_colors" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"make_id" uuid,
	"color_code" varchar(60) NOT NULL,
	"color_name" varchar(120) NOT NULL,
	"oem_color_code" varchar(80),
	"hex_code" varchar(12),
	"color_family" varchar(60),
	"finish_type" varchar(40),
	"price_premium" numeric(14, 2) DEFAULT '0' NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "vehicle_fuel_types" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"fuel_code" varchar(40) NOT NULL,
	"fuel_name" varchar(80) NOT NULL,
	"emission_category" varchar(40),
	"sort_order" integer DEFAULT 0 NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "vehicle_makes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"make_code" varchar(40) NOT NULL,
	"make_name" varchar(120) NOT NULL,
	"oem_code" varchar(60),
	"country_of_origin" varchar(80) DEFAULT 'India' NOT NULL,
	"logo_url" text,
	"is_active" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "vehicle_models" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"make_id" uuid NOT NULL,
	"model_code" varchar(80) NOT NULL,
	"model_name" varchar(160) NOT NULL,
	"model_family" varchar(100),
	"brand_channel" varchar(40),
	"body_type" varchar(60),
	"segment" varchar(60),
	"launch_year" integer,
	"oem_model_code" varchar(80),
	"is_active" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "vehicle_transmissions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"transmission_code" varchar(40) NOT NULL,
	"transmission_name" varchar(80) NOT NULL,
	"transmission_type" varchar(40) NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "vehicle_variants" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"model_id" uuid NOT NULL,
	"fuel_type_id" uuid,
	"transmission_id" uuid,
	"variant_code" varchar(100) NOT NULL,
	"variant_name" varchar(180) NOT NULL,
	"oem_variant_code" varchar(100),
	"engine_cc" integer,
	"battery_capacity_kwh" numeric(8, 2),
	"seating_capacity" integer,
	"mileage_claim" numeric(8, 2),
	"safety_rating" varchar(40),
	"feature_summary" jsonb,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "stock_aging_snapshots" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"snapshot_date" date NOT NULL,
	"vehicle_id" uuid NOT NULL,
	"variant_id" uuid,
	"color_id" uuid,
	"location_id" uuid,
	"stock_status" varchar(40) NOT NULL,
	"days_in_stock" integer NOT NULL,
	"aging_bucket" varchar(40) NOT NULL,
	"invoice_value" numeric(14, 2),
	"carrying_cost" numeric(14, 2) DEFAULT '0' NOT NULL,
	"discount_recommended" numeric(14, 2),
	"risk_level" varchar(40) DEFAULT 'normal' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "stock_locations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"location_code" varchar(80) NOT NULL,
	"location_name" varchar(180) NOT NULL,
	"location_type" varchar(60) NOT NULL,
	"address_line1" varchar(180),
	"city" varchar(100),
	"state" varchar(100),
	"pincode" varchar(12),
	"capacity_units" integer,
	"manager_user_id" uuid,
	"is_active" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "stock_movements" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"movement_number" varchar(40) NOT NULL,
	"vehicle_id" uuid NOT NULL,
	"movement_type" varchar(60) NOT NULL,
	"from_location_id" uuid,
	"to_location_id" uuid,
	"from_yard_position_id" uuid,
	"to_yard_position_id" uuid,
	"requested_by" uuid,
	"moved_by" uuid,
	"moved_at" timestamp with time zone DEFAULT now() NOT NULL,
	"movement_reason" varchar(160),
	"reference_type" varchar(60),
	"reference_id" uuid,
	"odometer_reading" integer,
	"notes" text
);
--> statement-breakpoint
CREATE TABLE "stock_receipt_lines" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"receipt_id" uuid NOT NULL,
	"vehicle_id" uuid,
	"line_number" integer NOT NULL,
	"vin" varchar(40) NOT NULL,
	"variant_id" uuid,
	"color_id" uuid,
	"invoice_value" numeric(14, 2),
	"freight_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"tax_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"acceptance_status" varchar(40) DEFAULT 'pending' NOT NULL,
	"damage_reported" boolean DEFAULT false NOT NULL,
	"remarks" text
);
--> statement-breakpoint
CREATE TABLE "stock_receipts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"receipt_number" varchar(40) NOT NULL,
	"receipt_type" varchar(60) NOT NULL,
	"source_type" varchar(60) NOT NULL,
	"source_reference" varchar(120),
	"oem_invoice_number" varchar(80),
	"transporter_name" varchar(160),
	"lr_number" varchar(80),
	"received_location_id" uuid,
	"received_by" uuid,
	"received_at" timestamp with time zone DEFAULT now() NOT NULL,
	"status" varchar(40) DEFAULT 'draft' NOT NULL,
	"total_vehicles" integer DEFAULT 0 NOT NULL,
	"accepted_vehicles" integer DEFAULT 0 NOT NULL,
	"damaged_vehicles" integer DEFAULT 0 NOT NULL,
	"notes" text
);
--> statement-breakpoint
CREATE TABLE "vehicle_vins" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"vehicle_id" uuid NOT NULL,
	"vin" varchar(40) NOT NULL,
	"chassis_number" varchar(60) NOT NULL,
	"engine_number" varchar(60),
	"barcode_value" varchar(120),
	"qr_code_url" text,
	"verification_status" varchar(40) DEFAULT 'unverified' NOT NULL,
	"verified_by" uuid,
	"verified_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "vehicles" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"stock_number" varchar(40) NOT NULL,
	"variant_id" uuid NOT NULL,
	"color_id" uuid,
	"vin" varchar(40) NOT NULL,
	"chassis_number" varchar(60) NOT NULL,
	"engine_number" varchar(60),
	"key_number" varchar(40),
	"manufacturing_month" integer,
	"manufacturing_year" integer,
	"model_year" integer,
	"invoice_number" varchar(80),
	"invoice_date" date,
	"invoice_value" numeric(14, 2),
	"landed_cost" numeric(14, 2),
	"stock_status" varchar(40) DEFAULT 'available' NOT NULL,
	"ownership_status" varchar(40) DEFAULT 'dealer_owned' NOT NULL,
	"current_location_id" uuid,
	"current_yard_position_id" uuid,
	"allocated_booking_id" uuid,
	"received_at" timestamp with time zone,
	"available_at" timestamp with time zone,
	"blocked_at" timestamp with time zone,
	"sold_at" timestamp with time zone,
	"pdi_status" varchar(40) DEFAULT 'pending' NOT NULL,
	"remarks" text
);
--> statement-breakpoint
CREATE TABLE "yard_positions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"location_id" uuid NOT NULL,
	"position_code" varchar(80) NOT NULL,
	"zone_code" varchar(40),
	"row_code" varchar(40),
	"bay_number" varchar(40),
	"current_vehicle_id" uuid,
	"capacity_units" integer DEFAULT 1 NOT NULL,
	"is_occupied" boolean DEFAULT false NOT NULL,
	"is_blocked" boolean DEFAULT false NOT NULL,
	"block_reason" varchar(160)
);
--> statement-breakpoint
CREATE TABLE "allocation_ai_suggestions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"allocation_request_id" uuid,
	"vehicle_id" uuid,
	"suggestion_batch_id" uuid NOT NULL,
	"suggestion_rank" integer NOT NULL,
	"match_score" numeric(6, 2) NOT NULL,
	"confidence_score" numeric(5, 2),
	"recommendation" varchar(80) NOT NULL,
	"rationale" text NOT NULL,
	"constraints_matched" jsonb,
	"generated_by_model" varchar(120) NOT NULL,
	"generated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"accepted_at" timestamp with time zone,
	"accepted_by" uuid,
	"rejected_at" timestamp with time zone,
	"rejection_reason" text
);
--> statement-breakpoint
CREATE TABLE "allocation_blocks" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"vehicle_id" uuid NOT NULL,
	"block_number" varchar(40) NOT NULL,
	"block_type" varchar(60) NOT NULL,
	"blocked_by" uuid NOT NULL,
	"blocked_at" timestamp with time zone DEFAULT now() NOT NULL,
	"block_until" timestamp with time zone,
	"reason_code" varchar(80) NOT NULL,
	"reason_notes" text,
	"status" varchar(40) DEFAULT 'active' NOT NULL,
	"reference_type" varchar(60),
	"reference_id" uuid
);
--> statement-breakpoint
CREATE TABLE "allocation_priority_rules" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"rule_code" varchar(80) NOT NULL,
	"rule_name" varchar(180) NOT NULL,
	"brand_code" varchar(40),
	"model_code" varchar(80),
	"variant_id" uuid,
	"rule_scope" varchar(60) DEFAULT 'branch' NOT NULL,
	"priority_weight" numeric(8, 2) DEFAULT '1' NOT NULL,
	"rule_definition" jsonb NOT NULL,
	"effective_from" timestamp with time zone DEFAULT now() NOT NULL,
	"effective_to" timestamp with time zone,
	"is_active" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "allocation_releases" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"vehicle_allocation_id" uuid,
	"allocation_block_id" uuid,
	"vehicle_id" uuid NOT NULL,
	"release_number" varchar(40) NOT NULL,
	"release_type" varchar(60) NOT NULL,
	"released_by" uuid NOT NULL,
	"released_at" timestamp with time zone DEFAULT now() NOT NULL,
	"reason_code" varchar(80) NOT NULL,
	"notes" text
);
--> statement-breakpoint
CREATE TABLE "allocation_requests" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"request_number" varchar(40) NOT NULL,
	"booking_id" uuid,
	"customer_id" uuid,
	"requested_by" uuid,
	"request_type" varchar(60) DEFAULT 'booking' NOT NULL,
	"variant_id" uuid,
	"preferred_color_id" uuid,
	"alternate_color_ids" jsonb,
	"required_by_date" date,
	"priority" integer DEFAULT 3 NOT NULL,
	"priority_reason" varchar(160),
	"status" varchar(40) DEFAULT 'pending' NOT NULL,
	"fulfilment_branch_id" uuid,
	"notes" text
);
--> statement-breakpoint
CREATE TABLE "oem_allocations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"allocation_number" varchar(40) NOT NULL,
	"oem_allocation_ref" varchar(120),
	"brand_code" varchar(40) NOT NULL,
	"allocation_month" date NOT NULL,
	"variant_id" uuid,
	"color_id" uuid,
	"allocated_quantity" integer NOT NULL,
	"received_quantity" integer DEFAULT 0 NOT NULL,
	"pending_quantity" integer DEFAULT 0 NOT NULL,
	"allocation_status" varchar(40) DEFAULT 'open' NOT NULL,
	"expected_dispatch_date" date,
	"expected_arrival_date" date,
	"oem_remarks" text
);
--> statement-breakpoint
CREATE TABLE "vehicle_allocations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"allocation_request_id" uuid,
	"booking_id" uuid,
	"vehicle_id" uuid NOT NULL,
	"allocation_number" varchar(40) NOT NULL,
	"allocation_type" varchar(60) DEFAULT 'manual' NOT NULL,
	"allocated_by" uuid,
	"allocated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"allocation_status" varchar(40) DEFAULT 'allocated' NOT NULL,
	"expires_at" timestamp with time zone,
	"released_at" timestamp with time zone,
	"release_reason" varchar(160),
	"customer_commitment_date" date,
	"notes" text
);
--> statement-breakpoint
CREATE TABLE "damage_photos" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"damage_record_id" uuid NOT NULL,
	"photo_type" varchar(60) NOT NULL,
	"file_url" text NOT NULL,
	"thumbnail_url" text,
	"file_hash" varchar(128),
	"captured_at" timestamp with time zone DEFAULT now() NOT NULL,
	"captured_by" uuid,
	"geo_latitude" numeric(10, 7),
	"geo_longitude" numeric(10, 7),
	"annotation_payload" jsonb
);
--> statement-breakpoint
CREATE TABLE "damage_records" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"damage_number" varchar(40) NOT NULL,
	"vehicle_id" uuid,
	"transit_vehicle_id" uuid,
	"reported_at" timestamp with time zone DEFAULT now() NOT NULL,
	"reported_by" uuid,
	"damage_source" varchar(60) NOT NULL,
	"damage_area" varchar(120) NOT NULL,
	"damage_type" varchar(80) NOT NULL,
	"severity" varchar(40) DEFAULT 'minor' NOT NULL,
	"estimated_repair_cost" numeric(14, 2),
	"claim_required" boolean DEFAULT false NOT NULL,
	"claim_number" varchar(120),
	"repair_status" varchar(40) DEFAULT 'pending' NOT NULL,
	"resolved_at" timestamp with time zone,
	"description" text
);
--> statement-breakpoint
CREATE TABLE "pdi_checklists" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"checklist_code" varchar(80) NOT NULL,
	"checklist_name" varchar(180) NOT NULL,
	"brand_code" varchar(40),
	"model_code" varchar(80),
	"checklist_type" varchar(60) DEFAULT 'standard' NOT NULL,
	"version_number" integer DEFAULT 1 NOT NULL,
	"effective_from" date NOT NULL,
	"effective_to" date,
	"checklist_items" jsonb NOT NULL,
	"mandatory_pass_percentage" numeric(5, 2) DEFAULT '100' NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "pdi_defects" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"inspection_id" uuid NOT NULL,
	"vehicle_id" uuid,
	"defect_code" varchar(80) NOT NULL,
	"defect_category" varchar(80) NOT NULL,
	"defect_description" text NOT NULL,
	"severity" varchar(40) DEFAULT 'minor' NOT NULL,
	"is_blocking_delivery" boolean DEFAULT false NOT NULL,
	"assigned_to" uuid,
	"target_resolution_at" timestamp with time zone,
	"resolution_status" varchar(40) DEFAULT 'open' NOT NULL,
	"resolved_at" timestamp with time zone,
	"resolution_notes" text,
	"repair_cost" numeric(14, 2)
);
--> statement-breakpoint
CREATE TABLE "pdi_inspections" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"inspection_number" varchar(40) NOT NULL,
	"vehicle_id" uuid NOT NULL,
	"checklist_id" uuid,
	"inspection_type" varchar(60) DEFAULT 'receipt' NOT NULL,
	"inspector_user_id" uuid,
	"started_at" timestamp with time zone,
	"completed_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'pending' NOT NULL,
	"pass_percentage" numeric(5, 2),
	"overall_result" varchar(40),
	"odometer_reading" integer,
	"battery_voltage" numeric(5, 2),
	"fuel_level_percent" integer,
	"checklist_responses" jsonb,
	"remarks" text
);
--> statement-breakpoint
CREATE TABLE "transit_shipments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"shipment_number" varchar(40) NOT NULL,
	"oem_dispatch_ref" varchar(120),
	"transporter_name" varchar(160) NOT NULL,
	"transporter_gstin" varchar(24),
	"lr_number" varchar(80),
	"truck_number" varchar(40),
	"driver_name" varchar(120),
	"driver_mobile" varchar(20),
	"origin_location" varchar(180) NOT NULL,
	"destination_location_id" uuid,
	"dispatched_at" timestamp with time zone,
	"expected_arrival_at" timestamp with time zone,
	"arrived_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'in_transit' NOT NULL,
	"total_vehicles" integer DEFAULT 0 NOT NULL,
	"freight_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"tracking_url" text,
	"notes" text
);
--> statement-breakpoint
CREATE TABLE "transit_vehicles" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"shipment_id" uuid NOT NULL,
	"vehicle_id" uuid,
	"vin" varchar(40) NOT NULL,
	"sequence_number" integer NOT NULL,
	"loading_position" varchar(60),
	"dispatch_condition" varchar(60) DEFAULT 'ok' NOT NULL,
	"arrival_condition" varchar(60),
	"received_at" timestamp with time zone,
	"received_by" uuid,
	"status" varchar(40) DEFAULT 'in_transit' NOT NULL,
	"remarks" text
);
--> statement-breakpoint
CREATE TABLE "accessory_grn_lines" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"accessory_grn_id" uuid NOT NULL,
	"accessory_item_id" uuid NOT NULL,
	"line_number" integer NOT NULL,
	"part_number" varchar(120),
	"batch_number" varchar(80),
	"serial_numbers" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"received_quantity" numeric(14, 3) NOT NULL,
	"accepted_quantity" numeric(14, 3) DEFAULT '0' NOT NULL,
	"rejected_quantity" numeric(14, 3) DEFAULT '0' NOT NULL,
	"unit_cost" numeric(14, 2) NOT NULL,
	"tax_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"line_total" numeric(14, 2) NOT NULL,
	"expiry_date" date,
	"status" varchar(40) DEFAULT 'received' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "accessory_grns" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"grn_number" varchar(80) NOT NULL,
	"warehouse_id" uuid NOT NULL,
	"supplier_id" uuid,
	"supplier_name" varchar(180) NOT NULL,
	"purchase_order_number" varchar(100),
	"invoice_number" varchar(100),
	"invoice_date" date,
	"received_at" timestamp with time zone DEFAULT now() NOT NULL,
	"received_by" uuid,
	"total_items" integer DEFAULT 0 NOT NULL,
	"total_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"qc_status" varchar(40) DEFAULT 'pending' NOT NULL,
	"status" varchar(40) DEFAULT 'received' NOT NULL,
	"documents" jsonb DEFAULT '[]'::jsonb NOT NULL
);
--> statement-breakpoint
CREATE TABLE "accessory_items" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"item_code" varchar(100) NOT NULL,
	"item_name" varchar(180) NOT NULL,
	"category" varchar(80) NOT NULL,
	"sub_category" varchar(80),
	"part_number" varchar(120),
	"hsn_code" varchar(20),
	"unit_of_measure" varchar(24) DEFAULT 'EA' NOT NULL,
	"brand_code" varchar(60),
	"compatible_models" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"mrp" numeric(14, 2) DEFAULT '0' NOT NULL,
	"dealer_cost" numeric(14, 2) DEFAULT '0' NOT NULL,
	"gst_rate" numeric(5, 2) DEFAULT '18' NOT NULL,
	"warranty_months" integer DEFAULT 12 NOT NULL,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "accessory_stock_levels" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"accessory_item_id" uuid NOT NULL,
	"warehouse_id" uuid NOT NULL,
	"bin_location" varchar(80),
	"quantity_on_hand" numeric(14, 3) DEFAULT '0' NOT NULL,
	"quantity_reserved" numeric(14, 3) DEFAULT '0' NOT NULL,
	"quantity_available" numeric(14, 3) DEFAULT '0' NOT NULL,
	"reorder_point" numeric(14, 3) DEFAULT '0' NOT NULL,
	"reorder_quantity" numeric(14, 3) DEFAULT '0' NOT NULL,
	"average_cost" numeric(14, 2) DEFAULT '0' NOT NULL,
	"last_counted_at" timestamp with time zone,
	"status" varchar(40) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "accessory_stock_movements" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"movement_number" varchar(80) NOT NULL,
	"accessory_item_id" uuid NOT NULL,
	"warehouse_id" uuid NOT NULL,
	"movement_type" varchar(60) NOT NULL,
	"reference_type" varchar(60),
	"reference_id" uuid,
	"movement_date" timestamp with time zone DEFAULT now() NOT NULL,
	"quantity" numeric(14, 3) NOT NULL,
	"unit_cost" numeric(14, 2) DEFAULT '0' NOT NULL,
	"balance_after" numeric(14, 3) NOT NULL,
	"reason_code" varchar(80),
	"remarks" text,
	"status" varchar(40) DEFAULT 'posted' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "insurance_addons" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"insurance_company_id" uuid NOT NULL,
	"insurance_product_id" uuid,
	"addon_code" varchar(48) NOT NULL,
	"addon_name" varchar(160) NOT NULL,
	"addon_type" varchar(48) NOT NULL,
	"description" text,
	"vehicle_category" varchar(48),
	"min_vehicle_age_months" integer,
	"max_vehicle_age_months" integer,
	"premium_basis" varchar(32) NOT NULL,
	"premium_rate" numeric(7, 4),
	"flat_premium_amount" numeric(14, 2),
	"taxable" boolean DEFAULT true NOT NULL,
	"effective_from" date NOT NULL,
	"effective_to" date,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "insurance_commission_slabs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"insurance_product_id" uuid NOT NULL,
	"slab_code" varchar(48) NOT NULL,
	"policy_category" varchar(48),
	"vehicle_category" varchar(48),
	"premium_from" numeric(14, 2) NOT NULL,
	"premium_to" numeric(14, 2),
	"commission_type" varchar(24) NOT NULL,
	"commission_rate" numeric(7, 4),
	"flat_amount" numeric(14, 2),
	"clawback_days" integer DEFAULT 0 NOT NULL,
	"payout_frequency" varchar(24) DEFAULT 'monthly' NOT NULL,
	"effective_from" date NOT NULL,
	"effective_to" date,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "insurance_companies" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"company_code" varchar(32) NOT NULL,
	"company_name" varchar(160) NOT NULL,
	"irda_registration_number" varchar(64) NOT NULL,
	"company_type" varchar(48) NOT NULL,
	"gstin" varchar(15),
	"headquarters_city" varchar(80),
	"support_phone" varchar(24),
	"support_email" varchar(160),
	"portal_url" text,
	"api_integration_enabled" boolean DEFAULT false NOT NULL,
	"priority_rank" integer DEFAULT 100 NOT NULL,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "insurance_products" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"insurance_company_id" uuid NOT NULL,
	"product_code" varchar(48) NOT NULL,
	"product_name" varchar(160) NOT NULL,
	"product_type" varchar(48) NOT NULL,
	"policy_category" varchar(48) NOT NULL,
	"vehicle_category" varchar(48) NOT NULL,
	"coverage_type" varchar(48) NOT NULL,
	"min_idv_percent" numeric(5, 2),
	"max_idv_percent" numeric(5, 2),
	"own_damage_term_years" integer DEFAULT 1 NOT NULL,
	"third_party_term_years" integer DEFAULT 3 NOT NULL,
	"cashless_garage_network" boolean DEFAULT true NOT NULL,
	"effective_from" date NOT NULL,
	"effective_to" date,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "insurance_claim_documents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"insurance_claim_id" uuid NOT NULL,
	"document_type" varchar(64) NOT NULL,
	"file_name" varchar(240) NOT NULL,
	"file_url" text NOT NULL,
	"mime_type" varchar(96),
	"file_size_bytes" integer,
	"verification_status" varchar(32) DEFAULT 'pending' NOT NULL,
	"uploaded_at" timestamp with time zone DEFAULT now() NOT NULL,
	"status" varchar(32) DEFAULT 'uploaded' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "insurance_claims" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"insurance_policy_id" uuid NOT NULL,
	"claim_number" varchar(96) NOT NULL,
	"customer_id" uuid NOT NULL,
	"vehicle_id" uuid,
	"claim_type" varchar(48) NOT NULL,
	"incident_date" date NOT NULL,
	"reported_at" timestamp with time zone NOT NULL,
	"incident_location" text,
	"estimated_loss_amount" numeric(14, 2),
	"approved_claim_amount" numeric(14, 2),
	"surveyor_name" varchar(120),
	"surveyor_phone" varchar(24),
	"workshop_id" uuid,
	"cashless" boolean DEFAULT false NOT NULL,
	"status" varchar(32) DEFAULT 'reported' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "insurance_commissions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"insurance_policy_id" uuid NOT NULL,
	"insurance_commission_slab_id" uuid,
	"commission_number" varchar(96) NOT NULL,
	"premium_amount" numeric(14, 2) NOT NULL,
	"commission_rate" numeric(7, 4),
	"commission_amount" numeric(14, 2) NOT NULL,
	"gst_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"tds_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"net_receivable_amount" numeric(14, 2) NOT NULL,
	"payout_due_date" date,
	"payout_received_at" timestamp with time zone,
	"utr_number" varchar(96),
	"status" varchar(32) DEFAULT 'accrued' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "insurance_policies" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"policy_number" varchar(96) NOT NULL,
	"insurance_quote_id" uuid,
	"sales_booking_id" uuid,
	"customer_id" uuid NOT NULL,
	"vehicle_id" uuid,
	"insurance_company_id" uuid NOT NULL,
	"insurance_product_id" uuid NOT NULL,
	"policy_type" varchar(48) NOT NULL,
	"policy_start_date" date NOT NULL,
	"policy_end_date" date NOT NULL,
	"od_end_date" date,
	"tp_end_date" date,
	"idv_amount" numeric(14, 2) NOT NULL,
	"net_premium" numeric(14, 2) NOT NULL,
	"gst_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"gross_premium" numeric(14, 2) NOT NULL,
	"policy_document_url" text,
	"payment_reference" varchar(96),
	"issued_at" timestamp with time zone,
	"status" varchar(32) DEFAULT 'issued' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "insurance_policy_addons" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"insurance_policy_id" uuid NOT NULL,
	"insurance_addon_id" uuid NOT NULL,
	"addon_premium" numeric(14, 2) NOT NULL,
	"gst_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"coverage_limit_amount" numeric(14, 2),
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "insurance_quote_addons" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"insurance_quote_id" uuid NOT NULL,
	"insurance_addon_id" uuid NOT NULL,
	"addon_premium" numeric(14, 2) NOT NULL,
	"gst_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"discount_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"total_amount" numeric(14, 2) NOT NULL,
	"selected" boolean DEFAULT true NOT NULL,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "insurance_quotes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"quote_number" varchar(64) NOT NULL,
	"sales_booking_id" uuid,
	"customer_id" uuid NOT NULL,
	"vehicle_id" uuid,
	"insurance_company_id" uuid NOT NULL,
	"insurance_product_id" uuid NOT NULL,
	"quote_date" date NOT NULL,
	"valid_until" date,
	"registration_type" varchar(32) NOT NULL,
	"vehicle_category" varchar(48) NOT NULL,
	"ex_showroom_price" numeric(14, 2) NOT NULL,
	"idv_amount" numeric(14, 2) NOT NULL,
	"own_damage_premium" numeric(14, 2) DEFAULT '0' NOT NULL,
	"third_party_premium" numeric(14, 2) DEFAULT '0' NOT NULL,
	"addon_premium" numeric(14, 2) DEFAULT '0' NOT NULL,
	"gst_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"total_premium" numeric(14, 2) NOT NULL,
	"ncb_percent" numeric(5, 2),
	"status" varchar(32) DEFAULT 'quoted' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "insurance_renewals" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"previous_policy_id" uuid NOT NULL,
	"renewal_policy_id" uuid,
	"customer_id" uuid NOT NULL,
	"vehicle_id" uuid,
	"renewal_due_date" date NOT NULL,
	"reminder_stage" varchar(32) DEFAULT 'not_started' NOT NULL,
	"first_reminder_at" timestamp with time zone,
	"last_reminder_at" timestamp with time zone,
	"quoted_premium" numeric(14, 2),
	"renewed_premium" numeric(14, 2),
	"lost_reason" text,
	"status" varchar(32) DEFAULT 'due' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "insurance_status_history" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"insurance_policy_id" uuid,
	"insurance_quote_id" uuid,
	"insurance_claim_id" uuid,
	"entity_type" varchar(32) NOT NULL,
	"from_status" varchar(32),
	"to_status" varchar(32) NOT NULL,
	"changed_by" uuid,
	"changed_at" timestamp with time zone DEFAULT now() NOT NULL,
	"reason_code" varchar(64),
	"remarks" text,
	"status" varchar(32) DEFAULT 'recorded' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "fastag_issuances" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"registration_application_id" uuid NOT NULL,
	"customer_id" uuid NOT NULL,
	"vehicle_id" uuid NOT NULL,
	"issuing_bank" varchar(120) NOT NULL,
	"fastag_serial_number" varchar(96) NOT NULL,
	"wallet_id" varchar(96),
	"activation_date" date,
	"initial_recharge_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"kyc_reference" varchar(96),
	"status" varchar(32) DEFAULT 'issued' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "hsrp_orders" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"registration_application_id" uuid NOT NULL,
	"order_number" varchar(96) NOT NULL,
	"vendor_code" varchar(48),
	"registration_number" varchar(32),
	"front_plate_serial_number" varchar(64),
	"rear_plate_serial_number" varchar(64),
	"sticker_serial_number" varchar(64),
	"order_date" date NOT NULL,
	"expected_fitment_date" date,
	"fitted_at" timestamp with time zone,
	"fitment_location" text,
	"amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"status" varchar(32) DEFAULT 'ordered' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "hypothecation_records" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"registration_application_id" uuid NOT NULL,
	"lender_id" uuid,
	"lender_type" varchar(24),
	"financer_name" varchar(160) NOT NULL,
	"loan_application_id" uuid,
	"hypothecation_type" varchar(48) NOT NULL,
	"endorsement_number" varchar(96),
	"start_date" date,
	"removal_requested_at" timestamp with time zone,
	"removed_at" timestamp with time zone,
	"noc_document_url" text,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "rc_transfers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"transfer_number" varchar(64) NOT NULL,
	"registration_application_id" uuid,
	"rto_office_id" uuid NOT NULL,
	"existing_registration_number" varchar(32) NOT NULL,
	"transfer_type" varchar(48) NOT NULL,
	"seller_customer_id" uuid,
	"buyer_customer_id" uuid NOT NULL,
	"vehicle_id" uuid NOT NULL,
	"transfer_date" date,
	"ownership_serial_number" integer,
	"noc_required" varchar(8) DEFAULT 'no' NOT NULL,
	"status" varchar(32) DEFAULT 'draft' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "registration_applications" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"application_number" varchar(64) NOT NULL,
	"sales_booking_id" uuid,
	"customer_id" uuid NOT NULL,
	"vehicle_id" uuid NOT NULL,
	"rto_office_id" uuid NOT NULL,
	"application_type" varchar(48) NOT NULL,
	"registration_type" varchar(48) NOT NULL,
	"vehicle_class" varchar(48) NOT NULL,
	"chassis_number" varchar(64) NOT NULL,
	"engine_number" varchar(64) NOT NULL,
	"temporary_registration_number" varchar(32),
	"permanent_registration_number" varchar(32),
	"application_date" date NOT NULL,
	"submitted_at" timestamp with time zone,
	"approved_at" timestamp with time zone,
	"assigned_agent_id" uuid,
	"status" varchar(32) DEFAULT 'draft' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "registration_documents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"registration_application_id" uuid NOT NULL,
	"document_type" varchar(64) NOT NULL,
	"document_number" varchar(80),
	"file_name" varchar(240) NOT NULL,
	"file_url" text NOT NULL,
	"mime_type" varchar(96),
	"file_size_bytes" integer,
	"verification_status" varchar(32) DEFAULT 'pending' NOT NULL,
	"verified_by" uuid,
	"verified_at" timestamp with time zone,
	"rejection_reason" text,
	"status" varchar(32) DEFAULT 'uploaded' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "rto_fee_payments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"registration_application_id" uuid NOT NULL,
	"rto_office_id" uuid NOT NULL,
	"challan_number" varchar(96) NOT NULL,
	"fee_type" varchar(64) NOT NULL,
	"fee_amount" numeric(14, 2) NOT NULL,
	"tax_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"penalty_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"total_amount" numeric(14, 2) NOT NULL,
	"payment_mode" varchar(48),
	"payment_reference" varchar(96),
	"paid_at" timestamp with time zone,
	"receipt_url" text,
	"status" varchar(32) DEFAULT 'pending' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "rto_offices" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"rto_code" varchar(16) NOT NULL,
	"rto_name" varchar(160) NOT NULL,
	"state_code" varchar(8) NOT NULL,
	"state_name" varchar(80) NOT NULL,
	"district" varchar(80),
	"office_type" varchar(48) NOT NULL,
	"address_line1" text,
	"city" varchar(80),
	"pincode" varchar(12),
	"contact_phone" varchar(24),
	"contact_email" varchar(160),
	"jurisdiction_description" text,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "rto_status_history" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"registration_application_id" uuid,
	"rc_transfer_id" uuid,
	"entity_type" varchar(32) NOT NULL,
	"from_status" varchar(32),
	"to_status" varchar(32) NOT NULL,
	"changed_by" uuid,
	"changed_at" timestamp with time zone DEFAULT now() NOT NULL,
	"remarks" text,
	"status" varchar(32) DEFAULT 'recorded' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "smart_cards" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"registration_application_id" uuid NOT NULL,
	"smart_card_number" varchar(96) NOT NULL,
	"rc_number" varchar(32) NOT NULL,
	"issued_date" date,
	"received_at_dealer_at" timestamp with time zone,
	"delivered_to_customer_at" timestamp with time zone,
	"courier_name" varchar(80),
	"courier_tracking_number" varchar(96),
	"status" varchar(32) DEFAULT 'pending' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "temporary_registrations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"registration_application_id" uuid NOT NULL,
	"temporary_registration_number" varchar(32) NOT NULL,
	"rto_office_id" uuid NOT NULL,
	"issue_date" date NOT NULL,
	"expiry_date" date NOT NULL,
	"permit_type" varchar(48) NOT NULL,
	"fee_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"certificate_url" text,
	"extended_from_temporary_registration_id" uuid,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
ALTER TABLE "asset_depreciations" ADD CONSTRAINT "asset_depreciations_fixed_asset_id_fixed_assets_id_fk" FOREIGN KEY ("fixed_asset_id") REFERENCES "public"."fixed_assets"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "asset_depreciations" ADD CONSTRAINT "asset_depreciations_fiscal_period_id_fiscal_periods_id_fk" FOREIGN KEY ("fiscal_period_id") REFERENCES "public"."fiscal_periods"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "asset_depreciations" ADD CONSTRAINT "asset_depreciations_journal_entry_id_journal_entries_id_fk" FOREIGN KEY ("journal_entry_id") REFERENCES "public"."journal_entries"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "budget_lines" ADD CONSTRAINT "budget_lines_budget_id_budgets_id_fk" FOREIGN KEY ("budget_id") REFERENCES "public"."budgets"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "budget_lines" ADD CONSTRAINT "budget_lines_ledger_account_id_ledger_accounts_id_fk" FOREIGN KEY ("ledger_account_id") REFERENCES "public"."ledger_accounts"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "budgets" ADD CONSTRAINT "budgets_ledger_id_ledgers_id_fk" FOREIGN KEY ("ledger_id") REFERENCES "public"."ledgers"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "fiscal_periods" ADD CONSTRAINT "fiscal_periods_ledger_id_ledgers_id_fk" FOREIGN KEY ("ledger_id") REFERENCES "public"."ledgers"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "fixed_assets" ADD CONSTRAINT "fixed_assets_ledger_id_ledgers_id_fk" FOREIGN KEY ("ledger_id") REFERENCES "public"."ledgers"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "journal_entries" ADD CONSTRAINT "journal_entries_ledger_id_ledgers_id_fk" FOREIGN KEY ("ledger_id") REFERENCES "public"."ledgers"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "journal_lines" ADD CONSTRAINT "journal_lines_journal_entry_id_journal_entries_id_fk" FOREIGN KEY ("journal_entry_id") REFERENCES "public"."journal_entries"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "journal_lines" ADD CONSTRAINT "journal_lines_ledger_account_id_ledger_accounts_id_fk" FOREIGN KEY ("ledger_account_id") REFERENCES "public"."ledger_accounts"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ledger_accounts" ADD CONSTRAINT "ledger_accounts_ledger_id_ledgers_id_fk" FOREIGN KEY ("ledger_id") REFERENCES "public"."ledgers"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "credit_notes" ADD CONSTRAINT "credit_notes_invoice_id_invoices_id_fk" FOREIGN KEY ("invoice_id") REFERENCES "public"."invoices"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "debit_notes" ADD CONSTRAINT "debit_notes_invoice_id_invoices_id_fk" FOREIGN KEY ("invoice_id") REFERENCES "public"."invoices"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "e_invoices" ADD CONSTRAINT "e_invoices_invoice_id_invoices_id_fk" FOREIGN KEY ("invoice_id") REFERENCES "public"."invoices"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "e_way_bills" ADD CONSTRAINT "e_way_bills_invoice_id_invoices_id_fk" FOREIGN KEY ("invoice_id") REFERENCES "public"."invoices"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "e_way_bills" ADD CONSTRAINT "e_way_bills_e_invoice_id_e_invoices_id_fk" FOREIGN KEY ("e_invoice_id") REFERENCES "public"."e_invoices"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "hsn_sac_codes" ADD CONSTRAINT "hsn_sac_codes_default_tax_code_id_tax_codes_id_fk" FOREIGN KEY ("default_tax_code_id") REFERENCES "public"."tax_codes"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "invoice_lines" ADD CONSTRAINT "invoice_lines_invoice_id_invoices_id_fk" FOREIGN KEY ("invoice_id") REFERENCES "public"."invoices"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "invoice_lines" ADD CONSTRAINT "invoice_lines_hsn_sac_code_id_hsn_sac_codes_id_fk" FOREIGN KEY ("hsn_sac_code_id") REFERENCES "public"."hsn_sac_codes"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "invoice_lines" ADD CONSTRAINT "invoice_lines_tax_code_id_tax_codes_id_fk" FOREIGN KEY ("tax_code_id") REFERENCES "public"."tax_codes"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "invoice_tax_lines" ADD CONSTRAINT "invoice_tax_lines_invoice_id_invoices_id_fk" FOREIGN KEY ("invoice_id") REFERENCES "public"."invoices"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "invoice_tax_lines" ADD CONSTRAINT "invoice_tax_lines_invoice_line_id_invoice_lines_id_fk" FOREIGN KEY ("invoice_line_id") REFERENCES "public"."invoice_lines"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "invoice_tax_lines" ADD CONSTRAINT "invoice_tax_lines_tax_code_id_tax_codes_id_fk" FOREIGN KEY ("tax_code_id") REFERENCES "public"."tax_codes"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "receipt_allocations" ADD CONSTRAINT "receipt_allocations_receipt_id_receipts_id_fk" FOREIGN KEY ("receipt_id") REFERENCES "public"."receipts"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "receipt_allocations" ADD CONSTRAINT "receipt_allocations_invoice_id_invoices_id_fk" FOREIGN KEY ("invoice_id") REFERENCES "public"."invoices"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "call_logs" ADD CONSTRAINT "call_logs_thread_id_communication_threads_id_fk" FOREIGN KEY ("thread_id") REFERENCES "public"."communication_threads"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "call_logs" ADD CONSTRAINT "call_logs_message_id_communication_messages_id_fk" FOREIGN KEY ("message_id") REFERENCES "public"."communication_messages"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "call_logs" ADD CONSTRAINT "call_logs_lead_id_leads_id_fk" FOREIGN KEY ("lead_id") REFERENCES "public"."leads"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "call_logs" ADD CONSTRAINT "call_logs_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "communication_messages" ADD CONSTRAINT "communication_messages_thread_id_communication_threads_id_fk" FOREIGN KEY ("thread_id") REFERENCES "public"."communication_threads"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "communication_threads" ADD CONSTRAINT "communication_threads_lead_id_leads_id_fk" FOREIGN KEY ("lead_id") REFERENCES "public"."leads"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "communication_threads" ADD CONSTRAINT "communication_threads_enquiry_id_enquiries_id_fk" FOREIGN KEY ("enquiry_id") REFERENCES "public"."enquiries"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "communication_threads" ADD CONSTRAINT "communication_threads_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "email_messages" ADD CONSTRAINT "email_messages_message_id_communication_messages_id_fk" FOREIGN KEY ("message_id") REFERENCES "public"."communication_messages"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sms_messages" ADD CONSTRAINT "sms_messages_message_id_communication_messages_id_fk" FOREIGN KEY ("message_id") REFERENCES "public"."communication_messages"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "whatsapp_messages" ADD CONSTRAINT "whatsapp_messages_message_id_communication_messages_id_fk" FOREIGN KEY ("message_id") REFERENCES "public"."communication_messages"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "customer_insights" ADD CONSTRAINT "customer_insights_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "customer_lifetime_value" ADD CONSTRAINT "customer_lifetime_value_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "customer_timeline_events" ADD CONSTRAINT "customer_timeline_events_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "customer_addresses" ADD CONSTRAINT "customer_addresses_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "customer_consent" ADD CONSTRAINT "customer_consent_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "customer_contacts" ADD CONSTRAINT "customer_contacts_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "customer_documents" ADD CONSTRAINT "customer_documents_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "customer_family_members" ADD CONSTRAINT "customer_family_members_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "customer_preferences" ADD CONSTRAINT "customer_preferences_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "customer_profiles" ADD CONSTRAINT "customer_profiles_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "customer_segment_members" ADD CONSTRAINT "customer_segment_members_segment_id_customer_segments_id_fk" FOREIGN KEY ("segment_id") REFERENCES "public"."customer_segments"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "customer_segment_members" ADD CONSTRAINT "customer_segment_members_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "customer_vehicles_owned" ADD CONSTRAINT "customer_vehicles_owned_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "enquiries" ADD CONSTRAINT "enquiries_lead_id_leads_id_fk" FOREIGN KEY ("lead_id") REFERENCES "public"."leads"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "enquiry_competitors" ADD CONSTRAINT "enquiry_competitors_enquiry_id_enquiries_id_fk" FOREIGN KEY ("enquiry_id") REFERENCES "public"."enquiries"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "enquiry_lines" ADD CONSTRAINT "enquiry_lines_enquiry_id_enquiries_id_fk" FOREIGN KEY ("enquiry_id") REFERENCES "public"."enquiries"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "enquiry_lost_reasons" ADD CONSTRAINT "enquiry_lost_reasons_enquiry_id_enquiries_id_fk" FOREIGN KEY ("enquiry_id") REFERENCES "public"."enquiries"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "enquiry_status_history" ADD CONSTRAINT "enquiry_status_history_enquiry_id_enquiries_id_fk" FOREIGN KEY ("enquiry_id") REFERENCES "public"."enquiries"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "followup_outcomes" ADD CONSTRAINT "followup_outcomes_followup_id_followups_id_fk" FOREIGN KEY ("followup_id") REFERENCES "public"."followups"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "followup_schedules" ADD CONSTRAINT "followup_schedules_template_id_followup_templates_id_fk" FOREIGN KEY ("template_id") REFERENCES "public"."followup_templates"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "followups" ADD CONSTRAINT "followups_lead_id_leads_id_fk" FOREIGN KEY ("lead_id") REFERENCES "public"."leads"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "followups" ADD CONSTRAINT "followups_enquiry_id_enquiries_id_fk" FOREIGN KEY ("enquiry_id") REFERENCES "public"."enquiries"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "followups" ADD CONSTRAINT "followups_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "followups" ADD CONSTRAINT "followups_template_id_followup_templates_id_fk" FOREIGN KEY ("template_id") REFERENCES "public"."followup_templates"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "campaign_touchpoints" ADD CONSTRAINT "campaign_touchpoints_campaign_id_utm_campaigns_id_fk" FOREIGN KEY ("campaign_id") REFERENCES "public"."utm_campaigns"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "campaign_touchpoints" ADD CONSTRAINT "campaign_touchpoints_lead_source_id_lead_sources_id_fk" FOREIGN KEY ("lead_source_id") REFERENCES "public"."lead_sources"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lead_sources" ADD CONSTRAINT "lead_sources_channel_id_lead_source_channels_id_fk" FOREIGN KEY ("channel_id") REFERENCES "public"."lead_source_channels"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "utm_campaigns" ADD CONSTRAINT "utm_campaigns_lead_source_id_lead_sources_id_fk" FOREIGN KEY ("lead_source_id") REFERENCES "public"."lead_sources"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lead_assignment_rules" ADD CONSTRAINT "lead_assignment_rules_source_id_lead_sources_id_fk" FOREIGN KEY ("source_id") REFERENCES "public"."lead_sources"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lead_assignment_rules" ADD CONSTRAINT "lead_assignment_rules_channel_id_lead_source_channels_id_fk" FOREIGN KEY ("channel_id") REFERENCES "public"."lead_source_channels"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lead_assignments" ADD CONSTRAINT "lead_assignments_lead_id_leads_id_fk" FOREIGN KEY ("lead_id") REFERENCES "public"."leads"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lead_duplicates" ADD CONSTRAINT "lead_duplicates_lead_id_leads_id_fk" FOREIGN KEY ("lead_id") REFERENCES "public"."leads"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lead_duplicates" ADD CONSTRAINT "lead_duplicates_duplicate_lead_id_leads_id_fk" FOREIGN KEY ("duplicate_lead_id") REFERENCES "public"."leads"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lead_interests" ADD CONSTRAINT "lead_interests_lead_id_leads_id_fk" FOREIGN KEY ("lead_id") REFERENCES "public"."leads"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lead_merge_history" ADD CONSTRAINT "lead_merge_history_surviving_lead_id_leads_id_fk" FOREIGN KEY ("surviving_lead_id") REFERENCES "public"."leads"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lead_merge_history" ADD CONSTRAINT "lead_merge_history_merged_lead_id_leads_id_fk" FOREIGN KEY ("merged_lead_id") REFERENCES "public"."leads"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lead_score_history" ADD CONSTRAINT "lead_score_history_lead_id_leads_id_fk" FOREIGN KEY ("lead_id") REFERENCES "public"."leads"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lead_score_history" ADD CONSTRAINT "lead_score_history_lead_score_id_lead_scores_id_fk" FOREIGN KEY ("lead_score_id") REFERENCES "public"."lead_scores"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lead_scores" ADD CONSTRAINT "lead_scores_lead_id_leads_id_fk" FOREIGN KEY ("lead_id") REFERENCES "public"."leads"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lead_status_history" ADD CONSTRAINT "lead_status_history_lead_id_leads_id_fk" FOREIGN KEY ("lead_id") REFERENCES "public"."leads"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lead_tags" ADD CONSTRAINT "lead_tags_lead_id_leads_id_fk" FOREIGN KEY ("lead_id") REFERENCES "public"."leads"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "leads" ADD CONSTRAINT "leads_source_id_lead_sources_id_fk" FOREIGN KEY ("source_id") REFERENCES "public"."lead_sources"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "leads" ADD CONSTRAINT "leads_source_channel_id_lead_source_channels_id_fk" FOREIGN KEY ("source_channel_id") REFERENCES "public"."lead_source_channels"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "leads" ADD CONSTRAINT "leads_campaign_id_utm_campaigns_id_fk" FOREIGN KEY ("campaign_id") REFERENCES "public"."utm_campaigns"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "leads" ADD CONSTRAINT "leads_first_touchpoint_id_campaign_touchpoints_id_fk" FOREIGN KEY ("first_touchpoint_id") REFERENCES "public"."campaign_touchpoints"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ad_clicks" ADD CONSTRAINT "ad_clicks_landing_page_id_landing_pages_id_fk" FOREIGN KEY ("landing_page_id") REFERENCES "public"."landing_pages"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "attribution_paths" ADD CONSTRAINT "attribution_paths_lead_id_leads_id_fk" FOREIGN KEY ("lead_id") REFERENCES "public"."leads"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "event_registrations" ADD CONSTRAINT "event_registrations_event_campaign_id_event_campaigns_id_fk" FOREIGN KEY ("event_campaign_id") REFERENCES "public"."event_campaigns"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "event_registrations" ADD CONSTRAINT "event_registrations_lead_id_leads_id_fk" FOREIGN KEY ("lead_id") REFERENCES "public"."leads"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "form_submissions" ADD CONSTRAINT "form_submissions_landing_page_id_landing_pages_id_fk" FOREIGN KEY ("landing_page_id") REFERENCES "public"."landing_pages"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "form_submissions" ADD CONSTRAINT "form_submissions_lead_id_leads_id_fk" FOREIGN KEY ("lead_id") REFERENCES "public"."leads"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "call_agents" ADD CONSTRAINT "call_agents_primary_queue_id_call_queues_id_fk" FOREIGN KEY ("primary_queue_id") REFERENCES "public"."call_queues"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "call_assignments" ADD CONSTRAINT "call_assignments_queue_id_call_queues_id_fk" FOREIGN KEY ("queue_id") REFERENCES "public"."call_queues"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "call_assignments" ADD CONSTRAINT "call_assignments_agent_id_call_agents_id_fk" FOREIGN KEY ("agent_id") REFERENCES "public"."call_agents"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "csi_answers" ADD CONSTRAINT "csi_answers_question_id_csi_questions_id_fk" FOREIGN KEY ("question_id") REFERENCES "public"."csi_questions"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "escalation_matrix_levels" ADD CONSTRAINT "escalation_matrix_levels_escalation_matrix_id_escalation_matrices_id_fk" FOREIGN KEY ("escalation_matrix_id") REFERENCES "public"."escalation_matrices"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "knowledge_articles" ADD CONSTRAINT "knowledge_articles_category_id_knowledge_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."knowledge_categories"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "complaint_attachments" ADD CONSTRAINT "complaint_attachments_complaint_id_complaints_id_fk" FOREIGN KEY ("complaint_id") REFERENCES "public"."complaints"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "complaint_escalations" ADD CONSTRAINT "complaint_escalations_complaint_id_complaints_id_fk" FOREIGN KEY ("complaint_id") REFERENCES "public"."complaints"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "complaint_resolutions" ADD CONSTRAINT "complaint_resolutions_complaint_id_complaints_id_fk" FOREIGN KEY ("complaint_id") REFERENCES "public"."complaints"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "complaint_sla_policies" ADD CONSTRAINT "complaint_sla_policies_complaint_category_id_complaint_categories_id_fk" FOREIGN KEY ("complaint_category_id") REFERENCES "public"."complaint_categories"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "complaint_status_history" ADD CONSTRAINT "complaint_status_history_complaint_id_complaints_id_fk" FOREIGN KEY ("complaint_id") REFERENCES "public"."complaints"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "complaints" ADD CONSTRAINT "complaints_complaint_category_id_complaint_categories_id_fk" FOREIGN KEY ("complaint_category_id") REFERENCES "public"."complaint_categories"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "complaints" ADD CONSTRAINT "complaints_complaint_sla_policy_id_complaint_sla_policies_id_fk" FOREIGN KEY ("complaint_sla_policy_id") REFERENCES "public"."complaint_sla_policies"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "nps_responses" ADD CONSTRAINT "nps_responses_nps_survey_id_nps_surveys_id_fk" FOREIGN KEY ("nps_survey_id") REFERENCES "public"."nps_surveys"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "psf_outcomes" ADD CONSTRAINT "psf_outcomes_psf_call_id_psf_calls_id_fk" FOREIGN KEY ("psf_call_id") REFERENCES "public"."psf_calls"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "delivery_appointments" ADD CONSTRAINT "delivery_appointments_delivery_plan_id_delivery_plans_id_fk" FOREIGN KEY ("delivery_plan_id") REFERENCES "public"."delivery_plans"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "delivery_checklist_items" ADD CONSTRAINT "delivery_checklist_items_delivery_checklist_id_delivery_checklists_id_fk" FOREIGN KEY ("delivery_checklist_id") REFERENCES "public"."delivery_checklists"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "delivery_checklists" ADD CONSTRAINT "delivery_checklists_delivery_plan_id_delivery_plans_id_fk" FOREIGN KEY ("delivery_plan_id") REFERENCES "public"."delivery_plans"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "delivery_documents" ADD CONSTRAINT "delivery_documents_delivery_plan_id_delivery_plans_id_fk" FOREIGN KEY ("delivery_plan_id") REFERENCES "public"."delivery_plans"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "delivery_documents" ADD CONSTRAINT "delivery_documents_delivery_handover_id_delivery_handovers_id_fk" FOREIGN KEY ("delivery_handover_id") REFERENCES "public"."delivery_handovers"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "delivery_events" ADD CONSTRAINT "delivery_events_delivery_plan_id_delivery_plans_id_fk" FOREIGN KEY ("delivery_plan_id") REFERENCES "public"."delivery_plans"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "delivery_handovers" ADD CONSTRAINT "delivery_handovers_delivery_plan_id_delivery_plans_id_fk" FOREIGN KEY ("delivery_plan_id") REFERENCES "public"."delivery_plans"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "delivery_handovers" ADD CONSTRAINT "delivery_handovers_delivery_appointment_id_delivery_appointments_id_fk" FOREIGN KEY ("delivery_appointment_id") REFERENCES "public"."delivery_appointments"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "driver_trips" ADD CONSTRAINT "driver_trips_delivery_plan_id_delivery_plans_id_fk" FOREIGN KEY ("delivery_plan_id") REFERENCES "public"."delivery_plans"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "driver_trips" ADD CONSTRAINT "driver_trips_gate_pass_id_gate_passes_id_fk" FOREIGN KEY ("gate_pass_id") REFERENCES "public"."gate_passes"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "gate_passes" ADD CONSTRAINT "gate_passes_delivery_plan_id_delivery_plans_id_fk" FOREIGN KEY ("delivery_plan_id") REFERENCES "public"."delivery_plans"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "gate_passes" ADD CONSTRAINT "gate_passes_delivery_handover_id_delivery_handovers_id_fk" FOREIGN KEY ("delivery_handover_id") REFERENCES "public"."delivery_handovers"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lender_branch_mappings" ADD CONSTRAINT "lender_branch_mappings_lender_product_id_lender_products_id_fk" FOREIGN KEY ("lender_product_id") REFERENCES "public"."lender_products"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lender_commission_slabs" ADD CONSTRAINT "lender_commission_slabs_lender_product_id_lender_products_id_fk" FOREIGN KEY ("lender_product_id") REFERENCES "public"."lender_products"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lender_products" ADD CONSTRAINT "lender_products_bank_id_banks_id_fk" FOREIGN KEY ("bank_id") REFERENCES "public"."banks"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lender_products" ADD CONSTRAINT "lender_products_nbfc_id_nbfcs_id_fk" FOREIGN KEY ("nbfc_id") REFERENCES "public"."nbfcs"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "cibil_checks" ADD CONSTRAINT "cibil_checks_loan_application_id_loan_applications_id_fk" FOREIGN KEY ("loan_application_id") REFERENCES "public"."loan_applications"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "cibil_checks" ADD CONSTRAINT "cibil_checks_loan_applicant_id_loan_applicants_id_fk" FOREIGN KEY ("loan_applicant_id") REFERENCES "public"."loan_applicants"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "loan_applicants" ADD CONSTRAINT "loan_applicants_loan_application_id_loan_applications_id_fk" FOREIGN KEY ("loan_application_id") REFERENCES "public"."loan_applications"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "loan_applications" ADD CONSTRAINT "loan_applications_lender_product_id_lender_products_id_fk" FOREIGN KEY ("lender_product_id") REFERENCES "public"."lender_products"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "loan_approvals" ADD CONSTRAINT "loan_approvals_loan_application_id_loan_applications_id_fk" FOREIGN KEY ("loan_application_id") REFERENCES "public"."loan_applications"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "loan_approvals" ADD CONSTRAINT "loan_approvals_lender_product_id_lender_products_id_fk" FOREIGN KEY ("lender_product_id") REFERENCES "public"."lender_products"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "loan_commissions" ADD CONSTRAINT "loan_commissions_loan_application_id_loan_applications_id_fk" FOREIGN KEY ("loan_application_id") REFERENCES "public"."loan_applications"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "loan_commissions" ADD CONSTRAINT "loan_commissions_loan_disbursement_id_loan_disbursements_id_fk" FOREIGN KEY ("loan_disbursement_id") REFERENCES "public"."loan_disbursements"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "loan_commissions" ADD CONSTRAINT "loan_commissions_lender_commission_slab_id_lender_commission_slabs_id_fk" FOREIGN KEY ("lender_commission_slab_id") REFERENCES "public"."lender_commission_slabs"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "loan_disbursements" ADD CONSTRAINT "loan_disbursements_loan_application_id_loan_applications_id_fk" FOREIGN KEY ("loan_application_id") REFERENCES "public"."loan_applications"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "loan_disbursements" ADD CONSTRAINT "loan_disbursements_loan_sanction_id_loan_sanctions_id_fk" FOREIGN KEY ("loan_sanction_id") REFERENCES "public"."loan_sanctions"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "loan_documents" ADD CONSTRAINT "loan_documents_loan_application_id_loan_applications_id_fk" FOREIGN KEY ("loan_application_id") REFERENCES "public"."loan_applications"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "loan_documents" ADD CONSTRAINT "loan_documents_loan_applicant_id_loan_applicants_id_fk" FOREIGN KEY ("loan_applicant_id") REFERENCES "public"."loan_applicants"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "loan_emis" ADD CONSTRAINT "loan_emis_loan_application_id_loan_applications_id_fk" FOREIGN KEY ("loan_application_id") REFERENCES "public"."loan_applications"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "loan_emis" ADD CONSTRAINT "loan_emis_loan_sanction_id_loan_sanctions_id_fk" FOREIGN KEY ("loan_sanction_id") REFERENCES "public"."loan_sanctions"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "loan_sanctions" ADD CONSTRAINT "loan_sanctions_loan_application_id_loan_applications_id_fk" FOREIGN KEY ("loan_application_id") REFERENCES "public"."loan_applications"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "loan_sanctions" ADD CONSTRAINT "loan_sanctions_loan_approval_id_loan_approvals_id_fk" FOREIGN KEY ("loan_approval_id") REFERENCES "public"."loan_approvals"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "loan_settlements" ADD CONSTRAINT "loan_settlements_loan_application_id_loan_applications_id_fk" FOREIGN KEY ("loan_application_id") REFERENCES "public"."loan_applications"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "loan_settlements" ADD CONSTRAINT "loan_settlements_loan_sanction_id_loan_sanctions_id_fk" FOREIGN KEY ("loan_sanction_id") REFERENCES "public"."loan_sanctions"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "loan_status_history" ADD CONSTRAINT "loan_status_history_loan_application_id_loan_applications_id_fk" FOREIGN KEY ("loan_application_id") REFERENCES "public"."loan_applications"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bank_reconciliation_lines" ADD CONSTRAINT "bank_reconciliation_lines_bank_reconciliation_id_bank_reconciliations_id_fk" FOREIGN KEY ("bank_reconciliation_id") REFERENCES "public"."bank_reconciliations"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "chargebacks" ADD CONSTRAINT "chargebacks_payment_gateway_transaction_id_payment_gateway_transactions_id_fk" FOREIGN KEY ("payment_gateway_transaction_id") REFERENCES "public"."payment_gateway_transactions"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payment_gateway_transactions" ADD CONSTRAINT "payment_gateway_transactions_payment_link_id_payment_links_id_fk" FOREIGN KEY ("payment_link_id") REFERENCES "public"."payment_links"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "refunds" ADD CONSTRAINT "refunds_payment_gateway_transaction_id_payment_gateway_transactions_id_fk" FOREIGN KEY ("payment_gateway_transaction_id") REFERENCES "public"."payment_gateway_transactions"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "webhook_deliveries" ADD CONSTRAINT "webhook_deliveries_endpoint_id_webhook_endpoints_id_fk" FOREIGN KEY ("endpoint_id") REFERENCES "public"."webhook_endpoints"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "dashboard_widgets" ADD CONSTRAINT "dashboard_widgets_dashboard_definition_id_dashboard_definitions_id_fk" FOREIGN KEY ("dashboard_definition_id") REFERENCES "public"."dashboard_definitions"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "dashboard_widgets" ADD CONSTRAINT "dashboard_widgets_report_definition_id_report_definitions_id_fk" FOREIGN KEY ("report_definition_id") REFERENCES "public"."report_definitions"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "export_job_files" ADD CONSTRAINT "export_job_files_export_job_id_export_jobs_id_fk" FOREIGN KEY ("export_job_id") REFERENCES "public"."export_jobs"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "report_definition_versions" ADD CONSTRAINT "report_definition_versions_report_definition_id_report_definitions_id_fk" FOREIGN KEY ("report_definition_id") REFERENCES "public"."report_definitions"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "report_runs" ADD CONSTRAINT "report_runs_report_definition_id_report_definitions_id_fk" FOREIGN KEY ("report_definition_id") REFERENCES "public"."report_definitions"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "report_schedules" ADD CONSTRAINT "report_schedules_report_definition_id_report_definitions_id_fk" FOREIGN KEY ("report_definition_id") REFERENCES "public"."report_definitions"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "scheduled_report_deliveries" ADD CONSTRAINT "scheduled_report_deliveries_report_schedule_id_report_schedules_id_fk" FOREIGN KEY ("report_schedule_id") REFERENCES "public"."report_schedules"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "scheduled_report_deliveries" ADD CONSTRAINT "scheduled_report_deliveries_report_run_id_report_runs_id_fk" FOREIGN KEY ("report_run_id") REFERENCES "public"."report_runs"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "discount_approvals" ADD CONSTRAINT "discount_approvals_discount_id_discounts_id_fk" FOREIGN KEY ("discount_id") REFERENCES "public"."discounts"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "discount_approvals" ADD CONSTRAINT "discount_approvals_quotation_id_quotations_id_fk" FOREIGN KEY ("quotation_id") REFERENCES "public"."quotations"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "price_list_items" ADD CONSTRAINT "price_list_items_price_list_id_price_lists_id_fk" FOREIGN KEY ("price_list_id") REFERENCES "public"."price_lists"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "quotation_approvals" ADD CONSTRAINT "quotation_approvals_quotation_id_quotations_id_fk" FOREIGN KEY ("quotation_id") REFERENCES "public"."quotations"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "quotation_lines" ADD CONSTRAINT "quotation_lines_quotation_id_quotations_id_fk" FOREIGN KEY ("quotation_id") REFERENCES "public"."quotations"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "quotation_lines" ADD CONSTRAINT "quotation_lines_applied_discount_id_discounts_id_fk" FOREIGN KEY ("applied_discount_id") REFERENCES "public"."discounts"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "quotation_versions" ADD CONSTRAINT "quotation_versions_quotation_id_quotations_id_fk" FOREIGN KEY ("quotation_id") REFERENCES "public"."quotations"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "quotations" ADD CONSTRAINT "quotations_enquiry_id_enquiries_id_fk" FOREIGN KEY ("enquiry_id") REFERENCES "public"."enquiries"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "quotations" ADD CONSTRAINT "quotations_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "quotations" ADD CONSTRAINT "quotations_price_list_id_price_lists_id_fk" FOREIGN KEY ("price_list_id") REFERENCES "public"."price_lists"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "driver_assignments" ADD CONSTRAINT "driver_assignments_schedule_id_test_drive_schedules_id_fk" FOREIGN KEY ("schedule_id") REFERENCES "public"."test_drive_schedules"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "test_drive_feedback" ADD CONSTRAINT "test_drive_feedback_test_drive_id_test_drives_id_fk" FOREIGN KEY ("test_drive_id") REFERENCES "public"."test_drives"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "test_drive_feedback" ADD CONSTRAINT "test_drive_feedback_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "test_drive_requests" ADD CONSTRAINT "test_drive_requests_lead_id_leads_id_fk" FOREIGN KEY ("lead_id") REFERENCES "public"."leads"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "test_drive_requests" ADD CONSTRAINT "test_drive_requests_enquiry_id_enquiries_id_fk" FOREIGN KEY ("enquiry_id") REFERENCES "public"."enquiries"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "test_drive_requests" ADD CONSTRAINT "test_drive_requests_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "test_drive_schedules" ADD CONSTRAINT "test_drive_schedules_request_id_test_drive_requests_id_fk" FOREIGN KEY ("request_id") REFERENCES "public"."test_drive_requests"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "test_drive_schedules" ADD CONSTRAINT "test_drive_schedules_vehicle_id_test_drive_vehicles_id_fk" FOREIGN KEY ("vehicle_id") REFERENCES "public"."test_drive_vehicles"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "test_drives" ADD CONSTRAINT "test_drives_request_id_test_drive_requests_id_fk" FOREIGN KEY ("request_id") REFERENCES "public"."test_drive_requests"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "test_drives" ADD CONSTRAINT "test_drives_schedule_id_test_drive_schedules_id_fk" FOREIGN KEY ("schedule_id") REFERENCES "public"."test_drive_schedules"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "test_drives" ADD CONSTRAINT "test_drives_vehicle_id_test_drive_vehicles_id_fk" FOREIGN KEY ("vehicle_id") REFERENCES "public"."test_drive_vehicles"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "test_drives" ADD CONSTRAINT "test_drives_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "exchange_approvals" ADD CONSTRAINT "exchange_approvals_evaluation_id_exchange_evaluations_id_fk" FOREIGN KEY ("evaluation_id") REFERENCES "public"."exchange_evaluations"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "exchange_documents" ADD CONSTRAINT "exchange_documents_evaluation_id_exchange_evaluations_id_fk" FOREIGN KEY ("evaluation_id") REFERENCES "public"."exchange_evaluations"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "exchange_evaluations" ADD CONSTRAINT "exchange_evaluations_enquiry_id_enquiries_id_fk" FOREIGN KEY ("enquiry_id") REFERENCES "public"."enquiries"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "exchange_evaluations" ADD CONSTRAINT "exchange_evaluations_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "exchange_settlements" ADD CONSTRAINT "exchange_settlements_evaluation_id_exchange_evaluations_id_fk" FOREIGN KEY ("evaluation_id") REFERENCES "public"."exchange_evaluations"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "exchange_valuations" ADD CONSTRAINT "exchange_valuations_evaluation_id_exchange_evaluations_id_fk" FOREIGN KEY ("evaluation_id") REFERENCES "public"."exchange_evaluations"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "exchange_vehicles" ADD CONSTRAINT "exchange_vehicles_evaluation_id_exchange_evaluations_id_fk" FOREIGN KEY ("evaluation_id") REFERENCES "public"."exchange_evaluations"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "booking_amounts" ADD CONSTRAINT "booking_amounts_booking_id_bookings_id_fk" FOREIGN KEY ("booking_id") REFERENCES "public"."bookings"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "booking_approvals" ADD CONSTRAINT "booking_approvals_booking_id_bookings_id_fk" FOREIGN KEY ("booking_id") REFERENCES "public"."bookings"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "booking_cancellations" ADD CONSTRAINT "booking_cancellations_booking_id_bookings_id_fk" FOREIGN KEY ("booking_id") REFERENCES "public"."bookings"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "booking_documents" ADD CONSTRAINT "booking_documents_booking_id_bookings_id_fk" FOREIGN KEY ("booking_id") REFERENCES "public"."bookings"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "booking_status_history" ADD CONSTRAINT "booking_status_history_booking_id_bookings_id_fk" FOREIGN KEY ("booking_id") REFERENCES "public"."bookings"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_enquiry_id_enquiries_id_fk" FOREIGN KEY ("enquiry_id") REFERENCES "public"."enquiries"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_quotation_id_quotations_id_fk" FOREIGN KEY ("quotation_id") REFERENCES "public"."quotations"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "retail_commitments" ADD CONSTRAINT "retail_commitments_booking_id_bookings_id_fk" FOREIGN KEY ("booking_id") REFERENCES "public"."bookings"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "contest_leaderboards" ADD CONSTRAINT "contest_leaderboards_contest_campaign_id_contest_campaigns_id_fk" FOREIGN KEY ("contest_campaign_id") REFERENCES "public"."contest_campaigns"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "contest_participants" ADD CONSTRAINT "contest_participants_contest_campaign_id_contest_campaigns_id_fk" FOREIGN KEY ("contest_campaign_id") REFERENCES "public"."contest_campaigns"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "contest_rewards" ADD CONSTRAINT "contest_rewards_contest_campaign_id_contest_campaigns_id_fk" FOREIGN KEY ("contest_campaign_id") REFERENCES "public"."contest_campaigns"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "contest_rewards" ADD CONSTRAINT "contest_rewards_contest_participant_id_contest_participants_id_fk" FOREIGN KEY ("contest_participant_id") REFERENCES "public"."contest_participants"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "incentive_adjustments" ADD CONSTRAINT "incentive_adjustments_incentive_earning_id_incentive_earnings_id_fk" FOREIGN KEY ("incentive_earning_id") REFERENCES "public"."incentive_earnings"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "incentive_earnings" ADD CONSTRAINT "incentive_earnings_incentive_scheme_id_incentive_schemes_id_fk" FOREIGN KEY ("incentive_scheme_id") REFERENCES "public"."incentive_schemes"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "incentive_earnings" ADD CONSTRAINT "incentive_earnings_incentive_scheme_slab_id_incentive_scheme_slabs_id_fk" FOREIGN KEY ("incentive_scheme_slab_id") REFERENCES "public"."incentive_scheme_slabs"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "incentive_scheme_assignments" ADD CONSTRAINT "incentive_scheme_assignments_incentive_scheme_id_incentive_schemes_id_fk" FOREIGN KEY ("incentive_scheme_id") REFERENCES "public"."incentive_schemes"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "incentive_scheme_slabs" ADD CONSTRAINT "incentive_scheme_slabs_incentive_scheme_id_incentive_schemes_id_fk" FOREIGN KEY ("incentive_scheme_id") REFERENCES "public"."incentive_schemes"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "hot_prospects" ADD CONSTRAINT "hot_prospects_lead_id_leads_id_fk" FOREIGN KEY ("lead_id") REFERENCES "public"."leads"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "hot_prospects" ADD CONSTRAINT "hot_prospects_enquiry_id_enquiries_id_fk" FOREIGN KEY ("enquiry_id") REFERENCES "public"."enquiries"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "hot_prospects" ADD CONSTRAINT "hot_prospects_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lost_case_analyses" ADD CONSTRAINT "lost_case_analyses_enquiry_id_enquiries_id_fk" FOREIGN KEY ("enquiry_id") REFERENCES "public"."enquiries"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lost_case_analyses" ADD CONSTRAINT "lost_case_analyses_booking_id_bookings_id_fk" FOREIGN KEY ("booking_id") REFERENCES "public"."bookings"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lost_case_analyses" ADD CONSTRAINT "lost_case_analyses_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "performance_reviews" ADD CONSTRAINT "performance_reviews_scorecard_id_executive_scorecards_id_fk" FOREIGN KEY ("scorecard_id") REFERENCES "public"."executive_scorecards"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "target_allocations" ADD CONSTRAINT "target_allocations_target_id_sales_targets_id_fk" FOREIGN KEY ("target_id") REFERENCES "public"."sales_targets"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "accessory_fitments" ADD CONSTRAINT "accessory_fitments_accessory_order_id_accessory_orders_id_fk" FOREIGN KEY ("accessory_order_id") REFERENCES "public"."accessory_orders"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "accessory_order_lines" ADD CONSTRAINT "accessory_order_lines_accessory_order_id_accessory_orders_id_fk" FOREIGN KEY ("accessory_order_id") REFERENCES "public"."accessory_orders"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "accessory_order_lines" ADD CONSTRAINT "accessory_order_lines_accessory_quote_line_id_accessory_quote_lines_id_fk" FOREIGN KEY ("accessory_quote_line_id") REFERENCES "public"."accessory_quote_lines"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "accessory_orders" ADD CONSTRAINT "accessory_orders_accessory_quote_id_accessory_quotes_id_fk" FOREIGN KEY ("accessory_quote_id") REFERENCES "public"."accessory_quotes"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "accessory_quote_lines" ADD CONSTRAINT "accessory_quote_lines_accessory_quote_id_accessory_quotes_id_fk" FOREIGN KEY ("accessory_quote_id") REFERENCES "public"."accessory_quotes"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "accessory_warranties" ADD CONSTRAINT "accessory_warranties_accessory_order_line_id_accessory_order_lines_id_fk" FOREIGN KEY ("accessory_order_line_id") REFERENCES "public"."accessory_order_lines"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "accessory_warranties" ADD CONSTRAINT "accessory_warranties_accessory_fitment_id_accessory_fitments_id_fk" FOREIGN KEY ("accessory_fitment_id") REFERENCES "public"."accessory_fitments"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "accessories_catalog" ADD CONSTRAINT "accessories_catalog_compatible_model_id_vehicle_models_id_fk" FOREIGN KEY ("compatible_model_id") REFERENCES "public"."vehicle_models"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "accessories_catalog" ADD CONSTRAINT "accessories_catalog_compatible_variant_id_vehicle_variants_id_fk" FOREIGN KEY ("compatible_variant_id") REFERENCES "public"."vehicle_variants"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "vehicle_colors" ADD CONSTRAINT "vehicle_colors_make_id_vehicle_makes_id_fk" FOREIGN KEY ("make_id") REFERENCES "public"."vehicle_makes"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "vehicle_models" ADD CONSTRAINT "vehicle_models_make_id_vehicle_makes_id_fk" FOREIGN KEY ("make_id") REFERENCES "public"."vehicle_makes"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "vehicle_variants" ADD CONSTRAINT "vehicle_variants_model_id_vehicle_models_id_fk" FOREIGN KEY ("model_id") REFERENCES "public"."vehicle_models"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "vehicle_variants" ADD CONSTRAINT "vehicle_variants_fuel_type_id_vehicle_fuel_types_id_fk" FOREIGN KEY ("fuel_type_id") REFERENCES "public"."vehicle_fuel_types"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "vehicle_variants" ADD CONSTRAINT "vehicle_variants_transmission_id_vehicle_transmissions_id_fk" FOREIGN KEY ("transmission_id") REFERENCES "public"."vehicle_transmissions"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "stock_aging_snapshots" ADD CONSTRAINT "stock_aging_snapshots_vehicle_id_vehicles_id_fk" FOREIGN KEY ("vehicle_id") REFERENCES "public"."vehicles"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "stock_aging_snapshots" ADD CONSTRAINT "stock_aging_snapshots_variant_id_vehicle_variants_id_fk" FOREIGN KEY ("variant_id") REFERENCES "public"."vehicle_variants"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "stock_aging_snapshots" ADD CONSTRAINT "stock_aging_snapshots_color_id_vehicle_colors_id_fk" FOREIGN KEY ("color_id") REFERENCES "public"."vehicle_colors"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "stock_aging_snapshots" ADD CONSTRAINT "stock_aging_snapshots_location_id_stock_locations_id_fk" FOREIGN KEY ("location_id") REFERENCES "public"."stock_locations"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "stock_movements" ADD CONSTRAINT "stock_movements_vehicle_id_vehicles_id_fk" FOREIGN KEY ("vehicle_id") REFERENCES "public"."vehicles"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "stock_movements" ADD CONSTRAINT "stock_movements_from_location_id_stock_locations_id_fk" FOREIGN KEY ("from_location_id") REFERENCES "public"."stock_locations"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "stock_movements" ADD CONSTRAINT "stock_movements_to_location_id_stock_locations_id_fk" FOREIGN KEY ("to_location_id") REFERENCES "public"."stock_locations"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "stock_movements" ADD CONSTRAINT "stock_movements_from_yard_position_id_yard_positions_id_fk" FOREIGN KEY ("from_yard_position_id") REFERENCES "public"."yard_positions"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "stock_movements" ADD CONSTRAINT "stock_movements_to_yard_position_id_yard_positions_id_fk" FOREIGN KEY ("to_yard_position_id") REFERENCES "public"."yard_positions"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "stock_receipt_lines" ADD CONSTRAINT "stock_receipt_lines_receipt_id_stock_receipts_id_fk" FOREIGN KEY ("receipt_id") REFERENCES "public"."stock_receipts"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "stock_receipt_lines" ADD CONSTRAINT "stock_receipt_lines_vehicle_id_vehicles_id_fk" FOREIGN KEY ("vehicle_id") REFERENCES "public"."vehicles"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "stock_receipt_lines" ADD CONSTRAINT "stock_receipt_lines_variant_id_vehicle_variants_id_fk" FOREIGN KEY ("variant_id") REFERENCES "public"."vehicle_variants"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "stock_receipt_lines" ADD CONSTRAINT "stock_receipt_lines_color_id_vehicle_colors_id_fk" FOREIGN KEY ("color_id") REFERENCES "public"."vehicle_colors"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "stock_receipts" ADD CONSTRAINT "stock_receipts_received_location_id_stock_locations_id_fk" FOREIGN KEY ("received_location_id") REFERENCES "public"."stock_locations"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "vehicle_vins" ADD CONSTRAINT "vehicle_vins_vehicle_id_vehicles_id_fk" FOREIGN KEY ("vehicle_id") REFERENCES "public"."vehicles"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "vehicles" ADD CONSTRAINT "vehicles_variant_id_vehicle_variants_id_fk" FOREIGN KEY ("variant_id") REFERENCES "public"."vehicle_variants"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "vehicles" ADD CONSTRAINT "vehicles_color_id_vehicle_colors_id_fk" FOREIGN KEY ("color_id") REFERENCES "public"."vehicle_colors"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "vehicles" ADD CONSTRAINT "vehicles_current_location_id_stock_locations_id_fk" FOREIGN KEY ("current_location_id") REFERENCES "public"."stock_locations"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "yard_positions" ADD CONSTRAINT "yard_positions_location_id_stock_locations_id_fk" FOREIGN KEY ("location_id") REFERENCES "public"."stock_locations"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "yard_positions" ADD CONSTRAINT "yard_positions_current_vehicle_id_vehicles_id_fk" FOREIGN KEY ("current_vehicle_id") REFERENCES "public"."vehicles"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "allocation_ai_suggestions" ADD CONSTRAINT "allocation_ai_suggestions_allocation_request_id_allocation_requests_id_fk" FOREIGN KEY ("allocation_request_id") REFERENCES "public"."allocation_requests"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "allocation_ai_suggestions" ADD CONSTRAINT "allocation_ai_suggestions_vehicle_id_vehicles_id_fk" FOREIGN KEY ("vehicle_id") REFERENCES "public"."vehicles"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "allocation_blocks" ADD CONSTRAINT "allocation_blocks_vehicle_id_vehicles_id_fk" FOREIGN KEY ("vehicle_id") REFERENCES "public"."vehicles"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "allocation_priority_rules" ADD CONSTRAINT "allocation_priority_rules_variant_id_vehicle_variants_id_fk" FOREIGN KEY ("variant_id") REFERENCES "public"."vehicle_variants"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "allocation_releases" ADD CONSTRAINT "allocation_releases_vehicle_allocation_id_vehicle_allocations_id_fk" FOREIGN KEY ("vehicle_allocation_id") REFERENCES "public"."vehicle_allocations"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "allocation_releases" ADD CONSTRAINT "allocation_releases_allocation_block_id_allocation_blocks_id_fk" FOREIGN KEY ("allocation_block_id") REFERENCES "public"."allocation_blocks"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "allocation_releases" ADD CONSTRAINT "allocation_releases_vehicle_id_vehicles_id_fk" FOREIGN KEY ("vehicle_id") REFERENCES "public"."vehicles"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "allocation_requests" ADD CONSTRAINT "allocation_requests_variant_id_vehicle_variants_id_fk" FOREIGN KEY ("variant_id") REFERENCES "public"."vehicle_variants"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "allocation_requests" ADD CONSTRAINT "allocation_requests_preferred_color_id_vehicle_colors_id_fk" FOREIGN KEY ("preferred_color_id") REFERENCES "public"."vehicle_colors"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "oem_allocations" ADD CONSTRAINT "oem_allocations_variant_id_vehicle_variants_id_fk" FOREIGN KEY ("variant_id") REFERENCES "public"."vehicle_variants"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "oem_allocations" ADD CONSTRAINT "oem_allocations_color_id_vehicle_colors_id_fk" FOREIGN KEY ("color_id") REFERENCES "public"."vehicle_colors"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "vehicle_allocations" ADD CONSTRAINT "vehicle_allocations_allocation_request_id_allocation_requests_id_fk" FOREIGN KEY ("allocation_request_id") REFERENCES "public"."allocation_requests"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "vehicle_allocations" ADD CONSTRAINT "vehicle_allocations_vehicle_id_vehicles_id_fk" FOREIGN KEY ("vehicle_id") REFERENCES "public"."vehicles"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "damage_photos" ADD CONSTRAINT "damage_photos_damage_record_id_damage_records_id_fk" FOREIGN KEY ("damage_record_id") REFERENCES "public"."damage_records"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "damage_records" ADD CONSTRAINT "damage_records_vehicle_id_vehicles_id_fk" FOREIGN KEY ("vehicle_id") REFERENCES "public"."vehicles"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "damage_records" ADD CONSTRAINT "damage_records_transit_vehicle_id_transit_vehicles_id_fk" FOREIGN KEY ("transit_vehicle_id") REFERENCES "public"."transit_vehicles"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "pdi_defects" ADD CONSTRAINT "pdi_defects_inspection_id_pdi_inspections_id_fk" FOREIGN KEY ("inspection_id") REFERENCES "public"."pdi_inspections"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "pdi_defects" ADD CONSTRAINT "pdi_defects_vehicle_id_vehicles_id_fk" FOREIGN KEY ("vehicle_id") REFERENCES "public"."vehicles"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "pdi_inspections" ADD CONSTRAINT "pdi_inspections_vehicle_id_vehicles_id_fk" FOREIGN KEY ("vehicle_id") REFERENCES "public"."vehicles"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "pdi_inspections" ADD CONSTRAINT "pdi_inspections_checklist_id_pdi_checklists_id_fk" FOREIGN KEY ("checklist_id") REFERENCES "public"."pdi_checklists"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "transit_vehicles" ADD CONSTRAINT "transit_vehicles_shipment_id_transit_shipments_id_fk" FOREIGN KEY ("shipment_id") REFERENCES "public"."transit_shipments"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "transit_vehicles" ADD CONSTRAINT "transit_vehicles_vehicle_id_vehicles_id_fk" FOREIGN KEY ("vehicle_id") REFERENCES "public"."vehicles"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "accessory_grn_lines" ADD CONSTRAINT "accessory_grn_lines_accessory_grn_id_accessory_grns_id_fk" FOREIGN KEY ("accessory_grn_id") REFERENCES "public"."accessory_grns"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "accessory_grn_lines" ADD CONSTRAINT "accessory_grn_lines_accessory_item_id_accessory_items_id_fk" FOREIGN KEY ("accessory_item_id") REFERENCES "public"."accessory_items"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "accessory_stock_levels" ADD CONSTRAINT "accessory_stock_levels_accessory_item_id_accessory_items_id_fk" FOREIGN KEY ("accessory_item_id") REFERENCES "public"."accessory_items"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "accessory_stock_movements" ADD CONSTRAINT "accessory_stock_movements_accessory_item_id_accessory_items_id_fk" FOREIGN KEY ("accessory_item_id") REFERENCES "public"."accessory_items"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "insurance_addons" ADD CONSTRAINT "insurance_addons_insurance_company_id_insurance_companies_id_fk" FOREIGN KEY ("insurance_company_id") REFERENCES "public"."insurance_companies"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "insurance_addons" ADD CONSTRAINT "insurance_addons_insurance_product_id_insurance_products_id_fk" FOREIGN KEY ("insurance_product_id") REFERENCES "public"."insurance_products"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "insurance_commission_slabs" ADD CONSTRAINT "insurance_commission_slabs_insurance_product_id_insurance_products_id_fk" FOREIGN KEY ("insurance_product_id") REFERENCES "public"."insurance_products"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "insurance_products" ADD CONSTRAINT "insurance_products_insurance_company_id_insurance_companies_id_fk" FOREIGN KEY ("insurance_company_id") REFERENCES "public"."insurance_companies"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "insurance_claim_documents" ADD CONSTRAINT "insurance_claim_documents_insurance_claim_id_insurance_claims_id_fk" FOREIGN KEY ("insurance_claim_id") REFERENCES "public"."insurance_claims"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "insurance_claims" ADD CONSTRAINT "insurance_claims_insurance_policy_id_insurance_policies_id_fk" FOREIGN KEY ("insurance_policy_id") REFERENCES "public"."insurance_policies"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "insurance_commissions" ADD CONSTRAINT "insurance_commissions_insurance_policy_id_insurance_policies_id_fk" FOREIGN KEY ("insurance_policy_id") REFERENCES "public"."insurance_policies"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "insurance_commissions" ADD CONSTRAINT "insurance_commissions_insurance_commission_slab_id_insurance_commission_slabs_id_fk" FOREIGN KEY ("insurance_commission_slab_id") REFERENCES "public"."insurance_commission_slabs"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "insurance_policies" ADD CONSTRAINT "insurance_policies_insurance_quote_id_insurance_quotes_id_fk" FOREIGN KEY ("insurance_quote_id") REFERENCES "public"."insurance_quotes"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "insurance_policies" ADD CONSTRAINT "insurance_policies_insurance_company_id_insurance_companies_id_fk" FOREIGN KEY ("insurance_company_id") REFERENCES "public"."insurance_companies"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "insurance_policies" ADD CONSTRAINT "insurance_policies_insurance_product_id_insurance_products_id_fk" FOREIGN KEY ("insurance_product_id") REFERENCES "public"."insurance_products"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "insurance_policy_addons" ADD CONSTRAINT "insurance_policy_addons_insurance_policy_id_insurance_policies_id_fk" FOREIGN KEY ("insurance_policy_id") REFERENCES "public"."insurance_policies"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "insurance_policy_addons" ADD CONSTRAINT "insurance_policy_addons_insurance_addon_id_insurance_addons_id_fk" FOREIGN KEY ("insurance_addon_id") REFERENCES "public"."insurance_addons"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "insurance_quote_addons" ADD CONSTRAINT "insurance_quote_addons_insurance_quote_id_insurance_quotes_id_fk" FOREIGN KEY ("insurance_quote_id") REFERENCES "public"."insurance_quotes"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "insurance_quote_addons" ADD CONSTRAINT "insurance_quote_addons_insurance_addon_id_insurance_addons_id_fk" FOREIGN KEY ("insurance_addon_id") REFERENCES "public"."insurance_addons"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "insurance_quotes" ADD CONSTRAINT "insurance_quotes_insurance_company_id_insurance_companies_id_fk" FOREIGN KEY ("insurance_company_id") REFERENCES "public"."insurance_companies"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "insurance_quotes" ADD CONSTRAINT "insurance_quotes_insurance_product_id_insurance_products_id_fk" FOREIGN KEY ("insurance_product_id") REFERENCES "public"."insurance_products"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "insurance_renewals" ADD CONSTRAINT "insurance_renewals_previous_policy_id_insurance_policies_id_fk" FOREIGN KEY ("previous_policy_id") REFERENCES "public"."insurance_policies"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "insurance_renewals" ADD CONSTRAINT "insurance_renewals_renewal_policy_id_insurance_policies_id_fk" FOREIGN KEY ("renewal_policy_id") REFERENCES "public"."insurance_policies"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "insurance_status_history" ADD CONSTRAINT "insurance_status_history_insurance_policy_id_insurance_policies_id_fk" FOREIGN KEY ("insurance_policy_id") REFERENCES "public"."insurance_policies"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "insurance_status_history" ADD CONSTRAINT "insurance_status_history_insurance_quote_id_insurance_quotes_id_fk" FOREIGN KEY ("insurance_quote_id") REFERENCES "public"."insurance_quotes"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "insurance_status_history" ADD CONSTRAINT "insurance_status_history_insurance_claim_id_insurance_claims_id_fk" FOREIGN KEY ("insurance_claim_id") REFERENCES "public"."insurance_claims"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "fastag_issuances" ADD CONSTRAINT "fastag_issuances_registration_application_id_registration_applications_id_fk" FOREIGN KEY ("registration_application_id") REFERENCES "public"."registration_applications"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "hsrp_orders" ADD CONSTRAINT "hsrp_orders_registration_application_id_registration_applications_id_fk" FOREIGN KEY ("registration_application_id") REFERENCES "public"."registration_applications"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "hypothecation_records" ADD CONSTRAINT "hypothecation_records_registration_application_id_registration_applications_id_fk" FOREIGN KEY ("registration_application_id") REFERENCES "public"."registration_applications"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rc_transfers" ADD CONSTRAINT "rc_transfers_registration_application_id_registration_applications_id_fk" FOREIGN KEY ("registration_application_id") REFERENCES "public"."registration_applications"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rc_transfers" ADD CONSTRAINT "rc_transfers_rto_office_id_rto_offices_id_fk" FOREIGN KEY ("rto_office_id") REFERENCES "public"."rto_offices"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "registration_applications" ADD CONSTRAINT "registration_applications_rto_office_id_rto_offices_id_fk" FOREIGN KEY ("rto_office_id") REFERENCES "public"."rto_offices"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "registration_documents" ADD CONSTRAINT "registration_documents_registration_application_id_registration_applications_id_fk" FOREIGN KEY ("registration_application_id") REFERENCES "public"."registration_applications"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rto_fee_payments" ADD CONSTRAINT "rto_fee_payments_registration_application_id_registration_applications_id_fk" FOREIGN KEY ("registration_application_id") REFERENCES "public"."registration_applications"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rto_fee_payments" ADD CONSTRAINT "rto_fee_payments_rto_office_id_rto_offices_id_fk" FOREIGN KEY ("rto_office_id") REFERENCES "public"."rto_offices"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rto_status_history" ADD CONSTRAINT "rto_status_history_registration_application_id_registration_applications_id_fk" FOREIGN KEY ("registration_application_id") REFERENCES "public"."registration_applications"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rto_status_history" ADD CONSTRAINT "rto_status_history_rc_transfer_id_rc_transfers_id_fk" FOREIGN KEY ("rc_transfer_id") REFERENCES "public"."rc_transfers"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "smart_cards" ADD CONSTRAINT "smart_cards_registration_application_id_registration_applications_id_fk" FOREIGN KEY ("registration_application_id") REFERENCES "public"."registration_applications"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "temporary_registrations" ADD CONSTRAINT "temporary_registrations_registration_application_id_registration_applications_id_fk" FOREIGN KEY ("registration_application_id") REFERENCES "public"."registration_applications"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "temporary_registrations" ADD CONSTRAINT "temporary_registrations_rto_office_id_rto_offices_id_fk" FOREIGN KEY ("rto_office_id") REFERENCES "public"."rto_offices"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "billing_asset_dep_asset_period_uidx" ON "asset_depreciations" USING btree ("tenant_id","fixed_asset_id","period_code");--> statement-breakpoint
CREATE INDEX "billing_asset_dep_run_idx" ON "asset_depreciations" USING btree ("tenant_id","depreciation_run_number");--> statement-breakpoint
CREATE INDEX "billing_asset_dep_journal_idx" ON "asset_depreciations" USING btree ("tenant_id","journal_entry_id");--> statement-breakpoint
CREATE INDEX "billing_asset_dep_status_idx" ON "asset_depreciations" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "billing_budget_line_budget_idx" ON "budget_lines" USING btree ("tenant_id","budget_id");--> statement-breakpoint
CREATE INDEX "billing_budget_line_account_idx" ON "budget_lines" USING btree ("tenant_id","ledger_account_id");--> statement-breakpoint
CREATE INDEX "billing_budget_line_cost_idx" ON "budget_lines" USING btree ("tenant_id","cost_center_id");--> statement-breakpoint
CREATE INDEX "billing_budget_line_period_idx" ON "budget_lines" USING btree ("tenant_id","period_code");--> statement-breakpoint
CREATE UNIQUE INDEX "billing_budget_code_uidx" ON "budgets" USING btree ("tenant_id","budget_code");--> statement-breakpoint
CREATE INDEX "billing_budget_ledger_year_idx" ON "budgets" USING btree ("tenant_id","ledger_id","fiscal_year");--> statement-breakpoint
CREATE INDEX "billing_budget_owner_idx" ON "budgets" USING btree ("tenant_id","owner_user_id");--> statement-breakpoint
CREATE INDEX "billing_budget_status_idx" ON "budgets" USING btree ("tenant_id","status","deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "billing_fiscal_period_code_uidx" ON "fiscal_periods" USING btree ("tenant_id","ledger_id","period_code");--> statement-breakpoint
CREATE INDEX "billing_fiscal_period_year_idx" ON "fiscal_periods" USING btree ("tenant_id","ledger_id","fiscal_year");--> statement-breakpoint
CREATE INDEX "billing_fiscal_period_date_idx" ON "fiscal_periods" USING btree ("tenant_id","start_date","end_date");--> statement-breakpoint
CREATE INDEX "billing_fiscal_period_status_idx" ON "fiscal_periods" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "billing_fixed_asset_no_uidx" ON "fixed_assets" USING btree ("tenant_id","asset_number");--> statement-breakpoint
CREATE INDEX "billing_fixed_asset_ledger_idx" ON "fixed_assets" USING btree ("tenant_id","ledger_id");--> statement-breakpoint
CREATE INDEX "billing_fixed_asset_class_idx" ON "fixed_assets" USING btree ("tenant_id","asset_class","status");--> statement-breakpoint
CREATE INDEX "billing_fixed_asset_location_idx" ON "fixed_assets" USING btree ("tenant_id","location_branch_id");--> statement-breakpoint
CREATE UNIQUE INDEX "billing_journal_no_uidx" ON "journal_entries" USING btree ("tenant_id","ledger_id","journal_number");--> statement-breakpoint
CREATE INDEX "billing_journal_ledger_date_idx" ON "journal_entries" USING btree ("tenant_id","ledger_id","posting_date");--> statement-breakpoint
CREATE INDEX "billing_journal_source_idx" ON "journal_entries" USING btree ("tenant_id","source_module","source_type","source_id");--> statement-breakpoint
CREATE INDEX "billing_journal_status_idx" ON "journal_entries" USING btree ("tenant_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "billing_journal_line_entry_idx" ON "journal_lines" USING btree ("tenant_id","journal_entry_id");--> statement-breakpoint
CREATE INDEX "billing_journal_line_account_idx" ON "journal_lines" USING btree ("tenant_id","ledger_account_id");--> statement-breakpoint
CREATE INDEX "billing_journal_line_party_idx" ON "journal_lines" USING btree ("tenant_id","party_type","party_id");--> statement-breakpoint
CREATE INDEX "billing_journal_line_cost_idx" ON "journal_lines" USING btree ("tenant_id","cost_center_id");--> statement-breakpoint
CREATE UNIQUE INDEX "billing_ledger_acct_code_uidx" ON "ledger_accounts" USING btree ("tenant_id","ledger_id","account_code");--> statement-breakpoint
CREATE INDEX "billing_ledger_acct_ledger_idx" ON "ledger_accounts" USING btree ("tenant_id","ledger_id","status");--> statement-breakpoint
CREATE INDEX "billing_ledger_acct_parent_idx" ON "ledger_accounts" USING btree ("tenant_id","parent_account_id");--> statement-breakpoint
CREATE INDEX "billing_ledger_acct_type_idx" ON "ledger_accounts" USING btree ("tenant_id","account_type","account_sub_type");--> statement-breakpoint
CREATE UNIQUE INDEX "billing_ledger_code_uidx" ON "ledgers" USING btree ("tenant_id","ledger_code");--> statement-breakpoint
CREATE INDEX "billing_ledger_company_idx" ON "ledgers" USING btree ("tenant_id","company_id");--> statement-breakpoint
CREATE INDEX "billing_ledger_status_idx" ON "ledgers" USING btree ("tenant_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "credit_notes_tenant_idx" ON "credit_notes" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "credit_notes_status_idx" ON "credit_notes" USING btree ("status");--> statement-breakpoint
CREATE INDEX "credit_notes_invoice_id_idx" ON "credit_notes" USING btree ("invoice_id");--> statement-breakpoint
CREATE INDEX "credit_notes_tenant_status_idx" ON "credit_notes" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "credit_notes_tenant_number_uq" ON "credit_notes" USING btree ("tenant_id","credit_note_number");--> statement-breakpoint
CREATE INDEX "debit_notes_tenant_idx" ON "debit_notes" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "debit_notes_status_idx" ON "debit_notes" USING btree ("status");--> statement-breakpoint
CREATE INDEX "debit_notes_invoice_id_idx" ON "debit_notes" USING btree ("invoice_id");--> statement-breakpoint
CREATE INDEX "debit_notes_tenant_status_idx" ON "debit_notes" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "debit_notes_tenant_number_uq" ON "debit_notes" USING btree ("tenant_id","debit_note_number");--> statement-breakpoint
CREATE INDEX "e_invoices_tenant_idx" ON "e_invoices" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "e_invoices_status_idx" ON "e_invoices" USING btree ("status");--> statement-breakpoint
CREATE INDEX "e_invoices_invoice_id_idx" ON "e_invoices" USING btree ("invoice_id");--> statement-breakpoint
CREATE INDEX "e_invoices_tenant_status_idx" ON "e_invoices" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "e_invoices_tenant_irn_uq" ON "e_invoices" USING btree ("tenant_id","irn");--> statement-breakpoint
CREATE INDEX "e_way_bills_tenant_idx" ON "e_way_bills" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "e_way_bills_status_idx" ON "e_way_bills" USING btree ("status");--> statement-breakpoint
CREATE INDEX "e_way_bills_invoice_id_idx" ON "e_way_bills" USING btree ("invoice_id");--> statement-breakpoint
CREATE INDEX "e_way_bills_e_invoice_id_idx" ON "e_way_bills" USING btree ("e_invoice_id");--> statement-breakpoint
CREATE INDEX "e_way_bills_transporter_id_idx" ON "e_way_bills" USING btree ("transporter_id");--> statement-breakpoint
CREATE INDEX "e_way_bills_tenant_status_idx" ON "e_way_bills" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "e_way_bills_tenant_number_uq" ON "e_way_bills" USING btree ("tenant_id","e_way_bill_number");--> statement-breakpoint
CREATE INDEX "gst_returns_tenant_idx" ON "gst_returns" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "gst_returns_status_idx" ON "gst_returns" USING btree ("status");--> statement-breakpoint
CREATE INDEX "gst_returns_tenant_status_idx" ON "gst_returns" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "gst_returns_tenant_number_uq" ON "gst_returns" USING btree ("tenant_id","return_number");--> statement-breakpoint
CREATE INDEX "hsn_sac_codes_tenant_idx" ON "hsn_sac_codes" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "hsn_sac_codes_status_idx" ON "hsn_sac_codes" USING btree ("status");--> statement-breakpoint
CREATE INDEX "hsn_sac_codes_default_tax_code_id_idx" ON "hsn_sac_codes" USING btree ("default_tax_code_id");--> statement-breakpoint
CREATE INDEX "hsn_sac_codes_tenant_status_idx" ON "hsn_sac_codes" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "hsn_sac_codes_tenant_code_uq" ON "hsn_sac_codes" USING btree ("tenant_id","code");--> statement-breakpoint
CREATE INDEX "invoice_lines_tenant_idx" ON "invoice_lines" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "invoice_lines_status_idx" ON "invoice_lines" USING btree ("status");--> statement-breakpoint
CREATE INDEX "invoice_lines_invoice_id_idx" ON "invoice_lines" USING btree ("invoice_id");--> statement-breakpoint
CREATE INDEX "invoice_lines_hsn_sac_code_id_idx" ON "invoice_lines" USING btree ("hsn_sac_code_id");--> statement-breakpoint
CREATE INDEX "invoice_lines_tax_code_id_idx" ON "invoice_lines" USING btree ("tax_code_id");--> statement-breakpoint
CREATE INDEX "invoice_lines_tenant_status_idx" ON "invoice_lines" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "invoice_tax_lines_tenant_idx" ON "invoice_tax_lines" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "invoice_tax_lines_status_idx" ON "invoice_tax_lines" USING btree ("status");--> statement-breakpoint
CREATE INDEX "invoice_tax_lines_invoice_id_idx" ON "invoice_tax_lines" USING btree ("invoice_id");--> statement-breakpoint
CREATE INDEX "invoice_tax_lines_invoice_line_id_idx" ON "invoice_tax_lines" USING btree ("invoice_line_id");--> statement-breakpoint
CREATE INDEX "invoice_tax_lines_tax_code_id_idx" ON "invoice_tax_lines" USING btree ("tax_code_id");--> statement-breakpoint
CREATE INDEX "invoice_tax_lines_tenant_status_idx" ON "invoice_tax_lines" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "invoices_tenant_idx" ON "invoices" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "invoices_status_idx" ON "invoices" USING btree ("status");--> statement-breakpoint
CREATE INDEX "invoices_customer_id_idx" ON "invoices" USING btree ("customer_id");--> statement-breakpoint
CREATE INDEX "invoices_booking_id_idx" ON "invoices" USING btree ("sales_booking_id");--> statement-breakpoint
CREATE INDEX "invoices_vehicle_id_idx" ON "invoices" USING btree ("vehicle_id");--> statement-breakpoint
CREATE INDEX "invoices_tenant_status_idx" ON "invoices" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "invoices_tenant_number_uq" ON "invoices" USING btree ("tenant_id","invoice_number");--> statement-breakpoint
CREATE INDEX "payment_vouchers_tenant_idx" ON "payment_vouchers" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "payment_vouchers_status_idx" ON "payment_vouchers" USING btree ("status");--> statement-breakpoint
CREATE INDEX "payment_vouchers_payee_id_idx" ON "payment_vouchers" USING btree ("payee_id");--> statement-breakpoint
CREATE INDEX "payment_vouchers_bank_account_id_idx" ON "payment_vouchers" USING btree ("bank_account_id");--> statement-breakpoint
CREATE INDEX "payment_vouchers_tenant_status_idx" ON "payment_vouchers" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "payment_vouchers_tenant_number_uq" ON "payment_vouchers" USING btree ("tenant_id","voucher_number");--> statement-breakpoint
CREATE INDEX "receipt_allocations_tenant_idx" ON "receipt_allocations" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "receipt_allocations_status_idx" ON "receipt_allocations" USING btree ("status");--> statement-breakpoint
CREATE INDEX "receipt_allocations_receipt_id_idx" ON "receipt_allocations" USING btree ("receipt_id");--> statement-breakpoint
CREATE INDEX "receipt_allocations_invoice_id_idx" ON "receipt_allocations" USING btree ("invoice_id");--> statement-breakpoint
CREATE INDEX "receipt_allocations_tenant_status_idx" ON "receipt_allocations" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "receipts_tenant_idx" ON "receipts" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "receipts_status_idx" ON "receipts" USING btree ("status");--> statement-breakpoint
CREATE INDEX "receipts_customer_id_idx" ON "receipts" USING btree ("customer_id");--> statement-breakpoint
CREATE INDEX "receipts_bank_account_id_idx" ON "receipts" USING btree ("bank_account_id");--> statement-breakpoint
CREATE INDEX "receipts_tenant_status_idx" ON "receipts" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "receipts_tenant_number_uq" ON "receipts" USING btree ("tenant_id","receipt_number");--> statement-breakpoint
CREATE INDEX "tax_codes_tenant_idx" ON "tax_codes" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "tax_codes_status_idx" ON "tax_codes" USING btree ("status");--> statement-breakpoint
CREATE INDEX "tax_codes_tenant_status_idx" ON "tax_codes" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "tax_codes_tenant_code_uq" ON "tax_codes" USING btree ("tenant_id","tax_code");--> statement-breakpoint
CREATE INDEX "crm_call_provider_idx" ON "call_logs" USING btree ("tenant_id","branch_id","call_provider","provider_call_id");--> statement-breakpoint
CREATE INDEX "crm_call_customer_idx" ON "call_logs" USING btree ("tenant_id","branch_id","customer_id","started_at");--> statement-breakpoint
CREATE INDEX "crm_call_agent_idx" ON "call_logs" USING btree ("tenant_id","branch_id","agent_user_id","started_at");--> statement-breakpoint
CREATE UNIQUE INDEX "crm_comm_msg_no_uidx" ON "communication_messages" USING btree ("tenant_id","branch_id","message_number");--> statement-breakpoint
CREATE INDEX "crm_comm_msg_thread_idx" ON "communication_messages" USING btree ("tenant_id","branch_id","thread_id","sent_at");--> statement-breakpoint
CREATE INDEX "crm_comm_msg_provider_idx" ON "communication_messages" USING btree ("tenant_id","branch_id","provider_name","provider_message_id");--> statement-breakpoint
CREATE INDEX "crm_comm_msg_status_idx" ON "communication_messages" USING btree ("tenant_id","branch_id","delivery_status");--> statement-breakpoint
CREATE UNIQUE INDEX "crm_comm_thread_no_uidx" ON "communication_threads" USING btree ("tenant_id","branch_id","thread_number");--> statement-breakpoint
CREATE INDEX "crm_comm_thread_cust_idx" ON "communication_threads" USING btree ("tenant_id","branch_id","customer_id");--> statement-breakpoint
CREATE INDEX "crm_comm_thread_lead_idx" ON "communication_threads" USING btree ("tenant_id","branch_id","lead_id");--> statement-breakpoint
CREATE INDEX "crm_comm_thread_owner_idx" ON "communication_threads" USING btree ("tenant_id","branch_id","owner_user_id","status");--> statement-breakpoint
CREATE INDEX "crm_comm_thread_last_idx" ON "communication_threads" USING btree ("tenant_id","branch_id","last_message_at");--> statement-breakpoint
CREATE UNIQUE INDEX "crm_email_msg_uidx" ON "email_messages" USING btree ("tenant_id","branch_id","message_id");--> statement-breakpoint
CREATE INDEX "crm_email_provider_idx" ON "email_messages" USING btree ("tenant_id","branch_id","provider_email_id");--> statement-breakpoint
CREATE INDEX "crm_email_from_idx" ON "email_messages" USING btree ("tenant_id","branch_id","from_email");--> statement-breakpoint
CREATE UNIQUE INDEX "crm_sms_msg_uidx" ON "sms_messages" USING btree ("tenant_id","branch_id","message_id");--> statement-breakpoint
CREATE INDEX "crm_sms_phone_idx" ON "sms_messages" USING btree ("tenant_id","branch_id","phone_number");--> statement-breakpoint
CREATE INDEX "crm_sms_provider_idx" ON "sms_messages" USING btree ("tenant_id","branch_id","provider_sms_id");--> statement-breakpoint
CREATE UNIQUE INDEX "crm_wa_msg_uidx" ON "whatsapp_messages" USING btree ("tenant_id","branch_id","message_id");--> statement-breakpoint
CREATE INDEX "crm_wa_phone_idx" ON "whatsapp_messages" USING btree ("tenant_id","branch_id","phone_number");--> statement-breakpoint
CREATE INDEX "crm_wa_provider_idx" ON "whatsapp_messages" USING btree ("tenant_id","branch_id","provider_message_id");--> statement-breakpoint
CREATE UNIQUE INDEX "crm_c360_insight_uidx" ON "customer_insights" USING btree ("tenant_id","branch_id","customer_id","insight_code");--> statement-breakpoint
CREATE INDEX "crm_c360_insight_active_idx" ON "customer_insights" USING btree ("tenant_id","branch_id","is_active","severity");--> statement-breakpoint
CREATE INDEX "crm_c360_insight_type_idx" ON "customer_insights" USING btree ("tenant_id","branch_id","insight_type");--> statement-breakpoint
CREATE UNIQUE INDEX "crm_c360_ltv_snapshot_uidx" ON "customer_lifetime_value" USING btree ("tenant_id","branch_id","customer_id","snapshot_date");--> statement-breakpoint
CREATE INDEX "crm_c360_ltv_value_idx" ON "customer_lifetime_value" USING btree ("tenant_id","branch_id","gross_margin");--> statement-breakpoint
CREATE INDEX "crm_c360_ltv_risk_idx" ON "customer_lifetime_value" USING btree ("tenant_id","branch_id","churn_risk_score");--> statement-breakpoint
CREATE INDEX "crm_c360_event_cust_idx" ON "customer_timeline_events" USING btree ("tenant_id","branch_id","customer_id","occurred_at");--> statement-breakpoint
CREATE INDEX "crm_c360_event_type_idx" ON "customer_timeline_events" USING btree ("tenant_id","branch_id","event_type");--> statement-breakpoint
CREATE INDEX "crm_c360_event_source_idx" ON "customer_timeline_events" USING btree ("tenant_id","branch_id","source_entity_type","source_entity_id");--> statement-breakpoint
CREATE INDEX "crm_cust_addr_customer_idx" ON "customer_addresses" USING btree ("tenant_id","branch_id","customer_id");--> statement-breakpoint
CREATE INDEX "crm_cust_addr_pin_idx" ON "customer_addresses" USING btree ("tenant_id","branch_id","pincode");--> statement-breakpoint
CREATE INDEX "crm_cust_addr_primary_idx" ON "customer_addresses" USING btree ("tenant_id","branch_id","customer_id","is_primary");--> statement-breakpoint
CREATE UNIQUE INDEX "crm_cust_consent_uidx" ON "customer_consent" USING btree ("tenant_id","branch_id","customer_id","consent_type","channel");--> statement-breakpoint
CREATE INDEX "crm_cust_consent_status_idx" ON "customer_consent" USING btree ("tenant_id","branch_id","consent_status");--> statement-breakpoint
CREATE INDEX "crm_cust_contact_customer_idx" ON "customer_contacts" USING btree ("tenant_id","branch_id","customer_id");--> statement-breakpoint
CREATE INDEX "crm_cust_contact_value_idx" ON "customer_contacts" USING btree ("tenant_id","branch_id","contact_type","contact_value");--> statement-breakpoint
CREATE INDEX "crm_cust_doc_customer_idx" ON "customer_documents" USING btree ("tenant_id","branch_id","customer_id");--> statement-breakpoint
CREATE INDEX "crm_cust_doc_type_idx" ON "customer_documents" USING btree ("tenant_id","branch_id","document_type");--> statement-breakpoint
CREATE INDEX "crm_cust_doc_status_idx" ON "customer_documents" USING btree ("tenant_id","branch_id","verification_status");--> statement-breakpoint
CREATE INDEX "crm_cust_family_customer_idx" ON "customer_family_members" USING btree ("tenant_id","branch_id","customer_id");--> statement-breakpoint
CREATE INDEX "crm_cust_family_mobile_idx" ON "customer_family_members" USING btree ("tenant_id","branch_id","mobile_number");--> statement-breakpoint
CREATE UNIQUE INDEX "crm_cust_pref_uidx" ON "customer_preferences" USING btree ("tenant_id","branch_id","customer_id","preference_scope","preference_key");--> statement-breakpoint
CREATE INDEX "crm_cust_pref_scope_idx" ON "customer_preferences" USING btree ("tenant_id","branch_id","preference_scope");--> statement-breakpoint
CREATE UNIQUE INDEX "crm_cust_profile_uidx" ON "customer_profiles" USING btree ("tenant_id","branch_id","customer_id");--> statement-breakpoint
CREATE INDEX "crm_cust_profile_dob_idx" ON "customer_profiles" USING btree ("tenant_id","branch_id","date_of_birth");--> statement-breakpoint
CREATE UNIQUE INDEX "crm_cust_seg_member_uidx" ON "customer_segment_members" USING btree ("tenant_id","branch_id","segment_id","customer_id");--> statement-breakpoint
CREATE INDEX "crm_cust_seg_cust_idx" ON "customer_segment_members" USING btree ("tenant_id","branch_id","customer_id","is_active");--> statement-breakpoint
CREATE UNIQUE INDEX "crm_cust_seg_code_uidx" ON "customer_segments" USING btree ("tenant_id","branch_id","segment_code");--> statement-breakpoint
CREATE INDEX "crm_cust_seg_type_idx" ON "customer_segments" USING btree ("tenant_id","branch_id","segment_type","is_active");--> statement-breakpoint
CREATE INDEX "crm_cust_vehicle_customer_idx" ON "customer_vehicles_owned" USING btree ("tenant_id","branch_id","customer_id");--> statement-breakpoint
CREATE INDEX "crm_cust_vehicle_reg_idx" ON "customer_vehicles_owned" USING btree ("tenant_id","branch_id","registration_number");--> statement-breakpoint
CREATE INDEX "crm_cust_vehicle_vin_idx" ON "customer_vehicles_owned" USING btree ("tenant_id","branch_id","vin");--> statement-breakpoint
CREATE UNIQUE INDEX "crm_cust_no_uidx" ON "customers" USING btree ("tenant_id","branch_id","customer_number");--> statement-breakpoint
CREATE INDEX "crm_cust_mobile_idx" ON "customers" USING btree ("tenant_id","branch_id","primary_mobile");--> statement-breakpoint
CREATE INDEX "crm_cust_email_idx" ON "customers" USING btree ("tenant_id","branch_id","primary_email");--> statement-breakpoint
CREATE INDEX "crm_cust_gst_idx" ON "customers" USING btree ("tenant_id","branch_id","gstin");--> statement-breakpoint
CREATE INDEX "crm_cust_lifecycle_idx" ON "customers" USING btree ("tenant_id","branch_id","lifecycle_stage","deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "crm_enq_no_uidx" ON "enquiries" USING btree ("tenant_id","branch_id","enquiry_number");--> statement-breakpoint
CREATE INDEX "crm_enq_lead_idx" ON "enquiries" USING btree ("tenant_id","branch_id","lead_id");--> statement-breakpoint
CREATE INDEX "crm_enq_customer_idx" ON "enquiries" USING btree ("tenant_id","branch_id","customer_id");--> statement-breakpoint
CREATE INDEX "crm_enq_status_idx" ON "enquiries" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "crm_enq_assigned_idx" ON "enquiries" USING btree ("tenant_id","branch_id","assigned_to","expected_booking_date");--> statement-breakpoint
CREATE INDEX "crm_enq_comp_enq_idx" ON "enquiry_competitors" USING btree ("tenant_id","branch_id","enquiry_id");--> statement-breakpoint
CREATE INDEX "crm_enq_comp_model_idx" ON "enquiry_competitors" USING btree ("tenant_id","branch_id","competitor_make","competitor_model");--> statement-breakpoint
CREATE UNIQUE INDEX "crm_enq_line_uidx" ON "enquiry_lines" USING btree ("tenant_id","branch_id","enquiry_id","line_number");--> statement-breakpoint
CREATE INDEX "crm_enq_line_model_idx" ON "enquiry_lines" USING btree ("tenant_id","branch_id","brand_code","model_code");--> statement-breakpoint
CREATE INDEX "crm_enq_lost_enq_idx" ON "enquiry_lost_reasons" USING btree ("tenant_id","branch_id","enquiry_id");--> statement-breakpoint
CREATE INDEX "crm_enq_lost_reason_idx" ON "enquiry_lost_reasons" USING btree ("tenant_id","branch_id","reason_category","reason_code");--> statement-breakpoint
CREATE INDEX "crm_enq_lost_at_idx" ON "enquiry_lost_reasons" USING btree ("tenant_id","branch_id","lost_at");--> statement-breakpoint
CREATE INDEX "crm_enq_status_hist_idx" ON "enquiry_status_history" USING btree ("tenant_id","branch_id","enquiry_id","changed_at");--> statement-breakpoint
CREATE INDEX "crm_enq_status_to_idx" ON "enquiry_status_history" USING btree ("tenant_id","branch_id","to_status");--> statement-breakpoint
CREATE INDEX "crm_fu_out_followup_idx" ON "followup_outcomes" USING btree ("tenant_id","branch_id","followup_id");--> statement-breakpoint
CREATE INDEX "crm_fu_out_code_idx" ON "followup_outcomes" USING btree ("tenant_id","branch_id","outcome_category","outcome_code");--> statement-breakpoint
CREATE INDEX "crm_fu_out_next_idx" ON "followup_outcomes" USING btree ("tenant_id","branch_id","next_action_at");--> statement-breakpoint
CREATE UNIQUE INDEX "crm_fu_sched_code_uidx" ON "followup_schedules" USING btree ("tenant_id","branch_id","schedule_code");--> statement-breakpoint
CREATE INDEX "crm_fu_sched_entity_idx" ON "followup_schedules" USING btree ("tenant_id","branch_id","entity_type","entity_id");--> statement-breakpoint
CREATE INDEX "crm_fu_sched_next_idx" ON "followup_schedules" USING btree ("tenant_id","branch_id","status","next_generate_at");--> statement-breakpoint
CREATE UNIQUE INDEX "crm_fu_tpl_code_uidx" ON "followup_templates" USING btree ("tenant_id","branch_id","template_code");--> statement-breakpoint
CREATE INDEX "crm_fu_tpl_trigger_idx" ON "followup_templates" USING btree ("tenant_id","branch_id","entity_type","trigger_event");--> statement-breakpoint
CREATE INDEX "crm_fu_tpl_active_idx" ON "followup_templates" USING btree ("tenant_id","branch_id","is_active","deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "crm_fu_no_uidx" ON "followups" USING btree ("tenant_id","branch_id","followup_number");--> statement-breakpoint
CREATE INDEX "crm_fu_lead_idx" ON "followups" USING btree ("tenant_id","branch_id","lead_id");--> statement-breakpoint
CREATE INDEX "crm_fu_enq_idx" ON "followups" USING btree ("tenant_id","branch_id","enquiry_id");--> statement-breakpoint
CREATE INDEX "crm_fu_assignee_idx" ON "followups" USING btree ("tenant_id","branch_id","assigned_to","status","due_at");--> statement-breakpoint
CREATE INDEX "crm_fu_due_idx" ON "followups" USING btree ("tenant_id","branch_id","due_at","status");--> statement-breakpoint
CREATE INDEX "crm_ct_campaign_idx" ON "campaign_touchpoints" USING btree ("tenant_id","branch_id","campaign_id");--> statement-breakpoint
CREATE INDEX "crm_ct_visitor_idx" ON "campaign_touchpoints" USING btree ("tenant_id","branch_id","external_visitor_id");--> statement-breakpoint
CREATE INDEX "crm_ct_time_idx" ON "campaign_touchpoints" USING btree ("tenant_id","branch_id","touchpoint_at");--> statement-breakpoint
CREATE UNIQUE INDEX "crm_lsc_code_uidx" ON "lead_source_channels" USING btree ("tenant_id","branch_id","code");--> statement-breakpoint
CREATE INDEX "crm_lsc_type_idx" ON "lead_source_channels" USING btree ("tenant_id","branch_id","channel_type");--> statement-breakpoint
CREATE INDEX "crm_lsc_active_idx" ON "lead_source_channels" USING btree ("tenant_id","branch_id","is_active","deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "crm_ls_code_uidx" ON "lead_sources" USING btree ("tenant_id","branch_id","code");--> statement-breakpoint
CREATE INDEX "crm_ls_channel_idx" ON "lead_sources" USING btree ("tenant_id","branch_id","channel_id");--> statement-breakpoint
CREATE INDEX "crm_ls_type_idx" ON "lead_sources" USING btree ("tenant_id","branch_id","source_type");--> statement-breakpoint
CREATE INDEX "crm_ls_active_idx" ON "lead_sources" USING btree ("tenant_id","branch_id","is_active","deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "crm_utm_code_uidx" ON "utm_campaigns" USING btree ("tenant_id","branch_id","campaign_code");--> statement-breakpoint
CREATE INDEX "crm_utm_source_idx" ON "utm_campaigns" USING btree ("tenant_id","branch_id","utm_source","utm_medium");--> statement-breakpoint
CREATE INDEX "crm_utm_status_idx" ON "utm_campaigns" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "crm_assign_rule_code_uidx" ON "lead_assignment_rules" USING btree ("tenant_id","branch_id","rule_code");--> statement-breakpoint
CREATE INDEX "crm_assign_rule_pri_idx" ON "lead_assignment_rules" USING btree ("tenant_id","branch_id","is_active","priority");--> statement-breakpoint
CREATE INDEX "crm_assign_rule_src_idx" ON "lead_assignment_rules" USING btree ("tenant_id","branch_id","source_id","channel_id");--> statement-breakpoint
CREATE INDEX "crm_assign_lead_idx" ON "lead_assignments" USING btree ("tenant_id","branch_id","lead_id");--> statement-breakpoint
CREATE INDEX "crm_assign_user_idx" ON "lead_assignments" USING btree ("tenant_id","branch_id","assigned_to","is_current");--> statement-breakpoint
CREATE INDEX "crm_assign_sla_idx" ON "lead_assignments" USING btree ("tenant_id","branch_id","sla_due_at");--> statement-breakpoint
CREATE UNIQUE INDEX "crm_dup_pair_uidx" ON "lead_duplicates" USING btree ("tenant_id","branch_id","lead_id","duplicate_lead_id");--> statement-breakpoint
CREATE INDEX "crm_dup_status_idx" ON "lead_duplicates" USING btree ("tenant_id","branch_id","resolution_status");--> statement-breakpoint
CREATE INDEX "crm_dup_score_idx" ON "lead_duplicates" USING btree ("tenant_id","branch_id","match_score");--> statement-breakpoint
CREATE INDEX "crm_interest_lead_idx" ON "lead_interests" USING btree ("tenant_id","branch_id","lead_id");--> statement-breakpoint
CREATE INDEX "crm_interest_model_idx" ON "lead_interests" USING btree ("tenant_id","branch_id","brand_code","model_code");--> statement-breakpoint
CREATE INDEX "crm_merge_surv_idx" ON "lead_merge_history" USING btree ("tenant_id","branch_id","surviving_lead_id");--> statement-breakpoint
CREATE INDEX "crm_merge_old_idx" ON "lead_merge_history" USING btree ("tenant_id","branch_id","merged_lead_id");--> statement-breakpoint
CREATE INDEX "crm_merge_time_idx" ON "lead_merge_history" USING btree ("tenant_id","branch_id","merged_at");--> statement-breakpoint
CREATE INDEX "crm_score_hist_lead_idx" ON "lead_score_history" USING btree ("tenant_id","branch_id","lead_id","changed_at");--> statement-breakpoint
CREATE INDEX "crm_score_hist_reason_idx" ON "lead_score_history" USING btree ("tenant_id","branch_id","change_reason");--> statement-breakpoint
CREATE INDEX "crm_scores_lead_idx" ON "lead_scores" USING btree ("tenant_id","branch_id","lead_id");--> statement-breakpoint
CREATE INDEX "crm_scores_current_idx" ON "lead_scores" USING btree ("tenant_id","branch_id","lead_id","is_current");--> statement-breakpoint
CREATE INDEX "crm_scores_model_idx" ON "lead_scores" USING btree ("tenant_id","branch_id","score_model");--> statement-breakpoint
CREATE INDEX "crm_lead_status_lead_idx" ON "lead_status_history" USING btree ("tenant_id","branch_id","lead_id","changed_at");--> statement-breakpoint
CREATE INDEX "crm_lead_status_to_idx" ON "lead_status_history" USING btree ("tenant_id","branch_id","to_status");--> statement-breakpoint
CREATE UNIQUE INDEX "crm_lead_tags_uidx" ON "lead_tags" USING btree ("tenant_id","branch_id","lead_id","tag_code");--> statement-breakpoint
CREATE INDEX "crm_lead_tags_cat_idx" ON "lead_tags" USING btree ("tenant_id","branch_id","tag_category");--> statement-breakpoint
CREATE UNIQUE INDEX "crm_leads_no_uidx" ON "leads" USING btree ("tenant_id","branch_id","lead_number");--> statement-breakpoint
CREATE INDEX "crm_leads_mobile_idx" ON "leads" USING btree ("tenant_id","branch_id","mobile_number");--> statement-breakpoint
CREATE INDEX "crm_leads_status_idx" ON "leads" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "crm_leads_assigned_idx" ON "leads" USING btree ("tenant_id","branch_id","assigned_to","next_followup_at");--> statement-breakpoint
CREATE INDEX "crm_leads_source_idx" ON "leads" USING btree ("tenant_id","branch_id","source_id","received_at");--> statement-breakpoint
CREATE INDEX "crm_leads_dup_idx" ON "leads" USING btree ("tenant_id","branch_id","duplicate_group_key");--> statement-breakpoint
CREATE UNIQUE INDEX "crm_ad_click_id_uidx" ON "ad_clicks" USING btree ("tenant_id","platform","click_id");--> statement-breakpoint
CREATE INDEX "crm_ad_click_platform_idx" ON "ad_clicks" USING btree ("tenant_id","platform","clicked_at");--> statement-breakpoint
CREATE INDEX "crm_ad_click_landing_idx" ON "ad_clicks" USING btree ("tenant_id","landing_page_id");--> statement-breakpoint
CREATE INDEX "crm_ad_click_campaign_idx" ON "ad_clicks" USING btree ("tenant_id","campaign_external_id");--> statement-breakpoint
CREATE UNIQUE INDEX "crm_attr_path_no_uidx" ON "attribution_paths" USING btree ("tenant_id","path_number");--> statement-breakpoint
CREATE INDEX "crm_attr_path_lead_idx" ON "attribution_paths" USING btree ("tenant_id","branch_id","lead_id");--> statement-breakpoint
CREATE INDEX "crm_attr_path_source_idx" ON "attribution_paths" USING btree ("tenant_id","first_touch_source","last_touch_source");--> statement-breakpoint
CREATE INDEX "crm_attr_path_status_idx" ON "attribution_paths" USING btree ("tenant_id","status","deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "crm_corp_acct_code_uidx" ON "corporate_accounts" USING btree ("tenant_id","account_code");--> statement-breakpoint
CREATE INDEX "crm_corp_acct_gstin_idx" ON "corporate_accounts" USING btree ("tenant_id","gstin");--> statement-breakpoint
CREATE INDEX "crm_corp_acct_owner_idx" ON "corporate_accounts" USING btree ("tenant_id","relationship_owner_id");--> statement-breakpoint
CREATE INDEX "crm_corp_acct_status_idx" ON "corporate_accounts" USING btree ("tenant_id","status","deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "crm_event_campaign_code_uidx" ON "event_campaigns" USING btree ("tenant_id","campaign_code");--> statement-breakpoint
CREATE INDEX "crm_event_campaign_dates_idx" ON "event_campaigns" USING btree ("tenant_id","starts_at","ends_at");--> statement-breakpoint
CREATE INDEX "crm_event_campaign_owner_idx" ON "event_campaigns" USING btree ("tenant_id","owner_user_id");--> statement-breakpoint
CREATE INDEX "crm_event_campaign_status_idx" ON "event_campaigns" USING btree ("tenant_id","status","deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "crm_event_reg_no_uidx" ON "event_registrations" USING btree ("tenant_id","registration_number");--> statement-breakpoint
CREATE INDEX "crm_event_reg_event_idx" ON "event_registrations" USING btree ("tenant_id","event_campaign_id","status");--> statement-breakpoint
CREATE INDEX "crm_event_reg_lead_idx" ON "event_registrations" USING btree ("tenant_id","lead_id");--> statement-breakpoint
CREATE INDEX "crm_event_reg_phone_idx" ON "event_registrations" USING btree ("tenant_id","mobile_number");--> statement-breakpoint
CREATE UNIQUE INDEX "crm_form_sub_no_uidx" ON "form_submissions" USING btree ("tenant_id","submission_number");--> statement-breakpoint
CREATE INDEX "crm_form_sub_page_idx" ON "form_submissions" USING btree ("tenant_id","landing_page_id","submitted_at");--> statement-breakpoint
CREATE INDEX "crm_form_sub_lead_idx" ON "form_submissions" USING btree ("tenant_id","lead_id");--> statement-breakpoint
CREATE INDEX "crm_form_sub_phone_idx" ON "form_submissions" USING btree ("tenant_id","mobile_number");--> statement-breakpoint
CREATE INDEX "crm_form_sub_status_idx" ON "form_submissions" USING btree ("tenant_id","status","deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "crm_landing_page_code_uidx" ON "landing_pages" USING btree ("tenant_id","page_code");--> statement-breakpoint
CREATE UNIQUE INDEX "crm_landing_page_slug_uidx" ON "landing_pages" USING btree ("tenant_id","slug");--> statement-breakpoint
CREATE INDEX "crm_landing_page_campaign_idx" ON "landing_pages" USING btree ("tenant_id","campaign_id");--> statement-breakpoint
CREATE INDEX "crm_landing_page_status_idx" ON "landing_pages" USING btree ("tenant_id","status","deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "crm_ref_partner_code_uidx" ON "referral_partners" USING btree ("tenant_id","partner_code");--> statement-breakpoint
CREATE INDEX "crm_ref_partner_type_idx" ON "referral_partners" USING btree ("tenant_id","partner_type","status");--> statement-breakpoint
CREATE INDEX "crm_ref_partner_phone_idx" ON "referral_partners" USING btree ("tenant_id","mobile_number");--> statement-breakpoint
CREATE INDEX "crm_ref_partner_status_idx" ON "referral_partners" USING btree ("tenant_id","status","deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "care_call_agent_code_uidx" ON "call_agents" USING btree ("tenant_id","agent_code");--> statement-breakpoint
CREATE UNIQUE INDEX "care_call_agent_user_uidx" ON "call_agents" USING btree ("tenant_id","user_id");--> statement-breakpoint
CREATE INDEX "care_call_agent_queue_idx" ON "call_agents" USING btree ("tenant_id","primary_queue_id","status");--> statement-breakpoint
CREATE INDEX "care_call_agent_presence_idx" ON "call_agents" USING btree ("tenant_id","current_presence");--> statement-breakpoint
CREATE UNIQUE INDEX "care_call_assign_no_uidx" ON "call_assignments" USING btree ("tenant_id","assignment_number");--> statement-breakpoint
CREATE INDEX "care_call_assign_queue_idx" ON "call_assignments" USING btree ("tenant_id","queue_id","status");--> statement-breakpoint
CREATE INDEX "care_call_assign_agent_idx" ON "call_assignments" USING btree ("tenant_id","agent_id","assigned_at");--> statement-breakpoint
CREATE INDEX "care_call_assign_caller_idx" ON "call_assignments" USING btree ("tenant_id","caller_number");--> statement-breakpoint
CREATE UNIQUE INDEX "care_call_queue_code_uidx" ON "call_queues" USING btree ("tenant_id","queue_code");--> statement-breakpoint
CREATE INDEX "care_call_queue_type_idx" ON "call_queues" USING btree ("tenant_id","queue_type","status");--> statement-breakpoint
CREATE INDEX "care_call_queue_branch_idx" ON "call_queues" USING btree ("tenant_id","branch_id");--> statement-breakpoint
CREATE INDEX "care_call_queue_status_idx" ON "call_queues" USING btree ("tenant_id","status","deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "care_csi_answer_resp_uidx" ON "csi_answers" USING btree ("tenant_id","response_number","question_id");--> statement-breakpoint
CREATE INDEX "care_csi_answer_question_idx" ON "csi_answers" USING btree ("tenant_id","question_id");--> statement-breakpoint
CREATE INDEX "care_csi_answer_customer_idx" ON "csi_answers" USING btree ("tenant_id","customer_id");--> statement-breakpoint
CREATE INDEX "care_csi_answer_sentiment_idx" ON "csi_answers" USING btree ("tenant_id","sentiment","answered_at");--> statement-breakpoint
CREATE UNIQUE INDEX "care_csi_question_code_uidx" ON "csi_questions" USING btree ("tenant_id","question_code");--> statement-breakpoint
CREATE INDEX "care_csi_question_survey_idx" ON "csi_questions" USING btree ("tenant_id","survey_type","status");--> statement-breakpoint
CREATE INDEX "care_csi_question_sort_idx" ON "csi_questions" USING btree ("tenant_id","survey_type","sort_order");--> statement-breakpoint
CREATE UNIQUE INDEX "care_esc_matrix_code_uidx" ON "escalation_matrices" USING btree ("tenant_id","matrix_code");--> statement-breakpoint
CREATE INDEX "care_esc_matrix_applies_idx" ON "escalation_matrices" USING btree ("tenant_id","applies_to_type","severity");--> statement-breakpoint
CREATE INDEX "care_esc_matrix_branch_idx" ON "escalation_matrices" USING btree ("tenant_id","branch_scope_id");--> statement-breakpoint
CREATE INDEX "care_esc_matrix_status_idx" ON "escalation_matrices" USING btree ("tenant_id","status","deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "care_esc_level_matrix_level_uidx" ON "escalation_matrix_levels" USING btree ("tenant_id","escalation_matrix_id","level_number");--> statement-breakpoint
CREATE INDEX "care_esc_level_matrix_idx" ON "escalation_matrix_levels" USING btree ("tenant_id","escalation_matrix_id");--> statement-breakpoint
CREATE INDEX "care_esc_level_assignee_idx" ON "escalation_matrix_levels" USING btree ("tenant_id","assignee_role_code","assignee_user_id");--> statement-breakpoint
CREATE INDEX "care_esc_level_status_idx" ON "escalation_matrix_levels" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "care_kb_article_no_uidx" ON "knowledge_articles" USING btree ("tenant_id","article_number");--> statement-breakpoint
CREATE INDEX "care_kb_article_category_idx" ON "knowledge_articles" USING btree ("tenant_id","category_id","status");--> statement-breakpoint
CREATE INDEX "care_kb_article_owner_idx" ON "knowledge_articles" USING btree ("tenant_id","owner_user_id");--> statement-breakpoint
CREATE INDEX "care_kb_article_status_idx" ON "knowledge_articles" USING btree ("tenant_id","status","deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "care_kb_category_code_uidx" ON "knowledge_categories" USING btree ("tenant_id","category_code");--> statement-breakpoint
CREATE INDEX "care_kb_category_parent_idx" ON "knowledge_categories" USING btree ("tenant_id","parent_category_id");--> statement-breakpoint
CREATE INDEX "care_kb_category_visibility_idx" ON "knowledge_categories" USING btree ("tenant_id","visibility","status");--> statement-breakpoint
CREATE INDEX "care_kb_category_status_idx" ON "knowledge_categories" USING btree ("tenant_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "complaint_attachments_tenant_idx" ON "complaint_attachments" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "complaint_attachments_status_idx" ON "complaint_attachments" USING btree ("status");--> statement-breakpoint
CREATE INDEX "complaint_attachments_complaint_id_idx" ON "complaint_attachments" USING btree ("complaint_id");--> statement-breakpoint
CREATE INDEX "complaint_attachments_tenant_status_idx" ON "complaint_attachments" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "complaint_categories_tenant_idx" ON "complaint_categories" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "complaint_categories_status_idx" ON "complaint_categories" USING btree ("status");--> statement-breakpoint
CREATE INDEX "complaint_categories_parent_id_idx" ON "complaint_categories" USING btree ("parent_category_id");--> statement-breakpoint
CREATE INDEX "complaint_categories_tenant_status_idx" ON "complaint_categories" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "complaint_categories_tenant_code_uq" ON "complaint_categories" USING btree ("tenant_id","category_code");--> statement-breakpoint
CREATE INDEX "complaint_escalations_tenant_idx" ON "complaint_escalations" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "complaint_escalations_status_idx" ON "complaint_escalations" USING btree ("status");--> statement-breakpoint
CREATE INDEX "complaint_escalations_complaint_id_idx" ON "complaint_escalations" USING btree ("complaint_id");--> statement-breakpoint
CREATE INDEX "complaint_escalations_from_user_id_idx" ON "complaint_escalations" USING btree ("escalated_from_user_id");--> statement-breakpoint
CREATE INDEX "complaint_escalations_to_user_id_idx" ON "complaint_escalations" USING btree ("escalated_to_user_id");--> statement-breakpoint
CREATE INDEX "complaint_escalations_tenant_status_idx" ON "complaint_escalations" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "complaint_resolutions_tenant_idx" ON "complaint_resolutions" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "complaint_resolutions_status_idx" ON "complaint_resolutions" USING btree ("status");--> statement-breakpoint
CREATE INDEX "complaint_resolutions_complaint_id_idx" ON "complaint_resolutions" USING btree ("complaint_id");--> statement-breakpoint
CREATE INDEX "complaint_resolutions_resolved_by_idx" ON "complaint_resolutions" USING btree ("resolved_by");--> statement-breakpoint
CREATE INDEX "complaint_resolutions_tenant_status_idx" ON "complaint_resolutions" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "complaint_sla_policies_tenant_idx" ON "complaint_sla_policies" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "complaint_sla_policies_status_idx" ON "complaint_sla_policies" USING btree ("status");--> statement-breakpoint
CREATE INDEX "complaint_sla_policies_category_id_idx" ON "complaint_sla_policies" USING btree ("complaint_category_id");--> statement-breakpoint
CREATE INDEX "complaint_sla_policies_tenant_status_idx" ON "complaint_sla_policies" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "complaint_sla_policies_tenant_code_uq" ON "complaint_sla_policies" USING btree ("tenant_id","policy_code");--> statement-breakpoint
CREATE INDEX "complaint_status_history_tenant_idx" ON "complaint_status_history" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "complaint_status_history_status_idx" ON "complaint_status_history" USING btree ("status");--> statement-breakpoint
CREATE INDEX "complaint_status_history_complaint_id_idx" ON "complaint_status_history" USING btree ("complaint_id");--> statement-breakpoint
CREATE INDEX "complaint_status_history_changed_by_idx" ON "complaint_status_history" USING btree ("changed_by");--> statement-breakpoint
CREATE INDEX "complaint_status_history_tenant_status_idx" ON "complaint_status_history" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "complaints_tenant_idx" ON "complaints" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "complaints_status_idx" ON "complaints" USING btree ("status");--> statement-breakpoint
CREATE INDEX "complaints_customer_id_idx" ON "complaints" USING btree ("customer_id");--> statement-breakpoint
CREATE INDEX "complaints_vehicle_id_idx" ON "complaints" USING btree ("vehicle_id");--> statement-breakpoint
CREATE INDEX "complaints_category_id_idx" ON "complaints" USING btree ("complaint_category_id");--> statement-breakpoint
CREATE INDEX "complaints_sla_policy_id_idx" ON "complaints" USING btree ("complaint_sla_policy_id");--> statement-breakpoint
CREATE INDEX "complaints_owner_id_idx" ON "complaints" USING btree ("assigned_owner_id");--> statement-breakpoint
CREATE INDEX "complaints_tenant_status_idx" ON "complaints" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "complaints_tenant_number_uq" ON "complaints" USING btree ("tenant_id","complaint_number");--> statement-breakpoint
CREATE INDEX "csi_surveys_tenant_idx" ON "csi_surveys" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "csi_surveys_status_idx" ON "csi_surveys" USING btree ("status");--> statement-breakpoint
CREATE INDEX "csi_surveys_customer_id_idx" ON "csi_surveys" USING btree ("customer_id");--> statement-breakpoint
CREATE INDEX "csi_surveys_vehicle_id_idx" ON "csi_surveys" USING btree ("vehicle_id");--> statement-breakpoint
CREATE INDEX "csi_surveys_booking_id_idx" ON "csi_surveys" USING btree ("sales_booking_id");--> statement-breakpoint
CREATE INDEX "csi_surveys_tenant_status_idx" ON "csi_surveys" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "csi_surveys_tenant_number_uq" ON "csi_surveys" USING btree ("tenant_id","csi_survey_number");--> statement-breakpoint
CREATE INDEX "nps_responses_tenant_idx" ON "nps_responses" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "nps_responses_status_idx" ON "nps_responses" USING btree ("status");--> statement-breakpoint
CREATE INDEX "nps_responses_survey_id_idx" ON "nps_responses" USING btree ("nps_survey_id");--> statement-breakpoint
CREATE INDEX "nps_responses_customer_id_idx" ON "nps_responses" USING btree ("customer_id");--> statement-breakpoint
CREATE INDEX "nps_responses_complaint_id_idx" ON "nps_responses" USING btree ("complaint_id");--> statement-breakpoint
CREATE INDEX "nps_responses_tenant_status_idx" ON "nps_responses" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "nps_surveys_tenant_idx" ON "nps_surveys" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "nps_surveys_status_idx" ON "nps_surveys" USING btree ("status");--> statement-breakpoint
CREATE INDEX "nps_surveys_tenant_status_idx" ON "nps_surveys" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "nps_surveys_tenant_code_uq" ON "nps_surveys" USING btree ("tenant_id","survey_code");--> statement-breakpoint
CREATE INDEX "psf_calls_tenant_idx" ON "psf_calls" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "psf_calls_status_idx" ON "psf_calls" USING btree ("status");--> statement-breakpoint
CREATE INDEX "psf_calls_customer_id_idx" ON "psf_calls" USING btree ("customer_id");--> statement-breakpoint
CREATE INDEX "psf_calls_vehicle_id_idx" ON "psf_calls" USING btree ("vehicle_id");--> statement-breakpoint
CREATE INDEX "psf_calls_booking_id_idx" ON "psf_calls" USING btree ("sales_booking_id");--> statement-breakpoint
CREATE INDEX "psf_calls_agent_id_idx" ON "psf_calls" USING btree ("assigned_agent_id");--> statement-breakpoint
CREATE INDEX "psf_calls_tenant_status_idx" ON "psf_calls" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "psf_calls_tenant_number_uq" ON "psf_calls" USING btree ("tenant_id","psf_call_number");--> statement-breakpoint
CREATE INDEX "psf_outcomes_tenant_idx" ON "psf_outcomes" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "psf_outcomes_status_idx" ON "psf_outcomes" USING btree ("status");--> statement-breakpoint
CREATE INDEX "psf_outcomes_psf_call_id_idx" ON "psf_outcomes" USING btree ("psf_call_id");--> statement-breakpoint
CREATE INDEX "psf_outcomes_complaint_id_idx" ON "psf_outcomes" USING btree ("complaint_id");--> statement-breakpoint
CREATE INDEX "psf_outcomes_action_owner_id_idx" ON "psf_outcomes" USING btree ("action_owner_id");--> statement-breakpoint
CREATE INDEX "psf_outcomes_tenant_status_idx" ON "psf_outcomes" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "delivery_appointments_tenant_idx" ON "delivery_appointments" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "delivery_appointments_status_idx" ON "delivery_appointments" USING btree ("status");--> statement-breakpoint
CREATE INDEX "delivery_appointments_plan_id_idx" ON "delivery_appointments" USING btree ("delivery_plan_id");--> statement-breakpoint
CREATE INDEX "delivery_appointments_tenant_status_idx" ON "delivery_appointments" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "delivery_appointments_tenant_number_uq" ON "delivery_appointments" USING btree ("tenant_id","appointment_number");--> statement-breakpoint
CREATE INDEX "delivery_checklist_items_tenant_idx" ON "delivery_checklist_items" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "delivery_checklist_items_status_idx" ON "delivery_checklist_items" USING btree ("status");--> statement-breakpoint
CREATE INDEX "delivery_checklist_items_checklist_id_idx" ON "delivery_checklist_items" USING btree ("delivery_checklist_id");--> statement-breakpoint
CREATE INDEX "delivery_checklist_items_checked_by_idx" ON "delivery_checklist_items" USING btree ("checked_by");--> statement-breakpoint
CREATE INDEX "delivery_checklist_items_tenant_status_idx" ON "delivery_checklist_items" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "delivery_checklists_tenant_idx" ON "delivery_checklists" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "delivery_checklists_status_idx" ON "delivery_checklists" USING btree ("status");--> statement-breakpoint
CREATE INDEX "delivery_checklists_plan_id_idx" ON "delivery_checklists" USING btree ("delivery_plan_id");--> statement-breakpoint
CREATE INDEX "delivery_checklists_completed_by_idx" ON "delivery_checklists" USING btree ("completed_by");--> statement-breakpoint
CREATE INDEX "delivery_checklists_tenant_status_idx" ON "delivery_checklists" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "delivery_checklists_tenant_number_uq" ON "delivery_checklists" USING btree ("tenant_id","checklist_number");--> statement-breakpoint
CREATE INDEX "delivery_documents_tenant_idx" ON "delivery_documents" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "delivery_documents_status_idx" ON "delivery_documents" USING btree ("status");--> statement-breakpoint
CREATE INDEX "delivery_documents_plan_id_idx" ON "delivery_documents" USING btree ("delivery_plan_id");--> statement-breakpoint
CREATE INDEX "delivery_documents_handover_id_idx" ON "delivery_documents" USING btree ("delivery_handover_id");--> statement-breakpoint
CREATE INDEX "delivery_documents_tenant_status_idx" ON "delivery_documents" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "delivery_events_tenant_idx" ON "delivery_events" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "delivery_events_status_idx" ON "delivery_events" USING btree ("status");--> statement-breakpoint
CREATE INDEX "delivery_events_plan_id_idx" ON "delivery_events" USING btree ("delivery_plan_id");--> statement-breakpoint
CREATE INDEX "delivery_events_event_by_idx" ON "delivery_events" USING btree ("event_by");--> statement-breakpoint
CREATE INDEX "delivery_events_tenant_status_idx" ON "delivery_events" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "delivery_handovers_tenant_idx" ON "delivery_handovers" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "delivery_handovers_status_idx" ON "delivery_handovers" USING btree ("status");--> statement-breakpoint
CREATE INDEX "delivery_handovers_plan_id_idx" ON "delivery_handovers" USING btree ("delivery_plan_id");--> statement-breakpoint
CREATE INDEX "delivery_handovers_appointment_id_idx" ON "delivery_handovers" USING btree ("delivery_appointment_id");--> statement-breakpoint
CREATE INDEX "delivery_handovers_handed_over_by_idx" ON "delivery_handovers" USING btree ("handed_over_by");--> statement-breakpoint
CREATE INDEX "delivery_handovers_tenant_status_idx" ON "delivery_handovers" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "delivery_handovers_tenant_number_uq" ON "delivery_handovers" USING btree ("tenant_id","handover_number");--> statement-breakpoint
CREATE INDEX "delivery_plans_tenant_idx" ON "delivery_plans" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "delivery_plans_status_idx" ON "delivery_plans" USING btree ("status");--> statement-breakpoint
CREATE INDEX "delivery_plans_booking_id_idx" ON "delivery_plans" USING btree ("sales_booking_id");--> statement-breakpoint
CREATE INDEX "delivery_plans_customer_id_idx" ON "delivery_plans" USING btree ("customer_id");--> statement-breakpoint
CREATE INDEX "delivery_plans_vehicle_id_idx" ON "delivery_plans" USING btree ("vehicle_id");--> statement-breakpoint
CREATE INDEX "delivery_plans_advisor_id_idx" ON "delivery_plans" USING btree ("assigned_delivery_advisor_id");--> statement-breakpoint
CREATE INDEX "delivery_plans_tenant_status_idx" ON "delivery_plans" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "delivery_plans_tenant_number_uq" ON "delivery_plans" USING btree ("tenant_id","delivery_plan_number");--> statement-breakpoint
CREATE INDEX "driver_trips_tenant_idx" ON "driver_trips" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "driver_trips_status_idx" ON "driver_trips" USING btree ("status");--> statement-breakpoint
CREATE INDEX "driver_trips_plan_id_idx" ON "driver_trips" USING btree ("delivery_plan_id");--> statement-breakpoint
CREATE INDEX "driver_trips_gate_pass_id_idx" ON "driver_trips" USING btree ("gate_pass_id");--> statement-breakpoint
CREATE INDEX "driver_trips_driver_id_idx" ON "driver_trips" USING btree ("driver_id");--> statement-breakpoint
CREATE INDEX "driver_trips_tenant_status_idx" ON "driver_trips" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "driver_trips_tenant_number_uq" ON "driver_trips" USING btree ("tenant_id","trip_number");--> statement-breakpoint
CREATE INDEX "gate_passes_tenant_idx" ON "gate_passes" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "gate_passes_status_idx" ON "gate_passes" USING btree ("status");--> statement-breakpoint
CREATE INDEX "gate_passes_plan_id_idx" ON "gate_passes" USING btree ("delivery_plan_id");--> statement-breakpoint
CREATE INDEX "gate_passes_handover_id_idx" ON "gate_passes" USING btree ("delivery_handover_id");--> statement-breakpoint
CREATE INDEX "gate_passes_issued_by_idx" ON "gate_passes" USING btree ("issued_by");--> statement-breakpoint
CREATE INDEX "gate_passes_tenant_status_idx" ON "gate_passes" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "gate_passes_tenant_number_uq" ON "gate_passes" USING btree ("tenant_id","gate_pass_number");--> statement-breakpoint
CREATE INDEX "banks_tenant_idx" ON "banks" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "banks_status_idx" ON "banks" USING btree ("status");--> statement-breakpoint
CREATE INDEX "banks_tenant_status_idx" ON "banks" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "banks_deleted_at_idx" ON "banks" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "banks_tenant_bank_code_uq" ON "banks" USING btree ("tenant_id","bank_code");--> statement-breakpoint
CREATE INDEX "lender_branch_mappings_tenant_idx" ON "lender_branch_mappings" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "lender_branch_mappings_status_idx" ON "lender_branch_mappings" USING btree ("status");--> statement-breakpoint
CREATE INDEX "lender_branch_mappings_product_id_idx" ON "lender_branch_mappings" USING btree ("lender_product_id");--> statement-breakpoint
CREATE INDEX "lender_branch_mappings_dealer_branch_idx" ON "lender_branch_mappings" USING btree ("dealer_branch_id");--> statement-breakpoint
CREATE INDEX "lender_branch_mappings_tenant_status_idx" ON "lender_branch_mappings" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "lender_commission_slabs_tenant_idx" ON "lender_commission_slabs" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "lender_commission_slabs_status_idx" ON "lender_commission_slabs" USING btree ("status");--> statement-breakpoint
CREATE INDEX "lender_commission_slabs_product_id_idx" ON "lender_commission_slabs" USING btree ("lender_product_id");--> statement-breakpoint
CREATE INDEX "lender_commission_slabs_tenant_status_idx" ON "lender_commission_slabs" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "lender_commission_slabs_tenant_code_uq" ON "lender_commission_slabs" USING btree ("tenant_id","slab_code");--> statement-breakpoint
CREATE INDEX "lender_products_tenant_idx" ON "lender_products" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "lender_products_status_idx" ON "lender_products" USING btree ("status");--> statement-breakpoint
CREATE INDEX "lender_products_bank_id_idx" ON "lender_products" USING btree ("bank_id");--> statement-breakpoint
CREATE INDEX "lender_products_nbfc_id_idx" ON "lender_products" USING btree ("nbfc_id");--> statement-breakpoint
CREATE INDEX "lender_products_tenant_status_idx" ON "lender_products" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "lender_products_tenant_code_uq" ON "lender_products" USING btree ("tenant_id","product_code");--> statement-breakpoint
CREATE INDEX "nbfcs_tenant_idx" ON "nbfcs" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "nbfcs_status_idx" ON "nbfcs" USING btree ("status");--> statement-breakpoint
CREATE INDEX "nbfcs_tenant_status_idx" ON "nbfcs" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "nbfcs_deleted_at_idx" ON "nbfcs" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "nbfcs_tenant_nbfc_code_uq" ON "nbfcs" USING btree ("tenant_id","nbfc_code");--> statement-breakpoint
CREATE INDEX "cibil_checks_tenant_idx" ON "cibil_checks" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "cibil_checks_status_idx" ON "cibil_checks" USING btree ("status");--> statement-breakpoint
CREATE INDEX "cibil_checks_application_id_idx" ON "cibil_checks" USING btree ("loan_application_id");--> statement-breakpoint
CREATE INDEX "cibil_checks_applicant_id_idx" ON "cibil_checks" USING btree ("loan_applicant_id");--> statement-breakpoint
CREATE INDEX "cibil_checks_tenant_status_idx" ON "cibil_checks" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "loan_applicants_tenant_idx" ON "loan_applicants" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "loan_applicants_status_idx" ON "loan_applicants" USING btree ("status");--> statement-breakpoint
CREATE INDEX "loan_applicants_application_id_idx" ON "loan_applicants" USING btree ("loan_application_id");--> statement-breakpoint
CREATE INDEX "loan_applicants_customer_id_idx" ON "loan_applicants" USING btree ("customer_id");--> statement-breakpoint
CREATE INDEX "loan_applicants_tenant_status_idx" ON "loan_applicants" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "loan_applications_tenant_idx" ON "loan_applications" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "loan_applications_status_idx" ON "loan_applications" USING btree ("status");--> statement-breakpoint
CREATE INDEX "loan_applications_customer_id_idx" ON "loan_applications" USING btree ("customer_id");--> statement-breakpoint
CREATE INDEX "loan_applications_booking_id_idx" ON "loan_applications" USING btree ("sales_booking_id");--> statement-breakpoint
CREATE INDEX "loan_applications_lender_product_id_idx" ON "loan_applications" USING btree ("lender_product_id");--> statement-breakpoint
CREATE INDEX "loan_applications_tenant_status_idx" ON "loan_applications" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "loan_applications_tenant_number_uq" ON "loan_applications" USING btree ("tenant_id","application_number");--> statement-breakpoint
CREATE INDEX "loan_approvals_tenant_idx" ON "loan_approvals" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "loan_approvals_status_idx" ON "loan_approvals" USING btree ("status");--> statement-breakpoint
CREATE INDEX "loan_approvals_application_id_idx" ON "loan_approvals" USING btree ("loan_application_id");--> statement-breakpoint
CREATE INDEX "loan_approvals_lender_product_id_idx" ON "loan_approvals" USING btree ("lender_product_id");--> statement-breakpoint
CREATE INDEX "loan_approvals_tenant_status_idx" ON "loan_approvals" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "loan_commissions_tenant_idx" ON "loan_commissions" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "loan_commissions_status_idx" ON "loan_commissions" USING btree ("status");--> statement-breakpoint
CREATE INDEX "loan_commissions_application_id_idx" ON "loan_commissions" USING btree ("loan_application_id");--> statement-breakpoint
CREATE INDEX "loan_commissions_disbursement_id_idx" ON "loan_commissions" USING btree ("loan_disbursement_id");--> statement-breakpoint
CREATE INDEX "loan_commissions_slab_id_idx" ON "loan_commissions" USING btree ("lender_commission_slab_id");--> statement-breakpoint
CREATE INDEX "loan_commissions_tenant_status_idx" ON "loan_commissions" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "loan_disbursements_tenant_idx" ON "loan_disbursements" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "loan_disbursements_status_idx" ON "loan_disbursements" USING btree ("status");--> statement-breakpoint
CREATE INDEX "loan_disbursements_application_id_idx" ON "loan_disbursements" USING btree ("loan_application_id");--> statement-breakpoint
CREATE INDEX "loan_disbursements_sanction_id_idx" ON "loan_disbursements" USING btree ("loan_sanction_id");--> statement-breakpoint
CREATE INDEX "loan_disbursements_tenant_status_idx" ON "loan_disbursements" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "loan_documents_tenant_idx" ON "loan_documents" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "loan_documents_status_idx" ON "loan_documents" USING btree ("status");--> statement-breakpoint
CREATE INDEX "loan_documents_application_id_idx" ON "loan_documents" USING btree ("loan_application_id");--> statement-breakpoint
CREATE INDEX "loan_documents_applicant_id_idx" ON "loan_documents" USING btree ("loan_applicant_id");--> statement-breakpoint
CREATE INDEX "loan_documents_tenant_status_idx" ON "loan_documents" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "loan_emis_tenant_idx" ON "loan_emis" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "loan_emis_status_idx" ON "loan_emis" USING btree ("status");--> statement-breakpoint
CREATE INDEX "loan_emis_application_id_idx" ON "loan_emis" USING btree ("loan_application_id");--> statement-breakpoint
CREATE INDEX "loan_emis_sanction_id_idx" ON "loan_emis" USING btree ("loan_sanction_id");--> statement-breakpoint
CREATE INDEX "loan_emis_tenant_status_idx" ON "loan_emis" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "loan_sanctions_tenant_idx" ON "loan_sanctions" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "loan_sanctions_status_idx" ON "loan_sanctions" USING btree ("status");--> statement-breakpoint
CREATE INDEX "loan_sanctions_application_id_idx" ON "loan_sanctions" USING btree ("loan_application_id");--> statement-breakpoint
CREATE INDEX "loan_sanctions_approval_id_idx" ON "loan_sanctions" USING btree ("loan_approval_id");--> statement-breakpoint
CREATE INDEX "loan_sanctions_tenant_status_idx" ON "loan_sanctions" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "loan_sanctions_tenant_number_uq" ON "loan_sanctions" USING btree ("tenant_id","sanction_number");--> statement-breakpoint
CREATE INDEX "loan_settlements_tenant_idx" ON "loan_settlements" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "loan_settlements_status_idx" ON "loan_settlements" USING btree ("status");--> statement-breakpoint
CREATE INDEX "loan_settlements_application_id_idx" ON "loan_settlements" USING btree ("loan_application_id");--> statement-breakpoint
CREATE INDEX "loan_settlements_sanction_id_idx" ON "loan_settlements" USING btree ("loan_sanction_id");--> statement-breakpoint
CREATE INDEX "loan_settlements_tenant_status_idx" ON "loan_settlements" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "loan_status_history_tenant_idx" ON "loan_status_history" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "loan_status_history_status_idx" ON "loan_status_history" USING btree ("status");--> statement-breakpoint
CREATE INDEX "loan_status_history_application_id_idx" ON "loan_status_history" USING btree ("loan_application_id");--> statement-breakpoint
CREATE INDEX "loan_status_history_tenant_status_idx" ON "loan_status_history" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "finance_bank_rec_line_rec_idx" ON "bank_reconciliation_lines" USING btree ("tenant_id","bank_reconciliation_id");--> statement-breakpoint
CREATE INDEX "finance_bank_rec_line_ref_idx" ON "bank_reconciliation_lines" USING btree ("tenant_id","bank_reference");--> statement-breakpoint
CREATE INDEX "finance_bank_rec_line_match_idx" ON "bank_reconciliation_lines" USING btree ("tenant_id","matched_reference_type","matched_reference_id");--> statement-breakpoint
CREATE INDEX "finance_bank_rec_line_status_idx" ON "bank_reconciliation_lines" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "finance_bank_rec_no_uidx" ON "bank_reconciliations" USING btree ("tenant_id","reconciliation_number");--> statement-breakpoint
CREATE INDEX "finance_bank_rec_account_idx" ON "bank_reconciliations" USING btree ("tenant_id","bank_account_id","statement_end_date");--> statement-breakpoint
CREATE INDEX "finance_bank_rec_status_idx" ON "bank_reconciliations" USING btree ("tenant_id","status","deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "finance_chargeback_no_uidx" ON "chargebacks" USING btree ("tenant_id","chargeback_number");--> statement-breakpoint
CREATE INDEX "finance_chargeback_txn_idx" ON "chargebacks" USING btree ("tenant_id","payment_gateway_transaction_id");--> statement-breakpoint
CREATE INDEX "finance_chargeback_due_idx" ON "chargebacks" USING btree ("tenant_id","status","response_due_at");--> statement-breakpoint
CREATE INDEX "finance_chargeback_status_idx" ON "chargebacks" USING btree ("tenant_id","status","deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "finance_pg_txn_no_uidx" ON "payment_gateway_transactions" USING btree ("tenant_id","transaction_number");--> statement-breakpoint
CREATE UNIQUE INDEX "finance_pg_txn_provider_uidx" ON "payment_gateway_transactions" USING btree ("tenant_id","provider","provider_payment_id");--> statement-breakpoint
CREATE INDEX "finance_pg_txn_link_idx" ON "payment_gateway_transactions" USING btree ("tenant_id","payment_link_id");--> statement-breakpoint
CREATE INDEX "finance_pg_txn_settle_idx" ON "payment_gateway_transactions" USING btree ("tenant_id","status","settled_at");--> statement-breakpoint
CREATE UNIQUE INDEX "finance_pay_link_no_uidx" ON "payment_links" USING btree ("tenant_id","link_number");--> statement-breakpoint
CREATE INDEX "finance_pay_link_provider_idx" ON "payment_links" USING btree ("tenant_id","provider","provider_link_id");--> statement-breakpoint
CREATE INDEX "finance_pay_link_ref_idx" ON "payment_links" USING btree ("tenant_id","reference_type","reference_id");--> statement-breakpoint
CREATE INDEX "finance_pay_link_status_idx" ON "payment_links" USING btree ("tenant_id","status","deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "finance_refund_no_uidx" ON "refunds" USING btree ("tenant_id","refund_number");--> statement-breakpoint
CREATE INDEX "finance_refund_txn_idx" ON "refunds" USING btree ("tenant_id","payment_gateway_transaction_id");--> statement-breakpoint
CREATE INDEX "finance_refund_ref_idx" ON "refunds" USING btree ("tenant_id","reference_type","reference_id");--> statement-breakpoint
CREATE INDEX "finance_refund_status_idx" ON "refunds" USING btree ("tenant_id","status","deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "abac_attributes_tenant_code_uidx" ON "abac_attributes" USING btree ("tenant_id","code");--> statement-breakpoint
CREATE INDEX "abac_attributes_tenant_id_idx" ON "abac_attributes" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "abac_attributes_branch_id_idx" ON "abac_attributes" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "abac_attributes_attribute_type_idx" ON "abac_attributes" USING btree ("attribute_type");--> statement-breakpoint
CREATE INDEX "abac_attributes_status_idx" ON "abac_attributes" USING btree ("status");--> statement-breakpoint
CREATE INDEX "abac_attributes_deleted_at_idx" ON "abac_attributes" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "abac_policies_tenant_code_uidx" ON "abac_policies" USING btree ("tenant_id","code");--> statement-breakpoint
CREATE INDEX "abac_policies_tenant_id_idx" ON "abac_policies" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "abac_policies_branch_id_idx" ON "abac_policies" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "abac_policies_resource_action_idx" ON "abac_policies" USING btree ("resource_type","action");--> statement-breakpoint
CREATE INDEX "abac_policies_status_idx" ON "abac_policies" USING btree ("status");--> statement-breakpoint
CREATE INDEX "abac_policies_deleted_at_idx" ON "abac_policies" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "abac_policy_bindings_policy_principal_scope_uidx" ON "abac_policy_bindings" USING btree ("policy_id","principal_type","principal_id","scope_type","scope_id");--> statement-breakpoint
CREATE INDEX "abac_policy_bindings_tenant_id_idx" ON "abac_policy_bindings" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "abac_policy_bindings_branch_id_idx" ON "abac_policy_bindings" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "abac_policy_bindings_policy_id_idx" ON "abac_policy_bindings" USING btree ("policy_id");--> statement-breakpoint
CREATE INDEX "abac_policy_bindings_principal_idx" ON "abac_policy_bindings" USING btree ("principal_type","principal_id");--> statement-breakpoint
CREATE INDEX "abac_policy_bindings_status_idx" ON "abac_policy_bindings" USING btree ("status");--> statement-breakpoint
CREATE INDEX "abac_policy_bindings_deleted_at_idx" ON "abac_policy_bindings" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "resource_attributes_resource_attribute_uidx" ON "resource_attributes" USING btree ("tenant_id","resource_type","resource_id","attribute_code");--> statement-breakpoint
CREATE INDEX "resource_attributes_tenant_id_idx" ON "resource_attributes" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "resource_attributes_branch_id_idx" ON "resource_attributes" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "resource_attributes_resource_idx" ON "resource_attributes" USING btree ("resource_type","resource_id");--> statement-breakpoint
CREATE INDEX "resource_attributes_attribute_code_idx" ON "resource_attributes" USING btree ("attribute_code");--> statement-breakpoint
CREATE INDEX "resource_attributes_deleted_at_idx" ON "resource_attributes" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "activity_timeline_tenant_id_idx" ON "activity_timeline" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "activity_timeline_branch_id_idx" ON "activity_timeline" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "activity_timeline_entity_idx" ON "activity_timeline" USING btree ("entity_type","entity_id");--> statement-breakpoint
CREATE INDEX "activity_timeline_actor_user_id_idx" ON "activity_timeline" USING btree ("actor_user_id");--> statement-breakpoint
CREATE INDEX "activity_timeline_activity_type_idx" ON "activity_timeline" USING btree ("activity_type");--> statement-breakpoint
CREATE INDEX "activity_timeline_occurred_at_idx" ON "activity_timeline" USING btree ("occurred_at");--> statement-breakpoint
CREATE INDEX "activity_timeline_deleted_at_idx" ON "activity_timeline" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "attachments_tenant_id_idx" ON "attachments" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "attachments_branch_id_idx" ON "attachments" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "attachments_entity_idx" ON "attachments" USING btree ("entity_type","entity_id");--> statement-breakpoint
CREATE INDEX "attachments_storage_object_id_idx" ON "attachments" USING btree ("storage_object_id");--> statement-breakpoint
CREATE INDEX "attachments_attachment_type_idx" ON "attachments" USING btree ("attachment_type");--> statement-breakpoint
CREATE INDEX "attachments_status_idx" ON "attachments" USING btree ("status");--> statement-breakpoint
CREATE INDEX "attachments_deleted_at_idx" ON "attachments" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "comment_mentions_comment_user_uidx" ON "comment_mentions" USING btree ("comment_id","mentioned_user_id");--> statement-breakpoint
CREATE INDEX "comment_mentions_tenant_id_idx" ON "comment_mentions" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "comment_mentions_branch_id_idx" ON "comment_mentions" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "comment_mentions_comment_id_idx" ON "comment_mentions" USING btree ("comment_id");--> statement-breakpoint
CREATE INDEX "comment_mentions_mentioned_user_id_idx" ON "comment_mentions" USING btree ("mentioned_user_id");--> statement-breakpoint
CREATE INDEX "comment_mentions_status_idx" ON "comment_mentions" USING btree ("status");--> statement-breakpoint
CREATE INDEX "comment_mentions_deleted_at_idx" ON "comment_mentions" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "comments_tenant_id_idx" ON "comments" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "comments_branch_id_idx" ON "comments" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "comments_entity_idx" ON "comments" USING btree ("entity_type","entity_id");--> statement-breakpoint
CREATE INDEX "comments_author_user_id_idx" ON "comments" USING btree ("author_user_id");--> statement-breakpoint
CREATE INDEX "comments_parent_comment_id_idx" ON "comments" USING btree ("parent_comment_id");--> statement-breakpoint
CREATE INDEX "comments_status_idx" ON "comments" USING btree ("status");--> statement-breakpoint
CREATE INDEX "comments_deleted_at_idx" ON "comments" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "entity_tags_tag_entity_uidx" ON "entity_tags" USING btree ("tag_id","entity_type","entity_id");--> statement-breakpoint
CREATE INDEX "entity_tags_tenant_id_idx" ON "entity_tags" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "entity_tags_branch_id_idx" ON "entity_tags" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "entity_tags_tag_id_idx" ON "entity_tags" USING btree ("tag_id");--> statement-breakpoint
CREATE INDEX "entity_tags_entity_idx" ON "entity_tags" USING btree ("entity_type","entity_id");--> statement-breakpoint
CREATE INDEX "entity_tags_status_idx" ON "entity_tags" USING btree ("status");--> statement-breakpoint
CREATE INDEX "entity_tags_deleted_at_idx" ON "entity_tags" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "tags_tenant_code_uidx" ON "tags" USING btree ("tenant_id","code");--> statement-breakpoint
CREATE INDEX "tags_tenant_id_idx" ON "tags" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "tags_branch_id_idx" ON "tags" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "tags_domain_idx" ON "tags" USING btree ("domain");--> statement-breakpoint
CREATE INDEX "tags_status_idx" ON "tags" USING btree ("status");--> statement-breakpoint
CREATE INDEX "tags_deleted_at_idx" ON "tags" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "api_idempotency_keys_hash_uidx" ON "api_idempotency_keys" USING btree ("idempotency_key_hash");--> statement-breakpoint
CREATE INDEX "api_idempotency_keys_tenant_id_idx" ON "api_idempotency_keys" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "api_idempotency_keys_branch_id_idx" ON "api_idempotency_keys" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "api_idempotency_keys_api_key_id_idx" ON "api_idempotency_keys" USING btree ("api_key_id");--> statement-breakpoint
CREATE INDEX "api_idempotency_keys_user_id_idx" ON "api_idempotency_keys" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "api_idempotency_keys_status_idx" ON "api_idempotency_keys" USING btree ("status");--> statement-breakpoint
CREATE INDEX "api_idempotency_keys_expires_at_idx" ON "api_idempotency_keys" USING btree ("expires_at");--> statement-breakpoint
CREATE INDEX "api_idempotency_keys_deleted_at_idx" ON "api_idempotency_keys" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "api_keys_key_hash_uidx" ON "api_keys" USING btree ("key_hash");--> statement-breakpoint
CREATE INDEX "api_keys_tenant_id_idx" ON "api_keys" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "api_keys_branch_id_idx" ON "api_keys" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "api_keys_owner_user_id_idx" ON "api_keys" USING btree ("owner_user_id");--> statement-breakpoint
CREATE INDEX "api_keys_key_prefix_idx" ON "api_keys" USING btree ("key_prefix");--> statement-breakpoint
CREATE INDEX "api_keys_status_idx" ON "api_keys" USING btree ("status");--> statement-breakpoint
CREATE INDEX "api_keys_deleted_at_idx" ON "api_keys" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "api_rate_limits_principal_route_uidx" ON "api_rate_limits" USING btree ("tenant_id","principal_type","principal_id","route_pattern");--> statement-breakpoint
CREATE INDEX "api_rate_limits_tenant_id_idx" ON "api_rate_limits" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "api_rate_limits_branch_id_idx" ON "api_rate_limits" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "api_rate_limits_principal_idx" ON "api_rate_limits" USING btree ("principal_type","principal_id");--> statement-breakpoint
CREATE INDEX "api_rate_limits_route_pattern_idx" ON "api_rate_limits" USING btree ("route_pattern");--> statement-breakpoint
CREATE INDEX "api_rate_limits_status_idx" ON "api_rate_limits" USING btree ("status");--> statement-breakpoint
CREATE INDEX "api_rate_limits_deleted_at_idx" ON "api_rate_limits" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "api_request_logs_request_id_uidx" ON "api_request_logs" USING btree ("request_id");--> statement-breakpoint
CREATE INDEX "api_request_logs_tenant_id_idx" ON "api_request_logs" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "api_request_logs_branch_id_idx" ON "api_request_logs" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "api_request_logs_api_key_id_idx" ON "api_request_logs" USING btree ("api_key_id");--> statement-breakpoint
CREATE INDEX "api_request_logs_user_id_idx" ON "api_request_logs" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "api_request_logs_route_idx" ON "api_request_logs" USING btree ("route");--> statement-breakpoint
CREATE INDEX "api_request_logs_status_code_idx" ON "api_request_logs" USING btree ("status_code");--> statement-breakpoint
CREATE INDEX "api_request_logs_occurred_at_idx" ON "api_request_logs" USING btree ("occurred_at");--> statement-breakpoint
CREATE INDEX "api_request_logs_deleted_at_idx" ON "api_request_logs" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "audit_log_changes_log_field_uidx" ON "audit_log_changes" USING btree ("audit_log_id","field_path");--> statement-breakpoint
CREATE INDEX "audit_log_changes_tenant_id_idx" ON "audit_log_changes" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "audit_log_changes_branch_id_idx" ON "audit_log_changes" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "audit_log_changes_audit_log_id_idx" ON "audit_log_changes" USING btree ("audit_log_id");--> statement-breakpoint
CREATE INDEX "audit_log_changes_field_path_idx" ON "audit_log_changes" USING btree ("field_path");--> statement-breakpoint
CREATE INDEX "audit_log_changes_deleted_at_idx" ON "audit_log_changes" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "audit_logs_tenant_id_idx" ON "audit_logs" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "audit_logs_branch_id_idx" ON "audit_logs" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "audit_logs_actor_user_id_idx" ON "audit_logs" USING btree ("actor_user_id");--> statement-breakpoint
CREATE INDEX "audit_logs_entity_idx" ON "audit_logs" USING btree ("entity_type","entity_id");--> statement-breakpoint
CREATE INDEX "audit_logs_action_idx" ON "audit_logs" USING btree ("action");--> statement-breakpoint
CREATE INDEX "audit_logs_occurred_at_idx" ON "audit_logs" USING btree ("occurred_at");--> statement-breakpoint
CREATE INDEX "audit_logs_deleted_at_idx" ON "audit_logs" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "data_access_logs_tenant_id_idx" ON "data_access_logs" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "data_access_logs_branch_id_idx" ON "data_access_logs" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "data_access_logs_actor_user_id_idx" ON "data_access_logs" USING btree ("actor_user_id");--> statement-breakpoint
CREATE INDEX "data_access_logs_entity_idx" ON "data_access_logs" USING btree ("entity_type","entity_id");--> statement-breakpoint
CREATE INDEX "data_access_logs_access_type_idx" ON "data_access_logs" USING btree ("access_type");--> statement-breakpoint
CREATE INDEX "data_access_logs_occurred_at_idx" ON "data_access_logs" USING btree ("occurred_at");--> statement-breakpoint
CREATE INDEX "data_access_logs_deleted_at_idx" ON "data_access_logs" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "security_events_tenant_id_idx" ON "security_events" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "security_events_branch_id_idx" ON "security_events" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "security_events_actor_user_id_idx" ON "security_events" USING btree ("actor_user_id");--> statement-breakpoint
CREATE INDEX "security_events_event_type_idx" ON "security_events" USING btree ("event_type");--> statement-breakpoint
CREATE INDEX "security_events_severity_idx" ON "security_events" USING btree ("severity");--> statement-breakpoint
CREATE INDEX "security_events_status_idx" ON "security_events" USING btree ("status");--> statement-breakpoint
CREATE INDEX "security_events_occurred_at_idx" ON "security_events" USING btree ("occurred_at");--> statement-breakpoint
CREATE INDEX "security_events_deleted_at_idx" ON "security_events" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "branch_configs_tenant_branch_category_key_uidx" ON "branch_configs" USING btree ("tenant_id","branch_ref_id","category","key");--> statement-breakpoint
CREATE INDEX "branch_configs_tenant_id_idx" ON "branch_configs" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "branch_configs_branch_id_idx" ON "branch_configs" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "branch_configs_branch_ref_id_idx" ON "branch_configs" USING btree ("branch_ref_id");--> statement-breakpoint
CREATE INDEX "branch_configs_category_idx" ON "branch_configs" USING btree ("category");--> statement-breakpoint
CREATE INDEX "branch_configs_status_idx" ON "branch_configs" USING btree ("status");--> statement-breakpoint
CREATE INDEX "branch_configs_deleted_at_idx" ON "branch_configs" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "config_history_tenant_id_idx" ON "config_history" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "config_history_branch_id_idx" ON "config_history" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "config_history_record_idx" ON "config_history" USING btree ("config_scope","config_record_id");--> statement-breakpoint
CREATE INDEX "config_history_category_key_idx" ON "config_history" USING btree ("category","key");--> statement-breakpoint
CREATE INDEX "config_history_changed_at_idx" ON "config_history" USING btree ("changed_at");--> statement-breakpoint
CREATE INDEX "config_history_deleted_at_idx" ON "config_history" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "system_configs_category_key_uidx" ON "system_configs" USING btree ("category","key");--> statement-breakpoint
CREATE INDEX "system_configs_tenant_id_idx" ON "system_configs" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "system_configs_branch_id_idx" ON "system_configs" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "system_configs_category_idx" ON "system_configs" USING btree ("category");--> statement-breakpoint
CREATE INDEX "system_configs_status_idx" ON "system_configs" USING btree ("status");--> statement-breakpoint
CREATE INDEX "system_configs_deleted_at_idx" ON "system_configs" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "tenant_configs_tenant_category_key_uidx" ON "tenant_configs" USING btree ("tenant_id","category","key");--> statement-breakpoint
CREATE INDEX "tenant_configs_tenant_id_idx" ON "tenant_configs" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "tenant_configs_branch_id_idx" ON "tenant_configs" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "tenant_configs_category_idx" ON "tenant_configs" USING btree ("category");--> statement-breakpoint
CREATE INDEX "tenant_configs_status_idx" ON "tenant_configs" USING btree ("status");--> statement-breakpoint
CREATE INDEX "tenant_configs_deleted_at_idx" ON "tenant_configs" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "document_folders_tenant_path_uidx" ON "document_folders" USING btree ("tenant_id","path");--> statement-breakpoint
CREATE INDEX "document_folders_tenant_id_idx" ON "document_folders" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "document_folders_branch_id_idx" ON "document_folders" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "document_folders_parent_folder_id_idx" ON "document_folders" USING btree ("parent_folder_id");--> statement-breakpoint
CREATE INDEX "document_folders_entity_idx" ON "document_folders" USING btree ("entity_type","entity_id");--> statement-breakpoint
CREATE INDEX "document_folders_status_idx" ON "document_folders" USING btree ("status");--> statement-breakpoint
CREATE INDEX "document_folders_deleted_at_idx" ON "document_folders" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "document_ocr_results_version_provider_uidx" ON "document_ocr_results" USING btree ("document_version_id","provider");--> statement-breakpoint
CREATE INDEX "document_ocr_results_tenant_id_idx" ON "document_ocr_results" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "document_ocr_results_branch_id_idx" ON "document_ocr_results" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "document_ocr_results_version_id_idx" ON "document_ocr_results" USING btree ("document_version_id");--> statement-breakpoint
CREATE INDEX "document_ocr_results_status_idx" ON "document_ocr_results" USING btree ("extraction_status");--> statement-breakpoint
CREATE INDEX "document_ocr_results_deleted_at_idx" ON "document_ocr_results" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "document_shares_token_hash_uidx" ON "document_shares" USING btree ("share_token_hash");--> statement-breakpoint
CREATE INDEX "document_shares_tenant_id_idx" ON "document_shares" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "document_shares_branch_id_idx" ON "document_shares" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "document_shares_document_id_idx" ON "document_shares" USING btree ("document_id");--> statement-breakpoint
CREATE INDEX "document_shares_shared_with_idx" ON "document_shares" USING btree ("shared_with_type","shared_with_id");--> statement-breakpoint
CREATE INDEX "document_shares_status_idx" ON "document_shares" USING btree ("status");--> statement-breakpoint
CREATE INDEX "document_shares_deleted_at_idx" ON "document_shares" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "document_signatures_provider_envelope_uidx" ON "document_signatures" USING btree ("provider","provider_envelope_id");--> statement-breakpoint
CREATE INDEX "document_signatures_tenant_id_idx" ON "document_signatures" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "document_signatures_branch_id_idx" ON "document_signatures" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "document_signatures_document_id_idx" ON "document_signatures" USING btree ("document_id");--> statement-breakpoint
CREATE INDEX "document_signatures_signer_user_id_idx" ON "document_signatures" USING btree ("signer_user_id");--> statement-breakpoint
CREATE INDEX "document_signatures_status_idx" ON "document_signatures" USING btree ("signature_status");--> statement-breakpoint
CREATE INDEX "document_signatures_deleted_at_idx" ON "document_signatures" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "document_types_tenant_code_uidx" ON "document_types" USING btree ("tenant_id","code");--> statement-breakpoint
CREATE INDEX "document_types_tenant_id_idx" ON "document_types" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "document_types_branch_id_idx" ON "document_types" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "document_types_domain_idx" ON "document_types" USING btree ("domain");--> statement-breakpoint
CREATE INDEX "document_types_status_idx" ON "document_types" USING btree ("status");--> statement-breakpoint
CREATE INDEX "document_types_deleted_at_idx" ON "document_types" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "document_versions_document_version_uidx" ON "document_versions" USING btree ("document_id","version_number");--> statement-breakpoint
CREATE UNIQUE INDEX "document_versions_checksum_uidx" ON "document_versions" USING btree ("checksum_sha256");--> statement-breakpoint
CREATE INDEX "document_versions_tenant_id_idx" ON "document_versions" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "document_versions_branch_id_idx" ON "document_versions" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "document_versions_document_id_idx" ON "document_versions" USING btree ("document_id");--> statement-breakpoint
CREATE INDEX "document_versions_storage_object_id_idx" ON "document_versions" USING btree ("storage_object_id");--> statement-breakpoint
CREATE INDEX "document_versions_status_idx" ON "document_versions" USING btree ("status");--> statement-breakpoint
CREATE INDEX "document_versions_deleted_at_idx" ON "document_versions" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "documents_document_number_idx" ON "documents" USING btree ("document_number");--> statement-breakpoint
CREATE INDEX "documents_tenant_id_idx" ON "documents" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "documents_branch_id_idx" ON "documents" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "documents_document_type_id_idx" ON "documents" USING btree ("document_type_id");--> statement-breakpoint
CREATE INDEX "documents_entity_idx" ON "documents" USING btree ("entity_type","entity_id");--> statement-breakpoint
CREATE INDEX "documents_status_idx" ON "documents" USING btree ("status");--> statement-breakpoint
CREATE INDEX "documents_verification_status_idx" ON "documents" USING btree ("verification_status");--> statement-breakpoint
CREATE INDEX "documents_deleted_at_idx" ON "documents" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "domain_events_event_id_uidx" ON "domain_events" USING btree ("event_id");--> statement-breakpoint
CREATE UNIQUE INDEX "domain_events_aggregate_sequence_uidx" ON "domain_events" USING btree ("aggregate_type","aggregate_id","sequence_number");--> statement-breakpoint
CREATE INDEX "domain_events_tenant_id_idx" ON "domain_events" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "domain_events_branch_id_idx" ON "domain_events" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "domain_events_aggregate_idx" ON "domain_events" USING btree ("aggregate_type","aggregate_id");--> statement-breakpoint
CREATE INDEX "domain_events_event_type_idx" ON "domain_events" USING btree ("event_type");--> statement-breakpoint
CREATE INDEX "domain_events_occurred_at_idx" ON "domain_events" USING btree ("occurred_at");--> statement-breakpoint
CREATE INDEX "domain_events_deleted_at_idx" ON "domain_events" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "event_dead_letters_tenant_id_idx" ON "event_dead_letters" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "event_dead_letters_branch_id_idx" ON "event_dead_letters" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "event_dead_letters_source_idx" ON "event_dead_letters" USING btree ("source_table","source_record_id");--> statement-breakpoint
CREATE INDEX "event_dead_letters_topic_idx" ON "event_dead_letters" USING btree ("topic");--> statement-breakpoint
CREATE INDEX "event_dead_letters_status_idx" ON "event_dead_letters" USING btree ("status");--> statement-breakpoint
CREATE INDEX "event_dead_letters_deleted_at_idx" ON "event_dead_letters" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "event_inbox_source_message_uidx" ON "event_inbox" USING btree ("source","message_id");--> statement-breakpoint
CREATE INDEX "event_inbox_tenant_id_idx" ON "event_inbox" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "event_inbox_branch_id_idx" ON "event_inbox" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "event_inbox_topic_idx" ON "event_inbox" USING btree ("topic");--> statement-breakpoint
CREATE INDEX "event_inbox_status_idx" ON "event_inbox" USING btree ("status");--> statement-breakpoint
CREATE INDEX "event_inbox_processed_at_idx" ON "event_inbox" USING btree ("processed_at");--> statement-breakpoint
CREATE INDEX "event_inbox_deleted_at_idx" ON "event_inbox" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "event_outbox_domain_event_uidx" ON "event_outbox" USING btree ("domain_event_id");--> statement-breakpoint
CREATE INDEX "event_outbox_tenant_id_idx" ON "event_outbox" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "event_outbox_branch_id_idx" ON "event_outbox" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "event_outbox_topic_idx" ON "event_outbox" USING btree ("topic");--> statement-breakpoint
CREATE INDEX "event_outbox_status_idx" ON "event_outbox" USING btree ("status");--> statement-breakpoint
CREATE INDEX "event_outbox_next_attempt_at_idx" ON "event_outbox" USING btree ("next_attempt_at");--> statement-breakpoint
CREATE INDEX "event_outbox_deleted_at_idx" ON "event_outbox" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "event_subscriptions_tenant_code_uidx" ON "event_subscriptions" USING btree ("tenant_id","code");--> statement-breakpoint
CREATE INDEX "event_subscriptions_tenant_id_idx" ON "event_subscriptions" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "event_subscriptions_branch_id_idx" ON "event_subscriptions" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "event_subscriptions_event_pattern_idx" ON "event_subscriptions" USING btree ("event_pattern");--> statement-breakpoint
CREATE INDEX "event_subscriptions_status_idx" ON "event_subscriptions" USING btree ("status");--> statement-breakpoint
CREATE INDEX "event_subscriptions_deleted_at_idx" ON "event_subscriptions" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "feature_flag_evaluations_tenant_id_idx" ON "feature_flag_evaluations" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "feature_flag_evaluations_branch_id_idx" ON "feature_flag_evaluations" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "feature_flag_evaluations_flag_id_idx" ON "feature_flag_evaluations" USING btree ("feature_flag_id");--> statement-breakpoint
CREATE INDEX "feature_flag_evaluations_flag_key_idx" ON "feature_flag_evaluations" USING btree ("flag_key");--> statement-breakpoint
CREATE INDEX "feature_flag_evaluations_subject_idx" ON "feature_flag_evaluations" USING btree ("subject_type","subject_id");--> statement-breakpoint
CREATE INDEX "feature_flag_evaluations_evaluated_at_idx" ON "feature_flag_evaluations" USING btree ("evaluated_at");--> statement-breakpoint
CREATE INDEX "feature_flag_evaluations_deleted_at_idx" ON "feature_flag_evaluations" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "feature_flag_overrides_flag_scope_uidx" ON "feature_flag_overrides" USING btree ("feature_flag_id","scope_type","scope_id");--> statement-breakpoint
CREATE INDEX "feature_flag_overrides_tenant_id_idx" ON "feature_flag_overrides" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "feature_flag_overrides_branch_id_idx" ON "feature_flag_overrides" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "feature_flag_overrides_flag_id_idx" ON "feature_flag_overrides" USING btree ("feature_flag_id");--> statement-breakpoint
CREATE INDEX "feature_flag_overrides_scope_idx" ON "feature_flag_overrides" USING btree ("scope_type","scope_id");--> statement-breakpoint
CREATE INDEX "feature_flag_overrides_status_idx" ON "feature_flag_overrides" USING btree ("status");--> statement-breakpoint
CREATE INDEX "feature_flag_overrides_deleted_at_idx" ON "feature_flag_overrides" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "feature_flags_tenant_key_uidx" ON "feature_flags" USING btree ("tenant_id","key");--> statement-breakpoint
CREATE INDEX "feature_flags_tenant_id_idx" ON "feature_flags" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "feature_flags_branch_id_idx" ON "feature_flags" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "feature_flags_domain_idx" ON "feature_flags" USING btree ("domain");--> statement-breakpoint
CREATE INDEX "feature_flags_status_idx" ON "feature_flags" USING btree ("status");--> statement-breakpoint
CREATE INDEX "feature_flags_deleted_at_idx" ON "feature_flags" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "login_attempts_tenant_id_idx" ON "login_attempts" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "login_attempts_branch_id_idx" ON "login_attempts" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "login_attempts_user_id_idx" ON "login_attempts" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "login_attempts_identifier_idx" ON "login_attempts" USING btree ("identifier");--> statement-breakpoint
CREATE INDEX "login_attempts_outcome_idx" ON "login_attempts" USING btree ("outcome");--> statement-breakpoint
CREATE INDEX "login_attempts_attempted_at_idx" ON "login_attempts" USING btree ("attempted_at");--> statement-breakpoint
CREATE INDEX "login_attempts_deleted_at_idx" ON "login_attempts" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "mfa_factors_tenant_user_type_uidx" ON "mfa_factors" USING btree ("tenant_id","user_id","factor_type");--> statement-breakpoint
CREATE INDEX "mfa_factors_tenant_id_idx" ON "mfa_factors" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "mfa_factors_branch_id_idx" ON "mfa_factors" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "mfa_factors_user_id_idx" ON "mfa_factors" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "mfa_factors_status_idx" ON "mfa_factors" USING btree ("status");--> statement-breakpoint
CREATE INDEX "mfa_factors_deleted_at_idx" ON "mfa_factors" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "password_history_tenant_id_idx" ON "password_history" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "password_history_branch_id_idx" ON "password_history" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "password_history_user_id_idx" ON "password_history" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "password_history_expires_at_idx" ON "password_history" USING btree ("expires_at");--> statement-breakpoint
CREATE INDEX "password_history_deleted_at_idx" ON "password_history" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "sso_connections_tenant_provider_uidx" ON "sso_connections" USING btree ("tenant_id","provider","provider_tenant_id");--> statement-breakpoint
CREATE INDEX "sso_connections_tenant_id_idx" ON "sso_connections" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "sso_connections_branch_id_idx" ON "sso_connections" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "sso_connections_status_idx" ON "sso_connections" USING btree ("status");--> statement-breakpoint
CREATE INDEX "sso_connections_deleted_at_idx" ON "sso_connections" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "user_devices_tenant_fingerprint_uidx" ON "user_devices" USING btree ("tenant_id","device_fingerprint");--> statement-breakpoint
CREATE INDEX "user_devices_tenant_id_idx" ON "user_devices" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "user_devices_branch_id_idx" ON "user_devices" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "user_devices_user_id_idx" ON "user_devices" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "user_devices_status_idx" ON "user_devices" USING btree ("status");--> statement-breakpoint
CREATE INDEX "user_devices_deleted_at_idx" ON "user_devices" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "user_profiles_user_id_uidx" ON "user_profiles" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "user_profiles_tenant_id_idx" ON "user_profiles" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "user_profiles_branch_id_idx" ON "user_profiles" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "user_profiles_designation_idx" ON "user_profiles" USING btree ("designation");--> statement-breakpoint
CREATE INDEX "user_profiles_deleted_at_idx" ON "user_profiles" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "user_sessions_token_hash_uidx" ON "user_sessions" USING btree ("session_token_hash");--> statement-breakpoint
CREATE INDEX "user_sessions_tenant_id_idx" ON "user_sessions" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "user_sessions_branch_id_idx" ON "user_sessions" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "user_sessions_user_id_idx" ON "user_sessions" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "user_sessions_device_id_idx" ON "user_sessions" USING btree ("device_id");--> statement-breakpoint
CREATE INDEX "user_sessions_status_idx" ON "user_sessions" USING btree ("status");--> statement-breakpoint
CREATE INDEX "user_sessions_expires_at_idx" ON "user_sessions" USING btree ("expires_at");--> statement-breakpoint
CREATE INDEX "user_sessions_deleted_at_idx" ON "user_sessions" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "users_tenant_email_uidx" ON "users" USING btree ("tenant_id","email");--> statement-breakpoint
CREATE UNIQUE INDEX "users_tenant_username_uidx" ON "users" USING btree ("tenant_id","username");--> statement-breakpoint
CREATE UNIQUE INDEX "users_tenant_employee_code_uidx" ON "users" USING btree ("tenant_id","employee_code");--> statement-breakpoint
CREATE INDEX "users_tenant_id_idx" ON "users" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "users_branch_id_idx" ON "users" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "users_primary_branch_id_idx" ON "users" USING btree ("primary_branch_id");--> statement-breakpoint
CREATE INDEX "users_manager_user_id_idx" ON "users" USING btree ("manager_user_id");--> statement-breakpoint
CREATE INDEX "users_status_idx" ON "users" USING btree ("status");--> statement-breakpoint
CREATE INDEX "users_deleted_at_idx" ON "users" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "platform_google_ad_code_uidx" ON "google_ad_accounts" USING btree ("tenant_id","account_code");--> statement-breakpoint
CREATE UNIQUE INDEX "platform_google_ad_customer_uidx" ON "google_ad_accounts" USING btree ("tenant_id","customer_id");--> statement-breakpoint
CREATE INDEX "platform_google_ad_manager_idx" ON "google_ad_accounts" USING btree ("tenant_id","manager_customer_id");--> statement-breakpoint
CREATE INDEX "platform_google_ad_status_idx" ON "google_ad_accounts" USING btree ("tenant_id","status","deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "platform_meta_ad_code_uidx" ON "meta_ad_accounts" USING btree ("tenant_id","account_code");--> statement-breakpoint
CREATE UNIQUE INDEX "platform_meta_ad_acct_uidx" ON "meta_ad_accounts" USING btree ("tenant_id","ad_account_id");--> statement-breakpoint
CREATE INDEX "platform_meta_ad_business_idx" ON "meta_ad_accounts" USING btree ("tenant_id","meta_business_id");--> statement-breakpoint
CREATE INDEX "platform_meta_ad_status_idx" ON "meta_ad_accounts" USING btree ("tenant_id","status","deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "platform_oem_int_code_uidx" ON "oem_integrations" USING btree ("tenant_id","integration_code");--> statement-breakpoint
CREATE INDEX "platform_oem_int_oem_idx" ON "oem_integrations" USING btree ("tenant_id","oem_brand_id","channel_id");--> statement-breakpoint
CREATE INDEX "platform_oem_int_provider_idx" ON "oem_integrations" USING btree ("tenant_id","provider","integration_type");--> statement-breakpoint
CREATE INDEX "platform_oem_int_status_idx" ON "oem_integrations" USING btree ("tenant_id","status","deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "platform_tel_trunk_code_uidx" ON "telephony_trunks" USING btree ("tenant_id","trunk_code");--> statement-breakpoint
CREATE INDEX "platform_tel_trunk_number_idx" ON "telephony_trunks" USING btree ("tenant_id","pilot_number");--> statement-breakpoint
CREATE INDEX "platform_tel_trunk_provider_idx" ON "telephony_trunks" USING btree ("tenant_id","provider");--> statement-breakpoint
CREATE INDEX "platform_tel_trunk_status_idx" ON "telephony_trunks" USING btree ("tenant_id","status","deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "platform_webhook_del_no_uidx" ON "webhook_deliveries" USING btree ("tenant_id","delivery_number");--> statement-breakpoint
CREATE INDEX "platform_webhook_del_endpoint_idx" ON "webhook_deliveries" USING btree ("tenant_id","endpoint_id");--> statement-breakpoint
CREATE INDEX "platform_webhook_del_aggregate_idx" ON "webhook_deliveries" USING btree ("tenant_id","aggregate_type","aggregate_id");--> statement-breakpoint
CREATE INDEX "platform_webhook_del_retry_idx" ON "webhook_deliveries" USING btree ("tenant_id","status","next_retry_at");--> statement-breakpoint
CREATE UNIQUE INDEX "platform_webhook_ep_code_uidx" ON "webhook_endpoints" USING btree ("tenant_id","endpoint_code");--> statement-breakpoint
CREATE INDEX "platform_webhook_ep_event_idx" ON "webhook_endpoints" USING btree ("tenant_id","provider","event_type");--> statement-breakpoint
CREATE INDEX "platform_webhook_ep_module_idx" ON "webhook_endpoints" USING btree ("tenant_id","owner_module");--> statement-breakpoint
CREATE INDEX "platform_webhook_ep_status_idx" ON "webhook_endpoints" USING btree ("tenant_id","status","deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "platform_wa_acct_code_uidx" ON "whatsapp_accounts" USING btree ("tenant_id","account_code");--> statement-breakpoint
CREATE UNIQUE INDEX "platform_wa_acct_phone_uidx" ON "whatsapp_accounts" USING btree ("tenant_id","phone_number_id");--> statement-breakpoint
CREATE INDEX "platform_wa_acct_business_idx" ON "whatsapp_accounts" USING btree ("tenant_id","business_account_id");--> statement-breakpoint
CREATE INDEX "platform_wa_acct_status_idx" ON "whatsapp_accounts" USING btree ("tenant_id","status","deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "locales_tenant_code_uidx" ON "locales" USING btree ("tenant_id","code");--> statement-breakpoint
CREATE INDEX "locales_tenant_id_idx" ON "locales" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "locales_branch_id_idx" ON "locales" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "locales_language_code_idx" ON "locales" USING btree ("language_code");--> statement-breakpoint
CREATE INDEX "locales_status_idx" ON "locales" USING btree ("status");--> statement-breakpoint
CREATE INDEX "locales_deleted_at_idx" ON "locales" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "tenant_locale_settings_locale_branch_uidx" ON "tenant_locale_settings" USING btree ("tenant_id","locale_id","branch_ref_id");--> statement-breakpoint
CREATE INDEX "tenant_locale_settings_tenant_id_idx" ON "tenant_locale_settings" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "tenant_locale_settings_branch_id_idx" ON "tenant_locale_settings" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "tenant_locale_settings_branch_ref_id_idx" ON "tenant_locale_settings" USING btree ("branch_ref_id");--> statement-breakpoint
CREATE INDEX "tenant_locale_settings_locale_id_idx" ON "tenant_locale_settings" USING btree ("locale_id");--> statement-breakpoint
CREATE INDEX "tenant_locale_settings_status_idx" ON "tenant_locale_settings" USING btree ("status");--> statement-breakpoint
CREATE INDEX "tenant_locale_settings_deleted_at_idx" ON "tenant_locale_settings" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "translations_tenant_locale_namespace_key_uidx" ON "translations" USING btree ("tenant_id","locale_code","namespace","key");--> statement-breakpoint
CREATE INDEX "translations_tenant_id_idx" ON "translations" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "translations_branch_id_idx" ON "translations" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "translations_locale_id_idx" ON "translations" USING btree ("locale_id");--> statement-breakpoint
CREATE INDEX "translations_namespace_idx" ON "translations" USING btree ("namespace");--> statement-breakpoint
CREATE INDEX "translations_status_idx" ON "translations" USING btree ("status");--> statement-breakpoint
CREATE INDEX "translations_deleted_at_idx" ON "translations" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "notification_channels_tenant_code_uidx" ON "notification_channels" USING btree ("tenant_id","code");--> statement-breakpoint
CREATE INDEX "notification_channels_tenant_id_idx" ON "notification_channels" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "notification_channels_branch_id_idx" ON "notification_channels" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "notification_channels_channel_type_idx" ON "notification_channels" USING btree ("channel_type");--> statement-breakpoint
CREATE INDEX "notification_channels_status_idx" ON "notification_channels" USING btree ("status");--> statement-breakpoint
CREATE INDEX "notification_channels_deleted_at_idx" ON "notification_channels" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "notification_deliveries_provider_message_uidx" ON "notification_deliveries" USING btree ("provider_message_id");--> statement-breakpoint
CREATE INDEX "notification_deliveries_tenant_id_idx" ON "notification_deliveries" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "notification_deliveries_branch_id_idx" ON "notification_deliveries" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "notification_deliveries_notification_id_idx" ON "notification_deliveries" USING btree ("notification_id");--> statement-breakpoint
CREATE INDEX "notification_deliveries_status_idx" ON "notification_deliveries" USING btree ("delivery_status");--> statement-breakpoint
CREATE INDEX "notification_deliveries_attempted_at_idx" ON "notification_deliveries" USING btree ("attempted_at");--> statement-breakpoint
CREATE INDEX "notification_deliveries_deleted_at_idx" ON "notification_deliveries" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "notification_preferences_user_type_channel_uidx" ON "notification_preferences" USING btree ("user_id","notification_type","channel_type");--> statement-breakpoint
CREATE INDEX "notification_preferences_tenant_id_idx" ON "notification_preferences" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "notification_preferences_branch_id_idx" ON "notification_preferences" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "notification_preferences_user_id_idx" ON "notification_preferences" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "notification_preferences_status_idx" ON "notification_preferences" USING btree ("status");--> statement-breakpoint
CREATE INDEX "notification_preferences_deleted_at_idx" ON "notification_preferences" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "notification_templates_tenant_code_channel_locale_uidx" ON "notification_templates" USING btree ("tenant_id","code","channel_type","locale");--> statement-breakpoint
CREATE INDEX "notification_templates_tenant_id_idx" ON "notification_templates" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "notification_templates_branch_id_idx" ON "notification_templates" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "notification_templates_channel_type_idx" ON "notification_templates" USING btree ("channel_type");--> statement-breakpoint
CREATE INDEX "notification_templates_status_idx" ON "notification_templates" USING btree ("status");--> statement-breakpoint
CREATE INDEX "notification_templates_deleted_at_idx" ON "notification_templates" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "notifications_tenant_id_idx" ON "notifications" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "notifications_branch_id_idx" ON "notifications" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "notifications_template_id_idx" ON "notifications" USING btree ("template_id");--> statement-breakpoint
CREATE INDEX "notifications_recipient_user_id_idx" ON "notifications" USING btree ("recipient_user_id");--> statement-breakpoint
CREATE INDEX "notifications_entity_idx" ON "notifications" USING btree ("entity_type","entity_id");--> statement-breakpoint
CREATE INDEX "notifications_status_idx" ON "notifications" USING btree ("status");--> statement-breakpoint
CREATE INDEX "notifications_scheduled_at_idx" ON "notifications" USING btree ("scheduled_at");--> statement-breakpoint
CREATE INDEX "notifications_deleted_at_idx" ON "notifications" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "push_tokens_token_hash_uidx" ON "push_tokens" USING btree ("token_hash");--> statement-breakpoint
CREATE INDEX "push_tokens_tenant_id_idx" ON "push_tokens" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "push_tokens_branch_id_idx" ON "push_tokens" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "push_tokens_user_id_idx" ON "push_tokens" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "push_tokens_device_id_idx" ON "push_tokens" USING btree ("device_id");--> statement-breakpoint
CREATE INDEX "push_tokens_status_idx" ON "push_tokens" USING btree ("status");--> statement-breakpoint
CREATE INDEX "push_tokens_deleted_at_idx" ON "push_tokens" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "branches_tenant_code_uidx" ON "branches" USING btree ("tenant_id","code");--> statement-breakpoint
CREATE UNIQUE INDEX "branches_tenant_dealer_code_uidx" ON "branches" USING btree ("tenant_id","dealer_code");--> statement-breakpoint
CREATE INDEX "branches_tenant_id_idx" ON "branches" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "branches_branch_id_idx" ON "branches" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "branches_company_id_idx" ON "branches" USING btree ("company_id");--> statement-breakpoint
CREATE INDEX "branches_region_id_idx" ON "branches" USING btree ("region_id");--> statement-breakpoint
CREATE INDEX "branches_brand_channel_idx" ON "branches" USING btree ("brand_id","channel_id");--> statement-breakpoint
CREATE INDEX "branches_status_idx" ON "branches" USING btree ("status");--> statement-breakpoint
CREATE INDEX "branches_deleted_at_idx" ON "branches" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "brand_channels_tenant_brand_code_uidx" ON "brand_channels" USING btree ("tenant_id","brand_id","code");--> statement-breakpoint
CREATE INDEX "brand_channels_tenant_id_idx" ON "brand_channels" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "brand_channels_branch_id_idx" ON "brand_channels" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "brand_channels_brand_id_idx" ON "brand_channels" USING btree ("brand_id");--> statement-breakpoint
CREATE INDEX "brand_channels_status_idx" ON "brand_channels" USING btree ("status");--> statement-breakpoint
CREATE INDEX "brand_channels_deleted_at_idx" ON "brand_channels" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "business_units_tenant_code_uidx" ON "business_units" USING btree ("tenant_id","code");--> statement-breakpoint
CREATE INDEX "business_units_tenant_id_idx" ON "business_units" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "business_units_branch_id_idx" ON "business_units" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "business_units_company_id_idx" ON "business_units" USING btree ("company_id");--> statement-breakpoint
CREATE INDEX "business_units_brand_id_idx" ON "business_units" USING btree ("brand_id");--> statement-breakpoint
CREATE INDEX "business_units_status_idx" ON "business_units" USING btree ("status");--> statement-breakpoint
CREATE INDEX "business_units_deleted_at_idx" ON "business_units" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "companies_tenant_code_uidx" ON "companies" USING btree ("tenant_id","code");--> statement-breakpoint
CREATE INDEX "companies_tenant_id_idx" ON "companies" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "companies_branch_id_idx" ON "companies" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "companies_gstin_idx" ON "companies" USING btree ("gstin");--> statement-breakpoint
CREATE INDEX "companies_status_idx" ON "companies" USING btree ("status");--> statement-breakpoint
CREATE INDEX "companies_deleted_at_idx" ON "companies" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "cost_centers_tenant_code_uidx" ON "cost_centers" USING btree ("tenant_id","code");--> statement-breakpoint
CREATE INDEX "cost_centers_tenant_id_idx" ON "cost_centers" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "cost_centers_branch_id_idx" ON "cost_centers" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "cost_centers_company_id_idx" ON "cost_centers" USING btree ("company_id");--> statement-breakpoint
CREATE INDEX "cost_centers_department_id_idx" ON "cost_centers" USING btree ("department_id");--> statement-breakpoint
CREATE INDEX "cost_centers_status_idx" ON "cost_centers" USING btree ("status");--> statement-breakpoint
CREATE INDEX "cost_centers_deleted_at_idx" ON "cost_centers" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "departments_tenant_branch_code_uidx" ON "departments" USING btree ("tenant_id","branch_id","code");--> statement-breakpoint
CREATE INDEX "departments_tenant_id_idx" ON "departments" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "departments_branch_id_idx" ON "departments" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "departments_parent_department_id_idx" ON "departments" USING btree ("parent_department_id");--> statement-breakpoint
CREATE INDEX "departments_head_user_id_idx" ON "departments" USING btree ("head_user_id");--> statement-breakpoint
CREATE INDEX "departments_status_idx" ON "departments" USING btree ("status");--> statement-breakpoint
CREATE INDEX "departments_deleted_at_idx" ON "departments" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "oem_brands_tenant_code_uidx" ON "oem_brands" USING btree ("tenant_id","code");--> statement-breakpoint
CREATE INDEX "oem_brands_tenant_id_idx" ON "oem_brands" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "oem_brands_branch_id_idx" ON "oem_brands" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "oem_brands_status_idx" ON "oem_brands" USING btree ("status");--> statement-breakpoint
CREATE INDEX "oem_brands_deleted_at_idx" ON "oem_brands" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "regions_tenant_code_uidx" ON "regions" USING btree ("tenant_id","code");--> statement-breakpoint
CREATE INDEX "regions_tenant_id_idx" ON "regions" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "regions_branch_id_idx" ON "regions" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "regions_parent_region_id_idx" ON "regions" USING btree ("parent_region_id");--> statement-breakpoint
CREATE INDEX "regions_manager_user_id_idx" ON "regions" USING btree ("manager_user_id");--> statement-breakpoint
CREATE INDEX "regions_status_idx" ON "regions" USING btree ("status");--> statement-breakpoint
CREATE INDEX "regions_deleted_at_idx" ON "regions" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "teams_tenant_department_code_uidx" ON "teams" USING btree ("tenant_id","department_id","code");--> statement-breakpoint
CREATE INDEX "teams_tenant_id_idx" ON "teams" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "teams_branch_id_idx" ON "teams" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "teams_department_id_idx" ON "teams" USING btree ("department_id");--> statement-breakpoint
CREATE INDEX "teams_lead_user_id_idx" ON "teams" USING btree ("lead_user_id");--> statement-breakpoint
CREATE INDEX "teams_status_idx" ON "teams" USING btree ("status");--> statement-breakpoint
CREATE INDEX "teams_deleted_at_idx" ON "teams" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "warehouses_tenant_branch_code_uidx" ON "warehouses" USING btree ("tenant_id","branch_ref_id","code");--> statement-breakpoint
CREATE INDEX "warehouses_tenant_id_idx" ON "warehouses" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "warehouses_branch_id_idx" ON "warehouses" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "warehouses_branch_ref_id_idx" ON "warehouses" USING btree ("branch_ref_id");--> statement-breakpoint
CREATE INDEX "warehouses_manager_user_id_idx" ON "warehouses" USING btree ("manager_user_id");--> statement-breakpoint
CREATE INDEX "warehouses_status_idx" ON "warehouses" USING btree ("status");--> statement-breakpoint
CREATE INDEX "warehouses_deleted_at_idx" ON "warehouses" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "permission_scopes_tenant_code_uidx" ON "permission_scopes" USING btree ("tenant_id","code");--> statement-breakpoint
CREATE INDEX "permission_scopes_tenant_id_idx" ON "permission_scopes" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "permission_scopes_branch_id_idx" ON "permission_scopes" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "permission_scopes_scope_type_idx" ON "permission_scopes" USING btree ("scope_type");--> statement-breakpoint
CREATE INDEX "permission_scopes_status_idx" ON "permission_scopes" USING btree ("status");--> statement-breakpoint
CREATE INDEX "permission_scopes_deleted_at_idx" ON "permission_scopes" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "permissions_tenant_code_uidx" ON "permissions" USING btree ("tenant_id","code");--> statement-breakpoint
CREATE INDEX "permissions_tenant_id_idx" ON "permissions" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "permissions_branch_id_idx" ON "permissions" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "permissions_domain_resource_idx" ON "permissions" USING btree ("domain","resource");--> statement-breakpoint
CREATE INDEX "permissions_status_idx" ON "permissions" USING btree ("status");--> statement-breakpoint
CREATE INDEX "permissions_deleted_at_idx" ON "permissions" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "role_permissions_role_permission_uidx" ON "role_permissions" USING btree ("role_id","permission_id","effect");--> statement-breakpoint
CREATE INDEX "role_permissions_tenant_id_idx" ON "role_permissions" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "role_permissions_branch_id_idx" ON "role_permissions" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "role_permissions_role_id_idx" ON "role_permissions" USING btree ("role_id");--> statement-breakpoint
CREATE INDEX "role_permissions_permission_id_idx" ON "role_permissions" USING btree ("permission_id");--> statement-breakpoint
CREATE INDEX "role_permissions_deleted_at_idx" ON "role_permissions" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "roles_tenant_code_uidx" ON "roles" USING btree ("tenant_id","code");--> statement-breakpoint
CREATE INDEX "roles_tenant_id_idx" ON "roles" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "roles_branch_id_idx" ON "roles" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "roles_role_type_idx" ON "roles" USING btree ("role_type");--> statement-breakpoint
CREATE INDEX "roles_status_idx" ON "roles" USING btree ("status");--> statement-breakpoint
CREATE INDEX "roles_deleted_at_idx" ON "roles" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "user_permissions_user_permission_scope_uidx" ON "user_permissions" USING btree ("user_id","permission_id","effect","scope_type","scope_id");--> statement-breakpoint
CREATE INDEX "user_permissions_tenant_id_idx" ON "user_permissions" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "user_permissions_branch_id_idx" ON "user_permissions" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "user_permissions_user_id_idx" ON "user_permissions" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "user_permissions_permission_id_idx" ON "user_permissions" USING btree ("permission_id");--> statement-breakpoint
CREATE INDEX "user_permissions_status_idx" ON "user_permissions" USING btree ("status");--> statement-breakpoint
CREATE INDEX "user_permissions_deleted_at_idx" ON "user_permissions" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "user_roles_user_role_scope_uidx" ON "user_roles" USING btree ("user_id","role_id","scope_type","scope_id");--> statement-breakpoint
CREATE INDEX "user_roles_tenant_id_idx" ON "user_roles" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "user_roles_branch_id_idx" ON "user_roles" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "user_roles_user_id_idx" ON "user_roles" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "user_roles_role_id_idx" ON "user_roles" USING btree ("role_id");--> statement-breakpoint
CREATE INDEX "user_roles_status_idx" ON "user_roles" USING btree ("status");--> statement-breakpoint
CREATE INDEX "user_roles_deleted_at_idx" ON "user_roles" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "dashboard_definitions_code_uidx" ON "dashboard_definitions" USING btree ("tenant_id","code");--> statement-breakpoint
CREATE INDEX "dashboard_definitions_tenant_id_idx" ON "dashboard_definitions" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "dashboard_definitions_branch_id_idx" ON "dashboard_definitions" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "dashboard_definitions_module_idx" ON "dashboard_definitions" USING btree ("module_code");--> statement-breakpoint
CREATE INDEX "dashboard_definitions_owner_idx" ON "dashboard_definitions" USING btree ("owner_user_id");--> statement-breakpoint
CREATE INDEX "dashboard_definitions_status_idx" ON "dashboard_definitions" USING btree ("status");--> statement-breakpoint
CREATE INDEX "dashboard_definitions_deleted_at_idx" ON "dashboard_definitions" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "dashboard_widgets_key_uidx" ON "dashboard_widgets" USING btree ("tenant_id","dashboard_definition_id","widget_key");--> statement-breakpoint
CREATE INDEX "dashboard_widgets_dashboard_idx" ON "dashboard_widgets" USING btree ("tenant_id","dashboard_definition_id");--> statement-breakpoint
CREATE INDEX "dashboard_widgets_report_idx" ON "dashboard_widgets" USING btree ("tenant_id","report_definition_id");--> statement-breakpoint
CREATE INDEX "dashboard_widgets_status_idx" ON "dashboard_widgets" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "dashboard_widgets_deleted_at_idx" ON "dashboard_widgets" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "export_job_files_job_idx" ON "export_job_files" USING btree ("tenant_id","export_job_id");--> statement-breakpoint
CREATE INDEX "export_job_files_status_idx" ON "export_job_files" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "export_job_files_expires_at_idx" ON "export_job_files" USING btree ("tenant_id","expires_at");--> statement-breakpoint
CREATE INDEX "export_job_files_deleted_at_idx" ON "export_job_files" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "export_jobs_number_uidx" ON "export_jobs" USING btree ("tenant_id","export_number");--> statement-breakpoint
CREATE INDEX "export_jobs_source_idx" ON "export_jobs" USING btree ("tenant_id","source_type","source_id");--> statement-breakpoint
CREATE INDEX "export_jobs_requested_by_idx" ON "export_jobs" USING btree ("tenant_id","requested_by");--> statement-breakpoint
CREATE INDEX "export_jobs_status_idx" ON "export_jobs" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "export_jobs_deleted_at_idx" ON "export_jobs" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "report_access_grants_uidx" ON "report_access_grants" USING btree ("tenant_id","subject_type","subject_id","resource_type","resource_id","grant_level");--> statement-breakpoint
CREATE INDEX "report_access_grants_subject_idx" ON "report_access_grants" USING btree ("tenant_id","subject_type","subject_id");--> statement-breakpoint
CREATE INDEX "report_access_grants_resource_idx" ON "report_access_grants" USING btree ("tenant_id","resource_type","resource_id");--> statement-breakpoint
CREATE INDEX "report_access_grants_status_idx" ON "report_access_grants" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "report_access_grants_deleted_at_idx" ON "report_access_grants" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "report_def_versions_uidx" ON "report_definition_versions" USING btree ("tenant_id","report_definition_id","version_number");--> statement-breakpoint
CREATE INDEX "report_def_versions_report_idx" ON "report_definition_versions" USING btree ("tenant_id","report_definition_id");--> statement-breakpoint
CREATE INDEX "report_def_versions_status_idx" ON "report_definition_versions" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "report_def_versions_deleted_at_idx" ON "report_definition_versions" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "report_definitions_tenant_code_uidx" ON "report_definitions" USING btree ("tenant_id","code");--> statement-breakpoint
CREATE INDEX "report_definitions_tenant_id_idx" ON "report_definitions" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "report_definitions_branch_id_idx" ON "report_definitions" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "report_definitions_module_idx" ON "report_definitions" USING btree ("module_code");--> statement-breakpoint
CREATE INDEX "report_definitions_owner_idx" ON "report_definitions" USING btree ("owner_user_id");--> statement-breakpoint
CREATE INDEX "report_definitions_status_idx" ON "report_definitions" USING btree ("status");--> statement-breakpoint
CREATE INDEX "report_definitions_deleted_at_idx" ON "report_definitions" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "report_runs_tenant_number_uidx" ON "report_runs" USING btree ("tenant_id","run_number");--> statement-breakpoint
CREATE INDEX "report_runs_report_idx" ON "report_runs" USING btree ("tenant_id","report_definition_id");--> statement-breakpoint
CREATE INDEX "report_runs_schedule_idx" ON "report_runs" USING btree ("tenant_id","report_schedule_id");--> statement-breakpoint
CREATE INDEX "report_runs_requested_by_idx" ON "report_runs" USING btree ("tenant_id","requested_by");--> statement-breakpoint
CREATE INDEX "report_runs_status_idx" ON "report_runs" USING btree ("tenant_id","status","started_at");--> statement-breakpoint
CREATE INDEX "report_runs_deleted_at_idx" ON "report_runs" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "report_schedules_name_uidx" ON "report_schedules" USING btree ("tenant_id","report_definition_id","name");--> statement-breakpoint
CREATE INDEX "report_schedules_report_idx" ON "report_schedules" USING btree ("tenant_id","report_definition_id");--> statement-breakpoint
CREATE INDEX "report_schedules_next_run_idx" ON "report_schedules" USING btree ("tenant_id","status","next_run_at");--> statement-breakpoint
CREATE INDEX "report_schedules_status_idx" ON "report_schedules" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "report_schedules_deleted_at_idx" ON "report_schedules" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "saved_filters_name_uidx" ON "saved_filters" USING btree ("tenant_id","owner_user_id","subject_type","name");--> statement-breakpoint
CREATE INDEX "saved_filters_subject_idx" ON "saved_filters" USING btree ("tenant_id","subject_type","subject_code");--> statement-breakpoint
CREATE INDEX "saved_filters_owner_idx" ON "saved_filters" USING btree ("tenant_id","owner_user_id");--> statement-breakpoint
CREATE INDEX "saved_filters_status_idx" ON "saved_filters" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "saved_filters_deleted_at_idx" ON "saved_filters" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "sched_report_delivery_schedule_idx" ON "scheduled_report_deliveries" USING btree ("tenant_id","report_schedule_id");--> statement-breakpoint
CREATE INDEX "sched_report_delivery_run_idx" ON "scheduled_report_deliveries" USING btree ("tenant_id","report_run_id");--> statement-breakpoint
CREATE INDEX "sched_report_delivery_channel_idx" ON "scheduled_report_deliveries" USING btree ("tenant_id","channel");--> statement-breakpoint
CREATE INDEX "sched_report_delivery_status_idx" ON "scheduled_report_deliveries" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "sched_report_delivery_deleted_at_idx" ON "scheduled_report_deliveries" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "cron_definitions_tenant_code_uidx" ON "cron_definitions" USING btree ("tenant_id","code");--> statement-breakpoint
CREATE INDEX "cron_definitions_tenant_id_idx" ON "cron_definitions" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "cron_definitions_branch_id_idx" ON "cron_definitions" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "cron_definitions_status_idx" ON "cron_definitions" USING btree ("status");--> statement-breakpoint
CREATE INDEX "cron_definitions_deleted_at_idx" ON "cron_definitions" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "job_locks_tenant_lock_key_uidx" ON "job_locks" USING btree ("tenant_id","lock_key");--> statement-breakpoint
CREATE INDEX "job_locks_tenant_id_idx" ON "job_locks" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "job_locks_branch_id_idx" ON "job_locks" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "job_locks_locked_until_idx" ON "job_locks" USING btree ("locked_until");--> statement-breakpoint
CREATE INDEX "job_locks_status_idx" ON "job_locks" USING btree ("status");--> statement-breakpoint
CREATE INDEX "job_locks_deleted_at_idx" ON "job_locks" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "job_runs_job_run_key_uidx" ON "job_runs" USING btree ("scheduled_job_id","run_key");--> statement-breakpoint
CREATE INDEX "job_runs_tenant_id_idx" ON "job_runs" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "job_runs_branch_id_idx" ON "job_runs" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "job_runs_scheduled_job_id_idx" ON "job_runs" USING btree ("scheduled_job_id");--> statement-breakpoint
CREATE INDEX "job_runs_status_idx" ON "job_runs" USING btree ("status");--> statement-breakpoint
CREATE INDEX "job_runs_started_at_idx" ON "job_runs" USING btree ("started_at");--> statement-breakpoint
CREATE INDEX "job_runs_deleted_at_idx" ON "job_runs" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "scheduled_jobs_tenant_code_uidx" ON "scheduled_jobs" USING btree ("tenant_id","code");--> statement-breakpoint
CREATE INDEX "scheduled_jobs_tenant_id_idx" ON "scheduled_jobs" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "scheduled_jobs_branch_id_idx" ON "scheduled_jobs" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "scheduled_jobs_job_type_idx" ON "scheduled_jobs" USING btree ("job_type");--> statement-breakpoint
CREATE INDEX "scheduled_jobs_status_idx" ON "scheduled_jobs" USING btree ("status");--> statement-breakpoint
CREATE INDEX "scheduled_jobs_next_run_at_idx" ON "scheduled_jobs" USING btree ("next_run_at");--> statement-breakpoint
CREATE INDEX "scheduled_jobs_deleted_at_idx" ON "scheduled_jobs" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "search_documents_index_entity_uidx" ON "search_documents" USING btree ("search_index_id","entity_type","entity_id");--> statement-breakpoint
CREATE INDEX "search_documents_tenant_id_idx" ON "search_documents" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "search_documents_branch_id_idx" ON "search_documents" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "search_documents_search_index_id_idx" ON "search_documents" USING btree ("search_index_id");--> statement-breakpoint
CREATE INDEX "search_documents_entity_idx" ON "search_documents" USING btree ("entity_type","entity_id");--> statement-breakpoint
CREATE INDEX "search_documents_status_idx" ON "search_documents" USING btree ("status");--> statement-breakpoint
CREATE INDEX "search_documents_stale_at_idx" ON "search_documents" USING btree ("stale_at");--> statement-breakpoint
CREATE INDEX "search_documents_deleted_at_idx" ON "search_documents" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "search_indexes_tenant_code_uidx" ON "search_indexes" USING btree ("tenant_id","code");--> statement-breakpoint
CREATE INDEX "search_indexes_tenant_id_idx" ON "search_indexes" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "search_indexes_branch_id_idx" ON "search_indexes" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "search_indexes_entity_type_idx" ON "search_indexes" USING btree ("entity_type");--> statement-breakpoint
CREATE INDEX "search_indexes_status_idx" ON "search_indexes" USING btree ("status");--> statement-breakpoint
CREATE INDEX "search_indexes_deleted_at_idx" ON "search_indexes" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "search_synonyms_tenant_locale_term_uidx" ON "search_synonyms" USING btree ("tenant_id","locale","term");--> statement-breakpoint
CREATE INDEX "search_synonyms_tenant_id_idx" ON "search_synonyms" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "search_synonyms_branch_id_idx" ON "search_synonyms" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "search_synonyms_search_index_id_idx" ON "search_synonyms" USING btree ("search_index_id");--> statement-breakpoint
CREATE INDEX "search_synonyms_domain_idx" ON "search_synonyms" USING btree ("domain");--> statement-breakpoint
CREATE INDEX "search_synonyms_status_idx" ON "search_synonyms" USING btree ("status");--> statement-breakpoint
CREATE INDEX "search_synonyms_deleted_at_idx" ON "search_synonyms" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "platform_breach_no_uidx" ON "breach_incidents" USING btree ("tenant_id","incident_number");--> statement-breakpoint
CREATE INDEX "platform_breach_severity_idx" ON "breach_incidents" USING btree ("tenant_id","severity","status");--> statement-breakpoint
CREATE INDEX "platform_breach_detected_idx" ON "breach_incidents" USING btree ("tenant_id","detected_at");--> statement-breakpoint
CREATE INDEX "platform_breach_status_idx" ON "breach_incidents" USING btree ("tenant_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "platform_consent_subject_idx" ON "consent_records" USING btree ("tenant_id","subject_type","subject_id");--> statement-breakpoint
CREATE INDEX "platform_consent_identifier_idx" ON "consent_records" USING btree ("tenant_id","identifier");--> statement-breakpoint
CREATE INDEX "platform_consent_purpose_idx" ON "consent_records" USING btree ("tenant_id","consent_purpose","status");--> statement-breakpoint
CREATE INDEX "platform_consent_expiry_idx" ON "consent_records" USING btree ("tenant_id","status","expires_at");--> statement-breakpoint
CREATE UNIQUE INDEX "platform_retention_code_uidx" ON "data_retention_policies" USING btree ("tenant_id","policy_code");--> statement-breakpoint
CREATE INDEX "platform_retention_table_idx" ON "data_retention_policies" USING btree ("tenant_id","data_domain","table_name");--> statement-breakpoint
CREATE INDEX "platform_retention_run_idx" ON "data_retention_policies" USING btree ("tenant_id","status","next_run_at");--> statement-breakpoint
CREATE INDEX "platform_retention_status_idx" ON "data_retention_policies" USING btree ("tenant_id","status","deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "platform_dpdpa_req_no_uidx" ON "dpdpa_requests" USING btree ("tenant_id","request_number");--> statement-breakpoint
CREATE INDEX "platform_dpdpa_req_subject_idx" ON "dpdpa_requests" USING btree ("tenant_id","subject_type","subject_id");--> statement-breakpoint
CREATE INDEX "platform_dpdpa_req_due_idx" ON "dpdpa_requests" USING btree ("tenant_id","status","due_date");--> statement-breakpoint
CREATE INDEX "platform_dpdpa_req_assignee_idx" ON "dpdpa_requests" USING btree ("tenant_id","assigned_to","status");--> statement-breakpoint
CREATE UNIQUE INDEX "platform_ip_allow_code_uidx" ON "ip_allowlists" USING btree ("tenant_id","rule_code");--> statement-breakpoint
CREATE INDEX "platform_ip_allow_cidr_idx" ON "ip_allowlists" USING btree ("tenant_id","cidr_block");--> statement-breakpoint
CREATE INDEX "platform_ip_allow_scope_idx" ON "ip_allowlists" USING btree ("tenant_id","scope_type","scope_id");--> statement-breakpoint
CREATE INDEX "platform_ip_allow_status_idx" ON "ip_allowlists" USING btree ("tenant_id","status","deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "platform_secret_key_uidx" ON "secrets_vault_refs" USING btree ("tenant_id","secret_key");--> statement-breakpoint
CREATE INDEX "platform_secret_module_idx" ON "secrets_vault_refs" USING btree ("tenant_id","owner_module");--> statement-breakpoint
CREATE INDEX "platform_secret_rotation_idx" ON "secrets_vault_refs" USING btree ("tenant_id","status","next_rotation_at");--> statement-breakpoint
CREATE INDEX "platform_secret_status_idx" ON "secrets_vault_refs" USING btree ("tenant_id","status","deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "storage_access_grants_object_principal_uidx" ON "storage_access_grants" USING btree ("storage_object_id","principal_type","principal_id","access_level");--> statement-breakpoint
CREATE UNIQUE INDEX "storage_access_grants_token_hash_uidx" ON "storage_access_grants" USING btree ("token_hash");--> statement-breakpoint
CREATE INDEX "storage_access_grants_tenant_id_idx" ON "storage_access_grants" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "storage_access_grants_branch_id_idx" ON "storage_access_grants" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "storage_access_grants_object_id_idx" ON "storage_access_grants" USING btree ("storage_object_id");--> statement-breakpoint
CREATE INDEX "storage_access_grants_principal_idx" ON "storage_access_grants" USING btree ("principal_type","principal_id");--> statement-breakpoint
CREATE INDEX "storage_access_grants_status_idx" ON "storage_access_grants" USING btree ("status");--> statement-breakpoint
CREATE INDEX "storage_access_grants_deleted_at_idx" ON "storage_access_grants" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "storage_buckets_tenant_code_uidx" ON "storage_buckets" USING btree ("tenant_id","code");--> statement-breakpoint
CREATE UNIQUE INDEX "storage_buckets_provider_bucket_uidx" ON "storage_buckets" USING btree ("provider","bucket_name");--> statement-breakpoint
CREATE INDEX "storage_buckets_tenant_id_idx" ON "storage_buckets" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "storage_buckets_branch_id_idx" ON "storage_buckets" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "storage_buckets_status_idx" ON "storage_buckets" USING btree ("status");--> statement-breakpoint
CREATE INDEX "storage_buckets_deleted_at_idx" ON "storage_buckets" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "storage_objects_bucket_key_uidx" ON "storage_objects" USING btree ("bucket_id","object_key");--> statement-breakpoint
CREATE INDEX "storage_objects_checksum_idx" ON "storage_objects" USING btree ("checksum_sha256");--> statement-breakpoint
CREATE INDEX "storage_objects_tenant_id_idx" ON "storage_objects" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "storage_objects_branch_id_idx" ON "storage_objects" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "storage_objects_bucket_id_idx" ON "storage_objects" USING btree ("bucket_id");--> statement-breakpoint
CREATE INDEX "storage_objects_entity_idx" ON "storage_objects" USING btree ("entity_type","entity_id");--> statement-breakpoint
CREATE INDEX "storage_objects_status_idx" ON "storage_objects" USING btree ("status");--> statement-breakpoint
CREATE INDEX "storage_objects_deleted_at_idx" ON "storage_objects" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "tenant_limits_tenant_key_scope_uidx" ON "tenant_limits" USING btree ("tenant_id","limit_key","limit_scope");--> statement-breakpoint
CREATE INDEX "tenant_limits_tenant_id_idx" ON "tenant_limits" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "tenant_limits_branch_id_idx" ON "tenant_limits" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "tenant_limits_status_idx" ON "tenant_limits" USING btree ("status");--> statement-breakpoint
CREATE INDEX "tenant_limits_reset_at_idx" ON "tenant_limits" USING btree ("reset_at");--> statement-breakpoint
CREATE INDEX "tenant_limits_deleted_at_idx" ON "tenant_limits" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "tenant_settings_tenant_category_key_uidx" ON "tenant_settings" USING btree ("tenant_id","category","key","scope");--> statement-breakpoint
CREATE INDEX "tenant_settings_tenant_id_idx" ON "tenant_settings" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "tenant_settings_branch_id_idx" ON "tenant_settings" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "tenant_settings_category_idx" ON "tenant_settings" USING btree ("category");--> statement-breakpoint
CREATE INDEX "tenant_settings_status_idx" ON "tenant_settings" USING btree ("status");--> statement-breakpoint
CREATE INDEX "tenant_settings_deleted_at_idx" ON "tenant_settings" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "tenant_subscriptions_tenant_plan_uidx" ON "tenant_subscriptions" USING btree ("tenant_id","plan_code","started_at");--> statement-breakpoint
CREATE INDEX "tenant_subscriptions_tenant_id_idx" ON "tenant_subscriptions" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "tenant_subscriptions_branch_id_idx" ON "tenant_subscriptions" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "tenant_subscriptions_status_idx" ON "tenant_subscriptions" USING btree ("status");--> statement-breakpoint
CREATE INDEX "tenant_subscriptions_renews_at_idx" ON "tenant_subscriptions" USING btree ("renews_at");--> statement-breakpoint
CREATE INDEX "tenant_subscriptions_deleted_at_idx" ON "tenant_subscriptions" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "tenants_slug_uidx" ON "tenants" USING btree ("slug");--> statement-breakpoint
CREATE UNIQUE INDEX "tenants_dealer_group_code_uidx" ON "tenants" USING btree ("dealer_group_code");--> statement-breakpoint
CREATE INDEX "tenants_tenant_id_idx" ON "tenants" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "tenants_branch_id_idx" ON "tenants" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "tenants_status_idx" ON "tenants" USING btree ("status");--> statement-breakpoint
CREATE INDEX "tenants_deleted_at_idx" ON "tenants" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "workflow_approvals_step_approver_uidx" ON "workflow_approvals" USING btree ("workflow_instance_step_id","approver_user_id","approval_level");--> statement-breakpoint
CREATE INDEX "workflow_approvals_tenant_id_idx" ON "workflow_approvals" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "workflow_approvals_branch_id_idx" ON "workflow_approvals" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "workflow_approvals_instance_id_idx" ON "workflow_approvals" USING btree ("workflow_instance_id");--> statement-breakpoint
CREATE INDEX "workflow_approvals_approver_user_id_idx" ON "workflow_approvals" USING btree ("approver_user_id");--> statement-breakpoint
CREATE INDEX "workflow_approvals_decision_idx" ON "workflow_approvals" USING btree ("decision");--> statement-breakpoint
CREATE INDEX "workflow_approvals_deleted_at_idx" ON "workflow_approvals" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "workflow_comments_tenant_id_idx" ON "workflow_comments" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "workflow_comments_branch_id_idx" ON "workflow_comments" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "workflow_comments_instance_id_idx" ON "workflow_comments" USING btree ("workflow_instance_id");--> statement-breakpoint
CREATE INDEX "workflow_comments_step_id_idx" ON "workflow_comments" USING btree ("workflow_instance_step_id");--> statement-breakpoint
CREATE INDEX "workflow_comments_author_user_id_idx" ON "workflow_comments" USING btree ("author_user_id");--> statement-breakpoint
CREATE INDEX "workflow_comments_status_idx" ON "workflow_comments" USING btree ("status");--> statement-breakpoint
CREATE INDEX "workflow_comments_deleted_at_idx" ON "workflow_comments" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "workflow_definitions_tenant_code_uidx" ON "workflow_definitions" USING btree ("tenant_id","code");--> statement-breakpoint
CREATE INDEX "workflow_definitions_tenant_id_idx" ON "workflow_definitions" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "workflow_definitions_branch_id_idx" ON "workflow_definitions" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "workflow_definitions_domain_entity_idx" ON "workflow_definitions" USING btree ("domain","entity_type");--> statement-breakpoint
CREATE INDEX "workflow_definitions_status_idx" ON "workflow_definitions" USING btree ("status");--> statement-breakpoint
CREATE INDEX "workflow_definitions_deleted_at_idx" ON "workflow_definitions" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "workflow_escalations_tenant_id_idx" ON "workflow_escalations" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "workflow_escalations_branch_id_idx" ON "workflow_escalations" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "workflow_escalations_instance_id_idx" ON "workflow_escalations" USING btree ("workflow_instance_id");--> statement-breakpoint
CREATE INDEX "workflow_escalations_step_id_idx" ON "workflow_escalations" USING btree ("workflow_instance_step_id");--> statement-breakpoint
CREATE INDEX "workflow_escalations_user_id_idx" ON "workflow_escalations" USING btree ("escalated_to_user_id");--> statement-breakpoint
CREATE INDEX "workflow_escalations_status_idx" ON "workflow_escalations" USING btree ("status");--> statement-breakpoint
CREATE INDEX "workflow_escalations_deleted_at_idx" ON "workflow_escalations" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "workflow_instance_steps_instance_step_uidx" ON "workflow_instance_steps" USING btree ("workflow_instance_id","workflow_step_id");--> statement-breakpoint
CREATE INDEX "workflow_instance_steps_tenant_id_idx" ON "workflow_instance_steps" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "workflow_instance_steps_branch_id_idx" ON "workflow_instance_steps" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "workflow_instance_steps_instance_id_idx" ON "workflow_instance_steps" USING btree ("workflow_instance_id");--> statement-breakpoint
CREATE INDEX "workflow_instance_steps_assignee_user_id_idx" ON "workflow_instance_steps" USING btree ("assignee_user_id");--> statement-breakpoint
CREATE INDEX "workflow_instance_steps_status_idx" ON "workflow_instance_steps" USING btree ("status");--> statement-breakpoint
CREATE INDEX "workflow_instance_steps_due_at_idx" ON "workflow_instance_steps" USING btree ("due_at");--> statement-breakpoint
CREATE INDEX "workflow_instance_steps_deleted_at_idx" ON "workflow_instance_steps" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "workflow_instances_entity_definition_uidx" ON "workflow_instances" USING btree ("workflow_definition_id","entity_type","entity_id");--> statement-breakpoint
CREATE INDEX "workflow_instances_tenant_id_idx" ON "workflow_instances" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "workflow_instances_branch_id_idx" ON "workflow_instances" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "workflow_instances_definition_id_idx" ON "workflow_instances" USING btree ("workflow_definition_id");--> statement-breakpoint
CREATE INDEX "workflow_instances_entity_idx" ON "workflow_instances" USING btree ("entity_type","entity_id");--> statement-breakpoint
CREATE INDEX "workflow_instances_status_idx" ON "workflow_instances" USING btree ("status");--> statement-breakpoint
CREATE INDEX "workflow_instances_due_at_idx" ON "workflow_instances" USING btree ("due_at");--> statement-breakpoint
CREATE INDEX "workflow_instances_deleted_at_idx" ON "workflow_instances" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "workflow_slas_definition_step_name_uidx" ON "workflow_slas" USING btree ("workflow_definition_id","workflow_step_id","sla_name");--> statement-breakpoint
CREATE INDEX "workflow_slas_tenant_id_idx" ON "workflow_slas" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "workflow_slas_branch_id_idx" ON "workflow_slas" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "workflow_slas_definition_id_idx" ON "workflow_slas" USING btree ("workflow_definition_id");--> statement-breakpoint
CREATE INDEX "workflow_slas_step_id_idx" ON "workflow_slas" USING btree ("workflow_step_id");--> statement-breakpoint
CREATE INDEX "workflow_slas_status_idx" ON "workflow_slas" USING btree ("status");--> statement-breakpoint
CREATE INDEX "workflow_slas_deleted_at_idx" ON "workflow_slas" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "workflow_steps_version_step_uidx" ON "workflow_steps" USING btree ("workflow_version_id","step_key");--> statement-breakpoint
CREATE INDEX "workflow_steps_tenant_id_idx" ON "workflow_steps" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "workflow_steps_branch_id_idx" ON "workflow_steps" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "workflow_steps_version_id_idx" ON "workflow_steps" USING btree ("workflow_version_id");--> statement-breakpoint
CREATE INDEX "workflow_steps_step_type_idx" ON "workflow_steps" USING btree ("step_type");--> statement-breakpoint
CREATE INDEX "workflow_steps_status_idx" ON "workflow_steps" USING btree ("status");--> statement-breakpoint
CREATE INDEX "workflow_steps_deleted_at_idx" ON "workflow_steps" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "workflow_transitions_version_key_uidx" ON "workflow_transitions" USING btree ("workflow_version_id","transition_key");--> statement-breakpoint
CREATE INDEX "workflow_transitions_tenant_id_idx" ON "workflow_transitions" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "workflow_transitions_branch_id_idx" ON "workflow_transitions" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "workflow_transitions_version_id_idx" ON "workflow_transitions" USING btree ("workflow_version_id");--> statement-breakpoint
CREATE INDEX "workflow_transitions_from_step_id_idx" ON "workflow_transitions" USING btree ("from_step_id");--> statement-breakpoint
CREATE INDEX "workflow_transitions_to_step_id_idx" ON "workflow_transitions" USING btree ("to_step_id");--> statement-breakpoint
CREATE INDEX "workflow_transitions_status_idx" ON "workflow_transitions" USING btree ("status");--> statement-breakpoint
CREATE INDEX "workflow_transitions_deleted_at_idx" ON "workflow_transitions" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "workflow_versions_definition_version_uidx" ON "workflow_versions" USING btree ("workflow_definition_id","version_number");--> statement-breakpoint
CREATE INDEX "workflow_versions_tenant_id_idx" ON "workflow_versions" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "workflow_versions_branch_id_idx" ON "workflow_versions" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "workflow_versions_definition_id_idx" ON "workflow_versions" USING btree ("workflow_definition_id");--> statement-breakpoint
CREATE INDEX "workflow_versions_status_idx" ON "workflow_versions" USING btree ("status");--> statement-breakpoint
CREATE INDEX "workflow_versions_deleted_at_idx" ON "workflow_versions" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "sales_disc_appr_quote_idx" ON "discount_approvals" USING btree ("tenant_id","branch_id","quotation_id");--> statement-breakpoint
CREATE INDEX "sales_disc_appr_discount_idx" ON "discount_approvals" USING btree ("tenant_id","branch_id","discount_id");--> statement-breakpoint
CREATE INDEX "sales_disc_appr_pending_idx" ON "discount_approvals" USING btree ("tenant_id","branch_id","status","approver_user_id");--> statement-breakpoint
CREATE UNIQUE INDEX "sales_disc_code_uidx" ON "discounts" USING btree ("tenant_id","branch_id","discount_code");--> statement-breakpoint
CREATE INDEX "sales_disc_model_idx" ON "discounts" USING btree ("tenant_id","branch_id","brand_code","model_code");--> statement-breakpoint
CREATE INDEX "sales_disc_active_idx" ON "discounts" USING btree ("tenant_id","branch_id","is_active","effective_from","effective_to");--> statement-breakpoint
CREATE UNIQUE INDEX "sales_pli_item_uidx" ON "price_list_items" USING btree ("tenant_id","branch_id","price_list_id","item_code");--> statement-breakpoint
CREATE INDEX "sales_pli_variant_idx" ON "price_list_items" USING btree ("tenant_id","branch_id","variant_id");--> statement-breakpoint
CREATE INDEX "sales_pli_effective_idx" ON "price_list_items" USING btree ("tenant_id","branch_id","effective_from","effective_to");--> statement-breakpoint
CREATE UNIQUE INDEX "sales_pl_code_uidx" ON "price_lists" USING btree ("tenant_id","branch_id","price_list_code");--> statement-breakpoint
CREATE INDEX "sales_pl_brand_idx" ON "price_lists" USING btree ("tenant_id","branch_id","brand_code","status");--> statement-breakpoint
CREATE INDEX "sales_pl_effective_idx" ON "price_lists" USING btree ("tenant_id","branch_id","effective_from","effective_to");--> statement-breakpoint
CREATE INDEX "sales_quote_appr_quote_idx" ON "quotation_approvals" USING btree ("tenant_id","branch_id","quotation_id");--> statement-breakpoint
CREATE INDEX "sales_quote_appr_pending_idx" ON "quotation_approvals" USING btree ("tenant_id","branch_id","status","approver_user_id");--> statement-breakpoint
CREATE UNIQUE INDEX "sales_quote_line_uidx" ON "quotation_lines" USING btree ("tenant_id","branch_id","quotation_id","line_number");--> statement-breakpoint
CREATE INDEX "sales_quote_line_item_idx" ON "quotation_lines" USING btree ("tenant_id","branch_id","item_code");--> statement-breakpoint
CREATE UNIQUE INDEX "sales_quote_ver_uidx" ON "quotation_versions" USING btree ("tenant_id","branch_id","quotation_id","version_number");--> statement-breakpoint
CREATE INDEX "sales_quote_ver_changed_idx" ON "quotation_versions" USING btree ("tenant_id","branch_id","changed_at");--> statement-breakpoint
CREATE UNIQUE INDEX "sales_quote_no_uidx" ON "quotations" USING btree ("tenant_id","branch_id","quotation_number");--> statement-breakpoint
CREATE INDEX "sales_quote_enq_idx" ON "quotations" USING btree ("tenant_id","branch_id","enquiry_id");--> statement-breakpoint
CREATE INDEX "sales_quote_cust_idx" ON "quotations" USING btree ("tenant_id","branch_id","customer_id");--> statement-breakpoint
CREATE INDEX "sales_quote_status_idx" ON "quotations" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "sales_quote_prepared_idx" ON "quotations" USING btree ("tenant_id","branch_id","prepared_by");--> statement-breakpoint
CREATE INDEX "sales_td_driver_sched_idx" ON "driver_assignments" USING btree ("tenant_id","branch_id","schedule_id");--> statement-breakpoint
CREATE INDEX "sales_td_driver_user_idx" ON "driver_assignments" USING btree ("tenant_id","branch_id","driver_user_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "sales_td_feedback_drive_uidx" ON "test_drive_feedback" USING btree ("tenant_id","branch_id","test_drive_id");--> statement-breakpoint
CREATE INDEX "sales_td_feedback_rating_idx" ON "test_drive_feedback" USING btree ("tenant_id","branch_id","overall_rating");--> statement-breakpoint
CREATE INDEX "sales_td_feedback_intent_idx" ON "test_drive_feedback" USING btree ("tenant_id","branch_id","purchase_intent");--> statement-breakpoint
CREATE UNIQUE INDEX "sales_td_req_no_uidx" ON "test_drive_requests" USING btree ("tenant_id","branch_id","request_number");--> statement-breakpoint
CREATE INDEX "sales_td_req_enq_idx" ON "test_drive_requests" USING btree ("tenant_id","branch_id","enquiry_id");--> statement-breakpoint
CREATE INDEX "sales_td_req_cust_idx" ON "test_drive_requests" USING btree ("tenant_id","branch_id","customer_id");--> statement-breakpoint
CREATE INDEX "sales_td_req_pref_idx" ON "test_drive_requests" USING btree ("tenant_id","branch_id","preferred_date","status");--> statement-breakpoint
CREATE INDEX "sales_td_sched_req_idx" ON "test_drive_schedules" USING btree ("tenant_id","branch_id","request_id");--> statement-breakpoint
CREATE INDEX "sales_td_sched_vehicle_idx" ON "test_drive_schedules" USING btree ("tenant_id","branch_id","vehicle_id","scheduled_start_at");--> statement-breakpoint
CREATE INDEX "sales_td_sched_exec_idx" ON "test_drive_schedules" USING btree ("tenant_id","branch_id","sales_executive_id","scheduled_start_at");--> statement-breakpoint
CREATE UNIQUE INDEX "sales_td_vehicle_code_uidx" ON "test_drive_vehicles" USING btree ("tenant_id","branch_id","fleet_code");--> statement-breakpoint
CREATE UNIQUE INDEX "sales_td_vehicle_reg_uidx" ON "test_drive_vehicles" USING btree ("tenant_id","branch_id","registration_number");--> statement-breakpoint
CREATE INDEX "sales_td_vehicle_status_idx" ON "test_drive_vehicles" USING btree ("tenant_id","branch_id","vehicle_status","is_active");--> statement-breakpoint
CREATE INDEX "sales_td_vehicle_model_idx" ON "test_drive_vehicles" USING btree ("tenant_id","branch_id","brand_code","model_code");--> statement-breakpoint
CREATE UNIQUE INDEX "sales_td_no_uidx" ON "test_drives" USING btree ("tenant_id","branch_id","test_drive_number");--> statement-breakpoint
CREATE INDEX "sales_td_req_idx" ON "test_drives" USING btree ("tenant_id","branch_id","request_id");--> statement-breakpoint
CREATE INDEX "sales_td_vehicle_idx" ON "test_drives" USING btree ("tenant_id","branch_id","vehicle_id","started_at");--> statement-breakpoint
CREATE INDEX "sales_td_customer_idx" ON "test_drives" USING btree ("tenant_id","branch_id","customer_id");--> statement-breakpoint
CREATE INDEX "sales_ex_appr_eval_idx" ON "exchange_approvals" USING btree ("tenant_id","branch_id","evaluation_id");--> statement-breakpoint
CREATE INDEX "sales_ex_appr_pending_idx" ON "exchange_approvals" USING btree ("tenant_id","branch_id","status","approver_user_id");--> statement-breakpoint
CREATE INDEX "sales_ex_doc_eval_idx" ON "exchange_documents" USING btree ("tenant_id","branch_id","evaluation_id");--> statement-breakpoint
CREATE INDEX "sales_ex_doc_type_idx" ON "exchange_documents" USING btree ("tenant_id","branch_id","document_type");--> statement-breakpoint
CREATE INDEX "sales_ex_doc_status_idx" ON "exchange_documents" USING btree ("tenant_id","branch_id","verification_status");--> statement-breakpoint
CREATE UNIQUE INDEX "sales_ex_eval_no_uidx" ON "exchange_evaluations" USING btree ("tenant_id","branch_id","evaluation_number");--> statement-breakpoint
CREATE INDEX "sales_ex_eval_cust_idx" ON "exchange_evaluations" USING btree ("tenant_id","branch_id","customer_id");--> statement-breakpoint
CREATE INDEX "sales_ex_eval_enq_idx" ON "exchange_evaluations" USING btree ("tenant_id","branch_id","enquiry_id");--> statement-breakpoint
CREATE INDEX "sales_ex_eval_status_idx" ON "exchange_evaluations" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "sales_ex_settle_no_uidx" ON "exchange_settlements" USING btree ("tenant_id","branch_id","settlement_number");--> statement-breakpoint
CREATE INDEX "sales_ex_settle_eval_idx" ON "exchange_settlements" USING btree ("tenant_id","branch_id","evaluation_id");--> statement-breakpoint
CREATE INDEX "sales_ex_settle_status_idx" ON "exchange_settlements" USING btree ("tenant_id","branch_id","settlement_status");--> statement-breakpoint
CREATE INDEX "sales_ex_val_eval_idx" ON "exchange_valuations" USING btree ("tenant_id","branch_id","evaluation_id");--> statement-breakpoint
CREATE INDEX "sales_ex_val_source_idx" ON "exchange_valuations" USING btree ("tenant_id","branch_id","valuation_source");--> statement-breakpoint
CREATE INDEX "sales_ex_val_selected_idx" ON "exchange_valuations" USING btree ("tenant_id","branch_id","evaluation_id","is_selected");--> statement-breakpoint
CREATE UNIQUE INDEX "sales_ex_vehicle_eval_uidx" ON "exchange_vehicles" USING btree ("tenant_id","branch_id","evaluation_id");--> statement-breakpoint
CREATE INDEX "sales_ex_vehicle_reg_idx" ON "exchange_vehicles" USING btree ("tenant_id","branch_id","registration_number");--> statement-breakpoint
CREATE INDEX "sales_ex_vehicle_make_idx" ON "exchange_vehicles" USING btree ("tenant_id","branch_id","make","model");--> statement-breakpoint
CREATE INDEX "sales_booking_amt_booking_idx" ON "booking_amounts" USING btree ("tenant_id","branch_id","booking_id");--> statement-breakpoint
CREATE INDEX "sales_booking_amt_receipt_idx" ON "booking_amounts" USING btree ("tenant_id","branch_id","receipt_number");--> statement-breakpoint
CREATE INDEX "sales_booking_amt_status_idx" ON "booking_amounts" USING btree ("tenant_id","branch_id","status");--> statement-breakpoint
CREATE INDEX "sales_booking_appr_booking_idx" ON "booking_approvals" USING btree ("tenant_id","branch_id","booking_id");--> statement-breakpoint
CREATE INDEX "sales_booking_appr_pending_idx" ON "booking_approvals" USING btree ("tenant_id","branch_id","status","approver_user_id");--> statement-breakpoint
CREATE UNIQUE INDEX "sales_booking_cancel_no_uidx" ON "booking_cancellations" USING btree ("tenant_id","branch_id","cancellation_number");--> statement-breakpoint
CREATE INDEX "sales_booking_cancel_booking_idx" ON "booking_cancellations" USING btree ("tenant_id","branch_id","booking_id");--> statement-breakpoint
CREATE INDEX "sales_booking_cancel_status_idx" ON "booking_cancellations" USING btree ("tenant_id","branch_id","approval_status");--> statement-breakpoint
CREATE INDEX "sales_booking_doc_booking_idx" ON "booking_documents" USING btree ("tenant_id","branch_id","booking_id");--> statement-breakpoint
CREATE INDEX "sales_booking_doc_type_idx" ON "booking_documents" USING btree ("tenant_id","branch_id","document_type");--> statement-breakpoint
CREATE INDEX "sales_booking_doc_status_idx" ON "booking_documents" USING btree ("tenant_id","branch_id","verification_status");--> statement-breakpoint
CREATE INDEX "sales_booking_hist_booking_idx" ON "booking_status_history" USING btree ("tenant_id","branch_id","booking_id","changed_at");--> statement-breakpoint
CREATE INDEX "sales_booking_hist_status_idx" ON "booking_status_history" USING btree ("tenant_id","branch_id","to_status");--> statement-breakpoint
CREATE UNIQUE INDEX "sales_booking_no_uidx" ON "bookings" USING btree ("tenant_id","branch_id","booking_number");--> statement-breakpoint
CREATE INDEX "sales_booking_cust_idx" ON "bookings" USING btree ("tenant_id","branch_id","customer_id");--> statement-breakpoint
CREATE INDEX "sales_booking_status_idx" ON "bookings" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "sales_booking_model_idx" ON "bookings" USING btree ("tenant_id","branch_id","brand_code","model_code");--> statement-breakpoint
CREATE INDEX "sales_booking_delivery_idx" ON "bookings" USING btree ("tenant_id","branch_id","committed_delivery_date");--> statement-breakpoint
CREATE UNIQUE INDEX "sales_retail_commit_no_uidx" ON "retail_commitments" USING btree ("tenant_id","branch_id","commitment_number");--> statement-breakpoint
CREATE INDEX "sales_retail_commit_booking_idx" ON "retail_commitments" USING btree ("tenant_id","branch_id","booking_id");--> statement-breakpoint
CREATE INDEX "sales_retail_commit_owner_idx" ON "retail_commitments" USING btree ("tenant_id","branch_id","owner_user_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "contest_campaigns_code_uidx" ON "contest_campaigns" USING btree ("tenant_id","contest_code");--> statement-breakpoint
CREATE INDEX "contest_campaigns_tenant_id_idx" ON "contest_campaigns" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "contest_campaigns_branch_id_idx" ON "contest_campaigns" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "contest_campaigns_period_idx" ON "contest_campaigns" USING btree ("tenant_id","starts_on","ends_on");--> statement-breakpoint
CREATE INDEX "contest_campaigns_status_idx" ON "contest_campaigns" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "contest_campaigns_deleted_at_idx" ON "contest_campaigns" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "contest_leaderboards_snapshot_uidx" ON "contest_leaderboards" USING btree ("tenant_id","contest_campaign_id","snapshot_number");--> statement-breakpoint
CREATE INDEX "contest_leaderboards_campaign_idx" ON "contest_leaderboards" USING btree ("tenant_id","contest_campaign_id");--> statement-breakpoint
CREATE INDEX "contest_leaderboards_snapshot_idx" ON "contest_leaderboards" USING btree ("tenant_id","snapshot_at");--> statement-breakpoint
CREATE INDEX "contest_leaderboards_status_idx" ON "contest_leaderboards" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "contest_leaderboards_deleted_at_idx" ON "contest_leaderboards" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "contest_participants_uidx" ON "contest_participants" USING btree ("tenant_id","contest_campaign_id","participant_type","participant_id");--> statement-breakpoint
CREATE INDEX "contest_participants_campaign_idx" ON "contest_participants" USING btree ("tenant_id","contest_campaign_id");--> statement-breakpoint
CREATE INDEX "contest_participants_person_idx" ON "contest_participants" USING btree ("tenant_id","participant_type","participant_id");--> statement-breakpoint
CREATE INDEX "contest_participants_rank_idx" ON "contest_participants" USING btree ("tenant_id","contest_campaign_id","rank");--> statement-breakpoint
CREATE INDEX "contest_participants_status_idx" ON "contest_participants" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "contest_participants_deleted_at_idx" ON "contest_participants" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "contest_rewards_code_uidx" ON "contest_rewards" USING btree ("tenant_id","contest_campaign_id","reward_code");--> statement-breakpoint
CREATE INDEX "contest_rewards_campaign_idx" ON "contest_rewards" USING btree ("tenant_id","contest_campaign_id");--> statement-breakpoint
CREATE INDEX "contest_rewards_participant_idx" ON "contest_rewards" USING btree ("tenant_id","contest_participant_id");--> statement-breakpoint
CREATE INDEX "contest_rewards_status_idx" ON "contest_rewards" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "contest_rewards_deleted_at_idx" ON "contest_rewards" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "incentive_adjustments_number_uidx" ON "incentive_adjustments" USING btree ("tenant_id","adjustment_number");--> statement-breakpoint
CREATE INDEX "incentive_adjustments_earning_idx" ON "incentive_adjustments" USING btree ("tenant_id","incentive_earning_id");--> statement-breakpoint
CREATE INDEX "incentive_adjustments_status_idx" ON "incentive_adjustments" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "incentive_adjustments_deleted_at_idx" ON "incentive_adjustments" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "incentive_earnings_number_uidx" ON "incentive_earnings" USING btree ("tenant_id","earning_number");--> statement-breakpoint
CREATE INDEX "incentive_earnings_scheme_idx" ON "incentive_earnings" USING btree ("tenant_id","incentive_scheme_id");--> statement-breakpoint
CREATE INDEX "incentive_earnings_earner_idx" ON "incentive_earnings" USING btree ("tenant_id","earner_user_id","period_start");--> statement-breakpoint
CREATE INDEX "incentive_earnings_status_idx" ON "incentive_earnings" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "incentive_earnings_deleted_at_idx" ON "incentive_earnings" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "incentive_payouts_number_uidx" ON "incentive_payouts" USING btree ("tenant_id","payout_number");--> statement-breakpoint
CREATE INDEX "incentive_payouts_earner_idx" ON "incentive_payouts" USING btree ("tenant_id","earner_user_id","period_start");--> statement-breakpoint
CREATE INDEX "incentive_payouts_status_idx" ON "incentive_payouts" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "incentive_payouts_paid_at_idx" ON "incentive_payouts" USING btree ("tenant_id","paid_at");--> statement-breakpoint
CREATE INDEX "incentive_payouts_deleted_at_idx" ON "incentive_payouts" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "incentive_assignments_uidx" ON "incentive_scheme_assignments" USING btree ("tenant_id","incentive_scheme_id","assignee_type","assignee_id","effective_from");--> statement-breakpoint
CREATE INDEX "incentive_assignments_scheme_idx" ON "incentive_scheme_assignments" USING btree ("tenant_id","incentive_scheme_id");--> statement-breakpoint
CREATE INDEX "incentive_assignments_assignee_idx" ON "incentive_scheme_assignments" USING btree ("tenant_id","assignee_type","assignee_id");--> statement-breakpoint
CREATE INDEX "incentive_assignments_status_idx" ON "incentive_scheme_assignments" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "incentive_assignments_deleted_at_idx" ON "incentive_scheme_assignments" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "incentive_slabs_code_uidx" ON "incentive_scheme_slabs" USING btree ("tenant_id","incentive_scheme_id","slab_code");--> statement-breakpoint
CREATE INDEX "incentive_slabs_scheme_idx" ON "incentive_scheme_slabs" USING btree ("tenant_id","incentive_scheme_id");--> statement-breakpoint
CREATE INDEX "incentive_slabs_value_idx" ON "incentive_scheme_slabs" USING btree ("tenant_id","min_value","max_value");--> statement-breakpoint
CREATE INDEX "incentive_slabs_status_idx" ON "incentive_scheme_slabs" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "incentive_slabs_deleted_at_idx" ON "incentive_scheme_slabs" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "incentive_schemes_code_uidx" ON "incentive_schemes" USING btree ("tenant_id","scheme_code");--> statement-breakpoint
CREATE INDEX "incentive_schemes_tenant_id_idx" ON "incentive_schemes" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "incentive_schemes_branch_id_idx" ON "incentive_schemes" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "incentive_schemes_module_idx" ON "incentive_schemes" USING btree ("module_code");--> statement-breakpoint
CREATE INDEX "incentive_schemes_period_idx" ON "incentive_schemes" USING btree ("tenant_id","effective_from","effective_to");--> statement-breakpoint
CREATE INDEX "incentive_schemes_status_idx" ON "incentive_schemes" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "incentive_schemes_deleted_at_idx" ON "incentive_schemes" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "sales_scorecard_no_uidx" ON "executive_scorecards" USING btree ("tenant_id","branch_id","scorecard_number");--> statement-breakpoint
CREATE UNIQUE INDEX "sales_scorecard_user_uidx" ON "executive_scorecards" USING btree ("tenant_id","branch_id","user_id","period_start","period_end");--> statement-breakpoint
CREATE INDEX "sales_scorecard_rank_idx" ON "executive_scorecards" USING btree ("tenant_id","branch_id","rank_in_branch");--> statement-breakpoint
CREATE INDEX "sales_hot_lead_idx" ON "hot_prospects" USING btree ("tenant_id","branch_id","lead_id");--> statement-breakpoint
CREATE INDEX "sales_hot_assignee_idx" ON "hot_prospects" USING btree ("tenant_id","branch_id","assigned_to","is_active");--> statement-breakpoint
CREATE INDEX "sales_hot_score_idx" ON "hot_prospects" USING btree ("tenant_id","branch_id","heat_score");--> statement-breakpoint
CREATE INDEX "sales_hot_action_idx" ON "hot_prospects" USING btree ("tenant_id","branch_id","next_action_at");--> statement-breakpoint
CREATE UNIQUE INDEX "sales_lost_no_uidx" ON "lost_case_analyses" USING btree ("tenant_id","branch_id","lost_case_number");--> statement-breakpoint
CREATE INDEX "sales_lost_enq_idx" ON "lost_case_analyses" USING btree ("tenant_id","branch_id","enquiry_id");--> statement-breakpoint
CREATE INDEX "sales_lost_reason_idx" ON "lost_case_analyses" USING btree ("tenant_id","branch_id","primary_reason_code");--> statement-breakpoint
CREATE INDEX "sales_lost_winback_idx" ON "lost_case_analyses" USING btree ("tenant_id","branch_id","win_back_eligible","win_back_date");--> statement-breakpoint
CREATE UNIQUE INDEX "sales_perf_review_no_uidx" ON "performance_reviews" USING btree ("tenant_id","branch_id","review_number");--> statement-breakpoint
CREATE INDEX "sales_perf_review_user_idx" ON "performance_reviews" USING btree ("tenant_id","branch_id","user_id","review_period_start");--> statement-breakpoint
CREATE INDEX "sales_perf_review_status_idx" ON "performance_reviews" USING btree ("tenant_id","branch_id","review_status");--> statement-breakpoint
CREATE UNIQUE INDEX "sales_target_code_uidx" ON "sales_targets" USING btree ("tenant_id","branch_id","target_code");--> statement-breakpoint
CREATE INDEX "sales_target_period_idx" ON "sales_targets" USING btree ("tenant_id","branch_id","period_start","period_end");--> statement-breakpoint
CREATE INDEX "sales_target_metric_idx" ON "sales_targets" USING btree ("tenant_id","branch_id","target_metric","status");--> statement-breakpoint
CREATE INDEX "sales_alloc_target_idx" ON "target_allocations" USING btree ("tenant_id","branch_id","target_id");--> statement-breakpoint
CREATE INDEX "sales_alloc_user_idx" ON "target_allocations" USING btree ("tenant_id","branch_id","user_id","status");--> statement-breakpoint
CREATE INDEX "sales_alloc_team_idx" ON "target_allocations" USING btree ("tenant_id","branch_id","team_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "sales_acc_fitment_no_uidx" ON "accessory_fitments" USING btree ("tenant_id","branch_id","fitment_number");--> statement-breakpoint
CREATE INDEX "sales_acc_fitment_order_idx" ON "accessory_fitments" USING btree ("tenant_id","branch_id","accessory_order_id");--> statement-breakpoint
CREATE INDEX "sales_acc_fitment_vehicle_idx" ON "accessory_fitments" USING btree ("tenant_id","branch_id","vehicle_id");--> statement-breakpoint
CREATE INDEX "sales_acc_fitment_schedule_idx" ON "accessory_fitments" USING btree ("tenant_id","branch_id","status","scheduled_at");--> statement-breakpoint
CREATE INDEX "sales_acc_order_line_order_idx" ON "accessory_order_lines" USING btree ("tenant_id","branch_id","accessory_order_id");--> statement-breakpoint
CREATE INDEX "sales_acc_order_line_item_idx" ON "accessory_order_lines" USING btree ("tenant_id","branch_id","accessory_item_id");--> statement-breakpoint
CREATE INDEX "sales_acc_order_line_quote_idx" ON "accessory_order_lines" USING btree ("tenant_id","accessory_quote_line_id");--> statement-breakpoint
CREATE INDEX "sales_acc_order_line_status_idx" ON "accessory_order_lines" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "sales_acc_order_no_uidx" ON "accessory_orders" USING btree ("tenant_id","branch_id","order_number");--> statement-breakpoint
CREATE INDEX "sales_acc_order_quote_idx" ON "accessory_orders" USING btree ("tenant_id","branch_id","accessory_quote_id");--> statement-breakpoint
CREATE INDEX "sales_acc_order_customer_idx" ON "accessory_orders" USING btree ("tenant_id","branch_id","customer_id");--> statement-breakpoint
CREATE INDEX "sales_acc_order_fulfill_idx" ON "accessory_orders" USING btree ("tenant_id","branch_id","fulfillment_status");--> statement-breakpoint
CREATE INDEX "sales_acc_order_status_idx" ON "accessory_orders" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "sales_acc_quote_line_quote_idx" ON "accessory_quote_lines" USING btree ("tenant_id","branch_id","accessory_quote_id");--> statement-breakpoint
CREATE INDEX "sales_acc_quote_line_item_idx" ON "accessory_quote_lines" USING btree ("tenant_id","branch_id","accessory_item_id");--> statement-breakpoint
CREATE INDEX "sales_acc_quote_line_code_idx" ON "accessory_quote_lines" USING btree ("tenant_id","branch_id","accessory_code");--> statement-breakpoint
CREATE INDEX "sales_acc_quote_line_status_idx" ON "accessory_quote_lines" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "sales_acc_quote_no_uidx" ON "accessory_quotes" USING btree ("tenant_id","branch_id","quote_number");--> statement-breakpoint
CREATE INDEX "sales_acc_quote_customer_idx" ON "accessory_quotes" USING btree ("tenant_id","branch_id","customer_id");--> statement-breakpoint
CREATE INDEX "sales_acc_quote_booking_idx" ON "accessory_quotes" USING btree ("tenant_id","branch_id","booking_id");--> statement-breakpoint
CREATE INDEX "sales_acc_quote_status_idx" ON "accessory_quotes" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "sales_acc_warranty_no_uidx" ON "accessory_warranties" USING btree ("tenant_id","branch_id","warranty_number");--> statement-breakpoint
CREATE INDEX "sales_acc_warranty_line_idx" ON "accessory_warranties" USING btree ("tenant_id","branch_id","accessory_order_line_id");--> statement-breakpoint
CREATE INDEX "sales_acc_warranty_customer_idx" ON "accessory_warranties" USING btree ("tenant_id","branch_id","customer_id");--> statement-breakpoint
CREATE INDEX "sales_acc_warranty_expiry_idx" ON "accessory_warranties" USING btree ("tenant_id","status","warranty_end_date");--> statement-breakpoint
CREATE UNIQUE INDEX "stock_acc_code_uidx" ON "accessories_catalog" USING btree ("tenant_id","branch_id","accessory_code");--> statement-breakpoint
CREATE INDEX "stock_acc_category_idx" ON "accessories_catalog" USING btree ("tenant_id","branch_id","category","is_active");--> statement-breakpoint
CREATE INDEX "stock_acc_model_idx" ON "accessories_catalog" USING btree ("tenant_id","branch_id","compatible_model_id");--> statement-breakpoint
CREATE UNIQUE INDEX "stock_color_code_uidx" ON "vehicle_colors" USING btree ("tenant_id","branch_id","color_code");--> statement-breakpoint
CREATE INDEX "stock_color_make_idx" ON "vehicle_colors" USING btree ("tenant_id","branch_id","make_id","is_active");--> statement-breakpoint
CREATE UNIQUE INDEX "stock_fuel_code_uidx" ON "vehicle_fuel_types" USING btree ("tenant_id","branch_id","fuel_code");--> statement-breakpoint
CREATE INDEX "stock_fuel_active_idx" ON "vehicle_fuel_types" USING btree ("tenant_id","branch_id","is_active");--> statement-breakpoint
CREATE UNIQUE INDEX "stock_make_code_uidx" ON "vehicle_makes" USING btree ("tenant_id","branch_id","make_code");--> statement-breakpoint
CREATE INDEX "stock_make_active_idx" ON "vehicle_makes" USING btree ("tenant_id","branch_id","is_active","deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "stock_model_code_uidx" ON "vehicle_models" USING btree ("tenant_id","branch_id","model_code");--> statement-breakpoint
CREATE INDEX "stock_model_make_idx" ON "vehicle_models" USING btree ("tenant_id","branch_id","make_id","is_active");--> statement-breakpoint
CREATE INDEX "stock_model_family_idx" ON "vehicle_models" USING btree ("tenant_id","branch_id","model_family");--> statement-breakpoint
CREATE UNIQUE INDEX "stock_trans_code_uidx" ON "vehicle_transmissions" USING btree ("tenant_id","branch_id","transmission_code");--> statement-breakpoint
CREATE INDEX "stock_trans_type_idx" ON "vehicle_transmissions" USING btree ("tenant_id","branch_id","transmission_type");--> statement-breakpoint
CREATE UNIQUE INDEX "stock_variant_code_uidx" ON "vehicle_variants" USING btree ("tenant_id","branch_id","variant_code");--> statement-breakpoint
CREATE INDEX "stock_variant_model_idx" ON "vehicle_variants" USING btree ("tenant_id","branch_id","model_id","is_active");--> statement-breakpoint
CREATE INDEX "stock_variant_fuel_trans_idx" ON "vehicle_variants" USING btree ("tenant_id","branch_id","fuel_type_id","transmission_id");--> statement-breakpoint
CREATE UNIQUE INDEX "stock_aging_snapshot_uidx" ON "stock_aging_snapshots" USING btree ("tenant_id","branch_id","snapshot_date","vehicle_id");--> statement-breakpoint
CREATE INDEX "stock_aging_bucket_idx" ON "stock_aging_snapshots" USING btree ("tenant_id","branch_id","aging_bucket");--> statement-breakpoint
CREATE INDEX "stock_aging_location_idx" ON "stock_aging_snapshots" USING btree ("tenant_id","branch_id","location_id","days_in_stock");--> statement-breakpoint
CREATE UNIQUE INDEX "stock_loc_code_uidx" ON "stock_locations" USING btree ("tenant_id","branch_id","location_code");--> statement-breakpoint
CREATE INDEX "stock_loc_type_idx" ON "stock_locations" USING btree ("tenant_id","branch_id","location_type","is_active");--> statement-breakpoint
CREATE UNIQUE INDEX "stock_move_no_uidx" ON "stock_movements" USING btree ("tenant_id","branch_id","movement_number");--> statement-breakpoint
CREATE INDEX "stock_move_vehicle_idx" ON "stock_movements" USING btree ("tenant_id","branch_id","vehicle_id","moved_at");--> statement-breakpoint
CREATE INDEX "stock_move_type_idx" ON "stock_movements" USING btree ("tenant_id","branch_id","movement_type");--> statement-breakpoint
CREATE INDEX "stock_move_ref_idx" ON "stock_movements" USING btree ("tenant_id","branch_id","reference_type","reference_id");--> statement-breakpoint
CREATE UNIQUE INDEX "stock_receipt_line_uidx" ON "stock_receipt_lines" USING btree ("tenant_id","branch_id","receipt_id","line_number");--> statement-breakpoint
CREATE INDEX "stock_receipt_line_vin_idx" ON "stock_receipt_lines" USING btree ("tenant_id","branch_id","vin");--> statement-breakpoint
CREATE INDEX "stock_receipt_line_vehicle_idx" ON "stock_receipt_lines" USING btree ("tenant_id","branch_id","vehicle_id");--> statement-breakpoint
CREATE UNIQUE INDEX "stock_receipt_no_uidx" ON "stock_receipts" USING btree ("tenant_id","branch_id","receipt_number");--> statement-breakpoint
CREATE INDEX "stock_receipt_loc_idx" ON "stock_receipts" USING btree ("tenant_id","branch_id","received_location_id");--> statement-breakpoint
CREATE INDEX "stock_receipt_status_idx" ON "stock_receipts" USING btree ("tenant_id","branch_id","status");--> statement-breakpoint
CREATE INDEX "stock_receipt_time_idx" ON "stock_receipts" USING btree ("tenant_id","branch_id","received_at");--> statement-breakpoint
CREATE UNIQUE INDEX "stock_vin_vehicle_uidx" ON "vehicle_vins" USING btree ("tenant_id","branch_id","vehicle_id");--> statement-breakpoint
CREATE UNIQUE INDEX "stock_vin_vin_uidx" ON "vehicle_vins" USING btree ("tenant_id","branch_id","vin");--> statement-breakpoint
CREATE UNIQUE INDEX "stock_vin_chassis_uidx" ON "vehicle_vins" USING btree ("tenant_id","branch_id","chassis_number");--> statement-breakpoint
CREATE UNIQUE INDEX "stock_vehicle_no_uidx" ON "vehicles" USING btree ("tenant_id","branch_id","stock_number");--> statement-breakpoint
CREATE UNIQUE INDEX "stock_vehicle_vin_uidx" ON "vehicles" USING btree ("tenant_id","branch_id","vin");--> statement-breakpoint
CREATE UNIQUE INDEX "stock_vehicle_chassis_uidx" ON "vehicles" USING btree ("tenant_id","branch_id","chassis_number");--> statement-breakpoint
CREATE INDEX "stock_vehicle_status_idx" ON "vehicles" USING btree ("tenant_id","branch_id","stock_status","deleted_at");--> statement-breakpoint
CREATE INDEX "stock_vehicle_variant_idx" ON "vehicles" USING btree ("tenant_id","branch_id","variant_id","color_id");--> statement-breakpoint
CREATE INDEX "stock_vehicle_location_idx" ON "vehicles" USING btree ("tenant_id","branch_id","current_location_id");--> statement-breakpoint
CREATE UNIQUE INDEX "stock_yard_pos_uidx" ON "yard_positions" USING btree ("tenant_id","branch_id","location_id","position_code");--> statement-breakpoint
CREATE INDEX "stock_yard_occupancy_idx" ON "yard_positions" USING btree ("tenant_id","branch_id","location_id","is_occupied");--> statement-breakpoint
CREATE INDEX "stock_yard_vehicle_idx" ON "yard_positions" USING btree ("tenant_id","branch_id","current_vehicle_id");--> statement-breakpoint
CREATE INDEX "stock_alloc_ai_batch_idx" ON "allocation_ai_suggestions" USING btree ("tenant_id","branch_id","suggestion_batch_id","suggestion_rank");--> statement-breakpoint
CREATE INDEX "stock_alloc_ai_req_idx" ON "allocation_ai_suggestions" USING btree ("tenant_id","branch_id","allocation_request_id");--> statement-breakpoint
CREATE INDEX "stock_alloc_ai_vehicle_idx" ON "allocation_ai_suggestions" USING btree ("tenant_id","branch_id","vehicle_id");--> statement-breakpoint
CREATE INDEX "stock_alloc_ai_score_idx" ON "allocation_ai_suggestions" USING btree ("tenant_id","branch_id","match_score");--> statement-breakpoint
CREATE UNIQUE INDEX "stock_alloc_block_no_uidx" ON "allocation_blocks" USING btree ("tenant_id","branch_id","block_number");--> statement-breakpoint
CREATE INDEX "stock_alloc_block_vehicle_idx" ON "allocation_blocks" USING btree ("tenant_id","branch_id","vehicle_id","status");--> statement-breakpoint
CREATE INDEX "stock_alloc_block_until_idx" ON "allocation_blocks" USING btree ("tenant_id","branch_id","block_until");--> statement-breakpoint
CREATE UNIQUE INDEX "stock_alloc_rule_code_uidx" ON "allocation_priority_rules" USING btree ("tenant_id","branch_id","rule_code");--> statement-breakpoint
CREATE INDEX "stock_alloc_rule_active_idx" ON "allocation_priority_rules" USING btree ("tenant_id","branch_id","is_active","priority_weight");--> statement-breakpoint
CREATE INDEX "stock_alloc_rule_variant_idx" ON "allocation_priority_rules" USING btree ("tenant_id","branch_id","variant_id");--> statement-breakpoint
CREATE UNIQUE INDEX "stock_alloc_release_no_uidx" ON "allocation_releases" USING btree ("tenant_id","branch_id","release_number");--> statement-breakpoint
CREATE INDEX "stock_alloc_release_vehicle_idx" ON "allocation_releases" USING btree ("tenant_id","branch_id","vehicle_id");--> statement-breakpoint
CREATE INDEX "stock_alloc_release_alloc_idx" ON "allocation_releases" USING btree ("tenant_id","branch_id","vehicle_allocation_id");--> statement-breakpoint
CREATE UNIQUE INDEX "stock_alloc_req_no_uidx" ON "allocation_requests" USING btree ("tenant_id","branch_id","request_number");--> statement-breakpoint
CREATE INDEX "stock_alloc_req_booking_idx" ON "allocation_requests" USING btree ("tenant_id","branch_id","booking_id");--> statement-breakpoint
CREATE INDEX "stock_alloc_req_variant_idx" ON "allocation_requests" USING btree ("tenant_id","branch_id","variant_id","preferred_color_id");--> statement-breakpoint
CREATE INDEX "stock_alloc_req_status_idx" ON "allocation_requests" USING btree ("tenant_id","branch_id","status","priority");--> statement-breakpoint
CREATE UNIQUE INDEX "stock_oem_alloc_no_uidx" ON "oem_allocations" USING btree ("tenant_id","branch_id","allocation_number");--> statement-breakpoint
CREATE INDEX "stock_oem_alloc_month_idx" ON "oem_allocations" USING btree ("tenant_id","branch_id","allocation_month","allocation_status");--> statement-breakpoint
CREATE INDEX "stock_oem_alloc_variant_idx" ON "oem_allocations" USING btree ("tenant_id","branch_id","variant_id","color_id");--> statement-breakpoint
CREATE UNIQUE INDEX "stock_vehicle_alloc_no_uidx" ON "vehicle_allocations" USING btree ("tenant_id","branch_id","allocation_number");--> statement-breakpoint
CREATE INDEX "stock_vehicle_alloc_vehicle_idx" ON "vehicle_allocations" USING btree ("tenant_id","branch_id","vehicle_id","allocation_status");--> statement-breakpoint
CREATE INDEX "stock_vehicle_alloc_req_idx" ON "vehicle_allocations" USING btree ("tenant_id","branch_id","allocation_request_id");--> statement-breakpoint
CREATE INDEX "stock_vehicle_alloc_booking_idx" ON "vehicle_allocations" USING btree ("tenant_id","branch_id","booking_id");--> statement-breakpoint
CREATE INDEX "stock_damage_photo_damage_idx" ON "damage_photos" USING btree ("tenant_id","branch_id","damage_record_id");--> statement-breakpoint
CREATE INDEX "stock_damage_photo_type_idx" ON "damage_photos" USING btree ("tenant_id","branch_id","photo_type");--> statement-breakpoint
CREATE UNIQUE INDEX "stock_damage_no_uidx" ON "damage_records" USING btree ("tenant_id","branch_id","damage_number");--> statement-breakpoint
CREATE INDEX "stock_damage_vehicle_idx" ON "damage_records" USING btree ("tenant_id","branch_id","vehicle_id");--> statement-breakpoint
CREATE INDEX "stock_damage_severity_idx" ON "damage_records" USING btree ("tenant_id","branch_id","severity","repair_status");--> statement-breakpoint
CREATE UNIQUE INDEX "stock_pdi_check_code_uidx" ON "pdi_checklists" USING btree ("tenant_id","branch_id","checklist_code","version_number");--> statement-breakpoint
CREATE INDEX "stock_pdi_check_model_idx" ON "pdi_checklists" USING btree ("tenant_id","branch_id","brand_code","model_code");--> statement-breakpoint
CREATE INDEX "stock_pdi_check_active_idx" ON "pdi_checklists" USING btree ("tenant_id","branch_id","is_active");--> statement-breakpoint
CREATE INDEX "stock_pdi_defect_inspect_idx" ON "pdi_defects" USING btree ("tenant_id","branch_id","inspection_id");--> statement-breakpoint
CREATE INDEX "stock_pdi_defect_vehicle_idx" ON "pdi_defects" USING btree ("tenant_id","branch_id","vehicle_id");--> statement-breakpoint
CREATE INDEX "stock_pdi_defect_block_idx" ON "pdi_defects" USING btree ("tenant_id","branch_id","is_blocking_delivery","resolution_status");--> statement-breakpoint
CREATE UNIQUE INDEX "stock_pdi_inspect_no_uidx" ON "pdi_inspections" USING btree ("tenant_id","branch_id","inspection_number");--> statement-breakpoint
CREATE INDEX "stock_pdi_inspect_vehicle_idx" ON "pdi_inspections" USING btree ("tenant_id","branch_id","vehicle_id");--> statement-breakpoint
CREATE INDEX "stock_pdi_inspect_status_idx" ON "pdi_inspections" USING btree ("tenant_id","branch_id","status","completed_at");--> statement-breakpoint
CREATE UNIQUE INDEX "stock_transit_ship_no_uidx" ON "transit_shipments" USING btree ("tenant_id","branch_id","shipment_number");--> statement-breakpoint
CREATE INDEX "stock_transit_ship_lr_idx" ON "transit_shipments" USING btree ("tenant_id","branch_id","lr_number");--> statement-breakpoint
CREATE INDEX "stock_transit_ship_status_idx" ON "transit_shipments" USING btree ("tenant_id","branch_id","status");--> statement-breakpoint
CREATE INDEX "stock_transit_ship_eta_idx" ON "transit_shipments" USING btree ("tenant_id","branch_id","expected_arrival_at");--> statement-breakpoint
CREATE UNIQUE INDEX "stock_transit_vehicle_uidx" ON "transit_vehicles" USING btree ("tenant_id","branch_id","shipment_id","sequence_number");--> statement-breakpoint
CREATE INDEX "stock_transit_vehicle_vin_idx" ON "transit_vehicles" USING btree ("tenant_id","branch_id","vin");--> statement-breakpoint
CREATE INDEX "stock_transit_vehicle_id_idx" ON "transit_vehicles" USING btree ("tenant_id","branch_id","vehicle_id");--> statement-breakpoint
CREATE INDEX "stock_acc_grn_line_grn_idx" ON "accessory_grn_lines" USING btree ("tenant_id","accessory_grn_id");--> statement-breakpoint
CREATE INDEX "stock_acc_grn_line_item_idx" ON "accessory_grn_lines" USING btree ("tenant_id","accessory_item_id");--> statement-breakpoint
CREATE INDEX "stock_acc_grn_line_batch_idx" ON "accessory_grn_lines" USING btree ("tenant_id","batch_number");--> statement-breakpoint
CREATE INDEX "stock_acc_grn_line_status_idx" ON "accessory_grn_lines" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "stock_acc_grn_no_uidx" ON "accessory_grns" USING btree ("tenant_id","grn_number");--> statement-breakpoint
CREATE INDEX "stock_acc_grn_wh_idx" ON "accessory_grns" USING btree ("tenant_id","warehouse_id","received_at");--> statement-breakpoint
CREATE INDEX "stock_acc_grn_supplier_idx" ON "accessory_grns" USING btree ("tenant_id","supplier_id");--> statement-breakpoint
CREATE INDEX "stock_acc_grn_status_idx" ON "accessory_grns" USING btree ("tenant_id","status","deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "stock_acc_item_code_uidx" ON "accessory_items" USING btree ("tenant_id","item_code");--> statement-breakpoint
CREATE INDEX "stock_acc_item_part_idx" ON "accessory_items" USING btree ("tenant_id","part_number");--> statement-breakpoint
CREATE INDEX "stock_acc_item_category_idx" ON "accessory_items" USING btree ("tenant_id","category","status");--> statement-breakpoint
CREATE INDEX "stock_acc_item_status_idx" ON "accessory_items" USING btree ("tenant_id","status","deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "stock_acc_level_item_wh_uidx" ON "accessory_stock_levels" USING btree ("tenant_id","accessory_item_id","warehouse_id");--> statement-breakpoint
CREATE INDEX "stock_acc_level_wh_idx" ON "accessory_stock_levels" USING btree ("tenant_id","warehouse_id","status");--> statement-breakpoint
CREATE INDEX "stock_acc_level_reorder_idx" ON "accessory_stock_levels" USING btree ("tenant_id","warehouse_id","quantity_available");--> statement-breakpoint
CREATE INDEX "stock_acc_level_status_idx" ON "accessory_stock_levels" USING btree ("tenant_id","status","deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "stock_acc_mov_no_uidx" ON "accessory_stock_movements" USING btree ("tenant_id","movement_number");--> statement-breakpoint
CREATE INDEX "stock_acc_mov_item_idx" ON "accessory_stock_movements" USING btree ("tenant_id","accessory_item_id","movement_date");--> statement-breakpoint
CREATE INDEX "stock_acc_mov_wh_idx" ON "accessory_stock_movements" USING btree ("tenant_id","warehouse_id","movement_date");--> statement-breakpoint
CREATE INDEX "stock_acc_mov_ref_idx" ON "accessory_stock_movements" USING btree ("tenant_id","reference_type","reference_id");--> statement-breakpoint
CREATE INDEX "insurance_addons_tenant_idx" ON "insurance_addons" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "insurance_addons_status_idx" ON "insurance_addons" USING btree ("status");--> statement-breakpoint
CREATE INDEX "insurance_addons_company_id_idx" ON "insurance_addons" USING btree ("insurance_company_id");--> statement-breakpoint
CREATE INDEX "insurance_addons_product_id_idx" ON "insurance_addons" USING btree ("insurance_product_id");--> statement-breakpoint
CREATE INDEX "insurance_addons_tenant_status_idx" ON "insurance_addons" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "insurance_addons_tenant_code_uq" ON "insurance_addons" USING btree ("tenant_id","addon_code");--> statement-breakpoint
CREATE INDEX "insurance_commission_slabs_tenant_idx" ON "insurance_commission_slabs" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "insurance_commission_slabs_status_idx" ON "insurance_commission_slabs" USING btree ("status");--> statement-breakpoint
CREATE INDEX "insurance_commission_slabs_product_id_idx" ON "insurance_commission_slabs" USING btree ("insurance_product_id");--> statement-breakpoint
CREATE INDEX "insurance_commission_slabs_tenant_status_idx" ON "insurance_commission_slabs" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "insurance_commission_slabs_tenant_code_uq" ON "insurance_commission_slabs" USING btree ("tenant_id","slab_code");--> statement-breakpoint
CREATE INDEX "insurance_companies_tenant_idx" ON "insurance_companies" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "insurance_companies_status_idx" ON "insurance_companies" USING btree ("status");--> statement-breakpoint
CREATE INDEX "insurance_companies_tenant_status_idx" ON "insurance_companies" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "insurance_companies_tenant_code_uq" ON "insurance_companies" USING btree ("tenant_id","company_code");--> statement-breakpoint
CREATE INDEX "insurance_products_tenant_idx" ON "insurance_products" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "insurance_products_status_idx" ON "insurance_products" USING btree ("status");--> statement-breakpoint
CREATE INDEX "insurance_products_company_id_idx" ON "insurance_products" USING btree ("insurance_company_id");--> statement-breakpoint
CREATE INDEX "insurance_products_tenant_status_idx" ON "insurance_products" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "insurance_products_tenant_code_uq" ON "insurance_products" USING btree ("tenant_id","product_code");--> statement-breakpoint
CREATE INDEX "insurance_claim_documents_tenant_idx" ON "insurance_claim_documents" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "insurance_claim_documents_status_idx" ON "insurance_claim_documents" USING btree ("status");--> statement-breakpoint
CREATE INDEX "insurance_claim_documents_claim_id_idx" ON "insurance_claim_documents" USING btree ("insurance_claim_id");--> statement-breakpoint
CREATE INDEX "insurance_claim_documents_tenant_status_idx" ON "insurance_claim_documents" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "insurance_claims_tenant_idx" ON "insurance_claims" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "insurance_claims_status_idx" ON "insurance_claims" USING btree ("status");--> statement-breakpoint
CREATE INDEX "insurance_claims_policy_id_idx" ON "insurance_claims" USING btree ("insurance_policy_id");--> statement-breakpoint
CREATE INDEX "insurance_claims_customer_id_idx" ON "insurance_claims" USING btree ("customer_id");--> statement-breakpoint
CREATE INDEX "insurance_claims_tenant_status_idx" ON "insurance_claims" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "insurance_claims_tenant_number_uq" ON "insurance_claims" USING btree ("tenant_id","claim_number");--> statement-breakpoint
CREATE INDEX "insurance_commissions_tenant_idx" ON "insurance_commissions" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "insurance_commissions_status_idx" ON "insurance_commissions" USING btree ("status");--> statement-breakpoint
CREATE INDEX "insurance_commissions_policy_id_idx" ON "insurance_commissions" USING btree ("insurance_policy_id");--> statement-breakpoint
CREATE INDEX "insurance_commissions_slab_id_idx" ON "insurance_commissions" USING btree ("insurance_commission_slab_id");--> statement-breakpoint
CREATE INDEX "insurance_commissions_tenant_status_idx" ON "insurance_commissions" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "insurance_policies_tenant_idx" ON "insurance_policies" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "insurance_policies_status_idx" ON "insurance_policies" USING btree ("status");--> statement-breakpoint
CREATE INDEX "insurance_policies_customer_id_idx" ON "insurance_policies" USING btree ("customer_id");--> statement-breakpoint
CREATE INDEX "insurance_policies_company_id_idx" ON "insurance_policies" USING btree ("insurance_company_id");--> statement-breakpoint
CREATE INDEX "insurance_policies_product_id_idx" ON "insurance_policies" USING btree ("insurance_product_id");--> statement-breakpoint
CREATE INDEX "insurance_policies_quote_id_idx" ON "insurance_policies" USING btree ("insurance_quote_id");--> statement-breakpoint
CREATE INDEX "insurance_policies_tenant_status_idx" ON "insurance_policies" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "insurance_policies_tenant_number_uq" ON "insurance_policies" USING btree ("tenant_id","policy_number");--> statement-breakpoint
CREATE INDEX "insurance_policy_addons_tenant_idx" ON "insurance_policy_addons" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "insurance_policy_addons_status_idx" ON "insurance_policy_addons" USING btree ("status");--> statement-breakpoint
CREATE INDEX "insurance_policy_addons_policy_id_idx" ON "insurance_policy_addons" USING btree ("insurance_policy_id");--> statement-breakpoint
CREATE INDEX "insurance_policy_addons_addon_id_idx" ON "insurance_policy_addons" USING btree ("insurance_addon_id");--> statement-breakpoint
CREATE INDEX "insurance_policy_addons_tenant_status_idx" ON "insurance_policy_addons" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "insurance_quote_addons_tenant_idx" ON "insurance_quote_addons" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "insurance_quote_addons_status_idx" ON "insurance_quote_addons" USING btree ("status");--> statement-breakpoint
CREATE INDEX "insurance_quote_addons_quote_id_idx" ON "insurance_quote_addons" USING btree ("insurance_quote_id");--> statement-breakpoint
CREATE INDEX "insurance_quote_addons_addon_id_idx" ON "insurance_quote_addons" USING btree ("insurance_addon_id");--> statement-breakpoint
CREATE INDEX "insurance_quote_addons_tenant_status_idx" ON "insurance_quote_addons" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "insurance_quotes_tenant_idx" ON "insurance_quotes" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "insurance_quotes_status_idx" ON "insurance_quotes" USING btree ("status");--> statement-breakpoint
CREATE INDEX "insurance_quotes_customer_id_idx" ON "insurance_quotes" USING btree ("customer_id");--> statement-breakpoint
CREATE INDEX "insurance_quotes_company_id_idx" ON "insurance_quotes" USING btree ("insurance_company_id");--> statement-breakpoint
CREATE INDEX "insurance_quotes_product_id_idx" ON "insurance_quotes" USING btree ("insurance_product_id");--> statement-breakpoint
CREATE INDEX "insurance_quotes_tenant_status_idx" ON "insurance_quotes" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "insurance_quotes_tenant_number_uq" ON "insurance_quotes" USING btree ("tenant_id","quote_number");--> statement-breakpoint
CREATE INDEX "insurance_renewals_tenant_idx" ON "insurance_renewals" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "insurance_renewals_status_idx" ON "insurance_renewals" USING btree ("status");--> statement-breakpoint
CREATE INDEX "insurance_renewals_previous_policy_id_idx" ON "insurance_renewals" USING btree ("previous_policy_id");--> statement-breakpoint
CREATE INDEX "insurance_renewals_renewal_policy_id_idx" ON "insurance_renewals" USING btree ("renewal_policy_id");--> statement-breakpoint
CREATE INDEX "insurance_renewals_customer_id_idx" ON "insurance_renewals" USING btree ("customer_id");--> statement-breakpoint
CREATE INDEX "insurance_renewals_tenant_status_idx" ON "insurance_renewals" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "insurance_status_history_tenant_idx" ON "insurance_status_history" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "insurance_status_history_status_idx" ON "insurance_status_history" USING btree ("status");--> statement-breakpoint
CREATE INDEX "insurance_status_history_policy_id_idx" ON "insurance_status_history" USING btree ("insurance_policy_id");--> statement-breakpoint
CREATE INDEX "insurance_status_history_quote_id_idx" ON "insurance_status_history" USING btree ("insurance_quote_id");--> statement-breakpoint
CREATE INDEX "insurance_status_history_claim_id_idx" ON "insurance_status_history" USING btree ("insurance_claim_id");--> statement-breakpoint
CREATE INDEX "insurance_status_history_tenant_status_idx" ON "insurance_status_history" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "fastag_issuances_tenant_idx" ON "fastag_issuances" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "fastag_issuances_status_idx" ON "fastag_issuances" USING btree ("status");--> statement-breakpoint
CREATE INDEX "fastag_issuances_application_id_idx" ON "fastag_issuances" USING btree ("registration_application_id");--> statement-breakpoint
CREATE INDEX "fastag_issuances_customer_id_idx" ON "fastag_issuances" USING btree ("customer_id");--> statement-breakpoint
CREATE INDEX "fastag_issuances_vehicle_id_idx" ON "fastag_issuances" USING btree ("vehicle_id");--> statement-breakpoint
CREATE INDEX "fastag_issuances_tenant_status_idx" ON "fastag_issuances" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "fastag_issuances_tenant_serial_uq" ON "fastag_issuances" USING btree ("tenant_id","fastag_serial_number");--> statement-breakpoint
CREATE INDEX "hsrp_orders_tenant_idx" ON "hsrp_orders" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "hsrp_orders_status_idx" ON "hsrp_orders" USING btree ("status");--> statement-breakpoint
CREATE INDEX "hsrp_orders_application_id_idx" ON "hsrp_orders" USING btree ("registration_application_id");--> statement-breakpoint
CREATE INDEX "hsrp_orders_tenant_status_idx" ON "hsrp_orders" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "hsrp_orders_tenant_number_uq" ON "hsrp_orders" USING btree ("tenant_id","order_number");--> statement-breakpoint
CREATE INDEX "hypothecation_records_tenant_idx" ON "hypothecation_records" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "hypothecation_records_status_idx" ON "hypothecation_records" USING btree ("status");--> statement-breakpoint
CREATE INDEX "hypothecation_records_application_id_idx" ON "hypothecation_records" USING btree ("registration_application_id");--> statement-breakpoint
CREATE INDEX "hypothecation_records_lender_id_idx" ON "hypothecation_records" USING btree ("lender_id");--> statement-breakpoint
CREATE INDEX "hypothecation_records_loan_application_id_idx" ON "hypothecation_records" USING btree ("loan_application_id");--> statement-breakpoint
CREATE INDEX "hypothecation_records_tenant_status_idx" ON "hypothecation_records" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "rc_transfers_tenant_idx" ON "rc_transfers" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "rc_transfers_status_idx" ON "rc_transfers" USING btree ("status");--> statement-breakpoint
CREATE INDEX "rc_transfers_application_id_idx" ON "rc_transfers" USING btree ("registration_application_id");--> statement-breakpoint
CREATE INDEX "rc_transfers_rto_office_id_idx" ON "rc_transfers" USING btree ("rto_office_id");--> statement-breakpoint
CREATE INDEX "rc_transfers_buyer_customer_id_idx" ON "rc_transfers" USING btree ("buyer_customer_id");--> statement-breakpoint
CREATE INDEX "rc_transfers_vehicle_id_idx" ON "rc_transfers" USING btree ("vehicle_id");--> statement-breakpoint
CREATE INDEX "rc_transfers_tenant_status_idx" ON "rc_transfers" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "registration_applications_tenant_idx" ON "registration_applications" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "registration_applications_status_idx" ON "registration_applications" USING btree ("status");--> statement-breakpoint
CREATE INDEX "registration_applications_customer_id_idx" ON "registration_applications" USING btree ("customer_id");--> statement-breakpoint
CREATE INDEX "registration_applications_vehicle_id_idx" ON "registration_applications" USING btree ("vehicle_id");--> statement-breakpoint
CREATE INDEX "registration_applications_rto_office_id_idx" ON "registration_applications" USING btree ("rto_office_id");--> statement-breakpoint
CREATE INDEX "registration_applications_tenant_status_idx" ON "registration_applications" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "registration_applications_tenant_number_uq" ON "registration_applications" USING btree ("tenant_id","application_number");--> statement-breakpoint
CREATE INDEX "registration_documents_tenant_idx" ON "registration_documents" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "registration_documents_status_idx" ON "registration_documents" USING btree ("status");--> statement-breakpoint
CREATE INDEX "registration_documents_application_id_idx" ON "registration_documents" USING btree ("registration_application_id");--> statement-breakpoint
CREATE INDEX "registration_documents_tenant_status_idx" ON "registration_documents" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "rto_fee_payments_tenant_idx" ON "rto_fee_payments" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "rto_fee_payments_status_idx" ON "rto_fee_payments" USING btree ("status");--> statement-breakpoint
CREATE INDEX "rto_fee_payments_application_id_idx" ON "rto_fee_payments" USING btree ("registration_application_id");--> statement-breakpoint
CREATE INDEX "rto_fee_payments_rto_office_id_idx" ON "rto_fee_payments" USING btree ("rto_office_id");--> statement-breakpoint
CREATE INDEX "rto_fee_payments_tenant_status_idx" ON "rto_fee_payments" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "rto_offices_tenant_idx" ON "rto_offices" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "rto_offices_status_idx" ON "rto_offices" USING btree ("status");--> statement-breakpoint
CREATE INDEX "rto_offices_tenant_status_idx" ON "rto_offices" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "rto_offices_tenant_code_uq" ON "rto_offices" USING btree ("tenant_id","rto_code");--> statement-breakpoint
CREATE INDEX "rto_status_history_tenant_idx" ON "rto_status_history" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "rto_status_history_status_idx" ON "rto_status_history" USING btree ("status");--> statement-breakpoint
CREATE INDEX "rto_status_history_application_id_idx" ON "rto_status_history" USING btree ("registration_application_id");--> statement-breakpoint
CREATE INDEX "rto_status_history_rc_transfer_id_idx" ON "rto_status_history" USING btree ("rc_transfer_id");--> statement-breakpoint
CREATE INDEX "rto_status_history_tenant_status_idx" ON "rto_status_history" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE INDEX "smart_cards_tenant_idx" ON "smart_cards" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "smart_cards_status_idx" ON "smart_cards" USING btree ("status");--> statement-breakpoint
CREATE INDEX "smart_cards_application_id_idx" ON "smart_cards" USING btree ("registration_application_id");--> statement-breakpoint
CREATE INDEX "smart_cards_tenant_status_idx" ON "smart_cards" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "smart_cards_tenant_number_uq" ON "smart_cards" USING btree ("tenant_id","smart_card_number");--> statement-breakpoint
CREATE INDEX "temporary_registrations_tenant_idx" ON "temporary_registrations" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "temporary_registrations_status_idx" ON "temporary_registrations" USING btree ("status");--> statement-breakpoint
CREATE INDEX "temporary_registrations_application_id_idx" ON "temporary_registrations" USING btree ("registration_application_id");--> statement-breakpoint
CREATE INDEX "temporary_registrations_rto_office_id_idx" ON "temporary_registrations" USING btree ("rto_office_id");--> statement-breakpoint
CREATE INDEX "temporary_registrations_tenant_status_idx" ON "temporary_registrations" USING btree ("tenant_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "temporary_registrations_tenant_number_uq" ON "temporary_registrations" USING btree ("tenant_id","temporary_registration_number");