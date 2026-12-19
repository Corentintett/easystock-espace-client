-- Dépôt d'un document dans l'espace d'un client : par l'opérateur seulement.

create function document_valider(p_espace uuid, p_type text, p_titre text, p_date date,
  p_chemin text) returns void
language plpgsql stable security definer set search_path = public as $$
begin
  if p_type is null or not p_type = any (types_document()) then
    raise exception 'Type de document inconnu' using errcode = '22023';
  end if;
  if length(trim(coalesce(p_titre, ''))) = 0 then
    raise exception 'Indiquez le titre du document' using errcode = '22023';
  end if;
  if p_date is null or p_date > current_date then
    raise exception 'La date du document est absente ou dans le futur' using errcode = '22023';
  end if;
  if espace_du_chemin_document(p_chemin) is distinct from p_espace then
    raise exception 'Le PDF doit être rangé dans le dossier documents de l''espace'
      using errcode = '22023';
  end if;
end $$;

create function document_deposer(p_espace uuid, p_type text, p_titre text, p_date date,
  p_chemin text) returns uuid
language plpgsql security definer set search_path = public as $$
declare o operateurs; v_id uuid;
begin
  o := exiger_operateur();
  perform document_valider(p_espace, p_type, p_titre, p_date, p_chemin);
  insert into documents (espace_id, type, titre, date_document, chemin, deposee_par)
  values (p_espace, p_type, trim(p_titre), p_date, p_chemin, o.nom)
  returning id into v_id;
  return v_id;
exception
  when unique_violation then
    raise exception 'Un document est déjà rangé à cet emplacement' using errcode = '23505';
end $$;

revoke execute on all functions in schema public from public, anon;
revoke execute on function types_document(), espace_du_chemin_document(text),
  document_valider(uuid, text, text, date, text) from authenticated;
-- Appelées par la sécurité par ligne.
grant execute on function document_visible(uuid), document_fichier_visible(text),
  document_fichier_deposable(text) to authenticated;
-- Action du site.
grant execute on function document_deposer(uuid, text, text, date, text) to authenticated;
