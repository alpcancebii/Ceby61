-- LAST SOUL · kristal hediye sistemi (bir kez çalıştır) + Ceby61 hesabına 99999 kristal
create table if not exists public.cry_grants(
  id bigserial primary key,
  user_id uuid not null references public.player_profiles(id) on delete cascade,
  amount int not null check (amount>0 and amount<=1000000),
  note text,
  created_at timestamptz not null default now(),
  claimed_at timestamptz);
alter table public.cry_grants enable row level security;
create or replace function public.claim_grants() returns int language plpgsql security definer set search_path=public as
$$ declare n int; begin
  with c as (update cry_grants set claimed_at=now() where user_id=auth.uid() and claimed_at is null returning amount)
  select coalesce(sum(amount),0) into n from c; return n; end $$;
revoke all on function public.claim_grants() from public, anon;
grant execute on function public.claim_grants() to authenticated;

insert into public.cry_grants(user_id,amount,note)
select id,99999,'admin hediye' from public.player_profiles where lower(username)='ceby61';

select p.username, g.amount, g.claimed_at from public.cry_grants g join public.player_profiles p on p.id=g.user_id order by g.id desc limit 5;
