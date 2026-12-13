-- Chiffres de l'accueil, calculés côté base (12 000 véhicules ne passent
-- pas par le navigateur). Fonctions « invoker » : la sécurité par ligne
-- s'applique, chacun compte son périmètre et rien d'autre.

create function espace_synthese_controles(p_espace uuid) returns jsonb
language sql stable security invoker set search_path = public as $$
  with c as (select * from controles where espace_id = p_espace),
  nuit as (select * from c where controle_le > (select max(controle_le) from c) - interval '12 hours')
  select jsonb_build_object(
    'dernier_passage', (select max(controle_le) from c),
    'nuit', (select jsonb_object_agg(resultat, n) from
      (select resultat, count(*) n from nuit group by 1) r),
    'controles_30_jours', (select count(distinct vehicule_id) from c
      where controle_le > now() - interval '30 days'),
    'demandes_en_attente', (select count(*) from demandes_controle
      where espace_id = p_espace and traitee_le is null))
$$;

create function espace_synthese(p_espace uuid) returns jsonb
language sql stable security invoker set search_path = public as $$
  with v as (select * from vehicules where espace_id = p_espace and sorti_le is null),
  a as (select * from alertes where espace_id = p_espace)
  select jsonb_build_object(
    'vehicules', (select count(*) from v),
    'alertes_ouvertes', (select count(*) from a where etape <> 'levee'),
    'nouvelles', (select count(*) from a where etape = 'nouvelle'),
    'levees_mois', (select count(*) from a where levee_le >= date_trunc('month', now())),
    'delai_moyen_jours', (select round(avg(extract(epoch from levee_le - ouverte_le)) / 86400)
      from a where levee_le >= now() - interval '90 days'),
    'papiers', (select jsonb_object_agg(carte_grise_etat, n) from
      (select carte_grise_etat, count(*) n from v group by 1) p),
    'prochains_7_jours', (select count(*) from v where prochain_controle_le <= current_date + 7))
    || espace_synthese_controles(p_espace)
$$;
