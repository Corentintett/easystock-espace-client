// Ce que le contrôle détecte, en quatre familles.
const FAMILLES = [
  { titre: "Vol", detail: "Véhicule volé, certificat d'immatriculation volé ou perdu." },
  { titre: "Gages et oppositions", detail: "Gage, opposition au transfert, déclaration valant saisie." },
  { titre: "Véhicule endommagé", detail: "Véhicule placé en procédure VE." },
  { titre: "Immobilisation", detail: "Immatriculation suspendue ou annulée." },
];

export default function Detections() {
  return (
    <section className="grille" aria-label="Ce qui est détecté">
      {FAMILLES.map((f) => (
        <div key={f.titre} className="carte"><h2>{f.titre}</h2><p className="discret">{f.detail}</p></div>
      ))}
    </section>
  );
}
