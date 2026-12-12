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
  /** Prix par m² de surface habitable, TTC */
  from: number;
  to: number;
  /** Surface de l'exemple chiffré affiché sous la fourchette */
  exampleArea: number;
  includes: string[];
}

export const ranges: PriceRange[] = [
  {
    title: "Rénovation simple",
    context: "Loxone Air, sans ouvrir les murs. Appartement ou villa habitée.",
    from: 80,
    to: 150,
    exampleArea: 120,
    includes: [
      "Boîtier central et modules sans fil",
      "Éclairage et ombrages des pièces de vie",
      "Programmation, mise en service et prise en main",
    ],
  },
  {
    title: "Installation neuve complète",
    context: "Loxone Tree, câblé pendant le chantier. Maison ou villa.",
    from: 250,
    to: 350,
    exampleArea: 200,
    includes: [
      "Éclairage, ombrages, climat par pièce, énergie et sécurité",
      "Étude avec l'architecte, tableau électrique et câblage",
      "Programmation, mise en service et dossier technique",
    ],
  },
];

export const currency = "CHF";

/** Montant au format suisse : 18’000 */
export const chf = (n: number) => n.toLocaleString("de-CH").replace(/['’]/g, "\u2019");

/** « Pour 120 m², environ CHF 9’600 à 18’000. » */
export const example = (r: PriceRange) =>
  `Pour ${r.exampleArea}\u00a0m², environ ${currency}\u00a0${chf(r.from * r.exampleArea)} à ${chf(r.to * r.exampleArea)}.`;

export const perArea = "par m²";
export const rangeNote =
  "Prix indicatifs par m² de surface habitable, TVA comprise\u00a0: matériel, étude, pose et programmation. Comme Loxone, nous raisonnons au m²\u00a0: la surface et le niveau d'équipement font le prix. Le montant exact figure dans l'offre détaillée que vous recevez après la visite gratuite.";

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
export const priceRangeSummary = `${currency} ${ranges[0]!.from} – ${ranges[ranges.length - 1]!.to} ${perArea}`;
