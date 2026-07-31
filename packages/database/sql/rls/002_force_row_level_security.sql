-- BRD ONE force-row-level-security rollout.
--
-- This script is intentionally explicit: Wave 1 tenant children follow the
-- `tenant_id` pattern from `auditColumns()`, and FORCE RLS keeps table owners
-- subject to tenant policies unless a dedicated BYPASSRLS maintenance role is
-- used. Rollout groups covered here:
--   platform: tenants, tenant settings/subscriptions/limits, organization tree,
--             identity, RBAC/ABAC, audit, workflow, events, notifications,
--             documents, storage, integrations, security, reports/dashboards
--   CRM: lead sources, leads, enquiries, customers, followups, communications,
--        customer 360, attribution
--   sales: quotations, test drives, exchange, bookings, targets, accessories,
--          incentives and contests
--   operations: stock, finance, insurance, RTO, billing, delivery, customer care
--
-- Keep this list in source control as the production rollout checklist; the
-- baseline 001 script remains the broad safety net for any tenant_id table.

do $$
declare
  table_name text;
  table_regclass regclass;
  tenant_column_count integer;
  force_tables text[] := array[
    'tenants',
    'tenant_settings',
    'tenant_subscriptions',
    'tenant_limits',
    'companies',
    'oem_brands',
    'brand_channels',
    'regions',
    'branches',
    'warehouses',
    'departments',
    'teams',
    'cost_centers',
    'business_units',
    'users',
    'user_profiles',
    'service_accounts',
    'roles',
    'permissions',
    'role_permissions',
    'user_role_assignments',
    'abac_policies',
    'audit_logs',
    'workflow_definitions',
    'workflow_instances',
    'workflow_tasks',
    'event_outbox',
    'event_subscriptions',
    'notifications',
    'notification_templates',
    'documents',
    'document_versions',
    'storage_objects',
    'integration_connections',
    'integration_webhooks',
    'api_clients',
    'security_incidents',
    'report_definitions',
    'report_definition_versions',
    'report_runs',
    'report_schedules',
    'scheduled_report_deliveries',
    'dashboard_definitions',
    'dashboard_widgets',
    'saved_filters',
    'export_jobs',
    'export_job_files',
    'report_access_grants',
    'lead_sources',
    'lead_source_channels',
    'utm_campaigns',
    'campaign_touchpoints',
    'leads',
    'lead_scores',
    'lead_assignments',
    'lead_duplicates',
    'enquiries',
    'enquiry_lines',
    'customers',
    'customer_addresses',
    'customer_contacts',
    'customer_vehicles',
    'followups',
    'communications',
    'customer_360_snapshots',
    'quotations',
    'quotation_lines',
    'test_drives',
    'exchange_evaluations',
    'bookings',
    'booking_amounts',
    'booking_status_history',
    'booking_cancellations',
    'retail_commitments',
    'booking_documents',
    'booking_approvals',
    'sales_targets',
    'sales_target_lines',
    'incentive_schemes',
    'incentive_scheme_slabs',
    'incentive_scheme_assignments',
    'incentive_earnings',
    'incentive_adjustments',
    'incentive_payouts',
    'contest_campaigns',
    'contest_participants',
    'contest_rewards',
    'contest_leaderboards',
    'vehicle_models',
    'vehicle_variants',
    'vehicle_inventory',
    'vehicle_allocations',
    'stock_transfers',
    'loan_applications',
    'loan_documents',
    'insurance_policies',
    'rto_cases',
    'invoices',
    'invoice_lines',
    'delivery_plans',
    'delivery_checklists',
    'psf_calls',
    'nps_surveys',
    'nps_responses',
    'complaints',
    'complaint_escalations',
    'complaint_resolutions'
  ];
begin
  foreach table_name in array force_tables loop
    table_regclass := to_regclass(format('public.%I', table_name));

    if table_regclass is null then
      raise notice 'Skipping missing table public.%', table_name;
      continue;
    end if;

    select count(*)
      into tenant_column_count
      from pg_attribute
     where attrelid = table_regclass
       and attname = 'tenant_id'
       and not attisdropped;

    if tenant_column_count = 0 then
      raise notice 'Skipping public.% because tenant_id is not present', table_name;
      continue;
    end if;

    execute format('alter table %s enable row level security', table_regclass);
    execute format('alter table %s force row level security', table_regclass);
  end loop;
end $$;
