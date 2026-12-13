import { useEffect, useState } from "react";

const depuis = (session) =>
  session ? { statut: "connecte", user: session.user } : { statut: "deconnecte", user: null };

export default function useSession(supabase) {
  const [etat, setEtat] = useState({ statut: "chargement", user: null });
  useEffect(() => {
    supabase.auth.getSession().then(({ data, error }) => {
      if (error) setEtat({ statut: "deconnecte", user: null, erreur: error });
      else setEtat(depuis(data.session));
    });
    const { data } = supabase.auth.onAuthStateChange((_evenement, session) => setEtat(depuis(session)));
    return () => data.subscription.unsubscribe();
  }, [supabase]);
  return etat;
}
