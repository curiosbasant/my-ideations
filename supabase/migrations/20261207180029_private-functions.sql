create schema if not exists private;
grant usage on schema private to anon, authenticated, service_role;

-- Temporary stub functions for PostgreSQL type checking; these will be replaced later.

create function private.get_user_person_id()
returns bigint as $$
  select null::bigint;
$$ language sql;

create function private.get_user_profile_id()
returns bigint as $$
  select null::bigint;
$$ language sql;
