create schema atlas_prive;
revoke all on schema atlas_prive from public, anon, authenticated;
grant usage on schema atlas_prive to anon;
create table atlas_prive.acces (
  unique_acces boolean primary key check (unique_acces),
  empreinte bytea not null check (octet_length(empreinte)=32)
);
alter table atlas_prive.acces enable row level security;
revoke all on atlas_prive.acces from public, anon, authenticated;

create function atlas_prive.facturation(jour date) returns jsonb
language sql stable security invoker set search_path='' as $$
  with montants as (
    select jour-i as date_emission, coalesce(sum(montant_ttc)*100,0)::bigint as montant, count(f.id) as nombre
    from generate_series(0,29) i left join public.factures f on emise_le=jour-i
    group by 1
  )
  select jsonb_build_object(
    'serie',jsonb_agg(montant order by date_emission),'facture',sum(montant),'factures',sum(nombre),
    'aPayer',(select count(*) from public.factures where statut='a_payer'),
    'encours',(select coalesce(sum(montant_ttc)*100,0)::bigint from public.factures where statut='a_payer')
  ) from montants
$$;

create function atlas_prive.exploitation(debut timestamptz) returns jsonb
language sql stable security invoker set search_path='' as $$
  select jsonb_build_object(
    'espaces',(select count(*) from public.espaces),
    'vehicules',(select count(*) from public.vehicules where sorti_le is null),
    'controles',(select count(*) from public.controles where controle_le between debut and now()),
    'alertes',(select count(*) from public.alertes where etape <> 'levee'),
    'demandes',count(*) filter(where statut='demandee'),
    'planifiees',count(*) filter(where statut='planifiee'),
    'enCours',count(*) filter(where statut='en_cours'),
    'faites',count(*) filter(where statut='faite' and cloturee_le between debut and now()),
    'nonRealisees',count(*) filter(where statut='non_realisee' and cloturee_le between debut and now())
  ) from public.preparations
$$;

create function atlas_prive.lire() returns jsonb
language plpgsql stable security definer set search_path='' as $$
declare
  cle text := nullif(current_setting('request.headers',true),'')::jsonb->>'x-atlas';
  jour date := (now() at time zone 'Europe/Paris')::date;
begin
  if length(cle) is distinct from 64 or not exists (
    select 1 from atlas_prive.acces where empreinte=sha256(convert_to(cle,'UTF8'))
  ) then
    raise insufficient_privilege using message='Accès refusé';
  end if;
  return jsonb_build_object('mesure',now()) || atlas_prive.facturation(jour)
    || atlas_prive.exploitation((jour-29)::timestamp at time zone 'Europe/Paris');
end $$;

create function public.atlas_activite() returns jsonb
language sql stable security invoker set search_path='' as $$
  select atlas_prive.lire()
$$;
revoke execute on all functions in schema atlas_prive from public, anon, authenticated;
revoke execute on function public.atlas_activite() from public, anon, authenticated;
grant execute on function atlas_prive.lire(), public.atlas_activite() to anon;
