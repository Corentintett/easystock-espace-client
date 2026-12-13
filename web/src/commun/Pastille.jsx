export default function Pastille({ ton = "gris", children }) {
  return <span className={`pastille ton-${ton}`}>{children}</span>;
}
