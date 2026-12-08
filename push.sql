-- LAST SOUL · telefon bildirimleri (Web Push) — Supabase SQL Editor'de bir kez çalıştır.
-- Bildirimleri "push" adlı Edge Function gönderir; bu dosya tabloları ve kontrolleri kurar.

create table if not exists public.push_subs(
  endpoint text primary key,
  user_id uuid not null references public.player_profiles(id) on delete cascade,
  p256dh text not null,
  auth text not null,
  ua text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now());
create index if not exists push_subs_user on public.push_subs(user_id);
alter table public.push_subs enable row level security;

create table if not exists public.push_config(
  id int primary key default 1 check (id=1),
  pub text not null,
  priv jsonb not null);
alter table public.push_config enable row level security;

create table if not exists public.push_log(
  id bigserial primary key,
  from_id uuid not null,
  to_id uuid not null,
  kind text not null,
  at timestamptz not null default now());
create index if not exists push_log_from on public.push_log(from_id,at desc);
alter table public.push_log enable row level security;

-- the player registers / removes this phone for notifications
create or replace function public.save_push_sub(p_endpoint text,p_p256dh text,p_auth text,p_ua text default null) returns boolean
language plpgsql security definer set search_path=public as
$$ declare me uuid := auth.uid(); begin
  if me is null or not exists(select 1 from player_profiles where id=me) then raise exception 'Önce giriş yap'; end if;
  if p_endpoint !~ '^https://' or length(p_endpoint)>1000 or length(p_p256dh)>200 or length(p_auth)>100 then raise exception 'Geçersiz abonelik'; end if;
  insert into push_subs(endpoint,user_id,p256dh,auth,ua) values(p_endpoint,me,p_p256dh,p_auth,left(p_ua,200))
  on conflict(endpoint) do update set user_id=me,p256dh=excluded.p256dh,auth=excluded.auth,ua=excluded.ua,updated_at=now();
  delete from push_subs where user_id=me and endpoint<>p_endpoint and updated_at<now()-interval '60 days';
  return true; end $$;
create or replace function public.delete_push_sub(p_endpoint text) returns boolean
language plpgsql security definer set search_path=public as
$$ begin delete from push_subs where endpoint=p_endpoint and user_id=auth.uid(); return true; end $$;
create or replace function public.push_status() returns int
language sql security definer set search_path=public as $$ select count(*)::int from push_subs where user_id=auth.uid() $$;

-- server-side check used only by the Edge Function (service role): may p_from notify p_to?
create or replace function public.push_target(p_from uuid,p_to uuid,p_kind text) returns jsonb
language plpgsql security definer set search_path=public as
$$ declare fname text; subs jsonb; n int; rid uuid; begin
  if p_kind not in ('come','invite') then return jsonb_build_object('ok',false,'err','kind'); end if;
  if p_from=p_to then return jsonb_build_object('ok',false,'err','self'); end if;
  select username into fname from player_profiles where id=p_from;
  if fname is null then return jsonb_build_object('ok',false,'err','profile'); end if;
  if not exists(select 1 from friendships where user_a=least(p_from,p_to) and user_b=greatest(p_from,p_to)) then
    return jsonb_build_object('ok',false,'err','Sadece arkadaşlarına bildirim gönderebilirsin'); end if;
  if public._blocked(p_from,p_to) then return jsonb_build_object('ok',false,'err','Bu oyuncuya bildirim gönderilemez'); end if;
  if p_kind='invite' then
    select room_id into rid from room_invitations where from_id=p_from and to_id=p_to and status='pending' and expires_at>now() order by id desc limit 1;
    if rid is null then return jsonb_build_object('ok',false,'err','Davet bulunamadı'); end if;
  end if;
  -- spam limits: same friend once per 60 s, at most 20 calls per sender per hour
  if exists(select 1 from push_log where from_id=p_from and to_id=p_to and at>now()-interval '60 seconds') then
    return jsonb_build_object('ok',false,'err','Bu arkadaşına az önce bildirim gönderdin, biraz bekle'); end if;
  select count(*) into n from push_log where from_id=p_from and at>now()-interval '1 hour';
  if n>=20 then return jsonb_build_object('ok',false,'err','Çok fazla bildirim gönderdin, biraz sonra tekrar dene'); end if;
  select coalesce(jsonb_agg(jsonb_build_object('endpoint',endpoint,'p256dh',p256dh,'auth',auth)),'[]'::jsonb) into subs from push_subs where user_id=p_to;
  insert into push_log(from_id,to_id,kind) values(p_from,p_to,p_kind);
  delete from push_log where at<now()-interval '2 days';
  return jsonb_build_object('ok',true,'from',fname,'subs',subs,
    'title', case when p_kind='invite' then fname||' seni odasına çağırıyor 👻' else fname||' seni LAST SOUL''a çağırıyor 👻' end,
    'body', case when p_kind='invite' then 'Davet 60 saniye geçerli. Hemen katıl!' else 'Gel bir el yarışalım! Kim son ruh olacak?' end);
end $$;
create or replace function public.push_drop(p_endpoint text) returns void
language sql security definer set search_path=public as $$ delete from push_subs where endpoint=p_endpoint $$;

revoke all on function public.push_target(uuid,uuid,text) from public, anon, authenticated;
revoke all on function public.push_drop(text) from public, anon, authenticated;
grant execute on function public.push_target(uuid,uuid,text) to service_role;
grant execute on function public.push_drop(text) to service_role;
revoke all on function public.save_push_sub(text,text,text,text) from public, anon;
revoke all on function public.delete_push_sub(text) from public, anon;
revoke all on function public.push_status() from public, anon;
grant execute on function public.save_push_sub(text,text,text,text) to authenticated;
grant execute on function public.delete_push_sub(text) to authenticated;
grant execute on function public.push_status() to authenticated;
grant all on public.push_config to service_role;

select 'Bildirim tabloları hazır' as durum;
