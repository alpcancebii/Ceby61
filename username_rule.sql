-- LAST SOUL · kullanıcı adı kuralı: sadece harf ve rakam (3-20)
create or replace function public.username_available(p_name text) returns jsonb language plpgsql stable security definer set search_path=public as
$$ begin
  if p_name !~ '^[A-Za-z0-9]{3,20}$' then return jsonb_build_object('ok',false,'reason','3-20 karakter, sadece harf ve rakam'); end if;
  if public._bad_name(p_name) then return jsonb_build_object('ok',false,'reason','Bu kullanıcı adı uygun değil'); end if;
  if exists(select 1 from player_profiles where lower(username)=lower(p_name) and id<>coalesce(auth.uid(),'00000000-0000-0000-0000-000000000000')) then return jsonb_build_object('ok',false,'reason','Bu kullanıcı adı alınmış'); end if;
  return jsonb_build_object('ok',true); end $$;
grant execute on function public.username_available(text) to anon, authenticated;
alter table public.player_profiles drop constraint if exists username_format;
alter table public.player_profiles add constraint username_format check (username ~ '^[A-Za-z0-9]{3,20}$') not valid;
