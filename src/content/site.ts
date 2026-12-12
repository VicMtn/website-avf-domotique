/**
 * Informations de l'entreprise : source unique pour l'en-tête, le pied de page,
 * le contact, les pages légales et le SEO.
 * Les valeurs entre crochets sont à compléter avant la mise en ligne.
 */

export const site = {
  name: "AVF Domotique",
  legalName: "AVF Domotique Sàrl",
  url: "https://avf-domotique.ch",
  tagline: "Partenaire Loxone en Suisse romande · Vaud, Valais, Genève",
  description:
    "Partenaire Loxone en Suisse romande, AVF conçoit et installe la domotique des maisons, commerces, hôtels et bureaux : éclairage, ombrages, climat, énergie et sécurité réglés automatiquement. Visite gratuite.",
  /** Phrase d'accroche des aperçus de partage (Open Graph) */
  shareTitle: "AVF Domotique · Lumière, climat, ombrages : tout se règle seul",

  email: "info@avf-domotique.ch",
  /** Pas encore de ligne : null masque le téléphone partout. Format attendu : "+41 21 000 00 00" */
  phone: null as string | null,
  address: {
    street: "[Rue et numéro]",
    zip: "1163",
    city: "Etoy",
    canton: "VD",
    country: "CH",
  },
  area: "Vaud, Valais, Genève",
  /** Etoy (VD) */
  geo: { lat: 46.485, lng: 6.42 },

  legal: {
    uid: "[CHE-000.000.000]",
    register: "Registre du commerce du canton de Vaud",
    managers: "[Prénom Nom, Prénom Nom, Prénom Nom]",
    host: "Infomaniak Network SA, Rue Eugène-Marziano 25, 1227 Les Acacias (GE), Suisse",
    formService: "Web3Forms (web3forms.com), édité par Web3Creative, Kerala, Inde ; serveurs aux États-Unis",
    /** Prestataire de la boîte info@ : à compléter */
    mailHost: "[Prestataire de messagerie]",
  },
} as const;

/** URL publique d'une route ; pages générées en dossiers (/mentions-legales/), d'où la barre finale */
export const canonicalUrl = (path: string) => `${site.url}${path === "/" ? "/" : `${path.replace(/\/$/, "")}/`}`;

export interface NavItem {
  label: string;
  /** Ancre de la page d'accueil */
  to: string;
}

/** Navigation principale : 5 entrées maximum */
export const nav: NavItem[] = [
  { label: "Démo", to: "/#demo" },
  { label: "Fonctions", to: "/#solutions" },
  { label: "Loxone", to: "/#loxone" },
  { label: "Prix", to: "/#budget" },
  { label: "Questions", to: "/#faq" },
];

export const cta = { label: "Réserver ma visite gratuite", short: "Réserver ma visite", to: "/#contact" };

/** Pied de page : signature et plan du site complet (la barre de navigation n'en montre que 5) */
export const footer = {
  signature: ["Votre bâtiment.", "Notre expertise."],
  descriptor: "Partenaire Loxone en Suisse romande",
  sitemapTitle: "Le site",
  sitemap: [
    { label: "La démonstration", to: "/#demo" },
    { label: "L'application", to: "/#application" },
    { label: "Ne penser à plus rien", to: "/#solutions" },
    { label: "Projets types", to: "/#projets" },
    { label: "Le système Loxone", to: "/#loxone" },
    { label: "Votre projet, étape par étape", to: "/#approche" },
    { label: "Ce qui fait le prix", to: "/#budget" },
    { label: "Questions", to: "/#faq" },
  ],
  contactTitle: "Contact",
  info: [
    { label: "Mentions légales et crédits", to: "/mentions-legales" },
    { label: "Confidentialité", to: "/confidentialite" },
  ],
  trademark: "Loxone est une marque de Loxone Electronics GmbH.",
  provisional: "Photos et vidéos provisoires : crédits dans les mentions légales.",
  /** Signature du développeur du site */
  madeBy: { prefix: "made by", name: "vicmtn", href: "https://www.montavon.dev" },
};
