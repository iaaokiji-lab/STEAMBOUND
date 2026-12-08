create schema if not exists campaign_private;
revoke all on schema campaign_private from public, anon, authenticated;
create table campaign_private.vault (
  token_hash bytea primary key,
  envelope text not null check (length(envelope) between 64 and 65536),
  revision int not null default 1,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index vault_created_at on campaign_private.vault (created_at);
alter table campaign_private.vault enable row level security;
revoke all on campaign_private.vault from public, anon, authenticated;

create function public.sb_vault(op text, token text, expected integer default null, payload text default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  h bytea;
  v campaign_private.vault%rowtype;
begin
  if token is null or token !~ '^[0-9a-f]{64}$' then raise exception 'invalid_key'; end if;
  h := sha256(decode(token,'hex'));
  if op = 'create' then
    perform pg_advisory_xact_lock(717002);
    if (select count(*) from campaign_private.vault where created_at > now() - interval '1 day') >= 500 then
      raise exception 'creation_limit';
    end if;
    insert into campaign_private.vault (token_hash, envelope) values (h, payload) returning * into v;
  elsif op = 'read' then
    select * into strict v from campaign_private.vault where token_hash = h;
    return jsonb_build_object('revision', v.revision, 'payload', v.envelope);
  elsif op = 'write' then
    update campaign_private.vault set envelope = payload, revision = revision + 1, updated_at = now()
      where token_hash = h and revision = expected returning * into v;
    if not found then raise exception 'revision_conflict'; end if;
  elsif op = 'delete' then
    delete from campaign_private.vault where token_hash = h and revision = expected;
    if not found then raise exception 'revision_conflict'; end if;
    return jsonb_build_object('deleted',true);
  else
    raise exception 'invalid_operation';
  end if;
  return jsonb_build_object('revision', v.revision);
end;
$$;
revoke all on function public.sb_vault(text,text,integer,text) from public;
grant execute on function public.sb_vault(text,text,integer,text) to anon, authenticated;
