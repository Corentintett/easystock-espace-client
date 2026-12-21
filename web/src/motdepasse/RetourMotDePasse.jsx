export default function RetourMotDePasse({ etat }) {
  if (etat.statut === "fait") return <p role="status" className="carte succes">Mot de passe enregistré : il servira à votre prochaine connexion.</p>;
  if (etat.statut === "erreur") return <p role="alert" className="carte erreur">{etat.erreur.message}</p>;
  return null;
}
