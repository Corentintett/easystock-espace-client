// Plaques au format SIV (AA-123-AA). Les anciens numéros FNI sont refusés.
const SIV = /^([A-Z]{2})[\s-]?(\d{3})[\s-]?([A-Z]{2})$/;
const DANS_UN_NOM = /(?:^|[^A-Z0-9])([A-Z]{2})[\s_-]?(\d{3})[\s_-]?([A-Z]{2})(?:[^A-Z0-9]|$)/;

export function normaliserPlaque(texte) {
  const trouve = String(texte ?? "").trim().toUpperCase().match(SIV);
  return trouve ? `${trouve[1]}-${trouve[2]}-${trouve[3]}` : null;
}

export function plaqueDuNomDeFichier(nom) {
  const trouve = nom.toUpperCase().match(DANS_UN_NOM);
  return trouve ? `${trouve[1]}-${trouve[2]}-${trouve[3]}` : null;
}
