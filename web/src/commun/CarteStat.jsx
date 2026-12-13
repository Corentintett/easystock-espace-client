export default function CarteStat({ titre, valeur, detail }) {
  return (
    <div className="carte">
      <div className="discret">{titre}</div>
      <div className="chiffre">{valeur}</div>
      <div className="discret">{detail}</div>
    </div>
  );
}
