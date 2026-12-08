-- =====================================================================
-- LAST SOUL · BÜTÜN HESAPLARI SIFIRLA  (GERİ ALINAMAZ)
-- Supabase > SQL Editor > New query > yapıştır > Run
-- Silinenler: tüm kullanıcı hesapları, kullanıcı adları, arkadaşlıklar, istekler,
-- odalar, davetler, sohbetler, bildirimler, maç geçmişi, bulut yedekleri.
-- Silinmeyenler: oyuncuların kendi telefonlarındaki oyun ilerlemesi (kristal, seviye, ruhlar).
-- =====================================================================
grant execute on function public.username_available(text) to anon;
truncate public.chat_messages, public.match_history, public.room_invitations, public.room_members,
  public.rooms, public.notifications, public.friend_requests, public.friendships, public.blocked_users,
  public.reports, public.player_presence, public.player_saves, public.player_profiles restart identity cascade;
delete from auth.users;
