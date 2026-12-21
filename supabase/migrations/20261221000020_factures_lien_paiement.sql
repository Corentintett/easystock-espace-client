-- Lien de paiement d'une facture : une page Stripe (lien de paiement, facture
-- ou paiement hébergé) où le client règle par carte ou prélèvement SEPA.
-- Posé par l'opérateur sur une facture à payer ; le client le lit avec la facture.

alter table factures add column lien_paiement text
  check (lien_paiement ~ '^https://(buy|invoice|checkout)\.stripe\.com/[^[:space:]]+$');

create function facture_poser_lien(p_facture uuid, p_lien text) returns void
language plpgsql security definer set search_path = public as $$
declare f factures; v_lien text := nullif(trim(coalesce(p_lien, '')), '');
begin
  perform exiger_operateur();
  select * into f from factures where id = p_facture for update;
  if f.id is null then raise exception 'Facture introuvable' using errcode = 'P0002'; end if;
  if f.statut = 'payee' then
    raise exception 'Cette facture est déjà payée : elle n''a plus besoin de lien'
      using errcode = '22023';
  end if;
  update factures set lien_paiement = v_lien where id = p_facture;
exception
  when check_violation then
    raise exception 'Collez un lien Stripe en https (buy.stripe.com, invoice.stripe.com ou checkout.stripe.com)'
      using errcode = '22023';
end $$;

revoke execute on function facture_poser_lien(uuid, text) from public, anon;
grant execute on function facture_poser_lien(uuid, text) to authenticated;
