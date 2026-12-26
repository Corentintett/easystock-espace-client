begin;
\ir jeu_preparations.sql
set timezone='Europe/Paris';
insert into public.factures(espace_id,numero,emise_le,montant_ht,montant_ttc,chemin,deposee_par)
select id,jour::text,current_date-jour,100,120.01,jour::text,'test'
from espaces cross join unnest(array[0,29,30]) jour where nom='Autre Loueur';
insert into atlas_prive.acces values(true,sha256(convert_to(repeat('x',64),'UTF8')));
set role anon;
do $$
begin
  perform public.atlas_activite();
  raise exception 'accès sans secret';
exception when insufficient_privilege then return;
end $$;
set local request.headers='{"x-atlas":"invalide"}';
do $$
begin
  perform public.atlas_activite();
  raise exception 'secret incorrect accepté';
exception when insufficient_privilege then return;
end $$;
select set_config('request.headers',json_build_object('x-atlas',repeat('x',64))::text,true);
do $$
declare d jsonb := public.atlas_activite();
begin
  assert d @> '{"factures":2,"facture":24002,"encours":36003,"demandes":1,"planifiees":1,"enCours":1}';
  assert jsonb_array_length(d->'serie')=30 and d->'serie'->>0='12001' and d->'serie'->>29='12001';
  assert not has_function_privilege('authenticated','public.atlas_activite()','execute');
  assert not has_table_privilege('anon','atlas_prive.acces','select');
end $$;
rollback;
