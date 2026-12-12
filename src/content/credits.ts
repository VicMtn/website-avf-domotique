/**
 * Crédits des visuels et ressources tierces, affichés dans les mentions légales.
 * Source unique : src/assets/img/CREDITS.md ne fait que renvoyer ici.
 * Les photos et vidéos sont provisoires : les remplacer par nos réalisations, puis mettre à jour cette liste.
 */

export interface Credit {
  /** Où le visuel apparaît sur le site */
  usage: string;
  /** Auteur, s'il est connu */
  author?: string;
  source: string;
  href?: string;
  license: string;
}

const pexels = (id: number) => `https://www.pexels.com/photo/${id}/`;
const PEXELS = "Licence Pexels";
const UNSPLASH = "Licence Unsplash";

export const licenses = [
  { name: PEXELS, href: "https://www.pexels.com/license/" },
  { name: UNSPLASH, href: "https://unsplash.com/license" },
];

export const credits: Credit[] = [
  // Photos provisoires. TODO : relever le nom des photographes Pexels (ouvrir chaque lien).
  { usage: "Fonctions : Éclairage", source: "Pexels, photo n° 7851906", href: pexels(7851906), license: PEXELS },
  { usage: "Fonctions : Ombrage", source: "Pexels, photo n° 3915040", href: pexels(3915040), license: PEXELS },
  { usage: "Fonctions : Climat", source: "Pexels, photo n° 6077368", href: pexels(6077368), license: PEXELS },
  { usage: "Fonctions : Énergie", source: "Pexels, photo n° 12243093", href: pexels(12243093), license: PEXELS },
  {
    usage: "Fonctions : Sécurité",
    author: "Roberto Nickson",
    source: "Unsplash",
    href: "https://unsplash.com/photos/rEJxpBskj3Q",
    license: UNSPLASH,
  },
  { usage: "Projets types : Boutique", source: "Pexels, photo n° 4940756", href: pexels(4940756), license: PEXELS },
  { usage: "Projets types : Restaurant", source: "Pexels, photo n° 3534750", href: pexels(3534750), license: PEXELS },
  {
    usage: "Projets types : Espaces de travail",
    source: "Pexels, photo n° 3801167",
    href: pexels(3801167),
    license: PEXELS,
  },
  // Vidéos provisoires. TODO : confirmer l'origine exacte de chaque séquence (voir CLAUDE.md).
  {
    usage: "Vidéos d'ambiance (haut de page, bandeau « Vous rentrez »)",
    source: "Séquences provisoires réalisées à partir de visuels libres (Pexels ; kits open source Creative Tim)",
    license: "Licences Pexels et MIT",
  },
  {
    usage: "Film et aperçu, section Loxone",
    author: "Loxone Electronics GmbH",
    source: "« Quand la maison pense avec vous à Estavayer-le-Lac », chaîne YouTube LOXONE FR",
    href: "https://www.youtube.com/watch?v=Y5Ol6X2HDeE",
    license: "Tous droits réservés à Loxone, reproduit pour renvoyer vers leur film",
  },
  {
    usage: "Schéma du boîtier central",
    author: "Lucas Marques",
    source: "moteur de dessin Hairline",
    license: "Licence MIT",
  },
  {
    usage: "Police de caractères Geist",
    author: "Vercel",
    source: "Geist",
    href: "https://vercel.com/font",
    license: "SIL Open Font License 1.1",
  },
];
