// Mise en forme des nombres et des dates, à la française, en heure de Paris.
const FUSEAU = "Europe/Paris";

export function milliers(nombre) {
  if (nombre === null || nombre === undefined) return "—";
  return new Intl.NumberFormat("fr-FR").format(nombre).replace(/\s/g, " ");
}

function parties(date) {
  const format = new Intl.DateTimeFormat("fr-FR", {
    timeZone: FUSEAU, day: "2-digit", month: "2-digit", hour: "numeric", minute: "2-digit", year: "numeric",
  });
  return Object.fromEntries(format.formatToParts(new Date(date)).map((p) => [p.type, p.value]));
}

export function dateCourte(date) {
  if (!date) return "—";
  const p = parties(date);
  return `${p.day}/${p.month}`;
}

export function heure(date) {
  if (!date) return "—";
  const p = parties(date);
  return `${Number(p.hour)} h ${p.minute}`;
}

function jourParis(date) {
  const p = parties(date);
  return Date.UTC(Number(p.year), Number(p.month) - 1, Number(p.day));
}

export function ilYa(date, maintenant = new Date()) {
  if (!date) return "—";
  const jours = Math.round((jourParis(maintenant) - jourParis(date)) / 86400000);
  if (jours === 0) return Number(parties(date).hour) < 6 ? "cette nuit" : "aujourd'hui";
  if (jours === 1) return "hier";
  return `il y a ${jours} j`;
}

export function pluriel(nombre, mot, motAuPluriel = `${mot}s`) {
  return `${milliers(nombre)} ${nombre > 1 ? motAuPluriel : mot}`;
}

export function jour(date) {
  if (!date) return "—";
  const p = parties(date);
  return `${p.day}/${p.month}/${p.year}`;
}

export function euros(montant) {
  if (montant === null || montant === undefined) return "—";
  const texte = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(Number(montant));
  return texte.replace(/\s/g, " ");
}

// Le jour à Paris, au format AAAA-MM-JJ des champs <input type="date">.
export function dateDuJour(maintenant = new Date()) {
  const p = parties(maintenant);
  return `${p.year}-${p.month}-${p.day}`;
}
