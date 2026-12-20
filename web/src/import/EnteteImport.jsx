// En-tête de la page Import : avec le contrôle SIV, deux étapes (flotte, puis
// cartes grises) ; sans lui, la flotte seule.
export default function EnteteImport({ avecSiv }) {
  return (
    <header><div className="surtitre">Importer</div>
      <h1>{avecSiv ? "Votre flotte et vos cartes grises" : "Votre flotte"}</h1>
      <p className="sous-titre">{avecSiv
        ? "Deux étapes : la liste des véhicules à surveiller, puis la carte grise de chacun. Les véhicules prêts entrent dans le prochain passage de nuit."
        : "La liste de vos véhicules, tenue à jour par un fichier : celui que vous déposez remplace le précédent."}</p>
    </header>
  );
}
