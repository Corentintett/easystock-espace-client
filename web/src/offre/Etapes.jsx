// Le fonctionnement du contrôle, de la carte grise à la levée de l'alerte.
const ETAPES = [
  "La carte grise est lue.",
  "Le SIV est interrogé chaque nuit.",
  "L'alerte arrive le matin.",
  "Le dossier est suivi jusqu'à la levée, avec un récapitulatif chaque semaine.",
];

export default function Etapes() {
  return (
    <section className="carte">
      <h2>Comment ça marche</h2>
      <ol className="etapes">{ETAPES.map((e) => <li key={e}>{e}</li>)}</ol>
    </section>
  );
}
