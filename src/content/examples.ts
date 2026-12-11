import type { Picture } from "vite-imagetools";
import boutique from "@/assets/img/boutique.jpg?w=400;640;900&picture";
import restaurant from "@/assets/img/restaurant.jpg?w=400;640;900&picture";
import offices from "@/assets/img/offices.jpg?w=400;640;900&picture";

/** Projets types pour les professionnels. Photos provisoires, à remplacer par nos réalisations. */
export interface Example {
  category: string;
  title: string;
  text: string;
  image: Picture;
  alt: string;
}

export const examplesHead = {
  eyebrow: "Professionnels",
  title: "La même installation, au travail.",
  lead: "Trois exemples types pour vous situer. Nos propres réalisations les remplaceront au fur et à mesure.",
};

/** Libellé affiché sur chaque exemple, tant que ce ne sont pas des réalisations */
export const exampleTag = "Projet type";

export const examples: Example[] = [
  {
    category: "Commerce",
    title: "Boutique",
    text: "À l'ouverture et à la fermeture, éclairage et chauffage se règlent seuls. Plus rien à oublier en partant.",
    image: boutique,
    alt: "Boutique de mode spacieuse, vêtements sur portants, à la lumière du jour",
  },
  {
    category: "Hôtellerie",
    title: "Restaurant",
    text: "Une ambiance par service : lumière et musique se retrouvent d'une seule touche.",
    image: restaurant,
    alt: "Tables dressées dans un restaurant, à la lumière tamisée",
  },
  {
    category: "Bureaux et ateliers",
    title: "Espaces de travail",
    text: "Lumière et chauffage suivent l'occupation réelle. La consommation se lit circuit par circuit.",
    image: offices,
    alt: "Bureaux modernes aux cloisons vitrées, avec des plantes",
  },
];

export const ownProject = {
  category: "Votre projet",
  title: "Et chez vous ?",
  text: "Parlons de votre bâtiment et de ce que vous aimeriez simplifier.",
  action: { label: "Parler de mon projet", to: "/#contact" },
};

export const galleryLabel = "Projets types, faites défiler horizontalement";
