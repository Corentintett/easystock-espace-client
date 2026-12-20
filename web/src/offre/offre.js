// Un espace sans services connus n'a que le contrôle SIV (le premier service).
export const PAGE_OFFRE = "offre-controle";

export function aLeControleSiv(espace) {
  return (espace?.services ?? ["controle_siv"]).includes("controle_siv");
}
