// « Serveur » de la démo : les fonctions de la base rejouées en mémoire, pour que
// le parcours se suive d'un écran à l'autre. Les règles restent dans la base : ici
// on ne fait qu'enregistrer.
const trouver = (lignes, id) => lignes.find((l) => l.id === id);

function changer(tables, maintenant) {
  return (statut, autres = {}) => ({ p_preparation: id, ...args }) => {
    const p = trouver(tables.preparations, id);
    Object.assign(p, { statut, ...(typeof autres === "function" ? autres(args, maintenant()) : autres) });
    return null;
  };
}

function demander(tables, maintenant) {
  return ({ p_vehicule, p_type, p_souhaitee_le, p_lieu, p_commentaire, p_reprend }) => {
    const v = trouver(tables.vehicules, p_vehicule);
    const id = `demo-${tables.preparations.length + 1}`;
    tables.preparations.unshift({ id, espace_id: v.espace_id, vehicule_id: v.id, plaque: v.plaque, modele: v.modele, type: p_type,
      statut: "demandee", souhaitee_le: p_souhaitee_le, lieu: p_lieu, commentaire: p_commentaire || null, reprend_id: p_reprend,
      demandee_le: maintenant(), espace: trouver(tables.espaces, v.espace_id), factures: [] });
    return id;
  };
}

function ajouterPhoto(tables, maintenant) {
  return ({ p_preparation, p_vue, p_chemin, p_prise_le }) => {
    const id = `photo-${tables.preparation_photos.length + 1}`;
    tables.preparation_photos.push({ id, preparation_id: p_preparation, vue: p_vue, chemin: p_chemin,
      prise_le: p_prise_le, deposee_le: maintenant(), deposee_par: "Corentin" });
    return id;
  };
}

function deposerFacture(tables) {
  return ({ p_espace, p_numero, p_emise_le, p_montant_ht, p_montant_ttc, p_chemin, p_preparations }) => {
    const facture = { id: `facture-${tables.factures.length + 1}`, espace_id: p_espace, numero: p_numero, emise_le: p_emise_le,
      montant_ht: p_montant_ht, montant_ttc: p_montant_ttc, statut: "a_payer", payee_le: null, chemin: p_chemin,
      espace: trouver(tables.espaces, p_espace), preparations: (p_preparations ?? []).map((id) => ({ preparation_id: id })) };
    tables.factures.unshift(facture);
    for (const id of p_preparations ?? []) {
      tables.facture_preparations.push({ preparation_id: id, facture_id: facture.id, facture });
      trouver(tables.preparations, id).factures.push({ facture_id: facture.id });
    }
    return facture.id;
  };
}

function deposerDocument(tables, maintenant) {
  return ({ p_espace, p_type, p_titre, p_date, p_chemin }) => {
    const id = `document-${tables.documents.length + 1}`;
    tables.documents.unshift({ id, espace_id: p_espace, type: p_type, titre: p_titre.trim(), date_document: p_date, chemin: p_chemin,
      deposee_le: maintenant(), deposee_par: "Corentin", espace: { nom: trouver(tables.espaces, p_espace).nom } });
    return id;
  };
}

export function actionsDemo(tables, maintenant = () => new Date().toISOString()) {
  const passer = changer(tables, maintenant);
  const clore = (statut, autres = () => ({})) => passer(statut, (args, le) => ({ cloturee_le: le, operateur: "Corentin", ...autres(args) }));
  return {
    preparation_demander: demander(tables, maintenant),
    preparation_annuler: passer("annulee", (_, le) => ({ cloturee_le: le })),
    preparation_planifier: passer("planifiee", ({ p_le }) => ({ planifiee_le: p_le })),
    preparation_commencer: passer("en_cours", (_, le) => ({ commencee_le: le, operateur: "Corentin" })),
    preparation_refuser: clore("refusee", ({ p_motif }) => ({ motif: p_motif })),
    preparation_terminer: clore("faite"),
    preparation_constater_absence: clore("non_realisee", ({ p_motif, p_note }) => ({ motif_non_realisation: p_motif, motif: p_note || null })),
    preparation_photo_ajouter: ajouterPhoto(tables, maintenant),
    facture_deposer: deposerFacture(tables),
    document_deposer: deposerDocument(tables, maintenant),
    facture_poser_lien: ({ p_facture, p_lien }) => { trouver(tables.factures, p_facture).lien_paiement = p_lien; return null; },
    facture_marquer_payee: ({ p_facture, p_payee_le }) => { Object.assign(trouver(tables.factures, p_facture), { statut: "payee", payee_le: p_payee_le }); return null; },
  };
}
