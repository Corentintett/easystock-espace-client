// Faux client Supabase pour les tests : renvoie les lignes données par
// table ou par fonction, et note chaque appel pour les vérifier.
const FILTRES = ["select", "eq", "neq", "is", "in", "gte", "ilike", "order", "range", "limit"];

// En mode « filtrer » (démo), eq, neq et in sur une colonne présente sont appliqués.
const GARDER = { eq: (a, b) => a === b, neq: (a, b) => a !== b, in: (a, b) => b.includes(a) };
function appliquer(lignes, appels) {
  return appels.filter(([nom]) => nom in GARDER).reduce(
    (reste, [nom, colonne, valeur]) => reste.filter((l) => !(colonne in l) || GARDER[nom](l[colonne], valeur)), lignes);
}

function requete(table, { tables, erreurs, filtrer }, appels) {
  const chaine = { appels: [] };
  for (const nom of FILTRES) chaine[nom] = (...args) => { chaine.appels.push([nom, ...args]); return chaine; };
  const lignes = () => (filtrer ? appliquer(tables[table] ?? [], chaine.appels) : tables[table] ?? []);
  const reponse = () => erreurs[table]
    ? { data: null, error: erreurs[table] }
    : { data: lignes(), error: null, count: lignes().length };
  chaine.single = () => { chaine.unique = true; return chaine; };
  // Imite le constructeur de requêtes de Supabase, qui est lui-même « thenable ».
  // oxlint-disable-next-line unicorn/no-thenable
  chaine.then = (ok, ko) => {
    const r = reponse();
    return Promise.resolve({ ...r, data: chaine.unique && r.data ? r.data[0] : r.data }).then(ok, ko);
  };
  appels.push({ table, chaine });
  return chaine;
}

// Avec « garder » (démo), un fichier déposé se relit ensuite par un lien local.
function stockage({ erreurs, fichiers, lienParDefaut, garder }, appels) {
  return {
    from: (bucket) => ({
      upload: (chemin, fichier) => {
        appels.push({ upload: bucket, chemin, fichier });
        if (garder && !erreurs.upload) fichiers[chemin] = garder(fichier);
        return Promise.resolve({ data: { path: chemin }, error: erreurs.upload ?? null });
      },
      createSignedUrl: (chemin) => Promise.resolve({ data: { signedUrl: fichiers[chemin] ?? lienParDefaut(chemin) }, error: null }),
    }),
  };
}

const lienSigne = (chemin) => `https://signe/${chemin}`;

export function fauxSupabase({ tables = {}, rpc = {}, erreurs = {}, fichiers = {}, filtrer = false, lienParDefaut = lienSigne, garder = null } = {}) {
  const appels = [];
  const appelerRpc = (nom, args) => {
    appels.push({ rpc: nom, args });
    if (erreurs[nom]) return Promise.resolve({ data: null, error: erreurs[nom] });
    const donnee = typeof rpc[nom] === "function" ? rpc[nom](args) : rpc[nom];
    return Promise.resolve({ data: donnee ?? null, error: null });
  };
  return { from: (t) => requete(t, { tables, erreurs, filtrer }, appels), rpc: appelerRpc, storage: stockage({ erreurs, fichiers, lienParDefaut, garder }, appels), appels };
}
