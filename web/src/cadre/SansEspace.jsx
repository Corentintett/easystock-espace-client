export default function SansEspace({ email, onDeconnexion }) {
  return (
    <div className="connexion">
      <div role="alert" className="carte">
        <h2>Aucun espace pour cette adresse</h2>
        <p>{email} n'est rattachée à aucun espace client. Demandez à l'admin de votre entreprise de vous ajouter depuis la page Équipe.</p>
        <button type="button" className="bouton clair" onClick={onDeconnexion}>Se déconnecter</button>
      </div>
    </div>
  );
}
