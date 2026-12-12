/**
 * « Ce qui fait le prix » : deux repères chiffrés et les critères qui font varier une offre.
 * Fourchettes indicatives, à faire valider par AVF (voir CLAUDE.md, « Fourchettes de prix »).
 */

export const budgetHead = {
  eyebrow: "Prix",
  title: "Ce qui fait le prix.",
  lead: "Chaque bâtiment est différent. Voici deux repères pour vous situer, puis ce qui fait varier une offre.",
};

export interface PriceRange {
  title: string;
  /** Technique Loxone et situation type */
  context: string;
  from: string;
  to: string;
  includes: string[];
}

export const ranges: PriceRange[] = [
  {
    title: "Rénovation simple",
    context: "Loxone Air, sans ouvrir les murs. Appartement ou villa habitée.",
    from: "8’000",
    to: "20’000",
    includes: [
      "Boîtier central et modules sans fil",
      "Éclairage et ombrages des pièces de vie",
      "Programmation, mise en service et prise en main",
    ],
  },
  {
    title: "Installation neuve complète",
    context: "Loxone Tree, câblé pendant le chantier. Villa de 150 à 250 m².",
    from: "35’000",
    to: "80’000",
    includes: [
      "Éclairage, ombrages, climat par pièce, énergie et sécurité",
      "Étude avec l'architecte, tableau électrique et câblage",
      "Programmation, mise en service et dossier technique",
    ],
  },
];

export const currency = "CHF";
export const rangeNote =
  "Montants indicatifs, TVA comprise : matériel, étude, pose et programmation. Le montant exact figure dans l'offre détaillée que vous recevez après la visite gratuite.";

export const driversTitle = "Ce qui fait varier une offre";

export const drivers = [
  {
    title: "La taille du bâtiment",
    text: "Plus il y a de pièces à équiper, plus il y a de matériel et de câblage.",
  },
  {
    title: "Le nombre de fonctions",
    text: "L'éclairage seul, ou les cinq domaines : chaque fonction ajoute du matériel et des réglages.",
  },
  {
    title: "Neuf ou rénovation",
    text: "Câblage posé pendant un chantier ou sans-fil dans un bâtiment habité : le matériel et le temps de pose diffèrent.",
  },
  {
    title: "Les équipements à raccorder",
    text: "Chaque appareil existant à intégrer se vérifie sur place et demande des réglages.",
  },
];

/** Pour les données structurées (schema.org priceRange) */
export const priceRangeSummary = `${currency} ${ranges[0]!.from} – ${ranges[ranges.length - 1]!.to}`;
