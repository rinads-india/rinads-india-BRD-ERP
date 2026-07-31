CREATE TABLE "appointment_bay_bookings" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"service_appointment_id" uuid NOT NULL,
	"appointment_slot_id" uuid,
	"bay_id" uuid NOT NULL,
	"bay_code" varchar(48) NOT NULL,
	"booked_start_at" timestamp with time zone NOT NULL,
	"booked_end_at" timestamp with time zone NOT NULL,
	"allocation_type" varchar(48) DEFAULT 'planned' NOT NULL,
	"released_at" timestamp with time zone,
	"release_reason" text,
	"status" varchar(32) DEFAULT 'booked' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "appointment_cancellations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"service_appointment_id" uuid NOT NULL,
	"cancelled_at" timestamp with time zone DEFAULT now() NOT NULL,
	"cancelled_by" uuid,
	"cancelled_by_type" varchar(40) NOT NULL,
	"reason_code" varchar(64) NOT NULL,
	"reason_notes" text,
	"replacement_appointment_id" uuid,
	"status" varchar(32) DEFAULT 'cancelled' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "appointment_concierge_notes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"service_appointment_id" uuid NOT NULL,
	"note_type" varchar(48) NOT NULL,
	"note_text" text NOT NULL,
	"visibility" varchar(32) DEFAULT 'internal' NOT NULL,
	"pinned" boolean DEFAULT false NOT NULL,
	"expires_at" timestamp with time zone,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "appointment_customer_contacts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"service_appointment_id" uuid NOT NULL,
	"contact_channel" varchar(40) NOT NULL,
	"direction" varchar(24) NOT NULL,
	"contacted_at" timestamp with time zone DEFAULT now() NOT NULL,
	"contacted_by" uuid,
	"contact_outcome" varchar(64) NOT NULL,
	"summary" text NOT NULL,
	"next_contact_at" timestamp with time zone,
	"status" varchar(32) DEFAULT 'recorded' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "appointment_no_shows" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"service_appointment_id" uuid NOT NULL,
	"marked_at" timestamp with time zone DEFAULT now() NOT NULL,
	"marked_by" uuid,
	"reason_code" varchar(64) NOT NULL,
	"customer_contacted_at" timestamp with time zone,
	"rescheduled_appointment_id" uuid,
	"penalty_waived" boolean DEFAULT true NOT NULL,
	"notes" text,
	"status" varchar(32) DEFAULT 'recorded' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "appointment_pickup_drop_requests" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"service_appointment_id" uuid NOT NULL,
	"request_type" varchar(24) NOT NULL,
	"address" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"scheduled_at" timestamp with time zone NOT NULL,
	"driver_user_id" uuid,
	"driver_name" varchar(160),
	"driver_phone" varchar(24),
	"odometer_reading" integer,
	"fuel_level_percent" numeric(5, 2),
	"completed_at" timestamp with time zone,
	"remarks" text,
	"status" varchar(32) DEFAULT 'requested' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "appointment_reminders" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"service_appointment_id" uuid NOT NULL,
	"reminder_type" varchar(40) NOT NULL,
	"channel" varchar(40) NOT NULL,
	"scheduled_at" timestamp with time zone NOT NULL,
	"sent_at" timestamp with time zone,
	"delivered_at" timestamp with time zone,
	"recipient" varchar(180) NOT NULL,
	"template_code" varchar(80),
	"provider_message_id" varchar(120),
	"failure_reason" text,
	"status" varchar(32) DEFAULT 'scheduled' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "appointment_slots" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"slot_code" varchar(64) NOT NULL,
	"service_date" date NOT NULL,
	"starts_at" varchar(8) NOT NULL,
	"ends_at" varchar(8) NOT NULL,
	"service_type" varchar(48) NOT NULL,
	"channel_code" varchar(32) DEFAULT 'NEXA' NOT NULL,
	"max_appointments" integer DEFAULT 0 NOT NULL,
	"booked_appointments" integer DEFAULT 0 NOT NULL,
	"waitlist_capacity" integer DEFAULT 0 NOT NULL,
	"is_express_slot" boolean DEFAULT false NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"status" varchar(32) DEFAULT 'open' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "appointment_waitlist" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"waitlist_number" varchar(64) NOT NULL,
	"customer_id" uuid,
	"vehicle_id" uuid,
	"registration_number" varchar(24) NOT NULL,
	"customer_name" varchar(160) NOT NULL,
	"customer_phone" varchar(24) NOT NULL,
	"requested_service_type" varchar(48) NOT NULL,
	"requested_date_from" date NOT NULL,
	"requested_date_to" date NOT NULL,
	"priority_score" integer DEFAULT 0 NOT NULL,
	"converted_appointment_id" uuid,
	"converted_at" timestamp with time zone,
	"expiry_at" timestamp with time zone,
	"notes" text,
	"status" varchar(32) DEFAULT 'waiting' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "service_appointments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"appointment_number" varchar(64) NOT NULL,
	"customer_id" uuid,
	"vehicle_id" uuid,
	"registration_number" varchar(24) NOT NULL,
	"vin" varchar(32),
	"customer_name" varchar(160) NOT NULL,
	"customer_phone" varchar(24) NOT NULL,
	"customer_email" varchar(180),
	"service_type" varchar(48) NOT NULL,
	"service_advisor_id" uuid,
	"preferred_technician_id" uuid,
	"scheduled_start_at" timestamp with time zone NOT NULL,
	"scheduled_end_at" timestamp with time zone NOT NULL,
	"promised_ready_at" timestamp with time zone,
	"odometer_reading" integer,
	"pickup_required" boolean DEFAULT false NOT NULL,
	"drop_required" boolean DEFAULT false NOT NULL,
	"waiting_customer" boolean DEFAULT false NOT NULL,
	"source_channel" varchar(48) DEFAULT 'walk_in' NOT NULL,
	"booking_remarks" text,
	"status" varchar(32) DEFAULT 'scheduled' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "job_card_advisories" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"job_card_id" uuid NOT NULL,
	"advisory_code" varchar(80) NOT NULL,
	"advisory_type" varchar(48) NOT NULL,
	"severity" varchar(24) DEFAULT 'medium' NOT NULL,
	"description" text NOT NULL,
	"estimated_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"recommended_by" uuid,
	"customer_decision" varchar(32) DEFAULT 'pending' NOT NULL,
	"decision_at" timestamp with time zone,
	"status" varchar(32) DEFAULT 'open' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "job_card_approvals" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"job_card_id" uuid NOT NULL,
	"approval_number" varchar(64) NOT NULL,
	"approval_type" varchar(48) NOT NULL,
	"requested_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"requested_by" uuid NOT NULL,
	"requested_at" timestamp with time zone DEFAULT now() NOT NULL,
	"approver_name" varchar(160),
	"approver_phone" varchar(24),
	"approved_at" timestamp with time zone,
	"rejected_at" timestamp with time zone,
	"approval_mode" varchar(40) DEFAULT 'phone' NOT NULL,
	"evidence_url" text,
	"remarks" text,
	"status" varchar(32) DEFAULT 'pending' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "job_card_campaigns" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"job_card_id" uuid NOT NULL,
	"campaign_code" varchar(80) NOT NULL,
	"campaign_name" varchar(180) NOT NULL,
	"campaign_type" varchar(48) NOT NULL,
	"oem_reference_number" varchar(120),
	"eligible" boolean DEFAULT true NOT NULL,
	"completed_at" timestamp with time zone,
	"remarks" text,
	"status" varchar(32) DEFAULT 'open' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "job_card_checklist_items" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"job_card_checklist_id" uuid NOT NULL,
	"item_code" varchar(80) NOT NULL,
	"item_name" varchar(180) NOT NULL,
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
CREATE TABLE "job_card_checklists" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"job_card_id" uuid NOT NULL,
	"checklist_code" varchar(80) NOT NULL,
	"checklist_name" varchar(160) NOT NULL,
	"checklist_type" varchar(48) NOT NULL,
	"started_at" timestamp with time zone,
	"completed_at" timestamp with time zone,
	"completed_by" uuid,
	"total_items" integer DEFAULT 0 NOT NULL,
	"passed_items" integer DEFAULT 0 NOT NULL,
	"failed_items" integer DEFAULT 0 NOT NULL,
	"status" varchar(32) DEFAULT 'pending' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "job_card_complaints" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"job_card_id" uuid NOT NULL,
	"complaint_number" integer NOT NULL,
	"complaint_category" varchar(80) NOT NULL,
	"symptom_code" varchar(80),
	"customer_description" text NOT NULL,
	"advisor_observation" text,
	"diagnosis_required" boolean DEFAULT true NOT NULL,
	"root_cause" text,
	"resolution_notes" text,
	"resolved_at" timestamp with time zone,
	"status" varchar(32) DEFAULT 'open' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "job_card_customer_authorizations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"job_card_id" uuid NOT NULL,
	"authorization_type" varchar(48) NOT NULL,
	"authorized_name" varchar(160) NOT NULL,
	"authorized_phone" varchar(24) NOT NULL,
	"authorized_at" timestamp with time zone DEFAULT now() NOT NULL,
	"authorization_mode" varchar(40) NOT NULL,
	"maximum_approved_amount" numeric(14, 2),
	"evidence_url" text,
	"status" varchar(32) DEFAULT 'approved' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "job_card_documents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"job_card_id" uuid NOT NULL,
	"document_type" varchar(64) NOT NULL,
	"document_number" varchar(80),
	"file_name" varchar(240) NOT NULL,
	"file_url" text NOT NULL,
	"mime_type" varchar(120),
	"uploaded_by" uuid,
	"uploaded_at" timestamp with time zone DEFAULT now() NOT NULL,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "job_card_holds" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"job_card_id" uuid NOT NULL,
	"hold_reason_code" varchar(80) NOT NULL,
	"hold_reason" text NOT NULL,
	"held_by" uuid NOT NULL,
	"held_at" timestamp with time zone DEFAULT now() NOT NULL,
	"expected_release_at" timestamp with time zone,
	"released_by" uuid,
	"released_at" timestamp with time zone,
	"release_remarks" text,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "job_card_lines" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"job_card_id" uuid NOT NULL,
	"line_number" integer NOT NULL,
	"line_type" varchar(40) NOT NULL,
	"source_type" varchar(40) DEFAULT 'advisor' NOT NULL,
	"operation_code" varchar(80),
	"part_number" varchar(80),
	"description" text NOT NULL,
	"technician_id" uuid,
	"bay_id" uuid,
	"quantity" numeric(12, 3) DEFAULT '1' NOT NULL,
	"estimated_hours" numeric(8, 2),
	"labour_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"parts_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"discount_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"tax_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"warranty_eligible" boolean DEFAULT false NOT NULL,
	"customer_approved" boolean DEFAULT false NOT NULL,
	"approval_required" boolean DEFAULT false NOT NULL,
	"status" varchar(32) DEFAULT 'planned' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "job_card_status_history" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"job_card_id" uuid NOT NULL,
	"from_status" varchar(32),
	"to_status" varchar(32) NOT NULL,
	"transition_reason" varchar(160),
	"changed_by" uuid,
	"changed_at" timestamp with time zone DEFAULT now() NOT NULL,
	"remarks" text,
	"status" varchar(32) DEFAULT 'recorded' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "job_card_sublets" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"job_card_id" uuid NOT NULL,
	"sublet_number" varchar(64) NOT NULL,
	"vendor_id" uuid,
	"vendor_name" varchar(180) NOT NULL,
	"work_description" text NOT NULL,
	"sent_at" timestamp with time zone,
	"returned_at" timestamp with time zone,
	"estimated_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"actual_amount" numeric(14, 2),
	"status" varchar(32) DEFAULT 'planned' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "job_card_time_logs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"job_card_id" uuid NOT NULL,
	"job_card_line_id" uuid,
	"technician_id" uuid NOT NULL,
	"bay_id" uuid,
	"activity_type" varchar(48) NOT NULL,
	"started_at" timestamp with time zone NOT NULL,
	"ended_at" timestamp with time zone,
	"duration_minutes" integer,
	"billable_minutes" integer DEFAULT 0 NOT NULL,
	"notes" text,
	"status" varchar(32) DEFAULT 'running' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "job_card_vehicle_readings" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"job_card_id" uuid NOT NULL,
	"reading_type" varchar(48) NOT NULL,
	"odometer_reading" integer,
	"fuel_level_percent" numeric(5, 2),
	"tyre_pressure_json" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"battery_voltage" numeric(6, 2),
	"captured_by" uuid,
	"captured_at" timestamp with time zone DEFAULT now() NOT NULL,
	"status" varchar(32) DEFAULT 'recorded' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "job_cards" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"job_card_number" varchar(64) NOT NULL,
	"service_appointment_id" uuid,
	"customer_id" uuid,
	"vehicle_id" uuid,
	"registration_number" varchar(24) NOT NULL,
	"vin" varchar(32),
	"model_code" varchar(80),
	"service_advisor_id" uuid NOT NULL,
	"lead_technician_id" uuid,
	"job_card_type" varchar(48) NOT NULL,
	"service_category" varchar(64) NOT NULL,
	"opened_at" timestamp with time zone DEFAULT now() NOT NULL,
	"promised_ready_at" timestamp with time zone,
	"work_started_at" timestamp with time zone,
	"work_completed_at" timestamp with time zone,
	"closed_at" timestamp with time zone,
	"delivered_at" timestamp with time zone,
	"odometer_in" integer NOT NULL,
	"odometer_out" integer,
	"fuel_level_in_percent" numeric(5, 2),
	"fuel_level_out_percent" numeric(5, 2),
	"customer_voice" text,
	"internal_remarks" text,
	"priority" integer DEFAULT 3 NOT NULL,
	"status" varchar(32) DEFAULT 'open' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "bay_assignments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"bay_definition_id" uuid NOT NULL,
	"technician_profile_id" uuid,
	"assigned_date" date NOT NULL,
	"starts_at" varchar(8) NOT NULL,
	"ends_at" varchar(8) NOT NULL,
	"assignment_type" varchar(48) DEFAULT 'shift' NOT NULL,
	"assigned_by" uuid,
	"released_at" timestamp with time zone,
	"status" varchar(32) DEFAULT 'assigned' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "bay_definitions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"bay_code" varchar(48) NOT NULL,
	"bay_name" varchar(120) NOT NULL,
	"bay_type" varchar(48) NOT NULL,
	"service_line" varchar(48) DEFAULT 'general' NOT NULL,
	"floor_location" varchar(80),
	"lift_available" boolean DEFAULT true NOT NULL,
	"ev_ready" boolean DEFAULT false NOT NULL,
	"express_eligible" boolean DEFAULT false NOT NULL,
	"hourly_capacity" numeric(6, 2) DEFAULT '1' NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"status" varchar(32) DEFAULT 'available' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "bay_maintenance_blocks" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"bay_definition_id" uuid NOT NULL,
	"block_reason_code" varchar(80) NOT NULL,
	"starts_at" timestamp with time zone NOT NULL,
	"ends_at" timestamp with time zone NOT NULL,
	"scheduled_by" uuid,
	"release_checklist" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"released_at" timestamp with time zone,
	"remarks" text,
	"status" varchar(32) DEFAULT 'blocked' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "labour_operations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"operation_code" varchar(80) NOT NULL,
	"operation_name" varchar(180) NOT NULL,
	"operation_category" varchar(80) NOT NULL,
	"service_type" varchar(48) NOT NULL,
	"model_family" varchar(80),
	"standard_hours" numeric(8, 2) NOT NULL,
	"skill_level_required" varchar(40) DEFAULT 'general' NOT NULL,
	"warranty_allowed" boolean DEFAULT true NOT NULL,
	"amc_allowed" boolean DEFAULT true NOT NULL,
	"hsn_sac_code" varchar(16) DEFAULT '998729' NOT NULL,
	"gst_rate" numeric(5, 2) DEFAULT '18' NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "labour_rate_card_items" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"labour_rate_card_id" uuid NOT NULL,
	"labour_operation_id" uuid NOT NULL,
	"operation_code" varchar(80) NOT NULL,
	"fixed_price" numeric(14, 2),
	"hourly_rate" numeric(14, 2),
	"minimum_billable_hours" numeric(8, 2) DEFAULT '0' NOT NULL,
	"discount_allowed" boolean DEFAULT true NOT NULL,
	"warranty_rate" numeric(14, 2),
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "labour_rate_cards" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"rate_card_code" varchar(80) NOT NULL,
	"rate_card_name" varchar(180) NOT NULL,
	"channel_code" varchar(32) DEFAULT 'NEXA' NOT NULL,
	"customer_segment" varchar(64) DEFAULT 'retail' NOT NULL,
	"effective_from" date NOT NULL,
	"effective_to" date,
	"currency_code" varchar(3) DEFAULT 'INR' NOT NULL,
	"approved_by" uuid,
	"approved_at" timestamp with time zone,
	"is_default" boolean DEFAULT false NOT NULL,
	"status" varchar(32) DEFAULT 'draft' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "technician_attendance" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"technician_profile_id" uuid NOT NULL,
	"attendance_date" date NOT NULL,
	"clock_in_at" timestamp with time zone,
	"clock_out_at" timestamp with time zone,
	"productive_minutes" integer DEFAULT 0 NOT NULL,
	"non_productive_minutes" integer DEFAULT 0 NOT NULL,
	"leave_type" varchar(40),
	"exception_reason" text,
	"status" varchar(32) DEFAULT 'present' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "technician_profiles" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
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
	"employee_code" varchar(64) NOT NULL,
	"display_name" varchar(160) NOT NULL,
	"technician_grade" varchar(32) DEFAULT 'L1' NOT NULL,
	"oem_technician_code" varchar(80),
	"primary_skill_category" varchar(80),
	"mobile_number" varchar(24),
	"joined_at" date,
	"productivity_target_hours" numeric(8, 2) DEFAULT '7.00' NOT NULL,
	"efficiency_target_percent" numeric(5, 2) DEFAULT '85' NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "technician_shifts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"technician_profile_id" uuid NOT NULL,
	"shift_date" date NOT NULL,
	"shift_code" varchar(48) NOT NULL,
	"starts_at" varchar(8) NOT NULL,
	"ends_at" varchar(8) NOT NULL,
	"planned_productive_minutes" integer DEFAULT 420 NOT NULL,
	"supervisor_user_id" uuid,
	"remarks" text,
	"status" varchar(32) DEFAULT 'scheduled' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "technician_skill_matrix" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"technician_profile_id" uuid NOT NULL,
	"technician_skill_id" uuid NOT NULL,
	"proficiency_level" varchar(32) DEFAULT 'trained' NOT NULL,
	"certified_at" date,
	"certification_expires_at" date,
	"assessed_by" uuid,
	"assessment_score" numeric(5, 2),
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "technician_skills" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"skill_code" varchar(80) NOT NULL,
	"skill_name" varchar(160) NOT NULL,
	"skill_category" varchar(80) NOT NULL,
	"oem_certification_code" varchar(80),
	"minimum_grade" varchar(32) DEFAULT 'L1' NOT NULL,
	"description" text,
	"is_active" boolean DEFAULT true NOT NULL,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "workshop_parts_bin_locations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"bin_code" varchar(64) NOT NULL,
	"bin_name" varchar(120) NOT NULL,
	"store_code" varchar(48) DEFAULT 'MAIN' NOT NULL,
	"zone_code" varchar(48),
	"rack_code" varchar(48),
	"bin_type" varchar(48) DEFAULT 'regular' NOT NULL,
	"capacity_units" numeric(12, 3),
	"is_active" boolean DEFAULT true NOT NULL,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "workshop_parts_catalog" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"part_number" varchar(80) NOT NULL,
	"part_name" varchar(180) NOT NULL,
	"part_category" varchar(80) NOT NULL,
	"oem_part_number" varchar(80),
	"superseded_by_part_number" varchar(80),
	"uom" varchar(24) DEFAULT 'EA' NOT NULL,
	"hsn_code" varchar(16) NOT NULL,
	"gst_rate" numeric(5, 2) DEFAULT '18' NOT NULL,
	"mrp" numeric(14, 2) DEFAULT '0' NOT NULL,
	"dealer_net_price" numeric(14, 2) DEFAULT '0' NOT NULL,
	"warranty_eligible" boolean DEFAULT true NOT NULL,
	"hazardous" boolean DEFAULT false NOT NULL,
	"shelf_life_days" integer,
	"is_active" boolean DEFAULT true NOT NULL,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "workshop_parts_cycle_counts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"count_number" varchar(64) NOT NULL,
	"workshop_part_id" uuid NOT NULL,
	"bin_location_id" uuid,
	"counted_quantity" numeric(14, 3) NOT NULL,
	"system_quantity" numeric(14, 3) NOT NULL,
	"variance_quantity" numeric(14, 3) NOT NULL,
	"counted_by" uuid NOT NULL,
	"counted_at" timestamp with time zone DEFAULT now() NOT NULL,
	"adjustment_reference" varchar(120),
	"variance_reason" text,
	"attachments" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"status" varchar(32) DEFAULT 'counted' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "workshop_parts_issues" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"issue_number" varchar(64) NOT NULL,
	"job_card_id" uuid NOT NULL,
	"job_card_line_id" uuid,
	"workshop_part_id" uuid NOT NULL,
	"reservation_id" uuid,
	"issued_quantity" numeric(14, 3) NOT NULL,
	"unit_cost" numeric(14, 2) DEFAULT '0' NOT NULL,
	"unit_selling_price" numeric(14, 2) DEFAULT '0' NOT NULL,
	"issued_by" uuid NOT NULL,
	"issued_to_technician_id" uuid,
	"issued_at" timestamp with time zone DEFAULT now() NOT NULL,
	"status" varchar(32) DEFAULT 'issued' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "workshop_parts_order_lines" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"parts_order_id" uuid NOT NULL,
	"line_number" integer NOT NULL,
	"workshop_part_id" uuid NOT NULL,
	"ordered_quantity" numeric(14, 3) NOT NULL,
	"received_quantity" numeric(14, 3) DEFAULT '0' NOT NULL,
	"unit_cost" numeric(14, 2) DEFAULT '0' NOT NULL,
	"tax_rate" numeric(5, 2) DEFAULT '18' NOT NULL,
	"line_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"expected_receipt_date" date,
	"status" varchar(32) DEFAULT 'ordered' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "workshop_parts_orders" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"order_number" varchar(64) NOT NULL,
	"supplier_id" uuid,
	"supplier_name" varchar(180) NOT NULL,
	"order_type" varchar(48) DEFAULT 'stock_replenishment' NOT NULL,
	"ordered_at" timestamp with time zone DEFAULT now() NOT NULL,
	"expected_receipt_date" date,
	"received_at" timestamp with time zone,
	"ordered_by" uuid,
	"subtotal_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"tax_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"total_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"oem_order_reference" varchar(120),
	"status" varchar(32) DEFAULT 'ordered' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "workshop_parts_price_history" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"workshop_part_id" uuid NOT NULL,
	"price_type" varchar(40) NOT NULL,
	"old_price" numeric(14, 2),
	"new_price" numeric(14, 2) NOT NULL,
	"effective_from" date NOT NULL,
	"effective_to" date,
	"changed_by" uuid,
	"change_reason" text,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "workshop_parts_reservations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"reservation_number" varchar(64) NOT NULL,
	"job_card_id" uuid NOT NULL,
	"job_card_line_id" uuid,
	"workshop_part_id" uuid NOT NULL,
	"requested_quantity" numeric(14, 3) NOT NULL,
	"reserved_quantity" numeric(14, 3) NOT NULL,
	"reserved_by" uuid,
	"reserved_at" timestamp with time zone DEFAULT now() NOT NULL,
	"expires_at" timestamp with time zone,
	"released_at" timestamp with time zone,
	"release_reason" text,
	"status" varchar(32) DEFAULT 'reserved' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "workshop_parts_returns" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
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
	"parts_issue_id" uuid NOT NULL,
	"job_card_id" uuid NOT NULL,
	"workshop_part_id" uuid NOT NULL,
	"returned_quantity" numeric(14, 3) NOT NULL,
	"return_condition" varchar(40) DEFAULT 'unused' NOT NULL,
	"returned_by_technician_id" uuid,
	"received_by" uuid NOT NULL,
	"returned_at" timestamp with time zone DEFAULT now() NOT NULL,
	"reason" text,
	"status" varchar(32) DEFAULT 'returned' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "workshop_parts_stock" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"workshop_part_id" uuid NOT NULL,
	"bin_location_id" uuid,
	"part_number" varchar(80) NOT NULL,
	"batch_number" varchar(80),
	"quantity_on_hand" numeric(14, 3) DEFAULT '0' NOT NULL,
	"quantity_reserved" numeric(14, 3) DEFAULT '0' NOT NULL,
	"quantity_available" numeric(14, 3) DEFAULT '0' NOT NULL,
	"reorder_level" numeric(14, 3) DEFAULT '0' NOT NULL,
	"max_stock_level" numeric(14, 3),
	"average_cost" numeric(14, 2) DEFAULT '0' NOT NULL,
	"last_receipt_at" timestamp with time zone,
	"stock_condition" varchar(32) DEFAULT 'good' NOT NULL,
	"status" varchar(32) DEFAULT 'available' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "amc_contract_visits" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"amc_contract_id" uuid NOT NULL,
	"job_card_id" uuid NOT NULL,
	"visit_number" integer NOT NULL,
	"visit_type" varchar(48) NOT NULL,
	"consumed_at" timestamp with time zone DEFAULT now() NOT NULL,
	"odometer_reading" integer,
	"covered_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"customer_pay_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"remarks" text,
	"status" varchar(32) DEFAULT 'consumed' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "amc_contracts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"contract_number" varchar(64) NOT NULL,
	"amc_package_id" uuid NOT NULL,
	"customer_id" uuid,
	"vehicle_id" uuid,
	"registration_number" varchar(24) NOT NULL,
	"vin" varchar(32) NOT NULL,
	"sold_by" uuid,
	"sold_at" timestamp with time zone DEFAULT now() NOT NULL,
	"starts_on" date NOT NULL,
	"expires_on" date NOT NULL,
	"start_odometer" integer DEFAULT 0 NOT NULL,
	"expiry_odometer" integer,
	"contract_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"visits_allowed" integer NOT NULL,
	"visits_consumed" integer DEFAULT 0 NOT NULL,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "amc_packages" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"package_code" varchar(80) NOT NULL,
	"package_name" varchar(180) NOT NULL,
	"package_type" varchar(48) NOT NULL,
	"model_family" varchar(80),
	"tenure_months" integer NOT NULL,
	"max_visits" integer NOT NULL,
	"max_kilometers" integer,
	"package_price" numeric(14, 2) DEFAULT '0' NOT NULL,
	"coverage_rules" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"effective_from" date NOT NULL,
	"effective_to" date,
	"is_active" boolean DEFAULT true NOT NULL,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "amc_renewals" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"amc_contract_id" uuid NOT NULL,
	"renewal_number" varchar(64) NOT NULL,
	"renewal_package_id" uuid,
	"quoted_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"discount_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"due_date" date NOT NULL,
	"contacted_at" timestamp with time zone,
	"renewed_contract_id" uuid,
	"renewed_at" timestamp with time zone,
	"lost_reason" text,
	"status" varchar(32) DEFAULT 'due' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "amc_service_entitlements" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"amc_package_id" uuid NOT NULL,
	"entitlement_code" varchar(80) NOT NULL,
	"entitlement_name" varchar(180) NOT NULL,
	"entitlement_type" varchar(48) NOT NULL,
	"quantity_allowed" numeric(12, 3),
	"amount_limit" numeric(14, 2),
	"interval_kilometers" integer,
	"interval_months" integer,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "warranty_approvals" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"warranty_claim_id" uuid NOT NULL,
	"approval_stage" varchar(48) NOT NULL,
	"approver_user_id" uuid,
	"approver_role" varchar(80) NOT NULL,
	"decision" varchar(32) NOT NULL,
	"decision_at" timestamp with time zone DEFAULT now() NOT NULL,
	"approved_amount" numeric(14, 2),
	"remarks" text,
	"status" varchar(32) DEFAULT 'recorded' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "warranty_claim_documents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"warranty_claim_id" uuid NOT NULL,
	"document_type" varchar(64) NOT NULL,
	"document_number" varchar(80),
	"file_name" varchar(240) NOT NULL,
	"file_url" text NOT NULL,
	"uploaded_by" uuid,
	"uploaded_at" timestamp with time zone DEFAULT now() NOT NULL,
	"oem_accepted" boolean DEFAULT false NOT NULL,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "warranty_claim_lines" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"warranty_claim_id" uuid NOT NULL,
	"job_card_line_id" uuid,
	"line_number" integer NOT NULL,
	"line_type" varchar(40) NOT NULL,
	"operation_code" varchar(80),
	"workshop_part_id" uuid,
	"part_number" varchar(80),
	"description" text NOT NULL,
	"claimed_quantity" numeric(14, 3) DEFAULT '1' NOT NULL,
	"claimed_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"approved_amount" numeric(14, 2),
	"rejection_reason" text,
	"status" varchar(32) DEFAULT 'claimed' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "warranty_claim_status_history" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"warranty_claim_id" uuid NOT NULL,
	"from_status" varchar(32),
	"to_status" varchar(32) NOT NULL,
	"changed_by" uuid,
	"changed_at" timestamp with time zone DEFAULT now() NOT NULL,
	"oem_response_payload" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"remarks" text,
	"status" varchar(32) DEFAULT 'recorded' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "warranty_claims" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"claim_number" varchar(64) NOT NULL,
	"job_card_id" uuid NOT NULL,
	"customer_id" uuid,
	"vehicle_id" uuid,
	"registration_number" varchar(24) NOT NULL,
	"vin" varchar(32) NOT NULL,
	"oem_claim_reference" varchar(120),
	"claim_type" varchar(48) NOT NULL,
	"failure_date" date,
	"failure_odometer" integer,
	"symptom_code" varchar(80),
	"diagnosis" text NOT NULL,
	"total_claim_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"submitted_by" uuid,
	"submitted_at" timestamp with time zone,
	"approved_at" timestamp with time zone,
	"rejected_at" timestamp with time zone,
	"rejection_reason" text,
	"status" varchar(32) DEFAULT 'draft' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "warranty_parts_recovery" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"warranty_claim_id" uuid NOT NULL,
	"warranty_claim_line_id" uuid,
	"workshop_part_id" uuid,
	"part_number" varchar(80) NOT NULL,
	"serial_number" varchar(120),
	"recovered_quantity" numeric(14, 3) DEFAULT '1' NOT NULL,
	"packed_at" timestamp with time zone,
	"dispatched_at" timestamp with time zone,
	"courier_reference" varchar(120),
	"oem_received_at" timestamp with time zone,
	"status" varchar(32) DEFAULT 'retained' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "final_inspections" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"final_inspection_number" varchar(64) NOT NULL,
	"job_card_id" uuid NOT NULL,
	"quality_inspection_id" uuid,
	"final_inspector_id" uuid NOT NULL,
	"inspected_at" timestamp with time zone DEFAULT now() NOT NULL,
	"ready_for_invoice" boolean DEFAULT false NOT NULL,
	"ready_for_delivery" boolean DEFAULT false NOT NULL,
	"customer_concerns_closed" boolean DEFAULT false NOT NULL,
	"wash_completed" boolean DEFAULT false NOT NULL,
	"road_test_passed" boolean DEFAULT false NOT NULL,
	"signoff_remarks" text,
	"status" varchar(32) DEFAULT 'pending' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "quality_defects" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"defect_number" varchar(64) NOT NULL,
	"quality_inspection_id" uuid NOT NULL,
	"quality_inspection_item_id" uuid,
	"job_card_id" uuid NOT NULL,
	"defect_category" varchar(80) NOT NULL,
	"severity" varchar(32) NOT NULL,
	"description" text NOT NULL,
	"assigned_to_technician_id" uuid,
	"target_resolution_at" timestamp with time zone,
	"resolved_at" timestamp with time zone,
	"resolution_notes" text,
	"status" varchar(32) DEFAULT 'open' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "quality_inspection_items" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"quality_inspection_id" uuid NOT NULL,
	"template_item_id" uuid,
	"item_code" varchar(80) NOT NULL,
	"item_name" varchar(180) NOT NULL,
	"result" varchar(32) DEFAULT 'pending' NOT NULL,
	"observed_value" text,
	"defect_severity" varchar(32),
	"checked_by" uuid,
	"checked_at" timestamp with time zone,
	"evidence" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"remarks" text,
	"status" varchar(32) DEFAULT 'pending' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "quality_inspection_template_items" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"quality_inspection_template_id" uuid NOT NULL,
	"item_code" varchar(80) NOT NULL,
	"item_name" varchar(180) NOT NULL,
	"item_category" varchar(80) NOT NULL,
	"expected_value" text,
	"mandatory" boolean DEFAULT true NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"scoring_weight" numeric(6, 2) DEFAULT '1' NOT NULL,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "quality_inspection_templates" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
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
	"template_name" varchar(180) NOT NULL,
	"template_type" varchar(48) NOT NULL,
	"service_category" varchar(64),
	"version_number" integer DEFAULT 1 NOT NULL,
	"effective_from" timestamp with time zone DEFAULT now() NOT NULL,
	"effective_to" timestamp with time zone,
	"is_default" boolean DEFAULT false NOT NULL,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "quality_inspections" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"inspection_number" varchar(64) NOT NULL,
	"job_card_id" uuid NOT NULL,
	"quality_inspection_template_id" uuid,
	"inspection_type" varchar(48) NOT NULL,
	"inspector_user_id" uuid,
	"started_at" timestamp with time zone,
	"completed_at" timestamp with time zone,
	"total_items" integer DEFAULT 0 NOT NULL,
	"passed_items" integer DEFAULT 0 NOT NULL,
	"failed_items" integer DEFAULT 0 NOT NULL,
	"score_percent" numeric(5, 2),
	"remarks" text,
	"status" varchar(32) DEFAULT 'pending' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "quality_rework_orders" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"rework_number" varchar(64) NOT NULL,
	"quality_defect_id" uuid NOT NULL,
	"job_card_id" uuid NOT NULL,
	"assigned_technician_id" uuid,
	"rework_instructions" text NOT NULL,
	"started_at" timestamp with time zone,
	"completed_at" timestamp with time zone,
	"verified_by" uuid,
	"verified_at" timestamp with time zone,
	"status" varchar(32) DEFAULT 'assigned' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "road_tests" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"road_test_number" varchar(64) NOT NULL,
	"job_card_id" uuid NOT NULL,
	"driver_user_id" uuid NOT NULL,
	"route_name" varchar(120),
	"started_at" timestamp with time zone,
	"completed_at" timestamp with time zone,
	"start_odometer" integer,
	"end_odometer" integer,
	"distance_km" numeric(8, 2),
	"findings" text,
	"customer_complaint_reproduced" boolean DEFAULT false NOT NULL,
	"passed" boolean DEFAULT false NOT NULL,
	"status" varchar(32) DEFAULT 'planned' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "vehicle_wash_orders" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"wash_order_number" varchar(64) NOT NULL,
	"job_card_id" uuid NOT NULL,
	"wash_type" varchar(48) DEFAULT 'standard' NOT NULL,
	"requested_by" uuid,
	"assigned_to" uuid,
	"requested_at" timestamp with time zone DEFAULT now() NOT NULL,
	"started_at" timestamp with time zone,
	"completed_at" timestamp with time zone,
	"bay_code" varchar(48),
	"remarks" text,
	"status" varchar(32) DEFAULT 'requested' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "workshop_credit_notes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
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
	"workshop_invoice_id" uuid NOT NULL,
	"credit_note_date" date NOT NULL,
	"reason_code" varchar(80) NOT NULL,
	"taxable_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"tax_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"total_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"approved_by" uuid,
	"approved_at" timestamp with time zone,
	"remarks" text,
	"status" varchar(32) DEFAULT 'draft' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "workshop_discounts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"discount_number" varchar(64) NOT NULL,
	"job_card_id" uuid NOT NULL,
	"workshop_estimate_id" uuid,
	"workshop_invoice_id" uuid,
	"discount_type" varchar(48) NOT NULL,
	"discount_reason_code" varchar(80) NOT NULL,
	"requested_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"approved_amount" numeric(14, 2),
	"requested_by" uuid NOT NULL,
	"approved_by" uuid,
	"approved_at" timestamp with time zone,
	"remarks" text,
	"status" varchar(32) DEFAULT 'pending' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "workshop_estimate_lines" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"workshop_estimate_id" uuid NOT NULL,
	"job_card_line_id" uuid,
	"line_number" integer NOT NULL,
	"line_type" varchar(40) NOT NULL,
	"item_code" varchar(80),
	"description" text NOT NULL,
	"hsn_sac_code" varchar(16) NOT NULL,
	"quantity" numeric(14, 3) DEFAULT '1' NOT NULL,
	"unit_price" numeric(14, 2) DEFAULT '0' NOT NULL,
	"discount_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"taxable_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"gst_rate" numeric(5, 2) DEFAULT '18' NOT NULL,
	"tax_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"line_total" numeric(14, 2) DEFAULT '0' NOT NULL,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "workshop_estimates" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"estimate_number" varchar(64) NOT NULL,
	"job_card_id" uuid NOT NULL,
	"customer_id" uuid,
	"estimate_type" varchar(48) DEFAULT 'initial' NOT NULL,
	"valid_until" timestamp with time zone,
	"prepared_by" uuid NOT NULL,
	"prepared_at" timestamp with time zone DEFAULT now() NOT NULL,
	"subtotal_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"discount_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"taxable_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"tax_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"total_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"customer_approved_at" timestamp with time zone,
	"approval_reference" varchar(120),
	"status" varchar(32) DEFAULT 'draft' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "workshop_invoice_lines" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"workshop_invoice_id" uuid NOT NULL,
	"job_card_line_id" uuid,
	"parts_issue_id" uuid,
	"line_number" integer NOT NULL,
	"line_type" varchar(40) NOT NULL,
	"item_code" varchar(80),
	"description" text NOT NULL,
	"hsn_sac_code" varchar(16) NOT NULL,
	"quantity" numeric(14, 3) DEFAULT '1' NOT NULL,
	"unit_price" numeric(14, 2) DEFAULT '0' NOT NULL,
	"discount_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"taxable_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"tax_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"line_total" numeric(14, 2) DEFAULT '0' NOT NULL,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "workshop_invoice_tax_lines" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"workshop_invoice_id" uuid NOT NULL,
	"workshop_invoice_line_id" uuid,
	"tax_type" varchar(16) NOT NULL,
	"tax_rate" numeric(5, 2) NOT NULL,
	"taxable_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"tax_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"ledger_code" varchar(80),
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "workshop_invoices" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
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
	"job_card_id" uuid NOT NULL,
	"workshop_estimate_id" uuid,
	"customer_id" uuid,
	"invoice_type" varchar(48) DEFAULT 'retail' NOT NULL,
	"invoice_date" date NOT NULL,
	"place_of_supply_state_code" varchar(2) DEFAULT '32' NOT NULL,
	"customer_gstin" varchar(15),
	"subtotal_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"discount_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"taxable_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"cgst_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"sgst_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"igst_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"round_off_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"total_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"amount_paid" numeric(14, 2) DEFAULT '0' NOT NULL,
	"amount_due" numeric(14, 2) DEFAULT '0' NOT NULL,
	"generated_by" uuid,
	"generated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"cancelled_at" timestamp with time zone,
	"status" varchar(32) DEFAULT 'generated' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "workshop_payment_allocations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"workshop_receipt_id" uuid NOT NULL,
	"workshop_invoice_id" uuid NOT NULL,
	"allocated_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"allocated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"allocation_reference" varchar(120),
	"status" varchar(32) DEFAULT 'allocated' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "workshop_receipts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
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
	"workshop_invoice_id" uuid NOT NULL,
	"receipt_date" date NOT NULL,
	"payment_mode" varchar(40) NOT NULL,
	"payment_reference" varchar(120),
	"received_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"tds_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"bank_account_id" uuid,
	"received_by" uuid NOT NULL,
	"received_at" timestamp with time zone DEFAULT now() NOT NULL,
	"remarks" text,
	"status" varchar(32) DEFAULT 'received' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "workshop_tax_configurations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"tax_config_code" varchar(80) NOT NULL,
	"supply_type" varchar(40) NOT NULL,
	"item_type" varchar(40) NOT NULL,
	"hsn_sac_code" varchar(16) NOT NULL,
	"gst_rate" numeric(5, 2) DEFAULT '18' NOT NULL,
	"cess_rate" numeric(5, 2) DEFAULT '0' NOT NULL,
	"effective_from" date NOT NULL,
	"effective_to" date,
	"ledger_mapping" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "workshop_customer_feedback" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"feedback_number" varchar(64) NOT NULL,
	"workshop_delivery_id" uuid NOT NULL,
	"job_card_id" uuid NOT NULL,
	"customer_id" uuid,
	"rating_overall" integer NOT NULL,
	"rating_advisor" integer,
	"rating_quality" integer,
	"rating_timeliness" integer,
	"nps_score" integer,
	"comments" text,
	"captured_channel" varchar(40) DEFAULT 'in_person' NOT NULL,
	"captured_at" timestamp with time zone DEFAULT now() NOT NULL,
	"followup_required" boolean DEFAULT false NOT NULL,
	"status" varchar(32) DEFAULT 'captured' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "workshop_deliveries" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"delivery_number" varchar(64) NOT NULL,
	"job_card_id" uuid NOT NULL,
	"workshop_invoice_id" uuid,
	"customer_id" uuid,
	"delivered_to_name" varchar(160) NOT NULL,
	"delivered_to_phone" varchar(24) NOT NULL,
	"relationship_to_customer" varchar(48) DEFAULT 'self' NOT NULL,
	"delivered_by" uuid NOT NULL,
	"delivered_at" timestamp with time zone,
	"odometer_out" integer,
	"fuel_level_out_percent" numeric(5, 2),
	"invoice_settled" boolean DEFAULT false NOT NULL,
	"customer_signature_url" text,
	"remarks" text,
	"status" varchar(32) DEFAULT 'pending' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "workshop_delivery_checklists" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"workshop_delivery_id" uuid NOT NULL,
	"item_code" varchar(80) NOT NULL,
	"item_name" varchar(180) NOT NULL,
	"item_category" varchar(80) NOT NULL,
	"mandatory" boolean DEFAULT true NOT NULL,
	"completed" boolean DEFAULT false NOT NULL,
	"completed_by" uuid,
	"completed_at" timestamp with time zone,
	"remarks" text,
	"status" varchar(32) DEFAULT 'pending' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "workshop_delivery_documents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"workshop_delivery_id" uuid NOT NULL,
	"document_type" varchar(64) NOT NULL,
	"file_name" varchar(240) NOT NULL,
	"file_url" text NOT NULL,
	"metadata_json" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"uploaded_by" uuid,
	"uploaded_at" timestamp with time zone DEFAULT now() NOT NULL,
	"status" varchar(32) DEFAULT 'active' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "workshop_delivery_gate_passes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"gate_pass_number" varchar(64) NOT NULL,
	"workshop_delivery_id" uuid NOT NULL,
	"job_card_id" uuid NOT NULL,
	"issued_by" uuid NOT NULL,
	"issued_at" timestamp with time zone DEFAULT now() NOT NULL,
	"valid_until" timestamp with time zone,
	"security_cleared_by" uuid,
	"security_cleared_at" timestamp with time zone,
	"exit_odometer" integer,
	"remarks" text,
	"status" varchar(32) DEFAULT 'issued' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "workshop_psf_links" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"branch_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_by" uuid,
	"updated_by" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"workshop_delivery_id" uuid NOT NULL,
	"job_card_id" uuid NOT NULL,
	"psf_case_id" uuid,
	"psf_stage" varchar(48) NOT NULL,
	"scheduled_at" timestamp with time zone NOT NULL,
	"completed_at" timestamp with time zone,
	"assigned_to" uuid,
	"outcome" varchar(80),
	"remarks" text,
	"status" varchar(32) DEFAULT 'scheduled' NOT NULL
);
--> statement-breakpoint
ALTER TABLE "appointment_bay_bookings" ADD CONSTRAINT "appointment_bay_bookings_service_appointment_id_service_appointments_id_fk" FOREIGN KEY ("service_appointment_id") REFERENCES "public"."service_appointments"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "appointment_bay_bookings" ADD CONSTRAINT "appointment_bay_bookings_appointment_slot_id_appointment_slots_id_fk" FOREIGN KEY ("appointment_slot_id") REFERENCES "public"."appointment_slots"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "appointment_cancellations" ADD CONSTRAINT "appointment_cancellations_service_appointment_id_service_appointments_id_fk" FOREIGN KEY ("service_appointment_id") REFERENCES "public"."service_appointments"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "appointment_cancellations" ADD CONSTRAINT "appointment_cancellations_replacement_appointment_id_service_appointments_id_fk" FOREIGN KEY ("replacement_appointment_id") REFERENCES "public"."service_appointments"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "appointment_concierge_notes" ADD CONSTRAINT "appointment_concierge_notes_service_appointment_id_service_appointments_id_fk" FOREIGN KEY ("service_appointment_id") REFERENCES "public"."service_appointments"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "appointment_customer_contacts" ADD CONSTRAINT "appointment_customer_contacts_service_appointment_id_service_appointments_id_fk" FOREIGN KEY ("service_appointment_id") REFERENCES "public"."service_appointments"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "appointment_no_shows" ADD CONSTRAINT "appointment_no_shows_service_appointment_id_service_appointments_id_fk" FOREIGN KEY ("service_appointment_id") REFERENCES "public"."service_appointments"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "appointment_no_shows" ADD CONSTRAINT "appointment_no_shows_rescheduled_appointment_id_service_appointments_id_fk" FOREIGN KEY ("rescheduled_appointment_id") REFERENCES "public"."service_appointments"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "appointment_pickup_drop_requests" ADD CONSTRAINT "appointment_pickup_drop_requests_service_appointment_id_service_appointments_id_fk" FOREIGN KEY ("service_appointment_id") REFERENCES "public"."service_appointments"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "appointment_reminders" ADD CONSTRAINT "appointment_reminders_service_appointment_id_service_appointments_id_fk" FOREIGN KEY ("service_appointment_id") REFERENCES "public"."service_appointments"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "appointment_waitlist" ADD CONSTRAINT "appointment_waitlist_converted_appointment_id_service_appointments_id_fk" FOREIGN KEY ("converted_appointment_id") REFERENCES "public"."service_appointments"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "job_card_advisories" ADD CONSTRAINT "job_card_advisories_job_card_id_job_cards_id_fk" FOREIGN KEY ("job_card_id") REFERENCES "public"."job_cards"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "job_card_approvals" ADD CONSTRAINT "job_card_approvals_job_card_id_job_cards_id_fk" FOREIGN KEY ("job_card_id") REFERENCES "public"."job_cards"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "job_card_campaigns" ADD CONSTRAINT "job_card_campaigns_job_card_id_job_cards_id_fk" FOREIGN KEY ("job_card_id") REFERENCES "public"."job_cards"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "job_card_checklist_items" ADD CONSTRAINT "job_card_checklist_items_job_card_checklist_id_job_card_checklists_id_fk" FOREIGN KEY ("job_card_checklist_id") REFERENCES "public"."job_card_checklists"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "job_card_checklists" ADD CONSTRAINT "job_card_checklists_job_card_id_job_cards_id_fk" FOREIGN KEY ("job_card_id") REFERENCES "public"."job_cards"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "job_card_complaints" ADD CONSTRAINT "job_card_complaints_job_card_id_job_cards_id_fk" FOREIGN KEY ("job_card_id") REFERENCES "public"."job_cards"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "job_card_customer_authorizations" ADD CONSTRAINT "job_card_customer_authorizations_job_card_id_job_cards_id_fk" FOREIGN KEY ("job_card_id") REFERENCES "public"."job_cards"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "job_card_documents" ADD CONSTRAINT "job_card_documents_job_card_id_job_cards_id_fk" FOREIGN KEY ("job_card_id") REFERENCES "public"."job_cards"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "job_card_holds" ADD CONSTRAINT "job_card_holds_job_card_id_job_cards_id_fk" FOREIGN KEY ("job_card_id") REFERENCES "public"."job_cards"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "job_card_lines" ADD CONSTRAINT "job_card_lines_job_card_id_job_cards_id_fk" FOREIGN KEY ("job_card_id") REFERENCES "public"."job_cards"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "job_card_status_history" ADD CONSTRAINT "job_card_status_history_job_card_id_job_cards_id_fk" FOREIGN KEY ("job_card_id") REFERENCES "public"."job_cards"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "job_card_sublets" ADD CONSTRAINT "job_card_sublets_job_card_id_job_cards_id_fk" FOREIGN KEY ("job_card_id") REFERENCES "public"."job_cards"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "job_card_time_logs" ADD CONSTRAINT "job_card_time_logs_job_card_id_job_cards_id_fk" FOREIGN KEY ("job_card_id") REFERENCES "public"."job_cards"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "job_card_time_logs" ADD CONSTRAINT "job_card_time_logs_job_card_line_id_job_card_lines_id_fk" FOREIGN KEY ("job_card_line_id") REFERENCES "public"."job_card_lines"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "job_card_vehicle_readings" ADD CONSTRAINT "job_card_vehicle_readings_job_card_id_job_cards_id_fk" FOREIGN KEY ("job_card_id") REFERENCES "public"."job_cards"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "job_cards" ADD CONSTRAINT "job_cards_service_appointment_id_service_appointments_id_fk" FOREIGN KEY ("service_appointment_id") REFERENCES "public"."service_appointments"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bay_assignments" ADD CONSTRAINT "bay_assignments_bay_definition_id_bay_definitions_id_fk" FOREIGN KEY ("bay_definition_id") REFERENCES "public"."bay_definitions"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bay_assignments" ADD CONSTRAINT "bay_assignments_technician_profile_id_technician_profiles_id_fk" FOREIGN KEY ("technician_profile_id") REFERENCES "public"."technician_profiles"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bay_maintenance_blocks" ADD CONSTRAINT "bay_maintenance_blocks_bay_definition_id_bay_definitions_id_fk" FOREIGN KEY ("bay_definition_id") REFERENCES "public"."bay_definitions"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "labour_rate_card_items" ADD CONSTRAINT "labour_rate_card_items_labour_rate_card_id_labour_rate_cards_id_fk" FOREIGN KEY ("labour_rate_card_id") REFERENCES "public"."labour_rate_cards"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "labour_rate_card_items" ADD CONSTRAINT "labour_rate_card_items_labour_operation_id_labour_operations_id_fk" FOREIGN KEY ("labour_operation_id") REFERENCES "public"."labour_operations"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "technician_attendance" ADD CONSTRAINT "technician_attendance_technician_profile_id_technician_profiles_id_fk" FOREIGN KEY ("technician_profile_id") REFERENCES "public"."technician_profiles"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "technician_shifts" ADD CONSTRAINT "technician_shifts_technician_profile_id_technician_profiles_id_fk" FOREIGN KEY ("technician_profile_id") REFERENCES "public"."technician_profiles"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "technician_skill_matrix" ADD CONSTRAINT "technician_skill_matrix_technician_profile_id_technician_profiles_id_fk" FOREIGN KEY ("technician_profile_id") REFERENCES "public"."technician_profiles"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "technician_skill_matrix" ADD CONSTRAINT "technician_skill_matrix_technician_skill_id_technician_skills_id_fk" FOREIGN KEY ("technician_skill_id") REFERENCES "public"."technician_skills"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_parts_cycle_counts" ADD CONSTRAINT "workshop_parts_cycle_counts_workshop_part_id_workshop_parts_catalog_id_fk" FOREIGN KEY ("workshop_part_id") REFERENCES "public"."workshop_parts_catalog"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_parts_cycle_counts" ADD CONSTRAINT "workshop_parts_cycle_counts_bin_location_id_workshop_parts_bin_locations_id_fk" FOREIGN KEY ("bin_location_id") REFERENCES "public"."workshop_parts_bin_locations"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_parts_issues" ADD CONSTRAINT "workshop_parts_issues_job_card_id_job_cards_id_fk" FOREIGN KEY ("job_card_id") REFERENCES "public"."job_cards"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_parts_issues" ADD CONSTRAINT "workshop_parts_issues_job_card_line_id_job_card_lines_id_fk" FOREIGN KEY ("job_card_line_id") REFERENCES "public"."job_card_lines"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_parts_issues" ADD CONSTRAINT "workshop_parts_issues_workshop_part_id_workshop_parts_catalog_id_fk" FOREIGN KEY ("workshop_part_id") REFERENCES "public"."workshop_parts_catalog"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_parts_issues" ADD CONSTRAINT "workshop_parts_issues_reservation_id_workshop_parts_reservations_id_fk" FOREIGN KEY ("reservation_id") REFERENCES "public"."workshop_parts_reservations"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_parts_order_lines" ADD CONSTRAINT "workshop_parts_order_lines_parts_order_id_workshop_parts_orders_id_fk" FOREIGN KEY ("parts_order_id") REFERENCES "public"."workshop_parts_orders"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_parts_order_lines" ADD CONSTRAINT "workshop_parts_order_lines_workshop_part_id_workshop_parts_catalog_id_fk" FOREIGN KEY ("workshop_part_id") REFERENCES "public"."workshop_parts_catalog"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_parts_price_history" ADD CONSTRAINT "workshop_parts_price_history_workshop_part_id_workshop_parts_catalog_id_fk" FOREIGN KEY ("workshop_part_id") REFERENCES "public"."workshop_parts_catalog"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_parts_reservations" ADD CONSTRAINT "workshop_parts_reservations_job_card_id_job_cards_id_fk" FOREIGN KEY ("job_card_id") REFERENCES "public"."job_cards"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_parts_reservations" ADD CONSTRAINT "workshop_parts_reservations_job_card_line_id_job_card_lines_id_fk" FOREIGN KEY ("job_card_line_id") REFERENCES "public"."job_card_lines"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_parts_reservations" ADD CONSTRAINT "workshop_parts_reservations_workshop_part_id_workshop_parts_catalog_id_fk" FOREIGN KEY ("workshop_part_id") REFERENCES "public"."workshop_parts_catalog"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_parts_returns" ADD CONSTRAINT "workshop_parts_returns_parts_issue_id_workshop_parts_issues_id_fk" FOREIGN KEY ("parts_issue_id") REFERENCES "public"."workshop_parts_issues"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_parts_returns" ADD CONSTRAINT "workshop_parts_returns_job_card_id_job_cards_id_fk" FOREIGN KEY ("job_card_id") REFERENCES "public"."job_cards"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_parts_returns" ADD CONSTRAINT "workshop_parts_returns_workshop_part_id_workshop_parts_catalog_id_fk" FOREIGN KEY ("workshop_part_id") REFERENCES "public"."workshop_parts_catalog"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_parts_stock" ADD CONSTRAINT "workshop_parts_stock_workshop_part_id_workshop_parts_catalog_id_fk" FOREIGN KEY ("workshop_part_id") REFERENCES "public"."workshop_parts_catalog"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_parts_stock" ADD CONSTRAINT "workshop_parts_stock_bin_location_id_workshop_parts_bin_locations_id_fk" FOREIGN KEY ("bin_location_id") REFERENCES "public"."workshop_parts_bin_locations"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "amc_contract_visits" ADD CONSTRAINT "amc_contract_visits_amc_contract_id_amc_contracts_id_fk" FOREIGN KEY ("amc_contract_id") REFERENCES "public"."amc_contracts"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "amc_contract_visits" ADD CONSTRAINT "amc_contract_visits_job_card_id_job_cards_id_fk" FOREIGN KEY ("job_card_id") REFERENCES "public"."job_cards"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "amc_contracts" ADD CONSTRAINT "amc_contracts_amc_package_id_amc_packages_id_fk" FOREIGN KEY ("amc_package_id") REFERENCES "public"."amc_packages"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "amc_renewals" ADD CONSTRAINT "amc_renewals_amc_contract_id_amc_contracts_id_fk" FOREIGN KEY ("amc_contract_id") REFERENCES "public"."amc_contracts"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "amc_renewals" ADD CONSTRAINT "amc_renewals_renewal_package_id_amc_packages_id_fk" FOREIGN KEY ("renewal_package_id") REFERENCES "public"."amc_packages"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "amc_renewals" ADD CONSTRAINT "amc_renewals_renewed_contract_id_amc_contracts_id_fk" FOREIGN KEY ("renewed_contract_id") REFERENCES "public"."amc_contracts"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "amc_service_entitlements" ADD CONSTRAINT "amc_service_entitlements_amc_package_id_amc_packages_id_fk" FOREIGN KEY ("amc_package_id") REFERENCES "public"."amc_packages"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "warranty_approvals" ADD CONSTRAINT "warranty_approvals_warranty_claim_id_warranty_claims_id_fk" FOREIGN KEY ("warranty_claim_id") REFERENCES "public"."warranty_claims"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "warranty_claim_documents" ADD CONSTRAINT "warranty_claim_documents_warranty_claim_id_warranty_claims_id_fk" FOREIGN KEY ("warranty_claim_id") REFERENCES "public"."warranty_claims"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "warranty_claim_lines" ADD CONSTRAINT "warranty_claim_lines_warranty_claim_id_warranty_claims_id_fk" FOREIGN KEY ("warranty_claim_id") REFERENCES "public"."warranty_claims"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "warranty_claim_lines" ADD CONSTRAINT "warranty_claim_lines_job_card_line_id_job_card_lines_id_fk" FOREIGN KEY ("job_card_line_id") REFERENCES "public"."job_card_lines"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "warranty_claim_lines" ADD CONSTRAINT "warranty_claim_lines_workshop_part_id_workshop_parts_catalog_id_fk" FOREIGN KEY ("workshop_part_id") REFERENCES "public"."workshop_parts_catalog"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "warranty_claim_status_history" ADD CONSTRAINT "warranty_claim_status_history_warranty_claim_id_warranty_claims_id_fk" FOREIGN KEY ("warranty_claim_id") REFERENCES "public"."warranty_claims"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "warranty_claims" ADD CONSTRAINT "warranty_claims_job_card_id_job_cards_id_fk" FOREIGN KEY ("job_card_id") REFERENCES "public"."job_cards"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "warranty_parts_recovery" ADD CONSTRAINT "warranty_parts_recovery_warranty_claim_id_warranty_claims_id_fk" FOREIGN KEY ("warranty_claim_id") REFERENCES "public"."warranty_claims"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "warranty_parts_recovery" ADD CONSTRAINT "warranty_parts_recovery_warranty_claim_line_id_warranty_claim_lines_id_fk" FOREIGN KEY ("warranty_claim_line_id") REFERENCES "public"."warranty_claim_lines"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "warranty_parts_recovery" ADD CONSTRAINT "warranty_parts_recovery_workshop_part_id_workshop_parts_catalog_id_fk" FOREIGN KEY ("workshop_part_id") REFERENCES "public"."workshop_parts_catalog"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "final_inspections" ADD CONSTRAINT "final_inspections_job_card_id_job_cards_id_fk" FOREIGN KEY ("job_card_id") REFERENCES "public"."job_cards"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "final_inspections" ADD CONSTRAINT "final_inspections_quality_inspection_id_quality_inspections_id_fk" FOREIGN KEY ("quality_inspection_id") REFERENCES "public"."quality_inspections"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "quality_defects" ADD CONSTRAINT "quality_defects_quality_inspection_id_quality_inspections_id_fk" FOREIGN KEY ("quality_inspection_id") REFERENCES "public"."quality_inspections"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "quality_defects" ADD CONSTRAINT "quality_defects_quality_inspection_item_id_quality_inspection_items_id_fk" FOREIGN KEY ("quality_inspection_item_id") REFERENCES "public"."quality_inspection_items"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "quality_defects" ADD CONSTRAINT "quality_defects_job_card_id_job_cards_id_fk" FOREIGN KEY ("job_card_id") REFERENCES "public"."job_cards"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "quality_inspection_items" ADD CONSTRAINT "quality_inspection_items_quality_inspection_id_quality_inspections_id_fk" FOREIGN KEY ("quality_inspection_id") REFERENCES "public"."quality_inspections"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "quality_inspection_items" ADD CONSTRAINT "quality_inspection_items_template_item_id_quality_inspection_template_items_id_fk" FOREIGN KEY ("template_item_id") REFERENCES "public"."quality_inspection_template_items"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "quality_inspection_template_items" ADD CONSTRAINT "quality_inspection_template_items_quality_inspection_template_id_quality_inspection_templates_id_fk" FOREIGN KEY ("quality_inspection_template_id") REFERENCES "public"."quality_inspection_templates"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "quality_inspections" ADD CONSTRAINT "quality_inspections_job_card_id_job_cards_id_fk" FOREIGN KEY ("job_card_id") REFERENCES "public"."job_cards"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "quality_inspections" ADD CONSTRAINT "quality_inspections_quality_inspection_template_id_quality_inspection_templates_id_fk" FOREIGN KEY ("quality_inspection_template_id") REFERENCES "public"."quality_inspection_templates"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "quality_rework_orders" ADD CONSTRAINT "quality_rework_orders_quality_defect_id_quality_defects_id_fk" FOREIGN KEY ("quality_defect_id") REFERENCES "public"."quality_defects"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "quality_rework_orders" ADD CONSTRAINT "quality_rework_orders_job_card_id_job_cards_id_fk" FOREIGN KEY ("job_card_id") REFERENCES "public"."job_cards"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "road_tests" ADD CONSTRAINT "road_tests_job_card_id_job_cards_id_fk" FOREIGN KEY ("job_card_id") REFERENCES "public"."job_cards"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "vehicle_wash_orders" ADD CONSTRAINT "vehicle_wash_orders_job_card_id_job_cards_id_fk" FOREIGN KEY ("job_card_id") REFERENCES "public"."job_cards"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_credit_notes" ADD CONSTRAINT "workshop_credit_notes_workshop_invoice_id_workshop_invoices_id_fk" FOREIGN KEY ("workshop_invoice_id") REFERENCES "public"."workshop_invoices"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_discounts" ADD CONSTRAINT "workshop_discounts_job_card_id_job_cards_id_fk" FOREIGN KEY ("job_card_id") REFERENCES "public"."job_cards"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_discounts" ADD CONSTRAINT "workshop_discounts_workshop_estimate_id_workshop_estimates_id_fk" FOREIGN KEY ("workshop_estimate_id") REFERENCES "public"."workshop_estimates"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_discounts" ADD CONSTRAINT "workshop_discounts_workshop_invoice_id_workshop_invoices_id_fk" FOREIGN KEY ("workshop_invoice_id") REFERENCES "public"."workshop_invoices"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_estimate_lines" ADD CONSTRAINT "workshop_estimate_lines_workshop_estimate_id_workshop_estimates_id_fk" FOREIGN KEY ("workshop_estimate_id") REFERENCES "public"."workshop_estimates"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_estimate_lines" ADD CONSTRAINT "workshop_estimate_lines_job_card_line_id_job_card_lines_id_fk" FOREIGN KEY ("job_card_line_id") REFERENCES "public"."job_card_lines"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_estimates" ADD CONSTRAINT "workshop_estimates_job_card_id_job_cards_id_fk" FOREIGN KEY ("job_card_id") REFERENCES "public"."job_cards"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_invoice_lines" ADD CONSTRAINT "workshop_invoice_lines_workshop_invoice_id_workshop_invoices_id_fk" FOREIGN KEY ("workshop_invoice_id") REFERENCES "public"."workshop_invoices"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_invoice_lines" ADD CONSTRAINT "workshop_invoice_lines_job_card_line_id_job_card_lines_id_fk" FOREIGN KEY ("job_card_line_id") REFERENCES "public"."job_card_lines"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_invoice_lines" ADD CONSTRAINT "workshop_invoice_lines_parts_issue_id_workshop_parts_issues_id_fk" FOREIGN KEY ("parts_issue_id") REFERENCES "public"."workshop_parts_issues"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_invoice_tax_lines" ADD CONSTRAINT "workshop_invoice_tax_lines_workshop_invoice_id_workshop_invoices_id_fk" FOREIGN KEY ("workshop_invoice_id") REFERENCES "public"."workshop_invoices"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_invoice_tax_lines" ADD CONSTRAINT "workshop_invoice_tax_lines_workshop_invoice_line_id_workshop_invoice_lines_id_fk" FOREIGN KEY ("workshop_invoice_line_id") REFERENCES "public"."workshop_invoice_lines"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_invoices" ADD CONSTRAINT "workshop_invoices_job_card_id_job_cards_id_fk" FOREIGN KEY ("job_card_id") REFERENCES "public"."job_cards"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_invoices" ADD CONSTRAINT "workshop_invoices_workshop_estimate_id_workshop_estimates_id_fk" FOREIGN KEY ("workshop_estimate_id") REFERENCES "public"."workshop_estimates"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_payment_allocations" ADD CONSTRAINT "workshop_payment_allocations_workshop_receipt_id_workshop_receipts_id_fk" FOREIGN KEY ("workshop_receipt_id") REFERENCES "public"."workshop_receipts"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_payment_allocations" ADD CONSTRAINT "workshop_payment_allocations_workshop_invoice_id_workshop_invoices_id_fk" FOREIGN KEY ("workshop_invoice_id") REFERENCES "public"."workshop_invoices"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_receipts" ADD CONSTRAINT "workshop_receipts_workshop_invoice_id_workshop_invoices_id_fk" FOREIGN KEY ("workshop_invoice_id") REFERENCES "public"."workshop_invoices"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_customer_feedback" ADD CONSTRAINT "workshop_customer_feedback_workshop_delivery_id_workshop_deliveries_id_fk" FOREIGN KEY ("workshop_delivery_id") REFERENCES "public"."workshop_deliveries"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_customer_feedback" ADD CONSTRAINT "workshop_customer_feedback_job_card_id_job_cards_id_fk" FOREIGN KEY ("job_card_id") REFERENCES "public"."job_cards"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_deliveries" ADD CONSTRAINT "workshop_deliveries_job_card_id_job_cards_id_fk" FOREIGN KEY ("job_card_id") REFERENCES "public"."job_cards"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_deliveries" ADD CONSTRAINT "workshop_deliveries_workshop_invoice_id_workshop_invoices_id_fk" FOREIGN KEY ("workshop_invoice_id") REFERENCES "public"."workshop_invoices"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_delivery_checklists" ADD CONSTRAINT "workshop_delivery_checklists_workshop_delivery_id_workshop_deliveries_id_fk" FOREIGN KEY ("workshop_delivery_id") REFERENCES "public"."workshop_deliveries"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_delivery_documents" ADD CONSTRAINT "workshop_delivery_documents_workshop_delivery_id_workshop_deliveries_id_fk" FOREIGN KEY ("workshop_delivery_id") REFERENCES "public"."workshop_deliveries"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_delivery_gate_passes" ADD CONSTRAINT "workshop_delivery_gate_passes_workshop_delivery_id_workshop_deliveries_id_fk" FOREIGN KEY ("workshop_delivery_id") REFERENCES "public"."workshop_deliveries"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_delivery_gate_passes" ADD CONSTRAINT "workshop_delivery_gate_passes_job_card_id_job_cards_id_fk" FOREIGN KEY ("job_card_id") REFERENCES "public"."job_cards"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_psf_links" ADD CONSTRAINT "workshop_psf_links_workshop_delivery_id_workshop_deliveries_id_fk" FOREIGN KEY ("workshop_delivery_id") REFERENCES "public"."workshop_deliveries"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workshop_psf_links" ADD CONSTRAINT "workshop_psf_links_job_card_id_job_cards_id_fk" FOREIGN KEY ("job_card_id") REFERENCES "public"."job_cards"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "wrk_appt_bay_appt_idx" ON "appointment_bay_bookings" USING btree ("tenant_id","branch_id","service_appointment_id");--> statement-breakpoint
CREATE INDEX "wrk_appt_bay_time_idx" ON "appointment_bay_bookings" USING btree ("tenant_id","branch_id","bay_id","booked_start_at");--> statement-breakpoint
CREATE INDEX "wrk_appt_bay_slot_idx" ON "appointment_bay_bookings" USING btree ("tenant_id","branch_id","appointment_slot_id");--> statement-breakpoint
CREATE INDEX "wrk_appt_bay_status_idx" ON "appointment_bay_bookings" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_appt_bay_deleted_idx" ON "appointment_bay_bookings" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_appt_cancel_appt_idx" ON "appointment_cancellations" USING btree ("tenant_id","branch_id","service_appointment_id");--> statement-breakpoint
CREATE INDEX "wrk_appt_cancel_time_idx" ON "appointment_cancellations" USING btree ("tenant_id","branch_id","cancelled_at");--> statement-breakpoint
CREATE INDEX "wrk_appt_cancel_status_idx" ON "appointment_cancellations" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_appt_cancel_deleted_idx" ON "appointment_cancellations" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_appt_note_appt_idx" ON "appointment_concierge_notes" USING btree ("tenant_id","branch_id","service_appointment_id");--> statement-breakpoint
CREATE INDEX "wrk_appt_note_type_idx" ON "appointment_concierge_notes" USING btree ("tenant_id","branch_id","note_type");--> statement-breakpoint
CREATE INDEX "wrk_appt_note_status_idx" ON "appointment_concierge_notes" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_appt_note_deleted_idx" ON "appointment_concierge_notes" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_appt_contact_appt_idx" ON "appointment_customer_contacts" USING btree ("tenant_id","branch_id","service_appointment_id");--> statement-breakpoint
CREATE INDEX "wrk_appt_contact_time_idx" ON "appointment_customer_contacts" USING btree ("tenant_id","branch_id","contacted_at");--> statement-breakpoint
CREATE INDEX "wrk_appt_contact_status_idx" ON "appointment_customer_contacts" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_appt_contact_deleted_idx" ON "appointment_customer_contacts" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_appt_noshow_appt_idx" ON "appointment_no_shows" USING btree ("tenant_id","branch_id","service_appointment_id");--> statement-breakpoint
CREATE INDEX "wrk_appt_noshow_marked_idx" ON "appointment_no_shows" USING btree ("tenant_id","branch_id","marked_at");--> statement-breakpoint
CREATE INDEX "wrk_appt_noshow_status_idx" ON "appointment_no_shows" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_appt_noshow_deleted_idx" ON "appointment_no_shows" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_appt_pickdrop_appt_idx" ON "appointment_pickup_drop_requests" USING btree ("tenant_id","branch_id","service_appointment_id");--> statement-breakpoint
CREATE INDEX "wrk_appt_pickdrop_schedule_idx" ON "appointment_pickup_drop_requests" USING btree ("tenant_id","branch_id","scheduled_at");--> statement-breakpoint
CREATE INDEX "wrk_appt_pickdrop_driver_idx" ON "appointment_pickup_drop_requests" USING btree ("tenant_id","branch_id","driver_user_id");--> statement-breakpoint
CREATE INDEX "wrk_appt_pickdrop_status_idx" ON "appointment_pickup_drop_requests" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_appt_pickdrop_deleted_idx" ON "appointment_pickup_drop_requests" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_appt_rem_appt_idx" ON "appointment_reminders" USING btree ("tenant_id","branch_id","service_appointment_id");--> statement-breakpoint
CREATE INDEX "wrk_appt_rem_schedule_idx" ON "appointment_reminders" USING btree ("tenant_id","branch_id","scheduled_at");--> statement-breakpoint
CREATE INDEX "wrk_appt_rem_status_idx" ON "appointment_reminders" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_appt_rem_deleted_idx" ON "appointment_reminders" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_appt_slots_code_uq" ON "appointment_slots" USING btree ("tenant_id","branch_id","slot_code");--> statement-breakpoint
CREATE INDEX "wrk_appt_slots_tenant_idx" ON "appointment_slots" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "wrk_appt_slots_branch_idx" ON "appointment_slots" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "wrk_appt_slots_date_idx" ON "appointment_slots" USING btree ("tenant_id","branch_id","service_date");--> statement-breakpoint
CREATE INDEX "wrk_appt_slots_status_idx" ON "appointment_slots" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_appt_slots_deleted_idx" ON "appointment_slots" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_appt_wait_number_uq" ON "appointment_waitlist" USING btree ("tenant_id","branch_id","waitlist_number");--> statement-breakpoint
CREATE INDEX "wrk_appt_wait_request_idx" ON "appointment_waitlist" USING btree ("tenant_id","branch_id","requested_date_from");--> statement-breakpoint
CREATE INDEX "wrk_appt_wait_vehicle_idx" ON "appointment_waitlist" USING btree ("tenant_id","branch_id","registration_number");--> statement-breakpoint
CREATE INDEX "wrk_appt_wait_status_idx" ON "appointment_waitlist" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_appt_wait_deleted_idx" ON "appointment_waitlist" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_appt_number_uq" ON "service_appointments" USING btree ("tenant_id","branch_id","appointment_number");--> statement-breakpoint
CREATE INDEX "wrk_appt_tenant_idx" ON "service_appointments" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "wrk_appt_branch_idx" ON "service_appointments" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "wrk_appt_status_idx" ON "service_appointments" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_appt_schedule_idx" ON "service_appointments" USING btree ("tenant_id","branch_id","scheduled_start_at");--> statement-breakpoint
CREATE INDEX "wrk_appt_vehicle_idx" ON "service_appointments" USING btree ("tenant_id","branch_id","registration_number");--> statement-breakpoint
CREATE INDEX "wrk_appt_advisor_idx" ON "service_appointments" USING btree ("tenant_id","branch_id","service_advisor_id");--> statement-breakpoint
CREATE INDEX "wrk_appt_deleted_idx" ON "service_appointments" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_jc_adv_code_uq" ON "job_card_advisories" USING btree ("tenant_id","branch_id","job_card_id","advisory_code");--> statement-breakpoint
CREATE INDEX "wrk_jc_adv_job_idx" ON "job_card_advisories" USING btree ("tenant_id","branch_id","job_card_id");--> statement-breakpoint
CREATE INDEX "wrk_jc_adv_severity_idx" ON "job_card_advisories" USING btree ("tenant_id","branch_id","severity");--> statement-breakpoint
CREATE INDEX "wrk_jc_adv_status_idx" ON "job_card_advisories" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_jc_adv_deleted_idx" ON "job_card_advisories" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_jc_appr_no_uq" ON "job_card_approvals" USING btree ("tenant_id","branch_id","approval_number");--> statement-breakpoint
CREATE INDEX "wrk_jc_appr_job_idx" ON "job_card_approvals" USING btree ("tenant_id","branch_id","job_card_id");--> statement-breakpoint
CREATE INDEX "wrk_jc_appr_req_idx" ON "job_card_approvals" USING btree ("tenant_id","branch_id","requested_at");--> statement-breakpoint
CREATE INDEX "wrk_jc_appr_status_idx" ON "job_card_approvals" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_jc_appr_deleted_idx" ON "job_card_approvals" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_jc_campaign_uq" ON "job_card_campaigns" USING btree ("tenant_id","branch_id","job_card_id","campaign_code");--> statement-breakpoint
CREATE INDEX "wrk_jc_campaign_job_idx" ON "job_card_campaigns" USING btree ("tenant_id","branch_id","job_card_id");--> statement-breakpoint
CREATE INDEX "wrk_jc_campaign_code_idx" ON "job_card_campaigns" USING btree ("tenant_id","branch_id","campaign_code");--> statement-breakpoint
CREATE INDEX "wrk_jc_campaign_status_idx" ON "job_card_campaigns" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_jc_campaign_deleted_idx" ON "job_card_campaigns" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_jc_chk_item_uq" ON "job_card_checklist_items" USING btree ("tenant_id","branch_id","job_card_checklist_id","item_code");--> statement-breakpoint
CREATE INDEX "wrk_jc_chk_item_chk_idx" ON "job_card_checklist_items" USING btree ("tenant_id","branch_id","job_card_checklist_id");--> statement-breakpoint
CREATE INDEX "wrk_jc_chk_item_result_idx" ON "job_card_checklist_items" USING btree ("tenant_id","branch_id","result");--> statement-breakpoint
CREATE INDEX "wrk_jc_chk_item_status_idx" ON "job_card_checklist_items" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_jc_chk_item_deleted_idx" ON "job_card_checklist_items" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_jc_chk_code_uq" ON "job_card_checklists" USING btree ("tenant_id","branch_id","job_card_id","checklist_code");--> statement-breakpoint
CREATE INDEX "wrk_jc_chk_job_idx" ON "job_card_checklists" USING btree ("tenant_id","branch_id","job_card_id");--> statement-breakpoint
CREATE INDEX "wrk_jc_chk_type_idx" ON "job_card_checklists" USING btree ("tenant_id","branch_id","checklist_type");--> statement-breakpoint
CREATE INDEX "wrk_jc_chk_status_idx" ON "job_card_checklists" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_jc_chk_deleted_idx" ON "job_card_checklists" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_jc_comp_no_uq" ON "job_card_complaints" USING btree ("tenant_id","branch_id","job_card_id","complaint_number");--> statement-breakpoint
CREATE INDEX "wrk_jc_comp_job_idx" ON "job_card_complaints" USING btree ("tenant_id","branch_id","job_card_id");--> statement-breakpoint
CREATE INDEX "wrk_jc_comp_cat_idx" ON "job_card_complaints" USING btree ("tenant_id","branch_id","complaint_category");--> statement-breakpoint
CREATE INDEX "wrk_jc_comp_status_idx" ON "job_card_complaints" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_jc_comp_deleted_idx" ON "job_card_complaints" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_jc_auth_job_idx" ON "job_card_customer_authorizations" USING btree ("tenant_id","branch_id","job_card_id");--> statement-breakpoint
CREATE INDEX "wrk_jc_auth_time_idx" ON "job_card_customer_authorizations" USING btree ("tenant_id","branch_id","authorized_at");--> statement-breakpoint
CREATE INDEX "wrk_jc_auth_status_idx" ON "job_card_customer_authorizations" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_jc_auth_deleted_idx" ON "job_card_customer_authorizations" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_jc_doc_job_idx" ON "job_card_documents" USING btree ("tenant_id","branch_id","job_card_id");--> statement-breakpoint
CREATE INDEX "wrk_jc_doc_type_idx" ON "job_card_documents" USING btree ("tenant_id","branch_id","document_type");--> statement-breakpoint
CREATE INDEX "wrk_jc_doc_status_idx" ON "job_card_documents" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_jc_doc_deleted_idx" ON "job_card_documents" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_jc_hold_job_idx" ON "job_card_holds" USING btree ("tenant_id","branch_id","job_card_id");--> statement-breakpoint
CREATE INDEX "wrk_jc_hold_reason_idx" ON "job_card_holds" USING btree ("tenant_id","branch_id","hold_reason_code");--> statement-breakpoint
CREATE INDEX "wrk_jc_hold_status_idx" ON "job_card_holds" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_jc_hold_deleted_idx" ON "job_card_holds" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_jc_lines_no_uq" ON "job_card_lines" USING btree ("tenant_id","branch_id","job_card_id","line_number");--> statement-breakpoint
CREATE INDEX "wrk_jc_lines_job_idx" ON "job_card_lines" USING btree ("tenant_id","branch_id","job_card_id");--> statement-breakpoint
CREATE INDEX "wrk_jc_lines_tech_idx" ON "job_card_lines" USING btree ("tenant_id","branch_id","technician_id");--> statement-breakpoint
CREATE INDEX "wrk_jc_lines_type_idx" ON "job_card_lines" USING btree ("tenant_id","branch_id","line_type");--> statement-breakpoint
CREATE INDEX "wrk_jc_lines_status_idx" ON "job_card_lines" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_jc_lines_deleted_idx" ON "job_card_lines" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_jc_hist_job_idx" ON "job_card_status_history" USING btree ("tenant_id","branch_id","job_card_id");--> statement-breakpoint
CREATE INDEX "wrk_jc_hist_changed_idx" ON "job_card_status_history" USING btree ("tenant_id","branch_id","changed_at");--> statement-breakpoint
CREATE INDEX "wrk_jc_hist_status_idx" ON "job_card_status_history" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_jc_hist_deleted_idx" ON "job_card_status_history" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_jc_sublet_no_uq" ON "job_card_sublets" USING btree ("tenant_id","branch_id","sublet_number");--> statement-breakpoint
CREATE INDEX "wrk_jc_sublet_job_idx" ON "job_card_sublets" USING btree ("tenant_id","branch_id","job_card_id");--> statement-breakpoint
CREATE INDEX "wrk_jc_sublet_vendor_idx" ON "job_card_sublets" USING btree ("tenant_id","branch_id","vendor_id");--> statement-breakpoint
CREATE INDEX "wrk_jc_sublet_status_idx" ON "job_card_sublets" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_jc_sublet_deleted_idx" ON "job_card_sublets" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_jc_time_job_idx" ON "job_card_time_logs" USING btree ("tenant_id","branch_id","job_card_id");--> statement-breakpoint
CREATE INDEX "wrk_jc_time_line_idx" ON "job_card_time_logs" USING btree ("tenant_id","branch_id","job_card_line_id");--> statement-breakpoint
CREATE INDEX "wrk_jc_time_tech_idx" ON "job_card_time_logs" USING btree ("tenant_id","branch_id","technician_id","started_at");--> statement-breakpoint
CREATE INDEX "wrk_jc_time_status_idx" ON "job_card_time_logs" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_jc_time_deleted_idx" ON "job_card_time_logs" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_jc_read_job_idx" ON "job_card_vehicle_readings" USING btree ("tenant_id","branch_id","job_card_id");--> statement-breakpoint
CREATE INDEX "wrk_jc_read_type_idx" ON "job_card_vehicle_readings" USING btree ("tenant_id","branch_id","reading_type");--> statement-breakpoint
CREATE INDEX "wrk_jc_read_status_idx" ON "job_card_vehicle_readings" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_jc_read_deleted_idx" ON "job_card_vehicle_readings" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_jc_number_uq" ON "job_cards" USING btree ("tenant_id","branch_id","job_card_number");--> statement-breakpoint
CREATE INDEX "wrk_jc_appt_idx" ON "job_cards" USING btree ("tenant_id","branch_id","service_appointment_id");--> statement-breakpoint
CREATE INDEX "wrk_jc_vehicle_idx" ON "job_cards" USING btree ("tenant_id","branch_id","registration_number");--> statement-breakpoint
CREATE INDEX "wrk_jc_advisor_idx" ON "job_cards" USING btree ("tenant_id","branch_id","service_advisor_id");--> statement-breakpoint
CREATE INDEX "wrk_jc_tech_idx" ON "job_cards" USING btree ("tenant_id","branch_id","lead_technician_id");--> statement-breakpoint
CREATE INDEX "wrk_jc_status_idx" ON "job_cards" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_jc_promised_idx" ON "job_cards" USING btree ("tenant_id","branch_id","promised_ready_at");--> statement-breakpoint
CREATE INDEX "wrk_jc_deleted_idx" ON "job_cards" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_bay_assign_bay_date_idx" ON "bay_assignments" USING btree ("tenant_id","branch_id","bay_definition_id","assigned_date");--> statement-breakpoint
CREATE INDEX "wrk_bay_assign_tech_idx" ON "bay_assignments" USING btree ("tenant_id","branch_id","technician_profile_id");--> statement-breakpoint
CREATE INDEX "wrk_bay_assign_status_idx" ON "bay_assignments" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_bay_assign_deleted_idx" ON "bay_assignments" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_bay_code_uq" ON "bay_definitions" USING btree ("tenant_id","branch_id","bay_code");--> statement-breakpoint
CREATE INDEX "wrk_bay_type_idx" ON "bay_definitions" USING btree ("tenant_id","branch_id","bay_type");--> statement-breakpoint
CREATE INDEX "wrk_bay_service_idx" ON "bay_definitions" USING btree ("tenant_id","branch_id","service_line");--> statement-breakpoint
CREATE INDEX "wrk_bay_status_idx" ON "bay_definitions" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_bay_deleted_idx" ON "bay_definitions" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_bay_block_bay_idx" ON "bay_maintenance_blocks" USING btree ("tenant_id","branch_id","bay_definition_id");--> statement-breakpoint
CREATE INDEX "wrk_bay_block_window_idx" ON "bay_maintenance_blocks" USING btree ("tenant_id","branch_id","starts_at","ends_at");--> statement-breakpoint
CREATE INDEX "wrk_bay_block_status_idx" ON "bay_maintenance_blocks" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_bay_block_deleted_idx" ON "bay_maintenance_blocks" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_lab_ops_code_uq" ON "labour_operations" USING btree ("tenant_id","branch_id","operation_code");--> statement-breakpoint
CREATE INDEX "wrk_lab_ops_cat_idx" ON "labour_operations" USING btree ("tenant_id","branch_id","operation_category");--> statement-breakpoint
CREATE INDEX "wrk_lab_ops_service_idx" ON "labour_operations" USING btree ("tenant_id","branch_id","service_type");--> statement-breakpoint
CREATE INDEX "wrk_lab_ops_status_idx" ON "labour_operations" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_lab_ops_deleted_idx" ON "labour_operations" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_lab_rate_item_uq" ON "labour_rate_card_items" USING btree ("tenant_id","branch_id","labour_rate_card_id","labour_operation_id");--> statement-breakpoint
CREATE INDEX "wrk_lab_rate_item_card_idx" ON "labour_rate_card_items" USING btree ("tenant_id","branch_id","labour_rate_card_id");--> statement-breakpoint
CREATE INDEX "wrk_lab_rate_item_op_idx" ON "labour_rate_card_items" USING btree ("tenant_id","branch_id","labour_operation_id");--> statement-breakpoint
CREATE INDEX "wrk_lab_rate_item_status_idx" ON "labour_rate_card_items" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_lab_rate_item_deleted_idx" ON "labour_rate_card_items" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_lab_rate_code_uq" ON "labour_rate_cards" USING btree ("tenant_id","branch_id","rate_card_code");--> statement-breakpoint
CREATE INDEX "wrk_lab_rate_eff_idx" ON "labour_rate_cards" USING btree ("tenant_id","branch_id","effective_from","effective_to");--> statement-breakpoint
CREATE INDEX "wrk_lab_rate_default_idx" ON "labour_rate_cards" USING btree ("tenant_id","branch_id","is_default");--> statement-breakpoint
CREATE INDEX "wrk_lab_rate_status_idx" ON "labour_rate_cards" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_lab_rate_deleted_idx" ON "labour_rate_cards" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_tech_att_uq" ON "technician_attendance" USING btree ("tenant_id","branch_id","technician_profile_id","attendance_date");--> statement-breakpoint
CREATE INDEX "wrk_tech_att_tech_idx" ON "technician_attendance" USING btree ("tenant_id","branch_id","technician_profile_id");--> statement-breakpoint
CREATE INDEX "wrk_tech_att_date_idx" ON "technician_attendance" USING btree ("tenant_id","branch_id","attendance_date");--> statement-breakpoint
CREATE INDEX "wrk_tech_att_status_idx" ON "technician_attendance" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_tech_att_deleted_idx" ON "technician_attendance" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_tech_profile_user_uq" ON "technician_profiles" USING btree ("tenant_id","branch_id","user_id");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_tech_profile_emp_uq" ON "technician_profiles" USING btree ("tenant_id","branch_id","employee_code");--> statement-breakpoint
CREATE INDEX "wrk_tech_profile_grade_idx" ON "technician_profiles" USING btree ("tenant_id","branch_id","technician_grade");--> statement-breakpoint
CREATE INDEX "wrk_tech_profile_status_idx" ON "technician_profiles" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_tech_profile_deleted_idx" ON "technician_profiles" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_tech_shift_uq" ON "technician_shifts" USING btree ("tenant_id","branch_id","technician_profile_id","shift_date","shift_code");--> statement-breakpoint
CREATE INDEX "wrk_tech_shift_tech_idx" ON "technician_shifts" USING btree ("tenant_id","branch_id","technician_profile_id");--> statement-breakpoint
CREATE INDEX "wrk_tech_shift_date_idx" ON "technician_shifts" USING btree ("tenant_id","branch_id","shift_date");--> statement-breakpoint
CREATE INDEX "wrk_tech_shift_status_idx" ON "technician_shifts" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_tech_shift_deleted_idx" ON "technician_shifts" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_tech_skill_matrix_uq" ON "technician_skill_matrix" USING btree ("tenant_id","branch_id","technician_profile_id","technician_skill_id");--> statement-breakpoint
CREATE INDEX "wrk_tech_skill_matrix_tech_idx" ON "technician_skill_matrix" USING btree ("tenant_id","branch_id","technician_profile_id");--> statement-breakpoint
CREATE INDEX "wrk_tech_skill_matrix_skill_idx" ON "technician_skill_matrix" USING btree ("tenant_id","branch_id","technician_skill_id");--> statement-breakpoint
CREATE INDEX "wrk_tech_skill_matrix_status_idx" ON "technician_skill_matrix" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_tech_skill_matrix_deleted_idx" ON "technician_skill_matrix" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_tech_skill_code_uq" ON "technician_skills" USING btree ("tenant_id","branch_id","skill_code");--> statement-breakpoint
CREATE INDEX "wrk_tech_skill_cat_idx" ON "technician_skills" USING btree ("tenant_id","branch_id","skill_category");--> statement-breakpoint
CREATE INDEX "wrk_tech_skill_status_idx" ON "technician_skills" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_tech_skill_deleted_idx" ON "technician_skills" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_part_bin_code_uq" ON "workshop_parts_bin_locations" USING btree ("tenant_id","branch_id","bin_code");--> statement-breakpoint
CREATE INDEX "wrk_part_bin_store_idx" ON "workshop_parts_bin_locations" USING btree ("tenant_id","branch_id","store_code");--> statement-breakpoint
CREATE INDEX "wrk_part_bin_status_idx" ON "workshop_parts_bin_locations" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_part_bin_deleted_idx" ON "workshop_parts_bin_locations" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_part_catalog_no_uq" ON "workshop_parts_catalog" USING btree ("tenant_id","branch_id","part_number");--> statement-breakpoint
CREATE INDEX "wrk_part_catalog_cat_idx" ON "workshop_parts_catalog" USING btree ("tenant_id","branch_id","part_category");--> statement-breakpoint
CREATE INDEX "wrk_part_catalog_oem_idx" ON "workshop_parts_catalog" USING btree ("tenant_id","branch_id","oem_part_number");--> statement-breakpoint
CREATE INDEX "wrk_part_catalog_status_idx" ON "workshop_parts_catalog" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_part_catalog_deleted_idx" ON "workshop_parts_catalog" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_part_count_no_uq" ON "workshop_parts_cycle_counts" USING btree ("tenant_id","branch_id","count_number");--> statement-breakpoint
CREATE INDEX "wrk_part_count_part_idx" ON "workshop_parts_cycle_counts" USING btree ("tenant_id","branch_id","workshop_part_id");--> statement-breakpoint
CREATE INDEX "wrk_part_count_bin_idx" ON "workshop_parts_cycle_counts" USING btree ("tenant_id","branch_id","bin_location_id");--> statement-breakpoint
CREATE INDEX "wrk_part_count_status_idx" ON "workshop_parts_cycle_counts" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_part_count_deleted_idx" ON "workshop_parts_cycle_counts" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_part_issue_no_uq" ON "workshop_parts_issues" USING btree ("tenant_id","branch_id","issue_number");--> statement-breakpoint
CREATE INDEX "wrk_part_issue_job_idx" ON "workshop_parts_issues" USING btree ("tenant_id","branch_id","job_card_id");--> statement-breakpoint
CREATE INDEX "wrk_part_issue_part_idx" ON "workshop_parts_issues" USING btree ("tenant_id","branch_id","workshop_part_id");--> statement-breakpoint
CREATE INDEX "wrk_part_issue_tech_idx" ON "workshop_parts_issues" USING btree ("tenant_id","branch_id","issued_to_technician_id");--> statement-breakpoint
CREATE INDEX "wrk_part_issue_status_idx" ON "workshop_parts_issues" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_part_issue_deleted_idx" ON "workshop_parts_issues" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_part_order_line_uq" ON "workshop_parts_order_lines" USING btree ("tenant_id","branch_id","parts_order_id","line_number");--> statement-breakpoint
CREATE INDEX "wrk_part_order_line_order_idx" ON "workshop_parts_order_lines" USING btree ("tenant_id","branch_id","parts_order_id");--> statement-breakpoint
CREATE INDEX "wrk_part_order_line_part_idx" ON "workshop_parts_order_lines" USING btree ("tenant_id","branch_id","workshop_part_id");--> statement-breakpoint
CREATE INDEX "wrk_part_order_line_status_idx" ON "workshop_parts_order_lines" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_part_order_line_deleted_idx" ON "workshop_parts_order_lines" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_part_order_no_uq" ON "workshop_parts_orders" USING btree ("tenant_id","branch_id","order_number");--> statement-breakpoint
CREATE INDEX "wrk_part_order_supplier_idx" ON "workshop_parts_orders" USING btree ("tenant_id","branch_id","supplier_id");--> statement-breakpoint
CREATE INDEX "wrk_part_order_expected_idx" ON "workshop_parts_orders" USING btree ("tenant_id","branch_id","expected_receipt_date");--> statement-breakpoint
CREATE INDEX "wrk_part_order_status_idx" ON "workshop_parts_orders" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_part_order_deleted_idx" ON "workshop_parts_orders" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_part_price_part_idx" ON "workshop_parts_price_history" USING btree ("tenant_id","branch_id","workshop_part_id");--> statement-breakpoint
CREATE INDEX "wrk_part_price_eff_idx" ON "workshop_parts_price_history" USING btree ("tenant_id","branch_id","effective_from");--> statement-breakpoint
CREATE INDEX "wrk_part_price_status_idx" ON "workshop_parts_price_history" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_part_price_deleted_idx" ON "workshop_parts_price_history" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_part_res_no_uq" ON "workshop_parts_reservations" USING btree ("tenant_id","branch_id","reservation_number");--> statement-breakpoint
CREATE INDEX "wrk_part_res_job_idx" ON "workshop_parts_reservations" USING btree ("tenant_id","branch_id","job_card_id");--> statement-breakpoint
CREATE INDEX "wrk_part_res_part_idx" ON "workshop_parts_reservations" USING btree ("tenant_id","branch_id","workshop_part_id");--> statement-breakpoint
CREATE INDEX "wrk_part_res_status_idx" ON "workshop_parts_reservations" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_part_res_deleted_idx" ON "workshop_parts_reservations" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_part_return_no_uq" ON "workshop_parts_returns" USING btree ("tenant_id","branch_id","return_number");--> statement-breakpoint
CREATE INDEX "wrk_part_return_issue_idx" ON "workshop_parts_returns" USING btree ("tenant_id","branch_id","parts_issue_id");--> statement-breakpoint
CREATE INDEX "wrk_part_return_job_idx" ON "workshop_parts_returns" USING btree ("tenant_id","branch_id","job_card_id");--> statement-breakpoint
CREATE INDEX "wrk_part_return_status_idx" ON "workshop_parts_returns" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_part_return_deleted_idx" ON "workshop_parts_returns" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_part_stock_uq" ON "workshop_parts_stock" USING btree ("tenant_id","branch_id","workshop_part_id","bin_location_id","batch_number");--> statement-breakpoint
CREATE INDEX "wrk_part_stock_part_idx" ON "workshop_parts_stock" USING btree ("tenant_id","branch_id","workshop_part_id");--> statement-breakpoint
CREATE INDEX "wrk_part_stock_bin_idx" ON "workshop_parts_stock" USING btree ("tenant_id","branch_id","bin_location_id");--> statement-breakpoint
CREATE INDEX "wrk_part_stock_status_idx" ON "workshop_parts_stock" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_part_stock_deleted_idx" ON "workshop_parts_stock" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_amc_visit_no_uq" ON "amc_contract_visits" USING btree ("tenant_id","branch_id","amc_contract_id","visit_number");--> statement-breakpoint
CREATE INDEX "wrk_amc_visit_contract_idx" ON "amc_contract_visits" USING btree ("tenant_id","branch_id","amc_contract_id");--> statement-breakpoint
CREATE INDEX "wrk_amc_visit_job_idx" ON "amc_contract_visits" USING btree ("tenant_id","branch_id","job_card_id");--> statement-breakpoint
CREATE INDEX "wrk_amc_visit_status_idx" ON "amc_contract_visits" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_amc_visit_deleted_idx" ON "amc_contract_visits" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_amc_contract_no_uq" ON "amc_contracts" USING btree ("tenant_id","branch_id","contract_number");--> statement-breakpoint
CREATE INDEX "wrk_amc_contract_pkg_idx" ON "amc_contracts" USING btree ("tenant_id","branch_id","amc_package_id");--> statement-breakpoint
CREATE INDEX "wrk_amc_contract_vehicle_idx" ON "amc_contracts" USING btree ("tenant_id","branch_id","registration_number");--> statement-breakpoint
CREATE INDEX "wrk_amc_contract_expiry_idx" ON "amc_contracts" USING btree ("tenant_id","branch_id","expires_on");--> statement-breakpoint
CREATE INDEX "wrk_amc_contract_status_idx" ON "amc_contracts" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_amc_contract_deleted_idx" ON "amc_contracts" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_amc_pkg_code_uq" ON "amc_packages" USING btree ("tenant_id","branch_id","package_code");--> statement-breakpoint
CREATE INDEX "wrk_amc_pkg_type_idx" ON "amc_packages" USING btree ("tenant_id","branch_id","package_type");--> statement-breakpoint
CREATE INDEX "wrk_amc_pkg_eff_idx" ON "amc_packages" USING btree ("tenant_id","branch_id","effective_from");--> statement-breakpoint
CREATE INDEX "wrk_amc_pkg_status_idx" ON "amc_packages" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_amc_pkg_deleted_idx" ON "amc_packages" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_amc_renew_no_uq" ON "amc_renewals" USING btree ("tenant_id","branch_id","renewal_number");--> statement-breakpoint
CREATE INDEX "wrk_amc_renew_contract_idx" ON "amc_renewals" USING btree ("tenant_id","branch_id","amc_contract_id");--> statement-breakpoint
CREATE INDEX "wrk_amc_renew_due_idx" ON "amc_renewals" USING btree ("tenant_id","branch_id","due_date");--> statement-breakpoint
CREATE INDEX "wrk_amc_renew_status_idx" ON "amc_renewals" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_amc_renew_deleted_idx" ON "amc_renewals" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_amc_ent_code_uq" ON "amc_service_entitlements" USING btree ("tenant_id","branch_id","amc_package_id","entitlement_code");--> statement-breakpoint
CREATE INDEX "wrk_amc_ent_pkg_idx" ON "amc_service_entitlements" USING btree ("tenant_id","branch_id","amc_package_id");--> statement-breakpoint
CREATE INDEX "wrk_amc_ent_type_idx" ON "amc_service_entitlements" USING btree ("tenant_id","branch_id","entitlement_type");--> statement-breakpoint
CREATE INDEX "wrk_amc_ent_status_idx" ON "amc_service_entitlements" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_amc_ent_deleted_idx" ON "amc_service_entitlements" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_warr_appr_claim_idx" ON "warranty_approvals" USING btree ("tenant_id","branch_id","warranty_claim_id");--> statement-breakpoint
CREATE INDEX "wrk_warr_appr_stage_idx" ON "warranty_approvals" USING btree ("tenant_id","branch_id","approval_stage");--> statement-breakpoint
CREATE INDEX "wrk_warr_appr_status_idx" ON "warranty_approvals" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_warr_appr_deleted_idx" ON "warranty_approvals" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_warr_doc_claim_idx" ON "warranty_claim_documents" USING btree ("tenant_id","branch_id","warranty_claim_id");--> statement-breakpoint
CREATE INDEX "wrk_warr_doc_type_idx" ON "warranty_claim_documents" USING btree ("tenant_id","branch_id","document_type");--> statement-breakpoint
CREATE INDEX "wrk_warr_doc_status_idx" ON "warranty_claim_documents" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_warr_doc_deleted_idx" ON "warranty_claim_documents" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_warr_line_no_uq" ON "warranty_claim_lines" USING btree ("tenant_id","branch_id","warranty_claim_id","line_number");--> statement-breakpoint
CREATE INDEX "wrk_warr_line_claim_idx" ON "warranty_claim_lines" USING btree ("tenant_id","branch_id","warranty_claim_id");--> statement-breakpoint
CREATE INDEX "wrk_warr_line_part_idx" ON "warranty_claim_lines" USING btree ("tenant_id","branch_id","workshop_part_id");--> statement-breakpoint
CREATE INDEX "wrk_warr_line_status_idx" ON "warranty_claim_lines" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_warr_line_deleted_idx" ON "warranty_claim_lines" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_warr_hist_claim_idx" ON "warranty_claim_status_history" USING btree ("tenant_id","branch_id","warranty_claim_id");--> statement-breakpoint
CREATE INDEX "wrk_warr_hist_changed_idx" ON "warranty_claim_status_history" USING btree ("tenant_id","branch_id","changed_at");--> statement-breakpoint
CREATE INDEX "wrk_warr_hist_status_idx" ON "warranty_claim_status_history" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_warr_hist_deleted_idx" ON "warranty_claim_status_history" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_warr_claim_no_uq" ON "warranty_claims" USING btree ("tenant_id","branch_id","claim_number");--> statement-breakpoint
CREATE INDEX "wrk_warr_claim_job_idx" ON "warranty_claims" USING btree ("tenant_id","branch_id","job_card_id");--> statement-breakpoint
CREATE INDEX "wrk_warr_claim_vehicle_idx" ON "warranty_claims" USING btree ("tenant_id","branch_id","registration_number");--> statement-breakpoint
CREATE INDEX "wrk_warr_claim_oem_idx" ON "warranty_claims" USING btree ("tenant_id","branch_id","oem_claim_reference");--> statement-breakpoint
CREATE INDEX "wrk_warr_claim_status_idx" ON "warranty_claims" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_warr_claim_deleted_idx" ON "warranty_claims" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_warr_recovery_claim_idx" ON "warranty_parts_recovery" USING btree ("tenant_id","branch_id","warranty_claim_id");--> statement-breakpoint
CREATE INDEX "wrk_warr_recovery_part_idx" ON "warranty_parts_recovery" USING btree ("tenant_id","branch_id","workshop_part_id");--> statement-breakpoint
CREATE INDEX "wrk_warr_recovery_status_idx" ON "warranty_parts_recovery" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_warr_recovery_deleted_idx" ON "warranty_parts_recovery" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_final_insp_no_uq" ON "final_inspections" USING btree ("tenant_id","branch_id","final_inspection_number");--> statement-breakpoint
CREATE INDEX "wrk_final_insp_job_idx" ON "final_inspections" USING btree ("tenant_id","branch_id","job_card_id");--> statement-breakpoint
CREATE INDEX "wrk_final_insp_user_idx" ON "final_inspections" USING btree ("tenant_id","branch_id","final_inspector_id");--> statement-breakpoint
CREATE INDEX "wrk_final_insp_status_idx" ON "final_inspections" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_final_insp_deleted_idx" ON "final_inspections" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_qc_defect_no_uq" ON "quality_defects" USING btree ("tenant_id","branch_id","defect_number");--> statement-breakpoint
CREATE INDEX "wrk_qc_defect_job_idx" ON "quality_defects" USING btree ("tenant_id","branch_id","job_card_id");--> statement-breakpoint
CREATE INDEX "wrk_qc_defect_insp_idx" ON "quality_defects" USING btree ("tenant_id","branch_id","quality_inspection_id");--> statement-breakpoint
CREATE INDEX "wrk_qc_defect_sev_idx" ON "quality_defects" USING btree ("tenant_id","branch_id","severity");--> statement-breakpoint
CREATE INDEX "wrk_qc_defect_status_idx" ON "quality_defects" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_qc_defect_deleted_idx" ON "quality_defects" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_qc_insp_item_uq" ON "quality_inspection_items" USING btree ("tenant_id","branch_id","quality_inspection_id","item_code");--> statement-breakpoint
CREATE INDEX "wrk_qc_insp_item_insp_idx" ON "quality_inspection_items" USING btree ("tenant_id","branch_id","quality_inspection_id");--> statement-breakpoint
CREATE INDEX "wrk_qc_insp_item_result_idx" ON "quality_inspection_items" USING btree ("tenant_id","branch_id","result");--> statement-breakpoint
CREATE INDEX "wrk_qc_insp_item_status_idx" ON "quality_inspection_items" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_qc_insp_item_deleted_idx" ON "quality_inspection_items" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_qc_tpl_item_uq" ON "quality_inspection_template_items" USING btree ("tenant_id","branch_id","quality_inspection_template_id","item_code");--> statement-breakpoint
CREATE INDEX "wrk_qc_tpl_item_tpl_idx" ON "quality_inspection_template_items" USING btree ("tenant_id","branch_id","quality_inspection_template_id");--> statement-breakpoint
CREATE INDEX "wrk_qc_tpl_item_cat_idx" ON "quality_inspection_template_items" USING btree ("tenant_id","branch_id","item_category");--> statement-breakpoint
CREATE INDEX "wrk_qc_tpl_item_status_idx" ON "quality_inspection_template_items" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_qc_tpl_item_deleted_idx" ON "quality_inspection_template_items" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_qc_tpl_code_uq" ON "quality_inspection_templates" USING btree ("tenant_id","branch_id","template_code","version_number");--> statement-breakpoint
CREATE INDEX "wrk_qc_tpl_type_idx" ON "quality_inspection_templates" USING btree ("tenant_id","branch_id","template_type");--> statement-breakpoint
CREATE INDEX "wrk_qc_tpl_status_idx" ON "quality_inspection_templates" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_qc_tpl_deleted_idx" ON "quality_inspection_templates" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_qc_insp_no_uq" ON "quality_inspections" USING btree ("tenant_id","branch_id","inspection_number");--> statement-breakpoint
CREATE INDEX "wrk_qc_insp_job_idx" ON "quality_inspections" USING btree ("tenant_id","branch_id","job_card_id");--> statement-breakpoint
CREATE INDEX "wrk_qc_insp_user_idx" ON "quality_inspections" USING btree ("tenant_id","branch_id","inspector_user_id");--> statement-breakpoint
CREATE INDEX "wrk_qc_insp_status_idx" ON "quality_inspections" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_qc_insp_deleted_idx" ON "quality_inspections" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_qc_rework_no_uq" ON "quality_rework_orders" USING btree ("tenant_id","branch_id","rework_number");--> statement-breakpoint
CREATE INDEX "wrk_qc_rework_defect_idx" ON "quality_rework_orders" USING btree ("tenant_id","branch_id","quality_defect_id");--> statement-breakpoint
CREATE INDEX "wrk_qc_rework_job_idx" ON "quality_rework_orders" USING btree ("tenant_id","branch_id","job_card_id");--> statement-breakpoint
CREATE INDEX "wrk_qc_rework_status_idx" ON "quality_rework_orders" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_qc_rework_deleted_idx" ON "quality_rework_orders" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_road_test_no_uq" ON "road_tests" USING btree ("tenant_id","branch_id","road_test_number");--> statement-breakpoint
CREATE INDEX "wrk_road_test_job_idx" ON "road_tests" USING btree ("tenant_id","branch_id","job_card_id");--> statement-breakpoint
CREATE INDEX "wrk_road_test_driver_idx" ON "road_tests" USING btree ("tenant_id","branch_id","driver_user_id");--> statement-breakpoint
CREATE INDEX "wrk_road_test_status_idx" ON "road_tests" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_road_test_deleted_idx" ON "road_tests" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_wash_no_uq" ON "vehicle_wash_orders" USING btree ("tenant_id","branch_id","wash_order_number");--> statement-breakpoint
CREATE INDEX "wrk_wash_job_idx" ON "vehicle_wash_orders" USING btree ("tenant_id","branch_id","job_card_id");--> statement-breakpoint
CREATE INDEX "wrk_wash_assigned_idx" ON "vehicle_wash_orders" USING btree ("tenant_id","branch_id","assigned_to");--> statement-breakpoint
CREATE INDEX "wrk_wash_status_idx" ON "vehicle_wash_orders" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_wash_deleted_idx" ON "vehicle_wash_orders" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_credit_no_uq" ON "workshop_credit_notes" USING btree ("tenant_id","branch_id","credit_note_number");--> statement-breakpoint
CREATE INDEX "wrk_credit_inv_idx" ON "workshop_credit_notes" USING btree ("tenant_id","branch_id","workshop_invoice_id");--> statement-breakpoint
CREATE INDEX "wrk_credit_date_idx" ON "workshop_credit_notes" USING btree ("tenant_id","branch_id","credit_note_date");--> statement-breakpoint
CREATE INDEX "wrk_credit_status_idx" ON "workshop_credit_notes" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_credit_deleted_idx" ON "workshop_credit_notes" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_disc_no_uq" ON "workshop_discounts" USING btree ("tenant_id","branch_id","discount_number");--> statement-breakpoint
CREATE INDEX "wrk_disc_job_idx" ON "workshop_discounts" USING btree ("tenant_id","branch_id","job_card_id");--> statement-breakpoint
CREATE INDEX "wrk_disc_inv_idx" ON "workshop_discounts" USING btree ("tenant_id","branch_id","workshop_invoice_id");--> statement-breakpoint
CREATE INDEX "wrk_disc_status_idx" ON "workshop_discounts" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_disc_deleted_idx" ON "workshop_discounts" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_est_line_no_uq" ON "workshop_estimate_lines" USING btree ("tenant_id","branch_id","workshop_estimate_id","line_number");--> statement-breakpoint
CREATE INDEX "wrk_est_line_est_idx" ON "workshop_estimate_lines" USING btree ("tenant_id","branch_id","workshop_estimate_id");--> statement-breakpoint
CREATE INDEX "wrk_est_line_jobline_idx" ON "workshop_estimate_lines" USING btree ("tenant_id","branch_id","job_card_line_id");--> statement-breakpoint
CREATE INDEX "wrk_est_line_status_idx" ON "workshop_estimate_lines" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_est_line_deleted_idx" ON "workshop_estimate_lines" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_est_no_uq" ON "workshop_estimates" USING btree ("tenant_id","branch_id","estimate_number");--> statement-breakpoint
CREATE INDEX "wrk_est_job_idx" ON "workshop_estimates" USING btree ("tenant_id","branch_id","job_card_id");--> statement-breakpoint
CREATE INDEX "wrk_est_prepared_idx" ON "workshop_estimates" USING btree ("tenant_id","branch_id","prepared_at");--> statement-breakpoint
CREATE INDEX "wrk_est_status_idx" ON "workshop_estimates" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_est_deleted_idx" ON "workshop_estimates" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_inv_line_no_uq" ON "workshop_invoice_lines" USING btree ("tenant_id","branch_id","workshop_invoice_id","line_number");--> statement-breakpoint
CREATE INDEX "wrk_inv_line_inv_idx" ON "workshop_invoice_lines" USING btree ("tenant_id","branch_id","workshop_invoice_id");--> statement-breakpoint
CREATE INDEX "wrk_inv_line_jobline_idx" ON "workshop_invoice_lines" USING btree ("tenant_id","branch_id","job_card_line_id");--> statement-breakpoint
CREATE INDEX "wrk_inv_line_status_idx" ON "workshop_invoice_lines" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_inv_line_deleted_idx" ON "workshop_invoice_lines" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_inv_tax_inv_idx" ON "workshop_invoice_tax_lines" USING btree ("tenant_id","branch_id","workshop_invoice_id");--> statement-breakpoint
CREATE INDEX "wrk_inv_tax_line_idx" ON "workshop_invoice_tax_lines" USING btree ("tenant_id","branch_id","workshop_invoice_line_id");--> statement-breakpoint
CREATE INDEX "wrk_inv_tax_type_idx" ON "workshop_invoice_tax_lines" USING btree ("tenant_id","branch_id","tax_type");--> statement-breakpoint
CREATE INDEX "wrk_inv_tax_status_idx" ON "workshop_invoice_tax_lines" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_inv_tax_deleted_idx" ON "workshop_invoice_tax_lines" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_inv_no_uq" ON "workshop_invoices" USING btree ("tenant_id","branch_id","invoice_number");--> statement-breakpoint
CREATE INDEX "wrk_inv_job_idx" ON "workshop_invoices" USING btree ("tenant_id","branch_id","job_card_id");--> statement-breakpoint
CREATE INDEX "wrk_inv_date_idx" ON "workshop_invoices" USING btree ("tenant_id","branch_id","invoice_date");--> statement-breakpoint
CREATE INDEX "wrk_inv_status_idx" ON "workshop_invoices" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_inv_deleted_idx" ON "workshop_invoices" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_pay_alloc_receipt_idx" ON "workshop_payment_allocations" USING btree ("tenant_id","branch_id","workshop_receipt_id");--> statement-breakpoint
CREATE INDEX "wrk_pay_alloc_invoice_idx" ON "workshop_payment_allocations" USING btree ("tenant_id","branch_id","workshop_invoice_id");--> statement-breakpoint
CREATE INDEX "wrk_pay_alloc_status_idx" ON "workshop_payment_allocations" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_pay_alloc_deleted_idx" ON "workshop_payment_allocations" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_receipt_no_uq" ON "workshop_receipts" USING btree ("tenant_id","branch_id","receipt_number");--> statement-breakpoint
CREATE INDEX "wrk_receipt_inv_idx" ON "workshop_receipts" USING btree ("tenant_id","branch_id","workshop_invoice_id");--> statement-breakpoint
CREATE INDEX "wrk_receipt_date_idx" ON "workshop_receipts" USING btree ("tenant_id","branch_id","receipt_date");--> statement-breakpoint
CREATE INDEX "wrk_receipt_status_idx" ON "workshop_receipts" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_receipt_deleted_idx" ON "workshop_receipts" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_tax_cfg_code_uq" ON "workshop_tax_configurations" USING btree ("tenant_id","branch_id","tax_config_code");--> statement-breakpoint
CREATE INDEX "wrk_tax_cfg_hsn_idx" ON "workshop_tax_configurations" USING btree ("tenant_id","branch_id","hsn_sac_code");--> statement-breakpoint
CREATE INDEX "wrk_tax_cfg_eff_idx" ON "workshop_tax_configurations" USING btree ("tenant_id","branch_id","effective_from");--> statement-breakpoint
CREATE INDEX "wrk_tax_cfg_status_idx" ON "workshop_tax_configurations" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_tax_cfg_deleted_idx" ON "workshop_tax_configurations" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_feedback_no_uq" ON "workshop_customer_feedback" USING btree ("tenant_id","branch_id","feedback_number");--> statement-breakpoint
CREATE INDEX "wrk_feedback_delivery_idx" ON "workshop_customer_feedback" USING btree ("tenant_id","branch_id","workshop_delivery_id");--> statement-breakpoint
CREATE INDEX "wrk_feedback_job_idx" ON "workshop_customer_feedback" USING btree ("tenant_id","branch_id","job_card_id");--> statement-breakpoint
CREATE INDEX "wrk_feedback_status_idx" ON "workshop_customer_feedback" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_feedback_deleted_idx" ON "workshop_customer_feedback" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_delivery_no_uq" ON "workshop_deliveries" USING btree ("tenant_id","branch_id","delivery_number");--> statement-breakpoint
CREATE INDEX "wrk_delivery_job_idx" ON "workshop_deliveries" USING btree ("tenant_id","branch_id","job_card_id");--> statement-breakpoint
CREATE INDEX "wrk_delivery_inv_idx" ON "workshop_deliveries" USING btree ("tenant_id","branch_id","workshop_invoice_id");--> statement-breakpoint
CREATE INDEX "wrk_delivery_time_idx" ON "workshop_deliveries" USING btree ("tenant_id","branch_id","delivered_at");--> statement-breakpoint
CREATE INDEX "wrk_delivery_status_idx" ON "workshop_deliveries" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_delivery_deleted_idx" ON "workshop_deliveries" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_delivery_chk_item_uq" ON "workshop_delivery_checklists" USING btree ("tenant_id","branch_id","workshop_delivery_id","item_code");--> statement-breakpoint
CREATE INDEX "wrk_delivery_chk_delivery_idx" ON "workshop_delivery_checklists" USING btree ("tenant_id","branch_id","workshop_delivery_id");--> statement-breakpoint
CREATE INDEX "wrk_delivery_chk_cat_idx" ON "workshop_delivery_checklists" USING btree ("tenant_id","branch_id","item_category");--> statement-breakpoint
CREATE INDEX "wrk_delivery_chk_status_idx" ON "workshop_delivery_checklists" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_delivery_chk_deleted_idx" ON "workshop_delivery_checklists" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_delivery_doc_delivery_idx" ON "workshop_delivery_documents" USING btree ("tenant_id","branch_id","workshop_delivery_id");--> statement-breakpoint
CREATE INDEX "wrk_delivery_doc_type_idx" ON "workshop_delivery_documents" USING btree ("tenant_id","branch_id","document_type");--> statement-breakpoint
CREATE INDEX "wrk_delivery_doc_status_idx" ON "workshop_delivery_documents" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_delivery_doc_deleted_idx" ON "workshop_delivery_documents" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "wrk_delivery_gate_no_uq" ON "workshop_delivery_gate_passes" USING btree ("tenant_id","branch_id","gate_pass_number");--> statement-breakpoint
CREATE INDEX "wrk_delivery_gate_delivery_idx" ON "workshop_delivery_gate_passes" USING btree ("tenant_id","branch_id","workshop_delivery_id");--> statement-breakpoint
CREATE INDEX "wrk_delivery_gate_job_idx" ON "workshop_delivery_gate_passes" USING btree ("tenant_id","branch_id","job_card_id");--> statement-breakpoint
CREATE INDEX "wrk_delivery_gate_status_idx" ON "workshop_delivery_gate_passes" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_delivery_gate_deleted_idx" ON "workshop_delivery_gate_passes" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_psf_delivery_idx" ON "workshop_psf_links" USING btree ("tenant_id","branch_id","workshop_delivery_id");--> statement-breakpoint
CREATE INDEX "wrk_psf_job_idx" ON "workshop_psf_links" USING btree ("tenant_id","branch_id","job_card_id");--> statement-breakpoint
CREATE INDEX "wrk_psf_schedule_idx" ON "workshop_psf_links" USING btree ("tenant_id","branch_id","scheduled_at");--> statement-breakpoint
CREATE INDEX "wrk_psf_status_idx" ON "workshop_psf_links" USING btree ("tenant_id","branch_id","status","deleted_at");--> statement-breakpoint
CREATE INDEX "wrk_psf_deleted_idx" ON "workshop_psf_links" USING btree ("deleted_at");