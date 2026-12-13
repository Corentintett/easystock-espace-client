import useChargement from "../donnees/useChargement.js";
import { lireEquipe } from "../donnees/lecture.api.js";
import Etat from "../commun/Etat.jsx";
import { role, ORDRE_ROLES } from "../commun/libelles.js";
import Invitation from "./Invitation.jsx";
import LigneMembre from "./LigneMembre.jsx";

export default function Equipe({ contexte }) {
  const { supabase, espaceId, membre } = contexte;
  const etat = useChargement(() => lireEquipe(supabase, espaceId), [supabase, espaceId]);
  if (membre.role !== "admin") return <p role="alert" className="carte erreur">Cette page est réservée aux admins de votre espace.</p>;
  return (<>
    <header><div className="surtitre">Administration</div><h1>Votre équipe et ses accès</h1>
      <p className="sous-titre">Chaque personne ne voit que les véhicules de votre espace, et de son périmètre si elle en a un.</p></header>
    <Invitation supabase={supabase} espaceId={espaceId} onInvite={etat.recharger} />
    <section className="carte">
      <Etat etat={etat}>{(membres) => (<>
        <div className="entete"><h2>Membres ({membres.length})</h2><span className="discret">Connexion par lien envoyé par mail</span></div>
        <div className="tableau"><table>
          <thead><tr><th>Personne</th><th>Rôle</th><th>Périmètre</th><th>Dernière visite</th><th><span className="sr">Action</span></th></tr></thead>
          <tbody>{membres.map((m) => <LigneMembre key={m.id} supabase={supabase} membre={m} onModifie={etat.recharger} />)}</tbody>
        </table></div>
      </>)}</Etat>
    </section>
    <section className="grille">{ORDRE_ROLES.toReversed().map((r) => <div key={r} className="carte"><h2>{role(r).libelle}</h2><p className="discret">{role(r).detail}</p></div>)}</section>
  </>);
}
