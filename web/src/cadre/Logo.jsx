// Logo EasyStock, d'après easystock-logo-principal.png : deux barres noires,
// une barre rouille inclinée, puis « Easy » fin et « Stock » gras.
export default function Logo() {
  return (
    <div className="logo" aria-label="EasyStock" role="img">
      <svg viewBox="0 0 48 46" width="30" height="29" aria-hidden="true">
        <rect x="0" y="2" width="11" height="42" fill="#1c1c1a" />
        <rect x="16" y="2" width="11" height="42" fill="#1c1c1a" />
        <rect x="33" y="2" width="11" height="42" fill="#9d3b27" transform="rotate(15 38.5 23)" />
      </svg>
      <span className="logo-nom">Easy<b>Stock</b></span>
    </div>
  );
}
