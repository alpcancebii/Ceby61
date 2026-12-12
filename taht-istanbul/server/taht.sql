-- =====================================================================
-- TAHT İSTANBUL · ONLINE (rooms, lobby chat, results, leaderboard)
-- Uses the SAME Supabase project and accounts as LAST SOUL:
--   auth.users + player_profiles (usernames, friends, blocks) are shared.
-- TAHT rooms live in their own taht_* tables, so they never show up in
-- LAST SOUL's room list (and vice versa).
--
-- Run AFTER supabase.sql (LAST SOUL's schema) has been run once.
-- Supabase > SQL Editor > New query > paste all > Run (safe to re-run).
-- Every write goes through SECURITY DEFINER functions that check auth.uid();
-- clients can only READ what RLS allows and can never write tables directly.
-- =====================================================================

create table if not exists public.taht_rooms(
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  name text not null default 'Oda',
  leader_id uuid not null references public.player_profiles(id) on delete cascade,
  max_players int not null default 2 check (max_players between 2 and 4),
  map text not null default 'galata',
  turn_time int not null default 30 check (turn_time between 15 and 60),
  team_size int not null default 3 check (team_size between 1 and 4),
  visibility text not null default 'friends' check (visibility in ('public','private','friends')),
  status text not null default 'lobby' check (status in ('lobby','playing','closed')),
  seed bigint not null default 0,
  match_no int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now());
alter table public.taht_rooms add column if not exists rules text not null default 'classic';
do $$ begin
  alter table public.taht_rooms add constraint taht_rooms_map_chk check (map ~ '^[a-z]{2,16}$');
exception when duplicate_object then null; end $$;
do $$ begin
  alter table public.taht_rooms add constraint taht_rooms_rules_chk check (rules in ('classic','sudden','chaos','moon','onehit'));
exception when duplicate_object then null; end $$;
create table if not exists public.taht_room_members(
  room_id uuid not null references public.taht_rooms(id) on delete cascade,
  user_id uuid not null references public.player_profiles(id) on delete cascade,
  joined_at timestamptz not null default now(),
  ready boolean not null default false,
  family int not null default -1,
  chars text not null default '',
  last_seen timestamptz not null default now(),
  primary key(room_id,user_id));
create unique index if not exists taht_one_room_per_player on public.taht_room_members(user_id);
create table if not exists public.taht_chat(
  id bigserial primary key,
  room_id uuid not null references public.taht_rooms(id) on delete cascade,
  user_id uuid not null references public.player_profiles(id) on delete cascade,
  kind text not null check (kind in ('text','quick','emote')),
  body text not null check (char_length(body) between 1 and 80),
  created_at timestamptz not null default now());
create table if not exists public.taht_results(
  id bigserial primary key,
  room_id uuid not null references public.taht_rooms(id) on delete cascade,
  match_no int not null,
  user_id uuid not null references public.player_profiles(id) on delete cascade,
  winner uuid,
  draw boolean not null default false,
  kills int not null default 0,
  damage int not null default 0,
  created_at timestamptz not null default now(),
  unique(room_id,match_no,user_id));
create table if not exists public.taht_stats(
  user_id uuid primary key references public.player_profiles(id) on delete cascade,
  games int not null default 0,
  wins int not null default 0,
  kills int not null default 0,
  damage int not null default 0,
  xp int not null default 0,
  updated_at timestamptz not null default now());

alter table public.taht_rooms enable row level security;
alter table public.taht_room_members enable row level security;
alter table public.taht_chat enable row level security;
alter table public.taht_results enable row level security;
alter table public.taht_stats enable row level security;

create or replace function public.taht_is_member(r uuid) returns boolean language sql stable security definer set search_path=public as
$$ select exists(select 1 from taht_room_members where room_id=r and user_id=auth.uid()) $$;
drop policy if exists tr_read on public.taht_rooms;        create policy tr_read on public.taht_rooms for select using (public.taht_is_member(id));
drop policy if exists tm_read on public.taht_room_members; create policy tm_read on public.taht_room_members for select using (public.taht_is_member(room_id));
drop policy if exists tc_read on public.taht_chat;         create policy tc_read on public.taht_chat for select using (public.taht_is_member(room_id));
drop policy if exists tx_read on public.taht_results;      create policy tx_read on public.taht_results for select using (user_id=auth.uid() or public.taht_is_member(room_id));
drop policy if exists ts_read on public.taht_stats;        create policy ts_read on public.taht_stats for select using (auth.role()='authenticated');

-- ---------- rooms ----------
create or replace function public._taht_touch(r uuid) returns void language sql security definer set search_path=public as
$$ update taht_rooms set updated_at=now() where id=r $$;
create or replace function public._taht_room_json(r uuid) returns jsonb language sql stable security definer set search_path=public as
$$ select to_jsonb(x)||jsonb_build_object('members',coalesce((select jsonb_agg(public._profile_json(p)||jsonb_build_object('ready',m.ready,'family',m.family,'chars',m.chars,
     'joined_at',m.joined_at,'stale',m.last_seen<now()-interval '25 seconds') order by m.joined_at) from taht_room_members m join player_profiles p on p.id=m.user_id where m.room_id=r),'[]'))
   from (select id,code,name,leader_id,max_players,map,rules,turn_time,team_size,visibility,status,seed,match_no from taht_rooms where id=r) x $$;
create or replace function public.taht_get_room(p_room uuid) returns jsonb language sql stable security definer set search_path=public as
$$ select case when public.taht_is_member(p_room) then public._taht_room_json(p_room) else null end $$;
create or replace function public.taht_my_room() returns jsonb language sql stable security definer set search_path=public as
$$ select public._taht_room_json(m.room_id) from taht_room_members m join taht_rooms r on r.id=m.room_id where m.user_id=auth.uid() and r.status<>'closed' $$;
create or replace function public.taht_leave_room(p_room uuid) returns void language plpgsql security definer set search_path=public as
$$ declare me uuid := public._me(); nxt uuid; begin
  delete from taht_room_members where room_id=p_room and user_id=me; if not found then return; end if;
  if (select leader_id from taht_rooms where id=p_room)=me then
    select user_id into nxt from taht_room_members where room_id=p_room order by joined_at limit 1;
    if nxt is null then update taht_rooms set status='closed',updated_at=now() where id=p_room;
    else update taht_rooms set leader_id=nxt,updated_at=now() where id=p_room; end if;
  else perform public._taht_touch(p_room); end if;
  if not exists(select 1 from taht_room_members where room_id=p_room) then update taht_rooms set status='closed',updated_at=now() where id=p_room; end if; end $$;
create or replace function public.taht_create_room(p_name text,p_max int,p_visibility text,p_turn int,p_team int) returns jsonb language plpgsql security definer set search_path=public as
$$ declare me uuid := public._me(); rid uuid; c text; old uuid; begin
  if not exists(select 1 from player_profiles where id=me) then raise exception 'Önce kullanıcı adı seç'; end if;
  if (select count(*) from taht_rooms where leader_id=me and created_at>now()-interval '10 minutes')>=10 then raise exception 'Çok fazla oda kurdun, biraz bekle'; end if;
  select room_id into old from taht_room_members where user_id=me; if old is not null then perform public.taht_leave_room(old); end if;
  loop c := upper(substr(md5(random()::text||clock_timestamp()::text),1,6)); exit when not exists(select 1 from taht_rooms where code=c); end loop;
  insert into taht_rooms(code,name,leader_id,max_players,visibility,turn_time,team_size)
    values(c,coalesce(nullif(left(trim(p_name),24),''),'Oda'),me,least(greatest(coalesce(p_max,2),2),4),
      case when p_visibility in ('public','private','friends') then p_visibility else 'friends' end,
      least(greatest(coalesce(p_turn,30),15),60),least(greatest(coalesce(p_team,3),1),4)) returning id into rid;
  insert into taht_room_members(room_id,user_id,ready) values(rid,me,false);
  return public._taht_room_json(rid); end $$;
create or replace function public.taht_join_room(p_room uuid,p_code text default null) returns jsonb language plpgsql security definer set search_path=public as
$$ declare me uuid := public._me(); r taht_rooms; old uuid; begin
  if not exists(select 1 from player_profiles where id=me) then raise exception 'Önce kullanıcı adı seç'; end if;
  if p_room is null and p_code is not null then select id into p_room from taht_rooms where code=upper(trim(p_code)) and status<>'closed'; end if;
  select * into r from taht_rooms where id=p_room for update; if not found or r.status='closed' then raise exception 'Oda bulunamadı ya da kapanmış'; end if;
  if exists(select 1 from taht_room_members where room_id=r.id and user_id=me) then return public._taht_room_json(r.id); end if;
  if r.status='playing' then raise exception 'Maç başlamış, bitince tekrar dene'; end if;
  if (select count(*) from taht_room_members where room_id=r.id)>=r.max_players then raise exception 'Oda dolu'; end if;
  if public._blocked(me,r.leader_id) then raise exception 'Bu odaya katılamazsın'; end if;
  if not (r.visibility='public' or (p_code is not null and upper(trim(p_code))=r.code) or (r.visibility='friends' and public._friends(me,r.leader_id))) then raise exception 'Bu oda özel; oda kodu gerekli'; end if;
  select room_id into old from taht_room_members where user_id=me; if old is not null then perform public.taht_leave_room(old); end if;
  insert into taht_room_members(room_id,user_id) values(r.id,me); perform public._taht_touch(r.id);
  return public._taht_room_json(r.id); end $$;
create or replace function public.taht_list_rooms() returns jsonb language sql stable security definer set search_path=public as
$$ select coalesce(jsonb_agg(jsonb_build_object('id',r.id,'name',r.name,'max',r.max_players,'turn',r.turn_time,'team',r.team_size,'map',r.map,'rules',r.rules,'n',(select count(*) from taht_room_members m where m.room_id=r.id),
   'leader',(select username from player_profiles where id=r.leader_id),'vis',r.visibility) order by r.created_at desc),'[]')
   from taht_rooms r where r.status='lobby' and r.updated_at>now()-interval '30 minutes' and (r.visibility='public' or (r.visibility='friends' and public._friends(auth.uid(),r.leader_id)))
   and (select count(*) from taht_room_members m where m.room_id=r.id)<r.max_players and not public._blocked(auth.uid(),r.leader_id) $$;
create or replace function public.taht_update_room(p_room uuid,p jsonb) returns jsonb language plpgsql security definer set search_path=public as
$$ declare me uuid := public._me(); n int; begin
  if (select leader_id from taht_rooms where id=p_room)<>me then raise exception 'Sadece oda lideri'; end if;
  select count(*) into n from taht_room_members where room_id=p_room;
  update taht_rooms set name=coalesce(nullif(left(trim(p->>'name'),24),''),name),
    visibility=case when p->>'visibility' in ('public','private','friends') then p->>'visibility' else visibility end,
    max_players=coalesce(least(greatest((p->>'max')::int,n,2),4),max_players),
    turn_time=coalesce(least(greatest((p->>'turn')::int,15),60),turn_time),
    team_size=coalesce(least(greatest((p->>'team')::int,1),4),team_size),
    map=case when p->>'map' ~ '^[a-z]{2,16}$' then p->>'map' else map end,
    rules=case when p->>'rules' in ('classic','sudden','chaos','moon','onehit') then p->>'rules' else rules end,
    updated_at=now() where id=p_room and status='lobby';
  update taht_room_members set ready=false where room_id=p_room and (p ? 'turn' or p ? 'team' or p ? 'map' or p ? 'rules');
  return public._taht_room_json(p_room); end $$;
create or replace function public.taht_set_ready(p_room uuid,p_ready boolean,p_family int,p_chars text) returns void language plpgsql security definer set search_path=public as
$$ begin
  if p_chars !~ '^[a-z0-9_,]{0,80}$' then raise exception 'Geçersiz karakter seçimi'; end if;
  update taht_room_members set ready=p_ready,family=least(greatest(coalesce(p_family,-1),-1),3),chars=coalesce(p_chars,''),last_seen=now() where room_id=p_room and user_id=public._me();
  perform public._taht_touch(p_room); end $$;
create or replace function public.taht_heartbeat(p_room uuid) returns jsonb language plpgsql security definer set search_path=public as
$$ declare me uuid := public._me(); r taht_rooms; begin
  update taht_room_members set last_seen=now() where room_id=p_room and user_id=me; if not found then return null; end if;
  select * into r from taht_rooms where id=p_room;
  -- in the lobby: a leader gone for 25 s hands over to the earliest connected member
  if r.status='lobby' and r.leader_id<>me and (select last_seen from taht_room_members where room_id=p_room and user_id=r.leader_id) < now()-interval '25 seconds'
     and me=(select user_id from taht_room_members where room_id=p_room and last_seen>now()-interval '25 seconds' order by joined_at limit 1) then
    update taht_rooms set leader_id=me,updated_at=now() where id=p_room; end if;
  -- a match whose host vanished for 45 s goes back to the lobby
  if r.status='playing' and (select last_seen from taht_room_members where room_id=p_room and user_id=r.leader_id) < now()-interval '45 seconds' then
    update taht_rooms set status='lobby',updated_at=now() where id=p_room; end if;
  delete from taht_room_members where room_id=p_room and last_seen<now()-interval '90 seconds';
  if found then perform public._taht_touch(p_room); end if;
  return public._taht_room_json(p_room); end $$;
create or replace function public.taht_kick(p_room uuid,p_user uuid) returns void language plpgsql security definer set search_path=public as
$$ declare me uuid := public._me(); begin
  if (select leader_id from taht_rooms where id=p_room)<>me or p_user=me then raise exception 'Sadece oda lideri'; end if;
  delete from taht_room_members where room_id=p_room and user_id=p_user;
  if found then perform public._taht_touch(p_room); end if; end $$;
create or replace function public.taht_start_match(p_room uuid) returns jsonb language plpgsql security definer set search_path=public as
$$ declare me uuid := public._me(); r taht_rooms; n int; nr int; begin
  select * into r from taht_rooms where id=p_room for update; if r.leader_id<>me then raise exception 'Sadece oda lideri başlatabilir'; end if;
  if r.status<>'lobby' then raise exception 'Maç zaten başladı'; end if;
  select count(*),count(*) filter (where ready or user_id=me) into n,nr from taht_room_members where room_id=p_room and last_seen>now()-interval '25 seconds';
  if n<2 then raise exception 'En az 2 bağlı oyuncu gerekli'; end if;
  if nr<n then raise exception 'Herkes hazır değil'; end if;
  update taht_rooms set status='playing',seed=floor(random()*2147483647)::bigint,match_no=match_no+1,updated_at=now() where id=p_room;
  update taht_room_members set ready=false where room_id=p_room;
  return public._taht_room_json(p_room); end $$;
-- Every player reports the result they saw. Stats are credited when all connected members reported;
-- the winner is the one most reports agree on (the host's report breaks ties).
create or replace function public.taht_submit_result(p_room uuid,p_match int,p_winner uuid,p_draw boolean,p_kills int,p_damage int) returns jsonb language plpgsql security definer set search_path=public as
$$ declare me uuid := public._me(); r taht_rooms; w uuid; d boolean; cnt int; dist text; begin
  select * into r from taht_rooms where id=p_room; if r.match_no<>p_match or not public.taht_is_member(p_room) then return public._taht_room_json(p_room); end if;
  if p_winner is not null and not exists(select 1 from taht_room_members where room_id=p_room and user_id=p_winner) then p_winner := null; end if;
  insert into taht_results(room_id,match_no,user_id,winner,draw,kills,damage) values(p_room,p_match,me,p_winner,coalesce(p_draw,false),least(greatest(coalesce(p_kills,0),0),12),least(greatest(coalesce(p_damage,0),0),2000)) on conflict do nothing;
  if r.status='playing' and not exists(select 1 from taht_room_members m where m.room_id=p_room and m.last_seen>now()-interval '25 seconds'
       and not exists(select 1 from taht_results h where h.room_id=p_room and h.match_no=p_match and h.user_id=m.user_id)) then
    select h.winner,h.draw,count(*) into w,d,cnt from taht_results h where h.room_id=p_room and h.match_no=p_match
      group by h.winner,h.draw order by count(*) desc, bool_or(h.user_id=r.leader_id) desc limit 1;
    insert into taht_stats(user_id) select h.user_id from taht_results h where h.room_id=p_room and h.match_no=p_match on conflict do nothing;
    update taht_stats s set games=s.games+1, kills=s.kills+h.kills, damage=s.damage+h.damage,
        wins=s.wins+(case when not d and h.user_id=w then 1 else 0 end),
        xp=s.xp+20+h.kills*10+(case when not d and h.user_id=w then 50 else 0 end), updated_at=now()
      from taht_results h where h.room_id=p_room and h.match_no=p_match and s.user_id=h.user_id;
    -- district war points for families: needs at least two different sides (two families, or a family and a player without one)
    dist := case when r.map = any(public._taht_districts()) then r.map else (public._taht_districts())[(r.seed % 12)::int + 1] end;
    if (select count(distinct coalesce(cm.clan_id::text, h.user_id::text)) from taht_results h left join taht_clan_members cm on cm.user_id=h.user_id
        where h.room_id=p_room and h.match_no=p_match) >= 2 then
      insert into taht_clan_points(clan_id,district,week,points)
        select cm.clan_id, dist, public._taht_week(), sum(1 + h.kills + (case when not d and h.user_id=w then 3 else 0 end))::int
        from taht_results h join taht_clan_members cm on cm.user_id=h.user_id where h.room_id=p_room and h.match_no=p_match group by cm.clan_id
      on conflict (clan_id,district,week) do update set points=taht_clan_points.points+excluded.points;
    end if;
    update taht_rooms set status='lobby',updated_at=now() where id=p_room and status='playing';
  else perform public._taht_touch(p_room); end if;
  return public._taht_room_json(p_room); end $$;
create or replace function public.taht_end_match(p_room uuid) returns void language plpgsql security definer set search_path=public as
$$ begin
  if (select leader_id from taht_rooms where id=p_room)<>public._me() then raise exception 'Sadece oda lideri'; end if;
  update taht_rooms set status='lobby',updated_at=now() where id=p_room and status='playing'; end $$;

-- ---------- chat (lobby + in-match) ----------
create or replace function public.taht_send_chat(p_room uuid,p_kind text,p_body text) returns jsonb language plpgsql security definer set search_path=public as
$$ declare me uuid := public._me(); b text := left(trim(p_body),80); w text; cid bigint; begin
  if not public.taht_is_member(p_room) then raise exception 'Odada değilsin'; end if;
  if (select count(*) from taht_chat where room_id=p_room and user_id=me and created_at>now()-interval '10 seconds')>=6 then raise exception 'Çok hızlı yazıyorsun'; end if;
  if exists(select 1 from taht_chat where room_id=p_room and user_id=me and created_at>now()-interval '30 seconds' and body=b and kind='text') then raise exception 'Aynı mesajı tekrar gönderemezsin'; end if;
  if p_kind not in ('text','quick','emote') or b='' then raise exception 'Geçersiz mesaj'; end if;
  if p_kind='text' then foreach w in array array['siktir','orospu','yarrak','pezevenk','kahpe','amk','amq','sik','yarak','ibne','fuck','shit','bitch','cunt','nigg','whore'] loop
      b := regexp_replace(b,w,repeat('*',char_length(w)),'gi'); end loop; end if;
  insert into taht_chat(room_id,user_id,kind,body) values(p_room,me,p_kind,b) returning id into cid;
  return jsonb_build_object('id',cid,'user_id',me,'kind',p_kind,'body',b,'u',(select username from player_profiles where id=me)); end $$;
create or replace function public.taht_room_chat(p_room uuid) returns jsonb language sql stable security definer set search_path=public as
$$ select coalesce(jsonb_agg(jsonb_build_object('id',c.id,'user_id',c.user_id,'kind',c.kind,'body',c.body,'u',p.username) order by c.id),'[]')
   from (select * from taht_chat where room_id=p_room and public.taht_is_member(p_room) order by id desc limit 40) c join player_profiles p on p.id=c.user_id
   where not exists(select 1 from blocked_users b where b.blocker=auth.uid() and b.blocked=c.user_id) $$;

-- ---------- stats / leaderboard ----------
create or replace function public.taht_my_stats() returns jsonb language sql stable security definer set search_path=public as
$$ select coalesce((select to_jsonb(s) from taht_stats s where s.user_id=auth.uid()),jsonb_build_object('games',0,'wins',0,'kills',0,'damage',0,'xp',0)) $$;
create or replace function public.taht_leaderboard() returns jsonb language sql stable security definer set search_path=public as
$$ select coalesce(jsonb_agg(x order by x.xp desc),'[]') from (select p.username,p.player_code as code,s.games,s.wins,s.kills,s.xp from taht_stats s join player_profiles p on p.id=s.user_id
   where s.games>0 order by s.xp desc limit 50) x $$;

-- ---------- families (Ailem) + district wars (Bölge Savaşları) ----------
-- The 12 districts are the 12 maps, in the same order as MAPS in src/world/maps.ts.
create or replace function public._taht_districts() returns text[] language sql immutable as
$$ select array['galata','kadikoy','balat','karakoy','bogaz','carsi','sultanahmet','eminonu','beyoglu','uskudar','atasehir','adalar'] $$;
create table if not exists public.taht_clans(
  id uuid primary key default gen_random_uuid(),
  name text unique not null check (char_length(name) between 3 and 20),
  tag text unique not null check (tag ~ '^[A-Z0-9]{2,4}$'),
  motto text not null default '' check (char_length(motto) <= 60),
  open boolean not null default true,
  leader_id uuid not null references public.player_profiles(id) on delete cascade,
  created_at timestamptz not null default now());
create table if not exists public.taht_clan_members(
  user_id uuid primary key references public.player_profiles(id) on delete cascade,
  clan_id uuid not null references public.taht_clans(id) on delete cascade,
  joined_at timestamptz not null default now());
create table if not exists public.taht_clan_points(
  clan_id uuid not null references public.taht_clans(id) on delete cascade,
  district text not null,
  week date not null,
  points int not null default 0,
  primary key (clan_id, district, week));
alter table public.taht_clans enable row level security;
alter table public.taht_clan_members enable row level security;
alter table public.taht_clan_points enable row level security;

create or replace function public._taht_week() returns date language sql stable as $$ select date_trunc('week', now())::date $$;
create or replace function public._taht_clan_json(c uuid) returns jsonb language sql stable security definer set search_path=public as
$$ select jsonb_build_object('id',k.id,'name',k.name,'tag',k.tag,'motto',k.motto,'open',k.open,'leader_id',k.leader_id,
     'week_points',coalesce((select sum(points) from taht_clan_points where clan_id=k.id and week=public._taht_week()),0),
     'total_points',coalesce((select sum(points) from taht_clan_points where clan_id=k.id),0),
     'members',coalesce((select jsonb_agg(public._profile_json(p)||jsonb_build_object('leader',p.id=k.leader_id,
         'xp',coalesce((select xp from taht_stats s where s.user_id=p.id),0)) order by m.joined_at)
       from taht_clan_members m join player_profiles p on p.id=m.user_id where m.clan_id=k.id),'[]'))
   from taht_clans k where k.id=c $$;
create or replace function public.taht_my_clan() returns jsonb language sql stable security definer set search_path=public as
$$ select public._taht_clan_json(m.clan_id) from taht_clan_members m where m.user_id=auth.uid() $$;
create or replace function public.taht_clan_list(p_q text default '') returns jsonb language sql stable security definer set search_path=public as
$$ select coalesce(jsonb_agg(x order by x.week_points desc, x.n desc),'[]') from (
     select k.id,k.name,k.tag,k.motto,k.open,(select count(*) from taht_clan_members m where m.clan_id=k.id) as n,
       coalesce((select sum(points) from taht_clan_points where clan_id=k.id and week=public._taht_week()),0) as week_points
     from taht_clans k where coalesce(p_q,'')='' or k.name ilike '%'||replace(replace(p_q,'%',''),'_','')||'%' or k.tag=upper(p_q)
     order by week_points desc limit 50) x $$;
create or replace function public.taht_clan_create(p_name text,p_tag text,p_motto text default '') returns jsonb language plpgsql security definer set search_path=public as
$$ declare me uuid := public._me(); cid uuid; n text := trim(p_name); t text := upper(trim(p_tag)); w text; begin
  if not exists(select 1 from player_profiles where id=me) then raise exception 'Önce kullanıcı adı seç'; end if;
  if exists(select 1 from taht_clan_members where user_id=me) then raise exception 'Zaten bir ailedesin'; end if;
  if char_length(n) not between 3 and 20 or n !~ '^[[:alnum:] çğıöşüÇĞİÖŞÜ.-]+$' then raise exception 'Aile adı 3-20 harf/rakam olmalı'; end if;
  if t !~ '^[A-Z0-9]{2,4}$' then raise exception 'Etiket 2-4 büyük harf/rakam olmalı'; end if;
  foreach w in array array['sik','amk','orospu','yarrak','ibne','kahpe','pezevenk','fuck','shit','nigg'] loop
    if lower(n) like '%'||w||'%' or lower(t) like '%'||w||'%' then raise exception 'Bu ad kullanılamaz'; end if; end loop;
  if exists(select 1 from taht_clans where lower(name)=lower(n)) then raise exception 'Bu aile adı alınmış'; end if;
  if exists(select 1 from taht_clans where tag=t) then raise exception 'Bu etiket alınmış'; end if;
  insert into taht_clans(name,tag,motto,leader_id) values(n,t,left(coalesce(trim(p_motto),''),60),me) returning id into cid;
  insert into taht_clan_members(user_id,clan_id) values(me,cid);
  return public._taht_clan_json(cid); end $$;
create or replace function public.taht_clan_join(p_clan uuid) returns jsonb language plpgsql security definer set search_path=public as
$$ declare me uuid := public._me(); k taht_clans; begin
  if not exists(select 1 from player_profiles where id=me) then raise exception 'Önce kullanıcı adı seç'; end if;
  if exists(select 1 from taht_clan_members where user_id=me) then raise exception 'Zaten bir ailedesin'; end if;
  select * into k from taht_clans where id=p_clan for update; if not found then raise exception 'Aile bulunamadı'; end if;
  if not k.open then raise exception 'Bu aile yeni üye almıyor'; end if;
  if public._blocked(me,k.leader_id) then raise exception 'Bu aileye katılamazsın'; end if;
  if (select count(*) from taht_clan_members where clan_id=k.id)>=20 then raise exception 'Aile dolu (20 kişi)'; end if;
  insert into taht_clan_members(user_id,clan_id) values(me,k.id);
  return public._taht_clan_json(k.id); end $$;
create or replace function public.taht_clan_leave() returns void language plpgsql security definer set search_path=public as
$$ declare me uuid := public._me(); c uuid; nxt uuid; begin
  delete from taht_clan_members where user_id=me returning clan_id into c; if c is null then return; end if;
  if (select leader_id from taht_clans where id=c)=me then
    select user_id into nxt from taht_clan_members where clan_id=c order by joined_at limit 1;
    if nxt is null then delete from taht_clans where id=c; else update taht_clans set leader_id=nxt where id=c; end if;
  end if; end $$;
create or replace function public.taht_clan_kick(p_user uuid) returns jsonb language plpgsql security definer set search_path=public as
$$ declare me uuid := public._me(); c uuid; begin
  select id into c from taht_clans where leader_id=me; if c is null then raise exception 'Sadece aile reisi'; end if;
  if p_user=me then raise exception 'Kendini atamazsın'; end if;
  delete from taht_clan_members where user_id=p_user and clan_id=c;
  return public._taht_clan_json(c); end $$;
create or replace function public.taht_clan_update(p jsonb) returns jsonb language plpgsql security definer set search_path=public as
$$ declare me uuid := public._me(); c uuid; begin
  select id into c from taht_clans where leader_id=me; if c is null then raise exception 'Sadece aile reisi'; end if;
  update taht_clans set motto=case when p ? 'motto' then left(trim(p->>'motto'),60) else motto end,
    open=coalesce((p->>'open')::boolean,open) where id=c;
  return public._taht_clan_json(c); end $$;
-- district standings: this week's leader (contest) and last week's winner (holds the district)
create or replace function public.taht_districts() returns jsonb language sql stable security definer set search_path=public as
$$ select jsonb_agg(jsonb_build_object('id',d,
     'leader',(select jsonb_build_object('name',k.name,'tag',k.tag,'points',cp.points) from taht_clan_points cp join taht_clans k on k.id=cp.clan_id
                where cp.district=d and cp.week=public._taht_week() order by cp.points desc, k.created_at limit 1),
     'owner',(select jsonb_build_object('name',k.name,'tag',k.tag,'points',cp.points) from taht_clan_points cp join taht_clans k on k.id=cp.clan_id
                where cp.district=d and cp.week=public._taht_week()-7 order by cp.points desc, k.created_at limit 1),
     'mine',coalesce((select cp.points from taht_clan_points cp join taht_clan_members m on m.clan_id=cp.clan_id
                where m.user_id=auth.uid() and cp.district=d and cp.week=public._taht_week()),0)) order by i)
   from unnest(public._taht_districts()) with ordinality as u(d,i) $$;

-- ---------- permissions ----------
revoke all on public.taht_rooms, public.taht_room_members, public.taht_chat, public.taht_results, public.taht_stats, public.taht_clans, public.taht_clan_members, public.taht_clan_points from anon, authenticated;
grant select on public.taht_rooms, public.taht_room_members, public.taht_chat, public.taht_results, public.taht_stats to authenticated;
do $$ declare f record; begin
  for f in select p.oid::regprocedure as sig from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='public' and (p.proname like 'taht\_%' or p.proname like '\_taht\_%') loop
    execute format('revoke execute on function %s from anon, public', f.sig);
    execute format('grant execute on function %s to authenticated', f.sig);
  end loop; end $$;
