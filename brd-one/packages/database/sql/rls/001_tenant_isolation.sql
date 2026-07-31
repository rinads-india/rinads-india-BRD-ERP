-- BRD ONE tenant isolation baseline.
--
-- Application sessions must set:
--   set local app.tenant_id = '<tenant uuid>';
-- before querying tenant-scoped tables. Service jobs that intentionally bypass
-- tenant isolation should use a dedicated owner role with BYPASSRLS.

create schema if not exists app_security;

create or replace function app_security.current_tenant_id()
returns uuid
language sql
stable
as $$
  select nullif(current_setting('app.tenant_id', true), '')::uuid
$$;

do $$
declare
  table_record record;
begin
  for table_record in
    select c.oid::regclass as table_name
    from pg_class c
    join pg_namespace n on n.oid = c.relnamespace
    join pg_attribute a on a.attrelid = c.oid
    where c.relkind = 'r'
      and n.nspname = 'public'
      and a.attname = 'tenant_id'
      and not a.attisdropped
  loop
    execute format('alter table %s enable row level security', table_record.table_name);
    execute format('alter table %s force row level security', table_record.table_name);

    execute format(
      'drop policy if exists tenant_isolation_select on %s',
      table_record.table_name
    );
    execute format(
      'create policy tenant_isolation_select on %s for select using (tenant_id = app_security.current_tenant_id())',
      table_record.table_name
    );

    execute format(
      'drop policy if exists tenant_isolation_insert on %s',
      table_record.table_name
    );
    execute format(
      'create policy tenant_isolation_insert on %s for insert with check (tenant_id = app_security.current_tenant_id())',
      table_record.table_name
    );

    execute format(
      'drop policy if exists tenant_isolation_update on %s',
      table_record.table_name
    );
    execute format(
      'create policy tenant_isolation_update on %s for update using (tenant_id = app_security.current_tenant_id()) with check (tenant_id = app_security.current_tenant_id())',
      table_record.table_name
    );

    execute format(
      'drop policy if exists tenant_isolation_delete on %s',
      table_record.table_name
    );
    execute format(
      'create policy tenant_isolation_delete on %s for delete using (tenant_id = app_security.current_tenant_id())',
      table_record.table_name
    );
  end loop;
end $$;
