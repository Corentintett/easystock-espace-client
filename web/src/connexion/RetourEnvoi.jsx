export default function RetourEnvoi({ etat }) {
  if (etat.statut === "envoye") return <p role="status" className="carte succes">Lien envoyé à {etat.email}. Ouvrez-le depuis ce navigateur.</p>;
  if (etat.statut === "erreur") return <p role="alert" className="carte erreur">{etat.erreur.message}</p>;
  return null;
}
