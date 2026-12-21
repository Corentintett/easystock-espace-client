-- Lien de paiement Stripe d'une facture : posé par l'opérateur sur une facture à
-- payer, lu par les admins de tout l'espace. Seules des pages Stripe sont admises.
\ir jeu_preparations.sql
select pg_temp.en_tant_que('00000000-0000-0000-0000-0000000000e1');
set role authenticated;
create temp table f1 as select facture_deposer('10000000-0000-0000-0000-00000000000a',
  'F-2026-010', current_date, 100, 120,
  '10000000-0000-0000-0000-00000000000a/factures/F-2026-010.pdf', null) id;
do $$ begin
  assert (select lien_paiement from factures) is null, 'une facture déposée n''a pas de lien';
end $$;
select facture_poser_lien((select id from f1), ' https://buy.stripe.com/test_14k5mN0aB ');
do $$ begin
  assert (select lien_paiement from factures) = 'https://buy.stripe.com/test_14k5mN0aB',
    'le lien est posé, sans les espaces autour';
end $$;
select facture_poser_lien((select id from f1), 'https://invoice.stripe.com/i/acct_1/live_x');
select pg_temp.doit_refuser($$select facture_poser_lien((select id from f1),
  'https://buy.stripe.com.pirate.fr/x')$$, 'domaine qui imite Stripe');
select pg_temp.doit_refuser($$select facture_poser_lien((select id from f1),
  'http://buy.stripe.com/x')$$, 'lien sans https');
select pg_temp.doit_refuser($$select facture_poser_lien((select id from f1),
  'javascript:alert(1)')$$, 'lien qui n''est pas une page web');
select pg_temp.doit_refuser($$select facture_poser_lien(gen_random_uuid(),
  'https://buy.stripe.com/x')$$, 'facture introuvable');
select facture_poser_lien((select id from f1), null);
do $$ begin
  assert (select lien_paiement from factures) is null, 'un lien vide retire le lien';
end $$;
select facture_poser_lien((select id from f1), 'https://buy.stripe.com/test_14k5mN0aB');
select facture_marquer_payee((select id from f1), current_date);
select pg_temp.doit_refuser($$select facture_poser_lien((select id from f1),
  'https://buy.stripe.com/autre')$$, 'facture déjà payée');
reset role;

-- Camille, admin de tout l'espace, lit le lien mais ne le change pas.
select pg_temp.en_tant_que('00000000-0000-0000-0000-0000000000a1');
set role authenticated;
do $$ begin
  assert (select lien_paiement from factures) = 'https://buy.stripe.com/test_14k5mN0aB',
    'Camille lit le lien de paiement';
end $$;
select pg_temp.doit_refuser($$select facture_poser_lien((select id from f1),
  'https://buy.stripe.com/x')$$, 'un client ne pose pas de lien');
do $$ begin
  update factures set lien_paiement = 'https://buy.stripe.com/x';
  raise exception 'modification directe du lien acceptée';
exception when insufficient_privilege then null;
end $$;
reset role;
