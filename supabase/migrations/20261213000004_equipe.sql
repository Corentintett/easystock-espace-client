-- Équipe : l'admin invite, change les rôles ; une personne invitée est
-- rattachée à son compte quand elle se connecte la première fois.

create function membre_inviter(p_espace uuid, p_email text, p_nom text,
  p_role text, p_perimetre text) returns uuid
language plpgsql security definer set search_path = public as $$
declare v_id uuid;
begin
  perform exiger_role(p_espace, array['admin']);
  insert into membres (espace_id, email, nom, role, perimetre, user_id)
  values (p_espace, lower(trim(p_email)), trim(p_nom), p_role,
    nullif(trim(p_perimetre), ''),
    (select id from auth.users where lower(email) = lower(trim(p_email))))
  returning id into v_id;
  return v_id;
exception when unique_violation then
  raise exception 'Cette personne fait déjà partie de l''espace' using errcode = '23505';
end $$;

create function membre_modifier(p_membre uuid, p_role text, p_perimetre text)
returns void language plpgsql security definer set search_path = public as $$
declare m membres;
begin
  select * into m from membres where id = p_membre;
  if m.id is null then raise exception 'Membre introuvable' using errcode = 'P0002'; end if;
  perform exiger_role(m.espace_id, array['admin']);
  if m.role = 'admin' and p_role <> 'admin' and (select count(*) from membres
    where espace_id = m.espace_id and role = 'admin') = 1 then
    raise exception 'Il faut garder au moins un admin dans l''espace' using errcode = '22023';
  end if;
  update membres set role = p_role, perimetre = nullif(trim(p_perimetre), '')
  where id = p_membre;
end $$;

create function membres_rattacher() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  update membres set user_id = new.id
  where lower(email) = lower(new.email) and user_id is null;
  return new;
end $$;

create trigger rattacher_aux_espaces after insert on auth.users
  for each row execute function membres_rattacher();
