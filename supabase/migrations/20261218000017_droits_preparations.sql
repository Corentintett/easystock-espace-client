-- Droits d'exécution des fonctions ajoutées le 18/12 : rien pour anon ; les
-- fonctions internes ne sont pas appelables depuis le site.

revoke execute on all functions in schema public from public, anon;
revoke execute on function exiger_operateur(), exiger_service(uuid, text), vues_obligatoires(),
  preparation_demande_valide(date, text), preparation_reprise_valide(uuid, uuid),
  preparation_a_traiter(uuid, text[]), espace_du_chemin_facture(text),
  facture_valider(uuid, text, date, text, uuid[]) from authenticated;
-- Appelées par la sécurité par ligne.
grant execute on function est_operateur(), photo_deposable(text), facture_visible(uuid),
  facture_fichier_visible(text), facture_fichier_deposable(text) to authenticated;
-- Actions du site.
grant execute on function
  preparation_demander(uuid, text, date, text, text, uuid), preparation_annuler(uuid),
  preparation_planifier(uuid, date), preparation_commencer(uuid), preparation_refuser(uuid, text),
  preparation_photo_ajouter(uuid, text, text, timestamptz), preparation_terminer(uuid),
  preparation_constater_absence(uuid, text, text),
  facture_deposer(uuid, text, date, numeric, numeric, text, uuid[]),
  facture_marquer_payee(uuid, date) to authenticated;
