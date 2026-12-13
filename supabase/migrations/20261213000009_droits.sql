-- Droits d'exécution : rien pour anon ; les fonctions internes ne sont
-- pas appelables depuis le site, seules les actions le sont.

revoke execute on all functions in schema public from public, anon;
revoke execute on function exiger_role(uuid, text[]), exiger_admin_complet(uuid), vehicule_traitable(uuid),
  flotte_lignes_valides(jsonb), membres_rattacher() from authenticated;
grant execute on function alerte_traiter(uuid, text, uuid, text),
  controle_demander(uuid), carte_grise_deposer(uuid, text), visite_noter(uuid),
  membre_inviter(uuid, text, text, text, text), membre_modifier(uuid, text, text),
  flotte_importer(uuid, jsonb), espace_synthese(uuid), espace_synthese_controles(uuid)
  to authenticated;
