import { site } from "./site";

/** Section contact et formulaire de demande de visite */
export const contactHead = {
  eyebrow: "Contact",
  title: "Parlons de votre projet.",
  lead: "Décrivez votre bâtiment en quelques mots. Nous vous répondons pour fixer la visite, gratuite et sans engagement.",
};

/** Coordonnées affichées à côté du formulaire ; le téléphone n'apparaît qu'une fois renseigné dans site.ts */
export const coordinates = [
  { label: "E-mail", value: site.email, href: `mailto:${site.email}` },
  ...(site.phone ? [{ label: "Téléphone", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` }] : []),
  { label: "Adresse", value: `${site.address.zip} ${site.address.city} (${site.address.canton})` },
  { label: "Zone", value: site.area },
];

/** Type de bâtiment proposé dans le formulaire (la valeur part dans l'e-mail sous son libellé) */
export const profiles = [
  { value: "residence", label: "Villa ou appartement" },
  { value: "commerce", label: "Commerce" },
  { value: "hotellerie", label: "Bar, restaurant, hôtel" },
  { value: "entreprise", label: "Bureaux, atelier, halle" },
  { value: "autre", label: "Architecte ou gérance" },
] as const;

export const projectTypes = [
  "Construction neuve",
  "Rénovation",
  "Extension d'une installation Loxone",
  "Maintenance",
] as const;

export const formText = {
  labels: {
    name: "Nom et prénom",
    company: "Entreprise",
    email: "E-mail",
    phone: "Téléphone",
    building: "Votre bâtiment",
    project: "Votre projet",
    message: "Décrivez votre projet en quelques mots",
  },
  optional: "(facultatif)",
  placeholder: "Surface, pièces ou zones, délais, ce que vous souhaitez automatiser…",
  errors: {
    name: "Indiquez votre nom.",
    email: "Indiquez une adresse e-mail valide.",
    message: "Décrivez votre projet en quelques mots.",
  },
  submit: "Demander ma visite gratuite",
  sending: "Envoi…",
  privacy: "Vos données servent uniquement à traiter votre demande.",
  privacyLink: { label: "Confidentialité", to: "/confidentialite" },
  success: {
    title: "Merci, votre demande est transmise.",
    text: "Nous vous recontactons sous deux jours ouvrés pour fixer la visite.",
    again: "Nouvelle demande",
  },
  fallback: "Vous pouvez aussi nous écrire directement à",
  mailSubject: "Demande de visite gratuite",
};
