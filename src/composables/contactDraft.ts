import { reactive } from "vue";

/** Type de bâtiment proposé dans le formulaire de contact */
export const profiles = [
  { value: "residence", label: "Villa ou appartement" },
  { value: "commerce", label: "Commerce" },
  { value: "hotellerie", label: "Bar, restaurant, hôtel" },
  { value: "entreprise", label: "Bureaux, atelier, halle" },
  { value: "autre", label: "Architecte ou gérance" },
] as const;

export type ProfileId = (typeof profiles)[number]["value"];

export const projectTypes = [
  "Construction neuve",
  "Rénovation",
  "Extension d'une installation Loxone",
  "Maintenance",
] as const;

/** Brouillon partagé : une section peut pré-sélectionner le type de bâtiment du formulaire */
export const contactDraft = reactive({
  profile: "residence" as ProfileId,
});
