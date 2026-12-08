-- =====================================================================
-- LAST SOUL · FRIENDS & MULTIPLAYER SOCIAL · Supabase schema
-- Supabase > SQL Editor > New query > paste all > Run (safe to re-run).
-- Every write goes through SECURITY DEFINER functions that check auth.uid();
-- clients can only READ what RLS allows and can never write tables directly.
-- =====================================================================

-- ---------- tables ----------
create table if not exists public.player_profiles(
  id uuid primary key references auth.users(id) on delete cascade,
  player_code text unique not null,
  username text not null,
  avatar text not null default 'lost',
  frame text not null default 'f0',
  country text,
  level int not null default 1,
  league text not null default 'Bronze',
  best_league text not null default 'Bronze',
  best_score int not null default 0,
  games int not null default 0,
  wins int not null default 0,
  achievements int not null default 0,
  status_hidden boolean not null default false,
  dnd boolean not null default false,
  notif_prefs jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint username_format check (username ~ '^[A-Za-z0-9]{3,20}$'));
create unique index if not exists player_username_lower on public.player_profiles(lower(username));
create table if not exists public.friend_requests(
  id bigserial primary key,
  from_id uuid not null references public.player_profiles(id) on delete cascade,
  to_id uuid not null references public.player_profiles(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending','accepted','declined','cancelled')),
  created_at timestamptz not null default now(),
  check (from_id<>to_id));
create unique index if not exists friend_req_pending on public.friend_requests(from_id,to_id) where status='pending';
create table if not exists public.friendships(
  user_a uuid not null references public.player_profiles(id) on delete cascade,
  user_b uuid not null references public.player_profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key(user_a,user_b), check (user_a<user_b));
create table if not exists public.player_presence(
  user_id uuid primary key references public.player_profiles(id) on delete cascade,
  status text not null default 'online',
  last_seen timestamptz not null default now());
create table if not exists public.blocked_users(
  blocker uuid not null references public.player_profiles(id) on delete cascade,
  blocked uuid not null references public.player_profiles(id) on delete cascade,
  created_at timestamptz not null default now(), primary key(blocker,blocked));
create table if not exists public.reports(
  id bigserial primary key, reporter uuid not null, reported uuid not null, reason text, created_at timestamptz default now());
create table if not exists public.rooms(
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  name text not null,
  leader_id uuid not null references public.player_profiles(id),
  max_players int not null default 4 check (max_players between 2 and 4),
  map int not null default 0,
  mode text not null default 'race' check (mode in ('race','race_fast')),
  visibility text not null default 'friends' check (visibility in ('public','private','friends')),
  status text not null default 'lobby' check (status in ('lobby','playing','closed')),
  seed bigint not null default 0,
  match_no int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now());
create table if not exists public.room_members(
  room_id uuid not null references public.rooms(id) on delete cascade,
  user_id uuid not null references public.player_profiles(id) on delete cascade,
  joined_at timestamptz not null default now(),
  ready boolean not null default false,
  last_seen timestamptz not null default now(),
  primary key(room_id,user_id));
create unique index if not exists one_room_per_player on public.room_members(user_id);
create table if not exists public.room_invitations(
  id bigserial primary key,
  room_id uuid not null references public.rooms(id) on delete cascade,
  from_id uuid not null references public.player_profiles(id) on delete cascade,
  to_id uuid not null references public.player_profiles(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending','accepted','declined','expired')),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now()+interval '60 seconds');
create table if not exists public.notifications(
  id bigserial primary key,
  user_id uuid not null references public.player_profiles(id) on delete cascade,
  type text not null,
  payload jsonb not null default '{}'::jsonb,
  read boolean not null default false,
  created_at timestamptz not null default now());
create index if not exists notif_user on public.notifications(user_id,id desc);
create table if not exists public.chat_messages(
  id bigserial primary key,
  room_id uuid not null references public.rooms(id) on delete cascade,
  user_id uuid not null references public.player_profiles(id) on delete cascade,
  kind text not null check (kind in ('text','quick','emote')),
  body text not null check (char_length(body) between 1 and 80),
  created_at timestamptz not null default now());
create table if not exists public.match_history(
  id bigserial primary key,
  room_id uuid not null references public.rooms(id) on delete cascade,
  match_no int not null,
  user_id uuid not null references public.player_profiles(id) on delete cascade,
  score int not null, place int,
  created_at timestamptz not null default now(),
  unique(room_id,match_no,user_id));
create table if not exists public.player_saves(
  user_id uuid primary key references public.player_profiles(id) on delete cascade,
  data text not null check (char_length(data) < 200000),
  updated_at timestamptz not null default now());

-- ---------- row level security: read-only, scoped ----------
alter table public.player_profiles enable row level security;
alter table public.friend_requests enable row level security;
alter table public.friendships enable row level security;
alter table public.player_presence enable row level security;
alter table public.blocked_users enable row level security;
alter table public.reports enable row level security;
alter table public.rooms enable row level security;
alter table public.room_members enable row level security;
alter table public.room_invitations enable row level security;
alter table public.notifications enable row level security;
alter table public.chat_messages enable row level security;
alter table public.match_history enable row level security;
alter table public.player_saves enable row level security;

create or replace function public.is_room_member(r uuid) returns boolean language sql stable security definer set search_path=public as
$$ select exists(select 1 from room_members where room_id=r and user_id=auth.uid()) $$;

drop policy if exists p_read on public.player_profiles;   create policy p_read on public.player_profiles for select using (auth.role()='authenticated');
drop policy if exists fr_read on public.friend_requests;   create policy fr_read on public.friend_requests for select using (from_id=auth.uid() or to_id=auth.uid());
drop policy if exists fs_read on public.friendships;       create policy fs_read on public.friendships for select using (user_a=auth.uid() or user_b=auth.uid());
drop policy if exists bl_read on public.blocked_users;     create policy bl_read on public.blocked_users for select using (blocker=auth.uid());
drop policy if exists rm_read on public.rooms;             create policy rm_read on public.rooms for select using (public.is_room_member(id));
drop policy if exists mb_read on public.room_members;      create policy mb_read on public.room_members for select using (public.is_room_member(room_id));
drop policy if exists iv_read on public.room_invitations;  create policy iv_read on public.room_invitations for select using (to_id=auth.uid() or from_id=auth.uid());
drop policy if exists nt_read on public.notifications;     create policy nt_read on public.notifications for select using (user_id=auth.uid());
drop policy if exists ch_read on public.chat_messages;     create policy ch_read on public.chat_messages for select using (public.is_room_member(room_id));
drop policy if exists mh_read on public.match_history;     create policy mh_read on public.match_history for select using (user_id=auth.uid() or public.is_room_member(room_id));
drop policy if exists sv_read on public.player_saves;      create policy sv_read on public.player_saves for select using (user_id=auth.uid());
-- (no insert/update/delete policies: all writes go through the functions below)

-- realtime: deliver row changes of these tables (still filtered by RLS above)
do $$ begin
  begin alter publication supabase_realtime add table public.notifications; exception when others then null; end;
  begin alter publication supabase_realtime add table public.rooms; exception when others then null; end;
  begin alter publication supabase_realtime add table public.chat_messages; exception when others then null; end;
end $$;

-- ---------- helpers ----------
create or replace function public._me() returns uuid language plpgsql stable as
$$ declare u uuid := auth.uid(); begin if u is null then raise exception 'Giriş gerekli'; end if; return u; end $$;
create or replace function public._norm(t text) returns text language sql immutable as
$$ select translate(lower(t),'013457@$ıİçğöşü','oieastas' || 'iicgosu') $$;
create or replace function public._bad_name(t text) returns boolean language sql immutable as
$$ select exists(select 1 from unnest(array['amk','amq','sik','orospu','yarrak','yarak','gotver','ibne','pezevenk','kahpe','siktir','gerizekal','fuck','shit','bitch','cunt','dick','pussy','nigg','faggot','whore','rapist','nazi','hitler','admin','moderator','support','lastsoul']) w where public._norm(t) like '%'||w||'%') $$;
create or replace function public._blocked(a uuid,b uuid) returns boolean language sql stable security definer set search_path=public as
$$ select exists(select 1 from blocked_users where (blocker=a and blocked=b) or (blocker=b and blocked=a)) $$;
create or replace function public._friends(a uuid,b uuid) returns boolean language sql stable security definer set search_path=public as
$$ select exists(select 1 from friendships where user_a=least(a,b) and user_b=greatest(a,b)) $$;
create or replace function public._notify(u uuid,t text,p jsonb) returns void language sql security definer set search_path=public as
$$ insert into notifications(user_id,type,payload) values(u,t,p) $$;
create or replace function public._touch_room(r uuid) returns void language sql security definer set search_path=public as
$$ update rooms set updated_at=now() where id=r $$;
create or replace function public._profile_json(p public.player_profiles) returns jsonb language sql stable as
$$ select jsonb_build_object('id',p.id,'code',p.player_code,'username',p.username,'avatar',p.avatar,'frame',p.frame,'country',p.country,'level',p.level,
   'league',p.league,'best_league',p.best_league,'best_score',p.best_score,'games',p.games,'wins',p.wins,'achievements',p.achievements) $$;
create or replace function public._status(u uuid) returns text language sql stable security definer set search_path=public as
$$ select case when p.status_hidden then 'offline' when pr.last_seen is null or pr.last_seen < now()-interval '75 seconds' then 'offline'
   when p.dnd then 'dnd' else pr.status end from player_profiles p left join player_presence pr on pr.user_id=p.id where p.id=u $$;

-- ---------- account / username ----------
create or replace function public.username_available(p_name text) returns jsonb language plpgsql stable security definer set search_path=public as
$$ begin
  if p_name !~ '^[A-Za-z0-9]{3,20}$' then return jsonb_build_object('ok',false,'reason','3-20 karakter, sadece harf ve rakam'); end if;
  if public._bad_name(p_name) then return jsonb_build_object('ok',false,'reason','Bu kullanıcı adı uygun değil'); end if;
  if exists(select 1 from player_profiles where lower(username)=lower(p_name) and id<>coalesce(auth.uid(),'00000000-0000-0000-0000-000000000000')) then return jsonb_build_object('ok',false,'reason','Bu kullanıcı adı alınmış'); end if;
  return jsonb_build_object('ok',true); end $$;
create or replace function public.claim_username(p_name text) returns jsonb language plpgsql security definer set search_path=public as
$$ declare me uuid := public._me(); chk jsonb; code text; r player_profiles; begin
  chk := public.username_available(p_name); if not (chk->>'ok')::boolean then raise exception '%', chk->>'reason'; end if;
  if exists(select 1 from player_profiles where id=me) then
    update player_profiles set username=p_name, updated_at=now() where id=me returning * into r;
  else
    loop code := 'LS-'||upper(substr(md5(random()::text||clock_timestamp()::text),1,6)); exit when not exists(select 1 from player_profiles where player_code=code); end loop;
    insert into player_profiles(id,player_code,username) values(me,code,p_name) returning * into r;
    insert into player_presence(user_id) values(me) on conflict do nothing;
  end if;
  return public._profile_json(r); exception when unique_violation then raise exception 'Bu kullanıcı adı alınmış'; end $$;
create or replace function public.my_profile() returns jsonb language sql stable security definer set search_path=public as
$$ select public._profile_json(p)||jsonb_build_object('status_hidden',p.status_hidden,'dnd',p.dnd,'notif_prefs',p.notif_prefs) from player_profiles p where p.id=auth.uid() $$;
create or replace function public.update_profile(p jsonb) returns jsonb language plpgsql security definer set search_path=public as
$$ declare me uuid := public._me(); old_best int; new_best int; f record; begin
  select best_score into old_best from player_profiles where id=me; if not found then raise exception 'Önce kullanıcı adı seç'; end if;
  update player_profiles set
    avatar=coalesce(left(p->>'avatar',24),avatar), frame=coalesce(left(p->>'frame',8),frame),
    country=case when p ? 'country' then nullif(upper(left(p->>'country',2)),'') else country end,
    level=coalesce(least(greatest((p->>'level')::int,1),107),level), league=coalesce(left(p->>'league',20),league),
    best_league=coalesce(left(p->>'best_league',20),best_league), best_score=greatest(best_score,coalesce(least((p->>'best_score')::int,5000),0)),
    games=greatest(games,coalesce((p->>'games')::int,0)), wins=greatest(wins,coalesce((p->>'wins')::int,0)), achievements=coalesce(least((p->>'achievements')::int,500),achievements),
    status_hidden=coalesce((p->>'status_hidden')::boolean,status_hidden), dnd=coalesce((p->>'dnd')::boolean,dnd),
    notif_prefs=coalesce(p->'notif_prefs',notif_prefs), updated_at=now() where id=me returning best_score into new_best;
  if new_best>old_best then
    for f in select case when user_a=me then user_b else user_a end fid from friendships where user_a=me or user_b=me loop
      if (select best_score from player_profiles where id=f.fid) between old_best and new_best-1 then
        perform public._notify(f.fid,'friend_record',jsonb_build_object('from',(select username from player_profiles where id=me),'score',new_best)); end if;
    end loop; end if;
  return public.my_profile(); end $$;
create or replace function public.get_profile(p_id uuid) returns jsonb language sql stable security definer set search_path=public as
$$ select public._profile_json(p)||jsonb_build_object('status',public._status(p.id),'friend',public._friends(auth.uid(),p.id),'blocked',public._blocked(auth.uid(),p.id),
   'pending_out',exists(select 1 from friend_requests where from_id=auth.uid() and to_id=p.id and status='pending'),
   'pending_in',exists(select 1 from friend_requests where to_id=auth.uid() and from_id=p.id and status='pending'))
   from player_profiles p where p.id=p_id $$;
create or replace function public.save_cloud(p_data text) returns void language sql security definer set search_path=public as
$$ insert into player_saves(user_id,data) values(public._me(),p_data) on conflict(user_id) do update set data=excluded.data, updated_at=now() $$;
create or replace function public.load_cloud() returns jsonb language sql stable security definer set search_path=public as
$$ select jsonb_build_object('data',data,'updated_at',updated_at) from player_saves where user_id=auth.uid() $$;
create or replace function public.set_presence(p_status text) returns void language sql security definer set search_path=public as
$$ insert into player_presence(user_id,status,last_seen) values(public._me(),case when p_status in ('online','lobby','game','away') then p_status else 'online' end,now())
   on conflict(user_id) do update set status=excluded.status,last_seen=now() $$;

-- ---------- search / friends ----------
create or replace function public.search_players(q text) returns jsonb language sql stable security definer set search_path=public as
$$ select coalesce(jsonb_agg(public._profile_json(p)||jsonb_build_object('friend',public._friends(auth.uid(),p.id)) order by p.username),'[]')
   from (select * from player_profiles where id<>auth.uid() and not public._blocked(auth.uid(),id)
     and (player_code=upper(trim(q)) or username::text ilike replace(replace(trim(q),'%',''),'_','\_')||'%') order by username limit 20) p
   where char_length(trim(q))>=2 $$;
create or replace function public.send_friend_request(p_to uuid) returns text language plpgsql security definer set search_path=public as
$$ declare me uuid := public._me(); rev bigint; begin
  if p_to=me then raise exception 'Kendine istek gönderemezsin'; end if;
  if not exists(select 1 from player_profiles where id=p_to) then raise exception 'Oyuncu bulunamadı'; end if;
  if public._blocked(me,p_to) then raise exception 'Bu oyuncuyla etkileşim kurulamaz'; end if;
  if public._friends(me,p_to) then return 'already'; end if;
  if exists(select 1 from friend_requests where from_id=me and to_id=p_to and status='pending') then return 'pending'; end if;
  if (select count(*) from friend_requests where from_id=me and created_at>now()-interval '1 hour')>=20 then raise exception 'Çok fazla istek gönderdin, biraz bekle'; end if;
  if exists(select 1 from friend_requests where from_id=me and to_id=p_to and status in ('declined','cancelled') and created_at>now()-interval '10 minutes') then raise exception 'Bu oyuncuya az önce istek gönderdin, biraz bekle'; end if;
  select id into rev from friend_requests where from_id=p_to and to_id=me and status='pending';
  if rev is not null then perform public.respond_friend_request(rev,true); return 'accepted'; end if;
  insert into friend_requests(from_id,to_id) values(me,p_to);
  perform public._notify(p_to,'friend_request',jsonb_build_object('from_id',me,'from',(select username from player_profiles where id=me)));
  return 'sent'; end $$;
create or replace function public.respond_friend_request(p_id bigint,p_accept boolean) returns void language plpgsql security definer set search_path=public as
$$ declare me uuid := public._me(); r friend_requests; begin
  select * into r from friend_requests where id=p_id and to_id=me and status='pending' for update; if not found then raise exception 'İstek bulunamadı'; end if;
  update friend_requests set status=case when p_accept then 'accepted' else 'declined' end where id=p_id;
  if p_accept and not public._blocked(r.from_id,me) then
    insert into friendships(user_a,user_b) values(least(r.from_id,me),greatest(r.from_id,me)) on conflict do nothing;
    update friend_requests set status='accepted' where from_id=me and to_id=r.from_id and status='pending';
    perform public._notify(r.from_id,'friend_accepted',jsonb_build_object('from_id',me,'from',(select username from player_profiles where id=me))); end if; end $$;
create or replace function public.cancel_friend_request(p_id bigint) returns void language sql security definer set search_path=public as
$$ update friend_requests set status='cancelled' where id=p_id and from_id=public._me() and status='pending' $$;
create or replace function public.remove_friend(p_other uuid) returns void language sql security definer set search_path=public as
$$ delete from friendships where user_a=least(public._me(),p_other) and user_b=greatest(public._me(),p_other) $$;
create or replace function public.block_user(p_other uuid) returns void language plpgsql security definer set search_path=public as
$$ declare me uuid := public._me(); begin if p_other=me then return; end if;
  insert into blocked_users(blocker,blocked) values(me,p_other) on conflict do nothing;
  delete from friendships where user_a=least(me,p_other) and user_b=greatest(me,p_other);
  update friend_requests set status='cancelled' where status='pending' and ((from_id=me and to_id=p_other) or (from_id=p_other and to_id=me));
  update room_invitations set status='expired' where status='pending' and ((from_id=me and to_id=p_other) or (from_id=p_other and to_id=me)); end $$;
create or replace function public.unblock_user(p_other uuid) returns void language sql security definer set search_path=public as
$$ delete from blocked_users where blocker=public._me() and blocked=p_other $$;
create or replace function public.report_user(p_other uuid,p_reason text) returns void language plpgsql security definer set search_path=public as
$$ declare me uuid := public._me(); begin
  if (select count(*) from reports where reporter=me and created_at>now()-interval '1 hour')>=10 then raise exception 'Çok fazla rapor'; end if;
  insert into reports(reporter,reported,reason) values(me,p_other,left(p_reason,200)); end $$;
create or replace function public.social_state() returns jsonb language sql stable security definer set search_path=public as
$$ select jsonb_build_object(
  'friends',coalesce((select jsonb_agg(public._profile_json(p)||jsonb_build_object('status',public._status(p.id),'last_seen',pr.last_seen) order by p.username)
     from friendships f join player_profiles p on p.id=case when f.user_a=auth.uid() then f.user_b else f.user_a end left join player_presence pr on pr.user_id=p.id
     where f.user_a=auth.uid() or f.user_b=auth.uid()),'[]'),
  'incoming',coalesce((select jsonb_agg(jsonb_build_object('id',r.id,'created_at',r.created_at,'profile',public._profile_json(p)) order by r.id desc)
     from friend_requests r join player_profiles p on p.id=r.from_id where r.to_id=auth.uid() and r.status='pending'),'[]'),
  'outgoing',coalesce((select jsonb_agg(jsonb_build_object('id',r.id,'created_at',r.created_at,'profile',public._profile_json(p)) order by r.id desc)
     from friend_requests r join player_profiles p on p.id=r.to_id where r.from_id=auth.uid() and r.status='pending'),'[]'),
  'blocked',coalesce((select jsonb_agg(public._profile_json(p)) from blocked_users b join player_profiles p on p.id=b.blocked where b.blocker=auth.uid()),'[]'),
  'recent',coalesce((select jsonb_agg(x.j) from (select distinct on (p.id) public._profile_json(p)||jsonb_build_object('at',m2.created_at) j
     from match_history m1 join match_history m2 on m2.room_id=m1.room_id and m2.match_no=m1.match_no and m2.user_id<>m1.user_id
     join player_profiles p on p.id=m2.user_id where m1.user_id=auth.uid() and m1.created_at>now()-interval '14 days' order by p.id,m2.created_at desc limit 20) x),'[]'),
  'unread',(select count(*) from notifications where user_id=auth.uid() and not read)) $$;

-- ---------- notifications ----------
create or replace function public.my_notifications() returns jsonb language sql stable security definer set search_path=public as
$$ select coalesce(jsonb_agg(to_jsonb(n) order by n.id desc),'[]') from (select * from notifications where user_id=auth.uid() order by id desc limit 50) n $$;
create or replace function public.mark_notifications_read() returns void language sql security definer set search_path=public as
$$ update notifications set read=true where user_id=public._me() and not read $$;

-- ---------- rooms ----------
create or replace function public._room_json(r uuid) returns jsonb language sql stable security definer set search_path=public as
$$ select to_jsonb(x)||jsonb_build_object('members',coalesce((select jsonb_agg(public._profile_json(p)||jsonb_build_object('ready',m.ready,'joined_at',m.joined_at,
     'stale',m.last_seen<now()-interval '25 seconds') order by m.joined_at) from room_members m join player_profiles p on p.id=m.user_id where m.room_id=r),'[]'),
   'results',coalesce((select jsonb_agg(jsonb_build_object('user_id',h.user_id,'score',h.score,'place',h.place)) from match_history h where h.room_id=r and h.match_no=x.match_no),'[]'))
   from (select id,code,name,leader_id,max_players,map,mode,visibility,status,seed,match_no from rooms where id=r) x $$;
create or replace function public.get_room(p_room uuid) returns jsonb language sql stable security definer set search_path=public as
$$ select case when public.is_room_member(p_room) then public._room_json(p_room) else null end $$;
create or replace function public.my_room() returns jsonb language sql stable security definer set search_path=public as
$$ select public._room_json(m.room_id) from room_members m join rooms r on r.id=m.room_id where m.user_id=auth.uid() and r.status<>'closed' $$;
create or replace function public.leave_room(p_room uuid) returns void language plpgsql security definer set search_path=public as
$$ declare me uuid := public._me(); nxt uuid; begin
  delete from room_members where room_id=p_room and user_id=me; if not found then return; end if;
  if (select leader_id from rooms where id=p_room)=me then
    select user_id into nxt from room_members where room_id=p_room order by joined_at limit 1;
    if nxt is null then update rooms set status='closed',updated_at=now() where id=p_room;
    else update rooms set leader_id=nxt,updated_at=now() where id=p_room; perform public._notify(nxt,'room_update',jsonb_build_object('room',p_room,'msg','Artık oda liderisin')); end if;
  else perform public._touch_room(p_room); end if;
  if not exists(select 1 from room_members where room_id=p_room) then update rooms set status='closed',updated_at=now() where id=p_room; end if; end $$;
create or replace function public.create_room(p_name text,p_max int,p_map int,p_mode text,p_visibility text) returns jsonb language plpgsql security definer set search_path=public as
$$ declare me uuid := public._me(); rid uuid; c text; old uuid; begin
  if not exists(select 1 from player_profiles where id=me) then raise exception 'Önce kullanıcı adı seç'; end if;
  if (select count(*) from rooms where leader_id=me and created_at>now()-interval '10 minutes')>=10 then raise exception 'Çok fazla oda kurdun, biraz bekle'; end if;
  select room_id into old from room_members where user_id=me; if old is not null then perform public.leave_room(old); end if;
  loop c := upper(substr(md5(random()::text||clock_timestamp()::text),1,6)); exit when not exists(select 1 from rooms where code=c); end loop;
  insert into rooms(code,name,leader_id,max_players,map,mode,visibility)
    values(c,coalesce(nullif(left(trim(p_name),24),''),'Oda'),me,least(greatest(coalesce(p_max,4),2),4),greatest(0,coalesce(p_map,0)),coalesce(p_mode,'race'),coalesce(p_visibility,'friends')) returning id into rid;
  insert into room_members(room_id,user_id,ready) values(rid,me,false);
  return public._room_json(rid); end $$;
create or replace function public.join_room(p_room uuid,p_code text default null,p_invite bigint default null) returns jsonb language plpgsql security definer set search_path=public as
$$ declare me uuid := public._me(); r rooms; inv room_invitations; old uuid; begin
  if p_room is null and p_code is not null then select id into p_room from rooms where code=upper(trim(p_code)); end if;
  select * into r from rooms where id=p_room for update; if not found or r.status='closed' then raise exception 'Oda kapanmış'; end if;
  if exists(select 1 from room_members where room_id=r.id and user_id=me) then return public._room_json(r.id); end if;
  if r.status='playing' then raise exception 'Maç başlamış, bitince tekrar dene'; end if;
  if (select count(*) from room_members where room_id=r.id)>=r.max_players then raise exception 'Oda dolu'; end if;
  if public._blocked(me,r.leader_id) then raise exception 'Bu odaya katılamazsın'; end if;
  if p_invite is not null then select * into inv from room_invitations where id=p_invite and to_id=me and room_id=r.id and status in ('pending','accepted'); end if;
  if inv.id is null and not (r.visibility='public' or (p_code is not null and upper(trim(p_code))=r.code) or (r.visibility='friends' and public._friends(me,r.leader_id))) then raise exception 'Bu oda özel; davet ya da kod gerekli'; end if;
  select room_id into old from room_members where user_id=me; if old is not null then perform public.leave_room(old); end if;
  insert into room_members(room_id,user_id) values(r.id,me); perform public._touch_room(r.id);
  return public._room_json(r.id); end $$;
create or replace function public.list_public_rooms() returns jsonb language sql stable security definer set search_path=public as
$$ select coalesce(jsonb_agg(jsonb_build_object('id',r.id,'name',r.name,'map',r.map,'mode',r.mode,'max',r.max_players,'n',(select count(*) from room_members m where m.room_id=r.id),
   'leader',(select username from player_profiles where id=r.leader_id)) order by r.created_at desc),'[]')
   from rooms r where r.status='lobby' and r.updated_at>now()-interval '30 minutes' and (r.visibility='public' or (r.visibility='friends' and public._friends(auth.uid(),r.leader_id)))
   and (select count(*) from room_members m where m.room_id=r.id)<r.max_players and not public._blocked(auth.uid(),r.leader_id) $$;
create or replace function public.update_room(p_room uuid,p jsonb) returns jsonb language plpgsql security definer set search_path=public as
$$ declare me uuid := public._me(); n int; begin
  if (select leader_id from rooms where id=p_room)<>me then raise exception 'Sadece oda lideri'; end if;
  select count(*) into n from room_members where room_id=p_room;
  update rooms set name=coalesce(nullif(left(trim(p->>'name'),24),''),name), map=coalesce(greatest(0,(p->>'map')::int),map), mode=coalesce(p->>'mode',mode),
    visibility=coalesce(p->>'visibility',visibility), max_players=coalesce(least(greatest((p->>'max')::int,n,2),4),max_players), updated_at=now() where id=p_room and status='lobby';
  update room_members set ready=false where room_id=p_room and (p ? 'map' or p ? 'mode');
  return public._room_json(p_room); end $$;
create or replace function public.set_ready(p_room uuid,p_ready boolean) returns void language plpgsql security definer set search_path=public as
$$ begin update room_members set ready=p_ready,last_seen=now() where room_id=p_room and user_id=public._me(); perform public._touch_room(p_room); end $$;
create or replace function public.room_heartbeat(p_room uuid) returns jsonb language plpgsql security definer set search_path=public as
$$ declare me uuid := public._me(); r rooms; begin
  update room_members set last_seen=now() where room_id=p_room and user_id=me; if not found then return null; end if;
  select * into r from rooms where id=p_room;
  -- leader lost connection for 25 s → earliest connected member becomes leader
  if r.leader_id<>me and (select last_seen from room_members where room_id=p_room and user_id=r.leader_id) < now()-interval '25 seconds'
     and me=(select user_id from room_members where room_id=p_room and last_seen>now()-interval '25 seconds' order by joined_at limit 1) then
    update rooms set leader_id=me,updated_at=now() where id=p_room; end if;
  -- players gone for 90 s are removed
  delete from room_members where room_id=p_room and last_seen<now()-interval '90 seconds';
  if found then perform public._touch_room(p_room); end if;
  return public._room_json(p_room); end $$;
create or replace function public.kick_member(p_room uuid,p_user uuid) returns void language plpgsql security definer set search_path=public as
$$ declare me uuid := public._me(); begin
  if (select leader_id from rooms where id=p_room)<>me or p_user=me then raise exception 'Sadece oda lideri'; end if;
  delete from room_members where room_id=p_room and user_id=p_user;
  if found then perform public._notify(p_user,'room_update',jsonb_build_object('room',p_room,'msg','Odadan çıkarıldın','kicked',true)); perform public._touch_room(p_room); end if; end $$;
create or replace function public.transfer_leader(p_room uuid,p_user uuid) returns void language plpgsql security definer set search_path=public as
$$ declare me uuid := public._me(); begin
  if (select leader_id from rooms where id=p_room)<>me then raise exception 'Sadece oda lideri'; end if;
  if not exists(select 1 from room_members where room_id=p_room and user_id=p_user) then raise exception 'Oyuncu odada değil'; end if;
  update rooms set leader_id=p_user,updated_at=now() where id=p_room;
  perform public._notify(p_user,'room_update',jsonb_build_object('room',p_room,'msg','Artık oda liderisin')); end $$;
create or replace function public.close_room(p_room uuid) returns void language plpgsql security definer set search_path=public as
$$ declare me uuid := public._me(); m record; begin
  if (select leader_id from rooms where id=p_room)<>me then raise exception 'Sadece oda lideri'; end if;
  for m in select user_id from room_members where room_id=p_room and user_id<>me loop perform public._notify(m.user_id,'room_update',jsonb_build_object('room',p_room,'msg','Oda kapatıldı','closed',true)); end loop;
  update rooms set status='closed',updated_at=now() where id=p_room; delete from room_members where room_id=p_room;
  update room_invitations set status='expired' where room_id=p_room and status='pending'; end $$;
create or replace function public.start_match(p_room uuid) returns jsonb language plpgsql security definer set search_path=public as
$$ declare me uuid := public._me(); r rooms; n int; nr int; begin
  select * into r from rooms where id=p_room for update; if r.leader_id<>me then raise exception 'Sadece oda lideri başlatabilir'; end if;
  if r.status<>'lobby' then raise exception 'Maç zaten başladı'; end if;
  select count(*),count(*) filter (where ready or user_id=me) into n,nr from room_members where room_id=p_room;
  if n<2 then raise exception 'En az 2 oyuncu gerekli'; end if;
  if nr<n then raise exception 'Herkes hazır değil'; end if;
  update rooms set status='playing',seed=floor(random()*2147483647)::bigint,match_no=match_no+1,updated_at=now() where id=p_room;
  update room_members set ready=false where room_id=p_room;
  update room_invitations set status='expired' where room_id=p_room and status='pending';
  return public._room_json(p_room); end $$;
create or replace function public.submit_result(p_room uuid,p_match int,p_score int) returns jsonb language plpgsql security definer set search_path=public as
$$ declare me uuid := public._me(); r rooms; begin
  select * into r from rooms where id=p_room; if r.match_no<>p_match or not public.is_room_member(p_room) then return public._room_json(p_room); end if;
  insert into match_history(room_id,match_no,user_id,score) values(p_room,p_match,me,least(greatest(p_score,0),5000)) on conflict do nothing;
  -- all current members finished (or left) → rank and return the room to the lobby
  if not exists(select 1 from room_members m where m.room_id=p_room and m.last_seen>now()-interval '25 seconds' and not exists(select 1 from match_history h where h.room_id=p_room and h.match_no=p_match and h.user_id=m.user_id)) then
    update match_history h set place=x.pl from (select id,rank() over(order by score desc) pl from match_history where room_id=p_room and match_no=p_match) x where h.id=x.id;
    update player_profiles p set wins=wins+1 from match_history h where h.room_id=p_room and h.match_no=p_match and h.place=1 and p.id=h.user_id
      and (select count(*) from match_history where room_id=p_room and match_no=p_match)>1;
    update rooms set status='lobby',updated_at=now() where id=p_room and status='playing';
  else perform public._touch_room(p_room); end if;
  return public._room_json(p_room); end $$;

-- ---------- invitations ----------
create or replace function public.invite_to_room(p_room uuid,p_to uuid) returns text language plpgsql security definer set search_path=public as
$$ declare me uuid := public._me(); r rooms; iid bigint; begin
  select * into r from rooms where id=p_room; if not found or r.status='closed' then raise exception 'Oda kapanmış'; end if;
  if not public.is_room_member(p_room) then raise exception 'Odada değilsin'; end if;
  if r.status='playing' then raise exception 'Maç devam ediyor'; end if;
  if (select count(*) from room_members where room_id=p_room)>=r.max_players then raise exception 'Oda dolu'; end if;
  if public._blocked(me,p_to) then raise exception 'Bu oyuncu davet edilemez'; end if;
  if not public._friends(me,p_to) then raise exception 'Sadece arkadaşlarını davet edebilirsin'; end if;
  if exists(select 1 from room_members where room_id=p_room and user_id=p_to) then return 'member'; end if;
  if exists(select 1 from room_invitations where room_id=p_room and to_id=p_to and status='pending' and expires_at>now()) then return 'invited'; end if;
  if exists(select 1 from room_invitations where from_id=me and to_id=p_to and created_at>now()-interval '15 seconds') then raise exception 'Aynı oyuncuyu bu kadar sık davet edemezsin'; end if;
  if (select count(*) from room_invitations where from_id=me and created_at>now()-interval '10 minutes')>=30 then raise exception 'Çok fazla davet gönderdin'; end if;
  insert into room_invitations(room_id,from_id,to_id) values(p_room,me,p_to) returning id into iid;
  perform public._notify(p_to,'room_invite',jsonb_build_object('invite_id',iid,'room',p_room,'from_id',me,'from',(select username from player_profiles where id=me),
     'mode',r.mode,'map',r.map,'n',(select count(*) from room_members where room_id=p_room),'max',r.max_players,'expires_at',now()+interval '60 seconds'));
  return 'invited'; end $$;
create or replace function public.respond_invite(p_invite bigint,p_accept boolean) returns jsonb language plpgsql security definer set search_path=public as
$$ declare me uuid := public._me(); inv room_invitations; res jsonb; begin
  select * into inv from room_invitations where id=p_invite and to_id=me for update; if not found then raise exception 'Davet bulunamadı'; end if;
  if inv.status<>'pending' then raise exception 'Bu davet artık geçerli değil'; end if;
  if inv.expires_at<now() then update room_invitations set status='expired' where id=p_invite; raise exception 'Davetin süresi doldu'; end if;
  if not p_accept then update room_invitations set status='declined' where id=p_invite; return null; end if;
  res := public.join_room(inv.room_id,null,p_invite);
  update room_invitations set status='accepted' where id=p_invite;
  perform public._notify(inv.from_id,'invite_accepted',jsonb_build_object('from_id',me,'from',(select username from player_profiles where id=me),'room',inv.room_id));
  return res; end $$;

-- ---------- chat ----------
create or replace function public.send_chat(p_room uuid,p_kind text,p_body text) returns void language plpgsql security definer set search_path=public as
$$ declare me uuid := public._me(); b text := left(trim(p_body),80); w text; begin
  if not public.is_room_member(p_room) then raise exception 'Odada değilsin'; end if;
  if (select count(*) from chat_messages where room_id=p_room and user_id=me and created_at>now()-interval '10 seconds')>=6 then raise exception 'Çok hızlı yazıyorsun'; end if;
  if exists(select 1 from chat_messages where room_id=p_room and user_id=me and created_at>now()-interval '30 seconds' and body=b and kind='text') then raise exception 'Aynı mesajı tekrar gönderemezsin'; end if;
  if p_kind not in ('text','quick','emote') or b='' then raise exception 'Geçersiz mesaj'; end if;
  if p_kind='text' then foreach w in array array['siktir','orospu','yarrak','pezevenk','kahpe','amk','amq','sik','yarak','ibne','fuck','shit','bitch','cunt','nigg','whore'] loop
      b := regexp_replace(b,w,repeat('*',char_length(w)),'gi'); end loop; end if;
  insert into chat_messages(room_id,user_id,kind,body) values(p_room,me,p_kind,b); end $$;
create or replace function public.room_chat(p_room uuid) returns jsonb language sql stable security definer set search_path=public as
$$ select coalesce(jsonb_agg(jsonb_build_object('id',c.id,'user_id',c.user_id,'kind',c.kind,'body',c.body,'at',c.created_at,'u',p.username) order by c.id),'[]')
   from (select * from chat_messages where room_id=p_room and public.is_room_member(p_room) order by id desc limit 40) c join player_profiles p on p.id=c.user_id
   where not exists(select 1 from blocked_users b where b.blocker=auth.uid() and b.blocked=c.user_id) $$;

-- ---------- permissions ----------
revoke all on all tables in schema public from anon, authenticated;
grant select on all tables in schema public to authenticated;
revoke execute on all functions in schema public from anon, public;
grant execute on all functions in schema public to authenticated;
-- usernames can be checked before an account exists (sign-up form)
grant execute on function public.username_available(text) to anon;
-- username rule: letters and digits only (3-20)
alter table public.player_profiles drop constraint if exists username_format;
alter table public.player_profiles add constraint username_format check (username ~ '^[A-Za-z0-9]{3,20}$') not valid;
