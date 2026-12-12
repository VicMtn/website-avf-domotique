import type { Picture } from "vite-imagetools";
import livingEvening from "@/assets/img/living-evening.jpg?w=480;800;1200&picture";
import blindsSun from "@/assets/img/blinds-sun.jpg?w=480;800;1200&picture";
import bayWindow from "@/assets/img/bay-window.jpg?w=480;800;1200&picture";
import solarRoof from "@/assets/img/solar-roof.jpg?w=480;800;1200&picture";
import homeDusk from "@/assets/img/home-dusk.jpg?w=480;800;1200&picture";

/** « Ce qui se fait tout seul » : les domaines pilotés. Photos provisoires, voir CREDITS.md. */
export interface Domain {
  title: string;
  text: string;
  image: Picture;
  alt: string;
}

export const domainsHead = {
  eyebrow: "Fonctions",
  title: "Ce qui se fait tout seul.",
  lead: "Cinq domaines, à la maison comme au travail. Vous choisissez ceux qui vous sont utiles et ajoutez les autres plus tard.",
};

export const domains: Domain[] = [
  {
    title: "Éclairage",
    text: "La lumière s'allume quand vous entrez et s'éteint derrière vous. Chaque pièce a ses ambiances, du plein éclairage à la lumière tamisée.",
    image: livingEvening,
    alt: "Séjour le soir, canapé et lumière chaude",
  },
  {
    title: "Ombrage",
    text: "Les ombrages suivent le soleil : ils gardent la fraîcheur en été et laissent entrer la chaleur en hiver, sans que vous y pensiez.",
    image: blindsSun,
    alt: "Stores à lamelles traversés par la lumière du soleil",
  },
  {
    title: "Climat",
    text: "Chaque pièce garde la température que vous avez choisie. Le chauffage baisse quand vous partez et remonte avant votre retour.",
    image: bayWindow,
    alt: "Séjour lumineux aux grandes baies vitrées",
  },
  {
    title: "Énergie",
    text: "Votre courant solaire sert d'abord chez vous : chauffage, eau chaude, recharge de la voiture. Le Gestionnaire d'énergie Loxone le répartit selon vos priorités.",
    image: solarRoof,
    alt: "Maison aux panneaux solaires sur le toit, entourée de verdure",
  },
  {
    title: "Sécurité",
    text: "Alarme, détection de fumée et de fuite d'eau, présence simulée quand vous partez. L'alerte arrive sur votre téléphone, où que vous soyez, et l'accès se gère par code ou badge.",
    image: homeDusk,
    alt: "Séjour éclairé à la tombée de la nuit, devant de grandes baies vitrées",
  },
];
